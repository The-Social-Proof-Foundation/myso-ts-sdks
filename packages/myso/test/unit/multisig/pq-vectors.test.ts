// Copyright (c) The Social Proof Foundation, LLC.
// SPDX-License-Identifier: Apache-2.0

// Cross-implementation checks on the shared vectors (myso-keys pq-social-account-vectors.json,
// also tested by myso-swift-kit, the salt service, the relayer and mls). Every derived key must
// match, and every signature verifies here whichever implementation produced it.

import { fromBase64, fromHex, toHex } from '@socialproof/bcs';
import { describe, expect, it } from 'vitest';

import { decodeMySoPrivateKey } from '../../../src/cryptography/keypair.js';
import { Ed25519Keypair } from '../../../src/keypairs/ed25519/index.js';
import { MLDSA65Keypair, MLDSA65PublicKey } from '../../../src/keypairs/mldsa65/index.js';
import { verifyTransactionSignature } from '../../../src/verify/index.js';
import vectors from './social-account-vectors.json' with { type: 'json' };

const PRODUCERS = ['rust', 'ts', 'swift'];

describe('shared post-quantum vectors', () => {
	it('derives every ML-DSA-65 key and the Ed25519 privateKeysSeed', () => {
		expect(vectors.mnemonics.length).toBeGreaterThanOrEqual(3);
		for (const entry of vectors.mnemonics) {
			for (const key of entry.mldsa65) {
				const kp = MLDSA65Keypair.deriveKeypair(entry.mnemonic, key.path);
				expect(toHex(decodeMySoPrivateKey(kp.getSecretKey()).secretKey), key.path).toEqual(key.seedHex);
				expect(toHex(kp.getPublicKey().toRawBytes()), key.path).toEqual(key.publicKeyHex);
				expect(kp.toMySoAddress(), key.path).toEqual(key.address);
			}
			const ed = Ed25519Keypair.deriveKeypair(entry.mnemonic, entry.privateKeysSeed.path);
			expect(toHex(decodeMySoPrivateKey(ed.getSecretKey()).secretKey)).toEqual(
				entry.privateKeysSeed.privateKeyHex,
			);
			expect(toHex(ed.getPublicKey().toRawBytes())).toEqual(entry.privateKeysSeed.publicKeyHex);
			expect(ed.toMySoAddress()).toEqual(entry.privateKeysSeed.address);
		}
	});

	it('verifies every raw ML-DSA-65 message signature', async () => {
		for (const entry of vectors.messageSignatures) {
			expect(PRODUCERS).toContain(entry.producer);
			const key = new MLDSA65PublicKey(fromHex(entry.publicKeyHex));
			const message = fromHex(entry.messageHex);
			const signature = fromHex(entry.signatureHex);
			expect(await key.verify(message, signature), entry.producer).toBe(true);
			const tampered = message.slice();
			tampered[0] ^= 1;
			expect(await key.verify(tampered, signature), entry.producer).toBe(false);
		}
	});

	it('verifies every social-account transaction signature', async () => {
		for (const entry of vectors.transactionSignatures) {
			expect(PRODUCERS).toContain(entry.producer);
			expect(entry.sender).toEqual(vectors.accounts[entry.account].address);
			const bytes = fromBase64(entry.transactionDataBase64);
			const publicKey = await verifyTransactionSignature(bytes, entry.signatureBase64, {
				address: entry.sender,
			});
			expect(publicKey.toMySoAddress(), entry.producer).toEqual(entry.sender);
			const tampered = bytes.slice();
			tampered[tampered.length - 1] ^= 1;
			await expect(
				verifyTransactionSignature(tampered, entry.signatureBase64, { address: entry.sender }),
				entry.producer,
			).rejects.toThrow();
		}
	});
});
