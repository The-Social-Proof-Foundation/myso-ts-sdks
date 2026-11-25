// Copyright (c) Mysten Labs, Inc.
// Copyright (c) The Social Proof Foundation, LLC.
// SPDX-License-Identifier: Apache-2.0
//
// Trading-pool referrals were removed from the published orderbook package.
// This example only covers excluded-margin supply referrals.

import { execSync } from 'child_process';
import { MySoGrpcClient } from '@socialproof/myso/grpc';
import { Transaction } from '@socialproof/myso/transactions';

import { orderbook } from '../src/index.js';

const MYSO = process.env.MYSO_BINARY ?? `myso`;

export const getActiveAddress = () => {
	return execSync(`${MYSO} client active-address`, { encoding: 'utf8' }).trim();
};

const GRPC_URLS = {
	mainnet: 'https://fullnode.mainnet.mysocial.network:443',
	testnet: 'https://fullnode.testnet.mysocial.network:443',
} as const;

(async () => {
	const network = 'testnet';
	const marginAdminCap = '0x42a2e769541d272e624c54fff72b878fb0be670776c2b34ef07be5308480650e';
	const marginMaintainerCap = '0xc4bc2b7a2b1f317b8a664294c5cc8501520289c3a6e9b9cc04eef668415b59bf';

	const client = new MySoGrpcClient({ network, baseUrl: GRPC_URLS[network] }).$extend(
		orderbook({
			address: getActiveAddress(),
			marginAdminCap,
			marginMaintainerCap,
		}),
	);

	const tx = new Transaction();
	client.orderbook.marginPool.mintSupplyReferral('MYSO')(tx);
	const mysoSupplyReferral = '0xaed597fe1a05b9838b198a3dfa2cdd191b6fa7b319f4c3fc676c7b7348cec194';
	const referralFees = client.orderbook.marginPool.withdrawReferralFees('MYSO', mysoSupplyReferral)(
		tx,
	);
	tx.transferObjects([referralFees], getActiveAddress());
})();
