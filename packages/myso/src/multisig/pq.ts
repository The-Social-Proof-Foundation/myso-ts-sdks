// Copyright (c) The Social Proof Foundation, LLC.
// SPDX-License-Identifier: Apache-2.0

import type { PublicKey } from '../cryptography/publickey.js';
import { SIGNATURE_SCHEME_TO_FLAG } from '../cryptography/signature-scheme.js';
import { Transaction } from '../transactions/Transaction.js';
import { normalizeMySoAddress } from '../utils/myso-types.js';
import { MultiSigPublicKey } from './publickey.js';

/** Shared object that owns every address's `AddressAliases` (`myso::address_alias`). */
export const MYSO_ADDRESS_ALIAS_STATE_OBJECT_ID = normalizeMySoAddress('0xa');

const MLDSA65_FLAG = SIGNATURE_SCHEME_TO_FLAG.MLDSA65;

/**
 * Whether `publicKey` can still authorize after the network enables post-quantum-only
 * authorization (`require_pq_authorization`).
 *
 * - A standalone key must be ML-DSA-65.
 * - A multisig committee needs enough ML-DSA-65 weight on its own to reach the threshold:
 *   `{ML-DSA w1, Ed25519 w1}` with threshold 2 is not ready even though it has a PQ member,
 *   while the social account `{zkLogin w1, ML-DSA w1}` with threshold 1 is.
 *
 * An address is ready when its own key or any of its address aliases is ready.
 */
export function isPqReady(publicKey: PublicKey): boolean {
	if (publicKey instanceof MultiSigPublicKey) {
		const pqWeight = publicKey
			.getPublicKeys()
			.filter(({ publicKey: member }) => member.flag() === MLDSA65_FLAG)
			.reduce((sum, { weight }) => sum + weight, 0);
		return pqWeight >= publicKey.getThreshold();
	}
	return publicKey.flag() === MLDSA65_FLAG;
}

/** Any client that can read the protocol config (for example the JSON-RPC client). */
export interface ProtocolConfigReader {
	getProtocolConfig(input?: {
		version?: string | null;
	}): Promise<{ featureFlags: Record<string, boolean> }>;
}

/**
 * Whether the network requires post-quantum-only authorization. Clients use it to stop falling
 * back to classical members (for example the zkLogin member of a social account). Read it once
 * per epoch; it only changes at an epoch boundary.
 */
export async function getRequirePqAuthorization(client: ProtocolConfigReader): Promise<boolean> {
	const config = await client.getProtocolConfig();
	return config.featureFlags['require_pq_authorization'] === true;
}

/**
 * Add a post-quantum key or committee as an address alias of the sender, so the same address
 * keeps authorizing (by that alias) after post-quantum-only authorization is enabled.
 *
 * `aliasesObjectId` is the sender's `AddressAliases` object, created once by
 * `myso::address_alias::enable` (see {@link enableAddressAliases}). Throws when
 * `postQuantumKey` is not PQ-ready, so an address can't be "upgraded" to a committee that would
 * still be locked out.
 */
export function addPostQuantumAlias({
	transaction = new Transaction(),
	aliasesObjectId,
	postQuantumKey,
}: {
	transaction?: Transaction;
	aliasesObjectId: string;
	postQuantumKey: PublicKey;
}): Transaction {
	if (!isPqReady(postQuantumKey)) {
		throw new Error(
			'Alias key is not post-quantum ready: it must be ML-DSA-65, or a multisig whose ML-DSA-65 weight meets its threshold',
		);
	}
	transaction.moveCall({
		target: '0x2::address_alias::add',
		arguments: [
			transaction.object(aliasesObjectId),
			transaction.pure.address(postQuantumKey.toMySoAddress()),
		],
	});
	return transaction;
}

/** Create the sender's `AddressAliases` object (once per address) so aliases can be added. */
export function enableAddressAliases(transaction: Transaction = new Transaction()): Transaction {
	transaction.moveCall({
		target: '0x2::address_alias::enable',
		arguments: [transaction.object(MYSO_ADDRESS_ALIAS_STATE_OBJECT_ID)],
	});
	return transaction;
}
