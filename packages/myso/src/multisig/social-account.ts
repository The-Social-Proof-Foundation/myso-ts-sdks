// Copyright (c) The Social Proof Foundation, LLC.
// SPDX-License-Identifier: Apache-2.0

import { toBase64 } from '@socialproof/bcs';

import { bcs } from '../bcs/index.js';
import type { PublicKey } from '../cryptography/publickey.js';
import { bytesEqual } from '../cryptography/publickey.js';
import { parseSerializedSignature } from '../cryptography/signature.js';
import type { SignatureScheme } from '../cryptography/signature-scheme.js';
import { Signer } from '../cryptography/keypair.js';
import { Ed25519PublicKey } from '../keypairs/ed25519/publickey.js';
import { getZkLoginSignature } from '../zklogin/signature.js';
import type { ZkLoginSignatureInputs } from '../zklogin/bcs.js';
import { toZkLoginPublicIdentifier } from '../zklogin/publickey.js';
import { MultiSigPublicKey } from './publickey.js';

/** zkLogin member is always index 0 and the phrase member index 1; the order is part of the address. */
export const SOCIAL_ACCOUNT_ZKLOGIN_INDEX = 0;
export const SOCIAL_ACCOUNT_PHRASE_INDEX = 1;

export interface SocialAccountZkIdentity {
	iss: string;
	/** Address seed as a decimal string or bigint. */
	addressSeed: string | bigint;
}

export interface SocialAccount {
	publicKey: MultiSigPublicKey;
	address: string;
}

/**
 * Build the 1-of-2 social account multisig {zkLogin, phrase Ed25519}, weights 1, threshold 1.
 * Every platform must produce the same address for the same inputs.
 */
export function createSocialAccount({
	zkIdentity,
	phrasePublicKey,
}: {
	zkIdentity: SocialAccountZkIdentity;
	phrasePublicKey: PublicKey;
}): SocialAccount {
	if (phrasePublicKey.flag() !== 0x00) {
		throw new Error('Social account phrase member must be an Ed25519 key');
	}
	const zkLoginMember = toZkLoginPublicIdentifier(BigInt(zkIdentity.addressSeed), zkIdentity.iss, {
		legacyAddress: false,
	});
	const publicKey = MultiSigPublicKey.fromPublicKeys({
		threshold: 1,
		publicKeys: [
			{ publicKey: zkLoginMember, weight: 1 },
			{ publicKey: phrasePublicKey, weight: 1 },
		],
	});
	return { publicKey, address: publicKey.toMySoAddress() };
}

/** True when `publicKey` has the social account shape: zkLogin then Ed25519, weights 1, threshold 1. */
export function isSocialAccountPublicKey(publicKey: MultiSigPublicKey): boolean {
	const members = publicKey.getPublicKeys();
	return (
		publicKey.getThreshold() === 1 &&
		members.length === 2 &&
		members[SOCIAL_ACCOUNT_ZKLOGIN_INDEX].publicKey.flag() === 0x05 &&
		members[SOCIAL_ACCOUNT_PHRASE_INDEX].publicKey.flag() === 0x00 &&
		members.every((m) => m.weight === 1)
	);
}

export interface SocialAccountZkLoginMember {
	/** Ephemeral keypair bound to the proof's nonce. */
	ephemeral: Signer;
	inputs: ZkLoginSignatureInputs;
	maxEpoch: number | string | bigint;
}

/**
 * Signs as the social account multisig with exactly one member: the phrase key when present,
 * otherwise the zkLogin member.
 */
export class SocialAccountSigner extends Signer {
	#account: MultiSigPublicKey;
	#phrase?: Signer;
	#zkLogin?: SocialAccountZkLoginMember;

	constructor({
		account,
		phrase,
		zkLogin,
	}: {
		account: MultiSigPublicKey;
		phrase?: Signer;
		zkLogin?: SocialAccountZkLoginMember;
	}) {
		super();
		if (!phrase && !zkLogin) {
			throw new Error('SocialAccountSigner needs the phrase key or a zkLogin member');
		}
		const members = account.getPublicKeys();
		if (
			phrase &&
			!members.some(
				(m) =>
					m.publicKey.flag() === phrase.getPublicKey().flag() &&
					bytesEqual(m.publicKey.toRawBytes(), phrase.getPublicKey().toRawBytes()),
			)
		) {
			throw new Error('Phrase key is not a member of this account');
		}
		this.#account = account;
		this.#phrase = phrase;
		this.#zkLogin = zkLogin;
	}

