// Copyright (c) Mysten Labs, Inc.
// SPDX-License-Identifier: Apache-2.0

import { bcs, fromHex, toHex } from '@socialproof/bcs';
import { blake2b } from '@noble/hashes/blake2.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { ml_dsa65 } from '@noble/post-quantum/ml-dsa.js';
import { describe, expect, it } from 'vitest';

import { parseSerializedSignature } from '../../../src/cryptography/index.js';
import { messageWithIntent } from '../../../src/cryptography/intent.js';
import { decodeMySoPrivateKey } from '../../../src/cryptography/keypair.js';
import { mnemonicToSeed, mnemonicToSeedHex } from '../../../src/cryptography/mnemonics.js';
import {
	DEFAULT_MLDSA65_DERIVATION_PATH,
	MLDSA65_PUBLIC_KEY_SIZE,
	MLDSA65_SIGNATURE_SIZE,
	MLDSA65Keypair,
} from '../../../src/keypairs/mldsa65/index.js';
import { verifyPersonalMessageSignature } from '../../../src/verify/index.js';
import vector from './mldsa65-vectors.json' with { type: 'json' };

const SEED = new Uint8Array(32).fill(2);

// Test case generated against the MySo keytool for the seed above.
const MYSO_ADDRESS = '0xa44576e02f83a9e1bddac6fd742a77931d1689d9a61122eb3125dee425f6dd36';
const MYSO_PRIVATE_KEY = 'mysoprivkey1qupqyqszqgpqyqszqgpqyqszqgpqyqszqgpqyqszqgpqyqszqgpqytdc84a';

const DERIVATION_CASES = [
	[
		'act wing dilemma glory episode region allow mad tourist humble muffin oblige',
		'fb8623eb0edaf531b567ef6868433833fd0993eed5c1c1c8632cbc8f9d7c1e90',
		'mysoprivkey1qlacvgltpmd02vd4vlhks6zr8qel6zvnam2urswgvvkterua0s0fq9cheps',
		'0x29218c76dd035aaa96bb644c7b615dd4ccdf435e99d829b194cf871880f7fc64',
	],
	[
		'flag rebel cabbage captain minimum purpose long already valley horn enrich salt',
		'dca73490bad6b6811c368ca0f3b4570f8e64d6128aa63572c0e5739f648a9111',
		'mysoprivkey1qlw2wdyshtttdqgux6x2pua52u8cuexkz292vdtjcrjh88my32g3zpemq2c',
		'0x57a6a56605b8417db10c0b1c4a06a9429ad40c289a5d845d2b467a6f41a19efb',
	],
	[
		'area renew bar language pudding trial small host remind supreme cabbage era',
		'625ce6ff69f0cdb8ef1be101aecbd98af1182c4a0124a72e70d786fe08aa76d7',
		'mysoprivkey1qa39eehld8cvmw80r0ssrtktmx90zxpvfgqjffewwrtcdlsg4fmdwygs4d6',
		'0x16acebbcfde380c5783cd9d409e4b92c0f0fac52012414f3b1e92520b2bacd3b',
	],
];

