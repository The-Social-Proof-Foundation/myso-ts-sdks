// Copyright (c) The Social Proof Foundation, LLC.
// SPDX-License-Identifier: Apache-2.0

import type {
	AuthProvider,
	AuthResultMessage,
	AuthErrorMessage,
	WalletResultMessage,
	WalletCredentials,
} from './types.js';
import { WALLET_ONLY_ACCESS_TOKEN } from './types.js';
import {
	AuthTimeoutError,
	InvalidStateError,
	PopupBlockedError,
	PopupClosedError,
} from './errors.js';
import { generateNonce, generateState } from './pkce.js';
import { getPopupFeatures } from './popup-utils.js';
import { fetchRequestId } from './exchange.js';
import type { Session } from './types.js';
import { accountFieldsForSession, resolveOAuthSubForSession } from './session-build.js';

/** Get return_origin from redirectUri (e.g. https://dripdrop.social/auth/callback -> https://dripdrop.social) */
function getReturnOrigin(redirectUri: string): string {
	try {
		const u = new URL(redirectUri);
		return `${u.protocol}//${u.host}`;
	} catch {
		return '';
	}
}

export interface OpenPopupOptions {
	apiBaseUrl: string;
	authOrigin: string;
	clientId: string;
	redirectUri: string;
	provider?: AuthProvider;
	timeout?: number;
	useRequestId?: boolean;
	/**
	 * Opt-in callback for Create/Import Wallet flow. Receives mnemonic/privateKey ephemerally.
	 * SECURITY: Never persist. Handle immediately and discard.
	 */
	onWalletCredentials?: (credentials: WalletCredentials) => void;
}

/**
 * Open auth popup and wait for postMessage. Safari: open with about:blank first, then set location.
 * Returns session on success. Rejects on error, timeout, or user close.
 */
