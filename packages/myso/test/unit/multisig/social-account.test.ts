// Copyright (c) The Social Proof Foundation, LLC.
// SPDX-License-Identifier: Apache-2.0

import { fromBase64, toHex } from '@socialproof/bcs';
import { describe, expect, it } from 'vitest';

import { Ed25519Keypair } from '../../../src/keypairs/ed25519/index.js';
import { MLDSA65Keypair } from '../../../src/keypairs/mldsa65/index.js';
import {
	addPostQuantumAlias,
	createSocialAccount,
	getRequirePqAuthorization,
	isPqReady,
	isSocialAccountPublicKey,
	MultiSigPublicKey,
	parseMultiSigSignature,
	SocialAccountSigner,
	verifyMultiSigPhraseMember,
} from '../../../src/multisig/index.js';
import type { ProtocolConfigReader } from '../../../src/multisig/index.js';
import type { PublicKey } from '../../../src/cryptography/publickey.js';
import { verifyPersonalMessageSignature } from '../../../src/verify/index.js';
import { parseZkLoginSignature } from '../../../src/zklogin/index.js';
import { toZkLoginPublicIdentifier } from '../../../src/zklogin/publickey.js';
import vectors from './social-account-vectors.json' with { type: 'json' };

const phrase = MLDSA65Keypair.deriveKeypair(vectors.phrase.mnemonic, vectors.phrase.derivationPath);

// Upstream Twitch zkLogin signature, reused for its inputs; the proof is not checked here.
const TWITCH_ZKLOGIN_SIG =
	'BQNNMTczMTgwODkxMjU5NTI0MjE3MzYzNDIyNjM3MTc5MzI3MTk0Mzc3MTc4NDQyODI0MTAxODc5NTc5ODQ3NTE5Mzk5NDI4OTgyNTEyNTBNMTEzNzM5NjY2NDU0NjkxMjI1ODIwNzQwODIyOTU5ODUzODgyNTg4NDA2ODE2MTgyNjg1OTM5NzY2OTczMjU4OTIyODA5MTU2ODEyMDcBMQMCTDU5Mzk4NzExNDczNDg4MzQ5OTczNjE3MjAxMjIyMzg5ODAxNzcxNTIzMDMyNzQzMTEwNDcyNDk5MDU5NDIzODQ5MTU3Njg2OTA4OTVMNDUzMzU2ODI3MTEzNDc4NTI3ODczMTIzNDU3MDM2MTQ4MjY1MTk5Njc0MDc5MTg4ODI4NTg2NDk2Njg4NDAzMjcxNzA0OTgxMTcwOAJNMTA1NjQzODcyODUwNzE1NTU0Njk3NTM5OTA2NjE0MTA4NDAxMTg2MzU5MjU0NjY1OTcwMzcwMTgwNTg3NzAwNDEzNDc1MTg0NjEzNjhNMTI1OTczMjM1NDcyNzc1NzkxNDQ2OTg0OTYzNzIyNDI2MTUzNjgwODU4MDEzMTMzNDMxNTU3MzU1MTEzMzAwMDM4ODQ3Njc5NTc4NTQCATEBMANNMTU3OTE1ODk0NzI1NTY4MjYyNjMyMzE2NDQ3Mjg4NzMzMzc2MjkwMTUyNjk5ODQ2OTk0MDQwNzM2MjM2MDMzNTI1Mzc2Nzg4MTMxNzFMNDU0Nzg2NjQ5OTI0ODg4MTQ0OTY3NjE2MTE1ODAyNDc0ODA2MDQ4NTM3MzI1MDAyOTQyMzkwNDExMzAxNzQyMjUzOTAzNzE2MjUyNwExMXdpYVhOeklqb2lhSFIwY0hNNkx5OXBaQzUwZDJsMFkyZ3VkSFl2YjJGMWRHZ3lJaXcCMmV5SmhiR2NpT2lKU1V6STFOaUlzSW5SNWNDSTZJa3BYVkNJc0ltdHBaQ0k2SWpFaWZRTTIwNzk0Nzg4NTU5NjIwNjY5NTk2MjA2NDU3MDIyOTY2MTc2OTg2Njg4NzI3ODc2MTI4MjIzNjI4MTEzOTE2MzgwOTI3NTAyNzM3OTExCgAAAAAAAABhABHpkQ5JvxqbqCKtqh9M0U5c3o3l62B6ALVOxMq6nsc0y3JlY8Gf1ZoPA976dom6y3JGBUTsry6axfqHcVrtRAy5xu4WMO8+cRFEpkjbBruyKE9ydM++5T/87lA8waSSAA==';