describe('mldsa65-keypair', () => {
	it('new keypair', () => {
		const keypair = new MLDSA65Keypair();
		expect(keypair.getPublicKey().toRawBytes().length).toBe(MLDSA65_PUBLIC_KEY_SIZE);
		expect(keypair.getKeyScheme()).toBe('MLDSA65');
	});

	it('create keypair from secret key matches keytool', () => {
		const keypair = MLDSA65Keypair.fromSecretKey(SEED);
		expect(keypair.toMySoAddress()).toEqual(MYSO_ADDRESS);
		expect(keypair.getSecretKey()).toEqual(MYSO_PRIVATE_KEY);

		const parsed = decodeMySoPrivateKey(MYSO_PRIVATE_KEY);
		expect(parsed.scheme).toBe('MLDSA65');
		expect(parsed.secretKey).toEqual(SEED);

		const imported = MLDSA65Keypair.fromSecretKey(MYSO_PRIVATE_KEY);
		expect(imported.getPublicKey().equals(keypair.getPublicKey())).toBe(true);
		expect(MLDSA65Keypair.fromSeed(SEED).toMySoAddress()).toEqual(MYSO_ADDRESS);
	});

	it('creating keypair from invalid secret key throws error', () => {
		expect(() => MLDSA65Keypair.fromSecretKey(new Uint8Array(31))).toThrow(
			'Wrong secretKey size. Expected 32 bytes, got 31.',
		);
		expect(() =>
			MLDSA65Keypair.fromSecretKey(
				'mysoprivkey1qzse89atw7d3zum8ujep76d2cxmgduyuast0y9fu23xcl0mpafgkkg92vem',
			),
		).toThrow('Expected a MLDSA65 keypair, got ED25519');
	});

	it('exported secret key survives the caller wiping the import buffer', () => {
		const seed = new Uint8Array(32).fill(2);
		const keypair = MLDSA65Keypair.fromSecretKey(seed);
		seed.fill(0);

		expect(keypair.getSecretKey()).toEqual(MYSO_PRIVATE_KEY);
		expect(MLDSA65Keypair.fromSecretKey(keypair.getSecretKey()).toMySoAddress()).toEqual(
			MYSO_ADDRESS,
		);
	});

	it('signature of data is valid and hedged', async () => {
		const keypair = MLDSA65Keypair.fromSecretKey(SEED);
		const data = new TextEncoder().encode('hello world');
		const first = await keypair.sign(data);
		const second = await keypair.sign(data);

		expect(first.length).toBe(MLDSA65_SIGNATURE_SIZE);
		expect(first).not.toEqual(second);
		expect(await keypair.getPublicKey().verify(data, first)).toBe(true);
		expect(await keypair.getPublicKey().verify(data, second)).toBe(true);

		const tampered = first.slice();
		tampered[100] ^= 1;
		expect(await keypair.getPublicKey().verify(data, tampered)).toBe(false);
		expect(await keypair.getPublicKey().verify(new TextEncoder().encode('bye'), first)).toBe(false);
	});

	it('serialized signature carries the flag, signature and public key', async () => {
		const keypair = MLDSA65Keypair.fromSecretKey(SEED);
		const message = new TextEncoder().encode('hello');
		const { signature } = await keypair.signPersonalMessage(message);

		const parsed = parseSerializedSignature(signature);
		if (parsed.signatureScheme !== 'MLDSA65') {
			throw new Error(`expected an MLDSA65 signature, got ${parsed.signatureScheme}`);
		}
		expect(parsed.bytes[0]).toBe(0x07);
		expect(parsed.signature.length).toBe(MLDSA65_SIGNATURE_SIZE);
		expect(parsed.publicKey).toEqual(keypair.getPublicKey().toRawBytes());

		const recovered = await verifyPersonalMessageSignature(message, signature, {
			address: MYSO_ADDRESS,
		});
		expect(recovered.toMySoAddress()).toEqual(MYSO_ADDRESS);
	});

	it('verifies a signature produced by the Rust signer', async () => {
		const keypair = MLDSA65Keypair.fromSecretKey(fromHex(vector.seed));
		expect(keypair.toMySoAddress()).toEqual(vector.address);
		expect(keypair.getSecretKey()).toEqual(vector.mysoprivkey);

		const message = new TextEncoder().encode(vector.personalMessage);
		const parsed = parseSerializedSignature(vector.signature);
		if (parsed.signatureScheme !== 'MLDSA65') {
			throw new Error(`expected an MLDSA65 signature, got ${parsed.signatureScheme}`);
		}
		expect(parsed.publicKey).toEqual(keypair.getPublicKey().toRawBytes());
		expect(await keypair.getPublicKey().verifyPersonalMessage(message, vector.signature)).toBe(
			true,
		);
		const recovered = await verifyPersonalMessageSignature(message, vector.signature);
		expect(recovered.toMySoAddress()).toEqual(vector.address);
	});

	it('signs byte for byte like the Rust signer', () => {
		// Signing is hedged, so its output cannot be pinned. With zero randomness ML-DSA-65
		// signing is deterministic, and this pins noble's signing itself: MySo's Rust signer
		// (mysten-mldsa-native-rs 0.2.0) and OpenSSL 4.0 both produce this signature for the
		// seed and personal message of the vector, over the digest `signPersonalMessage` signs.
		const { publicKey, secretKey } = ml_dsa65.keygen(fromHex(vector.seed));
		expect(publicKey).toEqual(
			MLDSA65Keypair.fromSeed(fromHex(vector.seed)).getPublicKey().toRawBytes(),
		);

		const message = bcs
			.byteVector()
			.serialize(new TextEncoder().encode(vector.personalMessage))
			.toBytes();
		const digest = blake2b(messageWithIntent('PersonalMessage', message), { dkLen: 32 });
		const signature = ml_dsa65.sign(digest, secretKey, { extraEntropy: false });

		expect(toHex(sha256(signature))).toEqual(
			'f9f8849d8857736c32f1ce3da5b09a303209ab17517185114bbd97a65cd05efb',
		);
	});

	it('derives keypairs from mnemonics at the default path', () => {
		for (const [mnemonic, seedHex, mysoPrivateKey, address] of DERIVATION_CASES) {
			const keypair = MLDSA65Keypair.deriveKeypair(mnemonic);
			expect(keypair.toMySoAddress()).toEqual(address);
			expect(keypair.getSecretKey()).toEqual(mysoPrivateKey);
			expect(decodeMySoPrivateKey(mysoPrivateKey).secretKey).toEqual(fromHex(seedHex));

			const explicit = MLDSA65Keypair.deriveKeypair(mnemonic, DEFAULT_MLDSA65_DERIVATION_PATH);
			expect(explicit.toMySoAddress()).toEqual(address);

			const fromSeed = MLDSA65Keypair.deriveKeypairFromSeed(mnemonicToSeed(mnemonic));
			expect(fromSeed.toMySoAddress()).toEqual(address);
			expect(
				MLDSA65Keypair.deriveKeypairFromSeed(mnemonicToSeedHex(mnemonic)).toMySoAddress(),
			).toEqual(address);
		}
	});

	it('rejects derivation paths for other schemes or with unhardened levels', () => {
		const mnemonic = DERIVATION_CASES[0][0];
		expect(() => MLDSA65Keypair.deriveKeypair(mnemonic, "m/44'/6976'/0'/0'/0'")).toThrow(
			'Invalid derivation path',
		);
		expect(() => MLDSA65Keypair.deriveKeypair(mnemonic, "m/94'/6976'/0'/0/0")).toThrow(
			'Invalid derivation path',
		);
		expect(() => MLDSA65Keypair.deriveKeypair('aaa')).toThrow('Invalid mnemonic');
		for (const index of ["2147483653'", "4294967301'", "05'"]) {
			expect(() => MLDSA65Keypair.deriveKeypair(mnemonic, `m/94'/6976'/${index}/0'/0'`)).toThrow(
				'Invalid derivation path',
			);
		}

		// Sibling accounts differ.
		expect(
			MLDSA65Keypair.deriveKeypair(mnemonic, "m/94'/6976'/1'/0'/0'").toMySoAddress(),
		).not.toEqual(DERIVATION_CASES[0][3]);
	});
});