export async function openAuthPopup(options: OpenPopupOptions): Promise<Session> {
	const {
		apiBaseUrl,
		authOrigin,
		clientId,
		redirectUri,
		provider,
		timeout = 120_000,
		useRequestId = false,
		onWalletCredentials,
	} = options;

	const state = generateState();
	const nonce = generateNonce();
	const returnOrigin =
		typeof window !== 'undefined' ? window.location.origin : getReturnOrigin(redirectUri);

	let requestId: string | undefined;
	if (useRequestId) {
		requestId = await fetchRequestId(apiBaseUrl, {
			client_id: clientId,
			redirect_uri: redirectUri,
			return_origin: returnOrigin,
		});
	}

	// Open popup immediately (Safari requires user gesture). Use about:blank, then set location.
	const features = getPopupFeatures(420, 720);
	const popup = window.open('about:blank', '_blank', features);

	if (!popup) {
		throw new PopupBlockedError();
	}
	try {
		if (popup.closed) throw new PopupBlockedError();
	} catch (err) {
		if (err instanceof PopupBlockedError) throw err;
		// COOP blocks popup.closed; proceed, setInterval will handle or timeout
	}

	const params = new URLSearchParams({
		client_id: clientId,
		redirect_uri: redirectUri,
		state,
		nonce,
		return_origin: returnOrigin,
		mode: 'popup',
		provider: provider ?? 'none',
		code_challenge_method: 'S256',
	});
	if (requestId) params.set('request_id', requestId);

	const loginUrl = `${authOrigin.replace(/\/$/, '')}/login?${params.toString()}`;

	// Set location after popup is open (Safari-safe)
	popup.location.href = loginUrl;

	return new Promise<Session>((resolve, reject) => {
		let timeoutId: ReturnType<typeof setTimeout> | null = null;
		let closedCheckId: ReturnType<typeof setInterval> | null = null;

		const cleanup = () => {
			if (timeoutId) clearTimeout(timeoutId);
			if (closedCheckId) clearInterval(closedCheckId);
			window.removeEventListener('message', handler);
		};

		const handler = (event: MessageEvent) => {
			if (event.origin !== authOrigin) return;
			if (event.source !== popup) return;

			const data = event.data;
			if (!data || typeof data !== 'object' || !data.type) return;

			if (data.type === 'MYSOCIAL_AUTH_RESULT') {
				const msg = data as AuthResultMessage;
				if (msg.state !== state || msg.nonce !== nonce) {
					cleanup();
					reject(new InvalidStateError());
					return;
				}
				if (msg.clientId != null && msg.clientId !== clientId) {
					cleanup();
					reject(new InvalidStateError());
					return;
				}
				if (requestId && msg.requestId !== requestId) {
					cleanup();
					reject(new InvalidStateError());
					return;
				}

				cleanup();
				try {
					popup.close();
				} catch {
					// Popup may already be closed by auth server
				}

				const user = msg.user ?? {};
				const effectiveToken = msg.session_access_token ?? msg.access_token ?? msg.code;
				const expiresAtFromMsg =
					msg.expires_at != null && msg.expires_at > 0 ? msg.expires_at : undefined;
				const expiresAt =
					expiresAtFromMsg ??
					(msg.expires_in != null ? Date.now() + msg.expires_in * 1000 : Date.now() + 3600_000);
				const sub = resolveOAuthSubForSession(user, {
					idToken: msg.id_token,
					accessToken: effectiveToken,
					sessionSub: user.sub ?? user.id,
				});
				if (sub) {
					user.sub = sub;
				}
				const session: Session = {
					access_token: effectiveToken,
					...(msg.session_access_token && { session_access_token: msg.session_access_token }),
					refresh_token: msg.refresh_token,
					...(msg.id_token && { id_token: msg.id_token }),
					sub,
					user,
					expires_at: expiresAt,
					...(msg.salt && { salt: msg.salt }),
					...accountFieldsForSession(user, {
						sessionAccessToken: msg.session_access_token,
						needsAccount: msg.needsAccount,
					}),
				};
				// Backend success after Create/Import also sends mnemonic/privateKey; invoke callback if provided
				if (onWalletCredentials && (msg.mnemonic ?? msg.privateKey) && user.address) {
					try {
						onWalletCredentials({
							address: user.address,
							...(msg.mnemonic && { mnemonic: msg.mnemonic }),
							...(msg.privateKey && { privateKey: msg.privateKey }),
						});
					} catch {
						// Callback errors must not break the flow
					}
				}
				resolve(session);
			} else if (data.type === 'MYSOCIAL_WALLET_RESULT') {
				const msg = data as WalletResultMessage;
				cleanup();
				try {
					popup.close();
				} catch {
					// Popup may already be closed by auth server
				}
				// Never persist mnemonic/privateKey. Opt-in callback receives them ephemerally.
				if (onWalletCredentials && (msg.mnemonic ?? msg.privateKey)) {
					try {
						onWalletCredentials({
							address: msg.address,
							...(msg.mnemonic && { mnemonic: msg.mnemonic }),
							...(msg.privateKey && { privateKey: msg.privateKey }),
						});
					} catch {
						// Callback errors must not break the flow
					}
				}
				// Use sentinel so access_token is never mistaken for a real Bearer token
				const session: Session = {
					access_token: WALLET_ONLY_ACCESS_TOKEN,
					sub: msg.address,
					user: { address: msg.address },
					expires_at: Date.now() + 3600_000,
				};
				resolve(session);
			} else if (data.type === 'MYSOCIAL_AUTH_ERROR') {
				const msg = data as AuthErrorMessage;
				cleanup();
				try {
					popup.close();
				} catch {
					// Popup may already be closed
				}
				reject(new Error(msg.error ?? 'Authentication failed'));
			}
		};

		window.addEventListener('message', handler);

		timeoutId = setTimeout(() => {
			cleanup();
			try {
				popup.close();
			} catch {
				// Popup may already be closed
			}
			reject(new AuthTimeoutError());
		}, timeout);

		closedCheckId = setInterval(() => {
			try {
				if (popup.closed) {
					cleanup();
					reject(new PopupClosedError());
				}
			} catch {
				// COOP blocks access to popup.closed; treat as unknown, rely on timeout
			}
		}, 200);
	});
}