	/** Which member signs: the phrase key whenever it is unlocked on this device. */
	get signingMember(): 'phrase' | 'zkLogin' {
		return this.#phrase ? 'phrase' : 'zkLogin';
	}

	getKeyScheme(): SignatureScheme {
		return 'MultiSig';
	}

	getPublicKey(): MultiSigPublicKey {
		return this.#account;
	}

	sign(_data: Uint8Array): never {
		throw new Error(
			'SocialAccountSigner does not support signing directly. Use signTransaction or signPersonalMessage instead',
		);
	}

	async #memberSignature(
		bytes: Uint8Array,
		kind: 'signTransaction' | 'signPersonalMessage',
	): Promise<string> {
		if (this.#phrase) {
			return (await this.#phrase[kind](bytes)).signature;
		}
		const zk = this.#zkLogin!;
		const { signature: userSignature } = await zk.ephemeral[kind](bytes);
		return getZkLoginSignature({ inputs: zk.inputs, maxEpoch: zk.maxEpoch, userSignature });
	}

	async signTransaction(bytes: Uint8Array) {
		const member = await this.#memberSignature(bytes, 'signTransaction');
		return { signature: this.#account.combinePartialSignatures([member]), bytes: toBase64(bytes) };
	}

	async signPersonalMessage(bytes: Uint8Array) {
		const member = await this.#memberSignature(bytes, 'signPersonalMessage');
		return { signature: this.#account.combinePartialSignatures([member]), bytes: toBase64(bytes) };
	}
}

export interface ParsedMultiSigSignature {
	publicKey: MultiSigPublicKey;
	address: string;
	/** Index into the multisig members of each signature, in signature order. */
	signers: { index: number; scheme: SignatureScheme; signature: Uint8Array }[];
}

/** Parse a serialized multisig signature (flag 0x03) into its public key and member signatures. */
export function parseMultiSigSignature(serialized: string | Uint8Array): ParsedMultiSigSignature {
	const b64 = typeof serialized === 'string' ? serialized : toBase64(serialized);
	const parsed = parseSerializedSignature(b64);
	if (parsed.signatureScheme !== 'MultiSig') {
		throw new Error('Not a multisig signature');
	}
	const publicKey = new MultiSigPublicKey(
		bcs.MultiSigPublicKey.serialize(parsed.multisig.multisig_pk).toBytes(),
	);
	const indices: number[] = [];
	for (let i = 0; i < 10; i++) {
		if (parsed.multisig.bitmap & (1 << i)) indices.push(i);
	}
	const signers = parsed.multisig.sigs.map((sig, i) => {
		const [scheme, signature] = Object.entries(sig).filter(([k]) => k !== '$kind')[0] as [
			SignatureScheme,
			Uint8Array,
		];
		return { index: indices[i], scheme, signature: Uint8Array.from(signature) };
	});
	return { publicKey, address: publicKey.toMySoAddress(), signers };
}

/**
 * Verify a multisig signature from an Ed25519 member locally: the multisig key must hash to
 * `address` and every member signature must be Ed25519 and valid. Returns false for a zkLogin
 * member signature; check those through GraphQL `verifySignature`.
 */
export async function verifyMultiSigEd25519Member({
	message,
	signature,
	address,
	intent,
}: {
	message: Uint8Array;
	signature: string | Uint8Array;
	address: string;
	intent: 'PersonalMessage' | 'TransactionData';
}): Promise<boolean> {
	const parsed = parseMultiSigSignature(signature);
	if (parsed.address !== address) return false;
	const members = parsed.publicKey.getPublicKeys();
	let weight = 0;
	for (const { index, scheme, signature: sig } of parsed.signers) {
		if (scheme !== 'ED25519') return false;
		const member = members[index];
		if (!member || member.publicKey.flag() !== 0x00) return false;
		const pk = new Ed25519PublicKey(member.publicKey.toRawBytes());
		const ok =
			intent === 'PersonalMessage'
				? await pk.verifyPersonalMessage(message, sig)
				: await pk.verifyTransaction(message, sig);
		if (!ok) return false;
		weight += member.weight;
	}
	return weight >= parsed.publicKey.getThreshold();
}