const TWITCH_ISS = 'https://id.twitch.tv/oauth2';
const TWITCH_SEED = '20794788559620669596206457022966176986688727876128223628113916380927502737911';

describe('social account', () => {
	it('phrase key matches the shared vector', () => {
		expect(toHex(phrase.getPublicKey().toRawBytes())).toEqual(vectors.phrase.publicKeyHex);
		expect(phrase.toMySoAddress()).toEqual(vectors.phrase.address);
	});

	it.each(vectors.accounts)('address for $iss matches the shared vector', (v) => {
		const account = createSocialAccount({
			zkIdentity: { iss: v.iss, addressSeed: v.addressSeed },
			phrasePublicKey: phrase.getPublicKey(),
		});
		expect(account.address).toEqual(v.address);
		if (v.multisigPublicKeyHex) {
			expect(toHex(account.publicKey.toRawBytes())).toEqual(v.multisigPublicKeyHex);
		}
		expect(isSocialAccountPublicKey(account.publicKey)).toBe(true);
	});

	it('member order is part of the address', () => {
		const v = vectors.accounts[0];
		const swapped = MultiSigPublicKey.fromPublicKeys({
			threshold: 1,
			publicKeys: [
				{ publicKey: phrase.getPublicKey(), weight: 1 },
				{
					publicKey: toZkLoginPublicIdentifier(BigInt(v.addressSeed), v.iss, {
						legacyAddress: false,
					}),
					weight: 1,
				},
			],
		});
		expect(swapped.toMySoAddress()).not.toEqual(v.address);
		expect(isSocialAccountPublicKey(swapped)).toBe(false);
	});

	it('refuses a phrase member that is not ML-DSA-65', () => {
		const zk = toZkLoginPublicIdentifier(1n, TWITCH_ISS, { legacyAddress: false });
		expect(() =>
			createSocialAccount({ zkIdentity: { iss: TWITCH_ISS, addressSeed: 1n }, phrasePublicKey: zk }),
		).toThrow();
		expect(() =>
			createSocialAccount({
				zkIdentity: { iss: TWITCH_ISS, addressSeed: 1n },
				phrasePublicKey: new Ed25519Keypair().getPublicKey(),
			}),
		).toThrow('ML-DSA-65');
	});

	it('signs a personal message with the phrase member', async () => {
		const account = createSocialAccount({
			zkIdentity: vectors.accounts[0],
			phrasePublicKey: phrase.getPublicKey(),
		});
		const signer = new SocialAccountSigner({ account: account.publicKey, phrase });
		expect(signer.signingMember).toEqual('phrase');
		expect(signer.toMySoAddress()).toEqual(account.address);

		const message = new TextEncoder().encode('hello');
		const { signature } = await signer.signPersonalMessage(message);

		const verified = await verifyPersonalMessageSignature(message, signature);
		expect(verified.toMySoAddress()).toEqual(account.address);

		const parsed = parseMultiSigSignature(signature);
		expect(parsed.address).toEqual(account.address);
		expect(parsed.signers.map((s) => [s.index, s.scheme])).toEqual([[1, 'MLDSA65']]);

		expect(
			await verifyMultiSigPhraseMember({
				message,
				signature,
				address: account.address,
				intent: 'PersonalMessage',
			}),
		).toBe(true);
		expect(
			await verifyMultiSigPhraseMember({
				message,
				signature,
				address: phrase.toMySoAddress(),
				intent: 'PersonalMessage',
			}),
		).toBe(false);
		expect(
			await verifyMultiSigPhraseMember({
				message: new TextEncoder().encode('other'),
				signature,
				address: account.address,
				intent: 'PersonalMessage',
			}),
		).toBe(false);
	});

	it('signs with the zkLogin member when the phrase is not on the device', async () => {
		const { inputs, maxEpoch } = parseZkLoginSignature(fromBase64(TWITCH_ZKLOGIN_SIG).slice(1));
		const account = createSocialAccount({
			zkIdentity: { iss: TWITCH_ISS, addressSeed: TWITCH_SEED },
			phrasePublicKey: phrase.getPublicKey(),
		});
		const signer = new SocialAccountSigner({
			account: account.publicKey,
			zkLogin: { ephemeral: new Ed25519Keypair(), inputs, maxEpoch },
		});
		expect(signer.signingMember).toEqual('zkLogin');

		const message = new TextEncoder().encode('hello');
		const { signature } = await signer.signPersonalMessage(message);
		const parsed = parseMultiSigSignature(signature);
		expect(parsed.address).toEqual(account.address);
		expect(parsed.signers.map((s) => [s.index, s.scheme])).toEqual([[0, 'ZkLogin']]);

		// A zkLogin member can't be checked locally; clients send it to GraphQL verifySignature.
		expect(
			await verifyMultiSigPhraseMember({
				message,
				signature,
				address: account.address,
				intent: 'PersonalMessage',
			}),
		).toBe(false);
	});

	it('refuses a phrase key that is not a member', () => {
		const account = createSocialAccount({
			zkIdentity: vectors.accounts[0],
			phrasePublicKey: phrase.getPublicKey(),
		});
		expect(
			() => new SocialAccountSigner({ account: account.publicKey, phrase: MLDSA65Keypair.generate() }),
		).toThrow('Phrase key is not a member of this account');
	});

	it('never falls back to zkLogin when post-quantum authorization is required', async () => {
		const { inputs, maxEpoch } = parseZkLoginSignature(fromBase64(TWITCH_ZKLOGIN_SIG).slice(1));
		const account = createSocialAccount({
			zkIdentity: { iss: TWITCH_ISS, addressSeed: TWITCH_SEED },
			phrasePublicKey: phrase.getPublicKey(),
		});
		const zkLogin = { ephemeral: new Ed25519Keypair(), inputs, maxEpoch };
		const message = new TextEncoder().encode('hello');

		const locked = new SocialAccountSigner({ account: account.publicKey, zkLogin, requirePq: true });
		expect(locked.signingMember).toBeNull();
		await expect(locked.signPersonalMessage(message)).rejects.toThrow('unlock the account phrase key');

		const unlocked = new SocialAccountSigner({
			account: account.publicKey,
			phrase,
			zkLogin,
			requirePq: true,
		});
		expect(unlocked.signingMember).toEqual('phrase');
		const { signature } = await unlocked.signPersonalMessage(message);
		expect(parseMultiSigSignature(signature).signers.map((s) => s.scheme)).toEqual(['MLDSA65']);
	});

	it('isPqReady requires ML-DSA-65 weight to reach the threshold', () => {
		const mldsa = MLDSA65Keypair.generate().getPublicKey();
		const ed = new Ed25519Keypair().getPublicKey();
		const zk = toZkLoginPublicIdentifier(1n, TWITCH_ISS, { legacyAddress: false });
		const committee = (threshold: number, keys: PublicKey[] = [mldsa, ed]) =>
			MultiSigPublicKey.fromPublicKeys({
				threshold,
				publicKeys: keys.map((publicKey) => ({ publicKey, weight: 1 })),
			});

		expect(isPqReady(mldsa)).toBe(true);
		expect(isPqReady(ed)).toBe(false);
		// The social-account shape is ready; a 2-of-2 hybrid is not, though it has a PQ member.
		expect(isPqReady(committee(1, [zk, mldsa]))).toBe(true);
		expect(isPqReady(committee(1))).toBe(true);
		expect(isPqReady(committee(2))).toBe(false);
		expect(isPqReady(committee(1, [ed, zk]))).toBe(false);
	});

	it('addPostQuantumAlias refuses a committee that is not PQ-ready', () => {
		const aliasesObjectId = '0x' + '11'.repeat(32);
		const ed = new Ed25519Keypair().getPublicKey();
		expect(() => addPostQuantumAlias({ aliasesObjectId, postQuantumKey: ed })).toThrow(
			'not post-quantum ready',
		);
		const tx = addPostQuantumAlias({ aliasesObjectId, postQuantumKey: phrase.getPublicKey() });
		const [call] = tx.getData().commands;
		expect(call.MoveCall?.module).toEqual('address_alias');
		expect(call.MoveCall?.function).toEqual('add');
	});

	it('reads require_pq_authorization from the protocol config', async () => {
		const client = (flag?: boolean): ProtocolConfigReader => ({
			getProtocolConfig: async () => ({
				featureFlags:
					flag === undefined ? {} : ({ require_pq_authorization: flag } as Record<string, boolean>),
			}),
		});
		expect(await getRequirePqAuthorization(client(true))).toBe(true);
		expect(await getRequirePqAuthorization(client(false))).toBe(false);
		expect(await getRequirePqAuthorization(client())).toBe(false);
	});
});
