// Copyright (c) Mysten Labs, Inc.
// Copyright (c) The Social Proof Foundation, LLC.
// SPDX-License-Identifier: Apache-2.0
//
// Static checks against source text. Not executed as part of the alignment change.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel: string) => readFileSync(join(root, rel), 'utf8');

const deletedMoveFunctions = [
	'burn_myso',
	'mint_referral',
	'update_referral_multiplier',
	'update_orderbook_referral_multiplier',
	'update_pool_referral_multiplier',
	'claim_referral_rewards',
	'claim_pool_referral_rewards',
	'get_referral_balances',
	'get_pool_referral_balances',
	'pool_referral_multiplier',
	'get_quantity_out_input_fee',
	'get_quote_quantity_out_input_fee',
	'get_base_quantity_out_input_fee',
	'set_referral',
	'set_balance_manager_referral',
	'unset_referral',
	'unset_balance_manager_referral',
	'get_referral_id',
	'get_balance_manager_referral_id',
	'balance_manager_referral_owner',
	'balance_manager_referral_pool_id',
	'referral_max_multiplier',
	'referral_multiplier',
	'referral_df_key',
];

describe('orderbook SDK matches current contracts', () => {
	const poolBindings = read('src/contracts/orderbook/pool.ts');
	const tx = read('src/transactions/orderbook.ts');
	const balanceManager = read('src/contracts/orderbook/balance_manager.ts');
	const constants = read('src/contracts/orderbook/constants.ts');
	const history = read('src/contracts/orderbook/history.ts');
	const balances = read('src/contracts/orderbook/balances.ts');
	const fill = read('src/contracts/orderbook/fill.ts');
	const orderInfo = read('src/contracts/orderbook/order_info.ts');

	it('places payWithMySo before the injected clock on every swap', () => {
		for (const fn of [
			'swap_exact_base_for_quote',
			'swap_exact_quote_for_base',
			'swap_exact_quantity',
			'swap_exact_base_for_quote_with_manager',
			'swap_exact_quote_for_base_with_manager',
			'swap_exact_quantity_with_manager',
		]) {
			const block = poolBindings.slice(
				Math.max(0, poolBindings.indexOf(`function: '${fn}'`) - 800),
				poolBindings.indexOf(`function: '${fn}'`) + 80,
			);
			expect(block).toContain("'bool'");
			expect(block.indexOf("'bool'")).toBeLessThan(block.indexOf("'0x2::clock::Clock'"));
		}
		expect(tx).toContain('tx.pure.bool(payWithMySo)');
		expect(tx).not.toContain("getCoin('MYUSD')");
		expect(tx).toContain("getCoin('MYSO')");
		expect(tx).toContain('POOL_CREATION_FEE_MYSO');
	});

	it('passes the balance manager after the clock on quote views', () => {
		const quantity = poolBindings.slice(
			Math.max(0, poolBindings.indexOf("function: 'get_quantity_out'") - 800),
			poolBindings.indexOf("function: 'get_quantity_out'") + 40,
		);
		expect(quantity).toContain("'0x2::clock::Clock', null");
		expect(quantity).toContain("'balanceManager'");
		const quoteIn = poolBindings.slice(
			Math.max(0, poolBindings.indexOf("function: 'get_quote_quantity_in'") - 800),
			poolBindings.indexOf("function: 'get_quote_quantity_in'") + 40,
		);
		expect(quoteIn).toContain("'0x2::clock::Clock', null");
	});

	it('serializes fee layouts in Move field order', () => {
		expect(balances).toContain('myso: bcs.u64()');
		expect(balances).not.toContain('myusd:');
		expect(history).not.toContain('unrebated_fees');
		expect(history).not.toContain('balance_to_burn');
		expect(fill).toContain('taker_fee_is_myso: bcs.bool()');
		expect(fill).toContain('taker_fee_asset: bcs.u8()');
		expect(fill).toContain('maker_fee_asset: bcs.u8()');
		expect(orderInfo).toContain('fee_is_myso: bcs.bool()');
		expect(poolBindings).toContain('pay_with_myso: bcs.bool()');
		expect(poolBindings).toContain('myso_required: bcs.u64()');
	});

	it('drops every deleted trading-referral and burn binding', () => {
		const surface = [poolBindings, balanceManager, constants, tx, read('src/client.ts')].join('\n');
		for (const name of deletedMoveFunctions) {
			expect(surface).not.toContain(`function: '${name}'`);
			expect(surface).not.toContain(`::pool::${name}`);
			expect(surface).not.toContain(`::balance_manager::${name}`);
			expect(surface).not.toContain(`::constants::${name}`);
		}
	});

	it('passes the Social FeeRecipient as the second argument of every fee-charging call', () => {
		const feeCalls = [
			'place_limit_order',
			'place_market_order',
			'swap_exact_base_for_quote',
			'swap_exact_quote_for_base',
			'swap_exact_quantity',
			'swap_exact_base_for_quote_with_manager',
			'swap_exact_quote_for_base_with_manager',
			'swap_exact_quantity_with_manager',
			'create_permissionless_pool',
			'create_pool_admin',
		];
		const admin = read('src/transactions/orderbookAdmin.ts');
		for (const fn of feeCalls) {
			const at = poolBindings.indexOf(`function: '${fn}'`);
			const names = poolBindings.slice(poolBindings.lastIndexOf('parameterNames', at), at);
			expect(names).toMatch(/\[\s*'\w+',\s*'feeRoute'/);

			const source = fn === 'create_pool_admin' ? admin : tx;
			const call = source.indexOf(`::pool::${fn}\``);
			expect(call).toBeGreaterThan(-1);
			const open = source.indexOf('arguments: [', call) + 'arguments: ['.length;
			const args = source
				.slice(open, source.indexOf(']', open))
				.replace(/\/\/[^\n]*/g, '')
				.split(',')
				.map((a) => a.trim())
				.filter(Boolean);
			expect(args[1]).toBe('this.#config.feeRecipient(tx)');
		}
		const config = read('src/utils/config.ts');
		expect(config).toContain('::profile::orderbook_fee_recipient');
		expect(config).toContain('ECOSYSTEM_TREASURY_ID');
	});

	it('settles fees on-chain with no registry treasury or sync calls', () => {
		expect(tx).toContain('::pool::finalize_maker_rebates');
		expect(tx).not.toContain('accrue_unrebated_fees');
		expect(tx).not.toContain('forward_received_coin');
		expect(poolBindings).toContain("function: 'finalize_maker_rebates'");
		expect(poolBindings).not.toContain("function: 'accrue_unrebated_fees'");
		expect(poolBindings).toContain("'maxMakers'");
		const registry = read('src/contracts/orderbook/registry.ts');
		const admin = read('src/transactions/orderbookAdmin.ts');
		for (const removed of [
			'withdraw_accrued',
			'set_treasury_address',
			'forward_accrued_to_ecosystem',
			'sync_orderbook_creation_fee_recipient',
		]) {
			expect([tx, registry, admin].join('\n')).not.toContain(removed);
		}
		expect(poolBindings).toContain("function: 'quote_swap'");
		expect(read('src/contracts/orderbook/order.ts')).toContain("function: 'fee_is_myso'");
		expect(read('src/contracts/orderbook/order.ts')).not.toContain("function: 'fee_is_deep'");
		expect(read('src/client.ts')).toContain('async quoteSwap(');
		expect(read('src/client.ts')).toContain('TradeQuote.parse');
	});
});
