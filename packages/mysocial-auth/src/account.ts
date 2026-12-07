// Copyright (c) The Social Proof Foundation, LLC.
// SPDX-License-Identifier: Apache-2.0

/**
 * Salt-service account API. One account per person, one address:
 * - Google/Apple: the 1-of-2 multisig {zkLogin member, phrase ML-DSA-65 member}, built with
 *   `createSocialAccount` from `@socialproof/myso/multisig` and registered here.
 * - Phrase account: the phrase key's own ML-DSA-65 address.
 *
 * Signatures are SimpleSignatures by the phrase key over the UTF-8 message (base64
 * `flag || sig || pk`; ML-DSA-65 is `07 || sig || pk`, 5,262 bytes), as
 * `/auth/wallet/callback` already expects.
 */

import type { AccountKind } from './types.js';

export interface AccountMembers {
	/** Social accounts only; always member 0. */
	zkLogin?: { iss: string; addressSeed: string };
	/** Hex ML-DSA-65 public key (1,952 bytes); member 1 of a social account. */
	phrasePublicKey: string;
}

export interface Account {
	address: string;
	kind: AccountKind;
	members: AccountMembers;
}

export interface AccountSession extends Account {
	session_access_token: string;
	refresh_token?: string;
	expires_in: number;
}

export class AccountApiError extends Error {
	constructor(
		public status: number,
		message: string,
	) {
		super(message);
		this.name = 'AccountApiError';
	}
}

function url(apiBaseUrl: string, path: string): string {
	return `${apiBaseUrl.replace(/\/$/, '')}${path}`;
}

async function request<T>(input: string, init: RequestInit): Promise<T> {
	const res = await fetch(input, init);
	if (!res.ok) throw new AccountApiError(res.status, (await res.text()) || `HTTP ${res.status}`);
	return (await res.json()) as T;
}

/** Phrase-key message for `POST /account` (social account for the session's iss and sub). */
export function socialAccountMessage(iss: string, sub: string, phrasePublicKeyHex: string, nonce: string) {
	return `mysocial/account/v1\n${iss.trim()}\n${sub.trim()}\n${phrasePublicKeyHex.toLowerCase()}\n${nonce.trim()}`;
}

/** Phrase-key message for `POST /account/phrase`. */
export function phraseAccountMessage(phrasePublicKeyHex: string, nonce: string) {
	return `mysocial/account-phrase/v1\n${phrasePublicKeyHex.toLowerCase()}\n${nonce.trim()}`;
}

/** Phrase-key message for `POST /account/lookup`. */
export function accountLookupMessage(phrasePublicKeyHex: string, nonce: string) {
	return `mysocial/account-lookup/v1\n${phrasePublicKeyHex.toLowerCase()}\n${nonce.trim()}`;
}

/** Single-use nonce (5 minutes) for the account messages. */
export async function fetchAccountChallenge(apiBaseUrl: string): Promise<string> {
	const body = await request<{ nonce: string }>(url(apiBaseUrl, '/account/challenge'), { method: 'POST' });
	return body.nonce;
}

/** `GET /account`; `null` when the session has no account yet (`needsAccount`). */
export async function fetchAccount(apiBaseUrl: string, accessToken: string): Promise<Account | null> {
	try {
		return await request<Account>(url(apiBaseUrl, '/account'), {
			headers: { Authorization: `Bearer ${accessToken}` },
		});
	} catch (e) {
		if (e instanceof AccountApiError && e.status === 404) return null;
		throw e;
	}
}

/**
 * `POST /account`: register the social account for a Google/Apple session. Returns the account
 * and a fresh access token that carries the account address (keep the existing refresh token).
 */
export async function registerSocialAccount(
	apiBaseUrl: string,
	accessToken: string,
	body: { addressSeed: string; phrasePublicKey: string; signature: string; nonce: string },
): Promise<AccountSession> {
	return request<AccountSession>(url(apiBaseUrl, '/account'), {
		method: 'POST',
		headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}

/** `POST /account/phrase`: register a phrase account and sign in. */
export async function registerPhraseAccount(
	apiBaseUrl: string,
	body: { phrasePublicKey: string; signature: string; nonce: string; clientId: string },
): Promise<AccountSession> {
	return request<AccountSession>(url(apiBaseUrl, '/account/phrase'), {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}

/** `POST /account/lookup`: sign in to the account the phrase key belongs to. */
export async function lookupAccount(
	apiBaseUrl: string,
	body: { phrasePublicKey: string; signature: string; nonce: string; clientId: string },
): Promise<AccountSession> {
	return request<AccountSession>(url(apiBaseUrl, '/account/lookup'), {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}
