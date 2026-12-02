/**************************************************************
 * THIS FILE IS GENERATED AND SHOULD NOT BE MANUALLY MODIFIED *
 **************************************************************/

/** `Fill` struct represents the results of a match between two orders. */

import { MoveStruct, normalizeMoveArguments, type RawTransactionArgument } from '../utils/index.js';
import { bcs } from '@socialproof/myso/bcs';
import { type Transaction } from '@socialproof/myso/transactions';
import * as myso_price from './myso_price.js';
const $moduleName = '@orderbook/core::fill';
export const Fill = new MoveStruct({
	name: `${$moduleName}::Fill`,
	fields: {
		maker_order_id: bcs.u128(),
		maker_client_order_id: bcs.u64(),
		execution_price: bcs.u64(),
		balance_manager_id: bcs.Address,
		expired: bcs.bool(),
		completed: bcs.bool(),
		original_maker_quantity: bcs.u64(),
		base_quantity: bcs.u64(),
		quote_quantity: bcs.u64(),
		taker_is_bid: bcs.bool(),
		maker_epoch: bcs.u64(),
		maker_myso_price: myso_price.OrderMySoPrice,
		taker_fee: bcs.u64(),
		taker_fee_is_myso: bcs.bool(),
		taker_fee_asset: bcs.u8(),
		maker_rebate: bcs.u64(),
		maker_fee: bcs.u64(),
		maker_fee_is_myso: bcs.bool(),
		maker_fee_asset: bcs.u8(),
	},
});
export interface MakerOrderIdArguments {
	self: RawTransactionArgument<string>;
}
export interface MakerOrderIdOptions {
	package?: string;
	arguments: MakerOrderIdArguments | [self: RawTransactionArgument<string>];
}
export function makerOrderId(options: MakerOrderIdOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'maker_order_id',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface MakerClientOrderIdArguments {
	self: RawTransactionArgument<string>;
}
export interface MakerClientOrderIdOptions {
	package?: string;
	arguments: MakerClientOrderIdArguments | [self: RawTransactionArgument<string>];
}
export function makerClientOrderId(options: MakerClientOrderIdOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'maker_client_order_id',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface ExecutionPriceArguments {
	self: RawTransactionArgument<string>;
}
export interface ExecutionPriceOptions {
	package?: string;
	arguments: ExecutionPriceArguments | [self: RawTransactionArgument<string>];
}
export function executionPrice(options: ExecutionPriceOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'execution_price',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface BalanceManagerIdArguments {
	self: RawTransactionArgument<string>;
}
export interface BalanceManagerIdOptions {
	package?: string;
	arguments: BalanceManagerIdArguments | [self: RawTransactionArgument<string>];
}
export function balanceManagerId(options: BalanceManagerIdOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'balance_manager_id',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface ExpiredArguments {
	self: RawTransactionArgument<string>;
}
export interface ExpiredOptions {
	package?: string;
	arguments: ExpiredArguments | [self: RawTransactionArgument<string>];
}
export function expired(options: ExpiredOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'expired',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface CompletedArguments {
	self: RawTransactionArgument<string>;
}
export interface CompletedOptions {
	package?: string;
	arguments: CompletedArguments | [self: RawTransactionArgument<string>];
}
export function completed(options: CompletedOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'completed',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface OriginalMakerQuantityArguments {
	self: RawTransactionArgument<string>;
}
export interface OriginalMakerQuantityOptions {
	package?: string;
	arguments: OriginalMakerQuantityArguments | [self: RawTransactionArgument<string>];
}
export function originalMakerQuantity(options: OriginalMakerQuantityOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'original_maker_quantity',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface BaseQuantityArguments {
	self: RawTransactionArgument<string>;
}
export interface BaseQuantityOptions {
	package?: string;
	arguments: BaseQuantityArguments | [self: RawTransactionArgument<string>];
}
export function baseQuantity(options: BaseQuantityOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'base_quantity',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface TakerIsBidArguments {
	self: RawTransactionArgument<string>;
}
export interface TakerIsBidOptions {
	package?: string;
	arguments: TakerIsBidArguments | [self: RawTransactionArgument<string>];
}
export function takerIsBid(options: TakerIsBidOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'taker_is_bid',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface QuoteQuantityArguments {
	self: RawTransactionArgument<string>;
}
export interface QuoteQuantityOptions {
	package?: string;
	arguments: QuoteQuantityArguments | [self: RawTransactionArgument<string>];
}
export function quoteQuantity(options: QuoteQuantityOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'quote_quantity',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface MakerEpochArguments {
	self: RawTransactionArgument<string>;
}
export interface MakerEpochOptions {
	package?: string;
	arguments: MakerEpochArguments | [self: RawTransactionArgument<string>];
}
export function makerEpoch(options: MakerEpochOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'maker_epoch',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface MakerMysoPriceArguments {
	self: RawTransactionArgument<string>;
}
export interface MakerMysoPriceOptions {
	package?: string;
	arguments: MakerMysoPriceArguments | [self: RawTransactionArgument<string>];
}
export function makerMysoPrice(options: MakerMysoPriceOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'maker_myso_price',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface TakerFeeArguments {
	self: RawTransactionArgument<string>;
}
export interface TakerFeeOptions {
	package?: string;
	arguments: TakerFeeArguments | [self: RawTransactionArgument<string>];
}
export function takerFee(options: TakerFeeOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'taker_fee',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface TakerFeeIsMysoArguments {
	self: RawTransactionArgument<string>;
}
export interface TakerFeeIsMysoOptions {
	package?: string;
	arguments: TakerFeeIsMysoArguments | [self: RawTransactionArgument<string>];
}
export function takerFeeIsMyso(options: TakerFeeIsMysoOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'taker_fee_is_myso',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface MakerRebateArguments {
	self: RawTransactionArgument<string>;
}
export interface MakerRebateOptions {
	package?: string;
	arguments: MakerRebateArguments | [self: RawTransactionArgument<string>];
}
export function makerRebate(options: MakerRebateOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'maker_rebate',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface MakerFeeArguments {
	self: RawTransactionArgument<string>;
}
export interface MakerFeeOptions {
	package?: string;
	arguments: MakerFeeArguments | [self: RawTransactionArgument<string>];
}
export function makerFee(options: MakerFeeOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'maker_fee',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface MakerFeeIsMysoArguments {
	self: RawTransactionArgument<string>;
}
export interface MakerFeeIsMysoOptions {
	package?: string;
	arguments: MakerFeeIsMysoArguments | [self: RawTransactionArgument<string>];
}
export function makerFeeIsMyso(options: MakerFeeIsMysoOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'maker_fee_is_myso',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface TakerFeeAssetArguments {
	self: RawTransactionArgument<string>;
}
export interface TakerFeeAssetOptions {
	package?: string;
	arguments: TakerFeeAssetArguments | [self: RawTransactionArgument<string>];
}
export function takerFeeAsset(options: TakerFeeAssetOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'taker_fee_asset',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface MakerFeeAssetArguments {
	self: RawTransactionArgument<string>;
}
export interface MakerFeeAssetOptions {
	package?: string;
	arguments: MakerFeeAssetArguments | [self: RawTransactionArgument<string>];
}
export function makerFeeAsset(options: MakerFeeAssetOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'fill',
			function: 'maker_fee_asset',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
