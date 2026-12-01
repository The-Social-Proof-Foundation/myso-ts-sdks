/**************************************************************
 * THIS FILE IS GENERATED AND SHOULD NOT BE MANUALLY MODIFIED *
 **************************************************************/

/** Public-facing interface for the package. */

import { MoveStruct, normalizeMoveArguments, type RawTransactionArgument } from '../utils/index.js';
import { bcs } from '@socialproof/myso/bcs';
import { type Transaction } from '@socialproof/myso/transactions';
import * as versioned from './deps/myso/versioned.js';
import * as vec_set from './deps/myso/vec_set.js';
import * as book from './book.js';
import * as state from './state.js';
import * as vault from './vault.js';
import * as myso_price from './myso_price.js';
import * as type_name from './deps/std/type_name.js';
const $moduleName = '@orderbook/core::pool';
export const Pool = new MoveStruct({
	name: `${$moduleName}::Pool<phantom BaseAsset, phantom QuoteAsset>`,
	fields: {
		id: bcs.Address,
		inner: versioned.Versioned,
	},
});
export const PoolInner = new MoveStruct({
	name: `${$moduleName}::PoolInner<phantom BaseAsset, phantom QuoteAsset>`,
	fields: {
		allowed_versions: vec_set.VecSet(bcs.u64()),
		pool_id: bcs.Address,
		book: book.Book,
		state: state.State,
		vault: vault.Vault,
		myso_price: myso_price.MySoPrice,
		registered_pool: bcs.bool(),
		/** Bound Social treasury identity; the payout wallet is resolved per transaction. */
		ecosystem_treasury: bcs.Address,
	},
});
export const PoolCreated = new MoveStruct({
	name: `${$moduleName}::PoolCreated<phantom BaseAsset, phantom QuoteAsset>`,
	fields: {
		pool_id: bcs.Address,
		taker_fee: bcs.u64(),
		maker_fee: bcs.u64(),
		tick_size: bcs.u64(),
		lot_size: bcs.u64(),
		min_size: bcs.u64(),
		whitelisted_pool: bcs.bool(),
		treasury_address: bcs.Address,
	},
});
export const BookParamsUpdated = new MoveStruct({
	name: `${$moduleName}::BookParamsUpdated<phantom BaseAsset, phantom QuoteAsset>`,
	fields: {
		pool_id: bcs.Address,
		tick_size: bcs.u64(),
		lot_size: bcs.u64(),
		min_size: bcs.u64(),
		timestamp: bcs.u64(),
	},
});
export const UnrebatedFeesAccrued = new MoveStruct({
	name: `${$moduleName}::UnrebatedFeesAccrued`,
	fields: {
		pool_id: bcs.Address,
		recipient: bcs.Address,
		base_type: type_name.TypeName,
		quote_type: type_name.TypeName,
		base_amount: bcs.u64(),
		quote_amount: bcs.u64(),
		myso_amount: bcs.u64(),
	},
});
export const TradeQuote = new MoveStruct({
	name: `${$moduleName}::TradeQuote`,
	fields: {
		pay_with_myso: bcs.bool(),
		fee_asset: bcs.u8(),
		fee_amount: bcs.u64(),
		gross_base_out: bcs.u64(),
		net_base_out: bcs.u64(),
		gross_quote_out: bcs.u64(),
		net_quote_out: bcs.u64(),
		myso_required: bcs.u64(),
	},
});
export interface CreatePermissionlessPoolArguments {
	registry: RawTransactionArgument<string>;
	feeRoute: RawTransactionArgument<string>;
	tickSize: RawTransactionArgument<number | bigint>;
	lotSize: RawTransactionArgument<number | bigint>;
	minSize: RawTransactionArgument<number | bigint>;
	creationFee: RawTransactionArgument<string>;
}
export interface CreatePermissionlessPoolOptions {
	package?: string;
	arguments:
		| CreatePermissionlessPoolArguments
		| [
				registry: RawTransactionArgument<string>,
				feeRoute: RawTransactionArgument<string>,
				tickSize: RawTransactionArgument<number | bigint>,
				lotSize: RawTransactionArgument<number | bigint>,
				minSize: RawTransactionArgument<number | bigint>,
				creationFee: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Create a new pool. The pool is registered in the registry. Checks are performed
 * to ensure the tick size, lot size, and min size are valid. The creation fee is
 * transferred to the ecosystem treasury. Returns the id of the pool created
 */
export function createPermissionlessPool(options: CreatePermissionlessPoolOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, 'u64', 'u64', 'u64', null] satisfies (string | null)[];
	const parameterNames = ['registry', 'feeRoute', 'tickSize', 'lotSize', 'minSize', 'creationFee'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'create_permissionless_pool',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface PlaceLimitOrderArguments {
	self: RawTransactionArgument<string>;
	feeRoute: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
	clientOrderId: RawTransactionArgument<number | bigint>;
	orderType: RawTransactionArgument<number>;
	selfMatchingOption: RawTransactionArgument<number>;
	price: RawTransactionArgument<number | bigint>;
	quantity: RawTransactionArgument<number | bigint>;
	isBid: RawTransactionArgument<boolean>;
	payWithMyso: RawTransactionArgument<boolean>;
	expireTimestamp: RawTransactionArgument<number | bigint>;
}
export interface PlaceLimitOrderOptions {
	package?: string;
	arguments:
		| PlaceLimitOrderArguments
		| [
				self: RawTransactionArgument<string>,
				feeRoute: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
				clientOrderId: RawTransactionArgument<number | bigint>,
				orderType: RawTransactionArgument<number>,
				selfMatchingOption: RawTransactionArgument<number>,
				price: RawTransactionArgument<number | bigint>,
				quantity: RawTransactionArgument<number | bigint>,
				isBid: RawTransactionArgument<boolean>,
				payWithMyso: RawTransactionArgument<boolean>,
				expireTimestamp: RawTransactionArgument<number | bigint>,
		  ];
	typeArguments: [string, string];
}
/**
 * Place a limit order. Quantity is in base asset terms. `pay_with_myso` selects
 * native MYSO or the asset the order receives.
 */
export function placeLimitOrder(options: PlaceLimitOrderOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [
		null,
		null,
		null,
		null,
		'u64',
		'u8',
		'u8',
		'u64',
		'u64',
		'bool',
		'bool',
		'u64',
		'0x2::clock::Clock',
	] satisfies (string | null)[];
	const parameterNames = [
		'self',
		'feeRoute',
		'balanceManager',
		'tradeProof',
		'clientOrderId',
		'orderType',
		'selfMatchingOption',
		'price',
		'quantity',
		'isBid',
		'payWithMyso',
		'expireTimestamp',
	];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'place_limit_order',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface PlaceMarketOrderArguments {
	self: RawTransactionArgument<string>;
	feeRoute: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
	clientOrderId: RawTransactionArgument<number | bigint>;
	selfMatchingOption: RawTransactionArgument<number>;
	quantity: RawTransactionArgument<number | bigint>;
	isBid: RawTransactionArgument<boolean>;
	payWithMyso: RawTransactionArgument<boolean>;
}
export interface PlaceMarketOrderOptions {
	package?: string;
	arguments:
		| PlaceMarketOrderArguments
		| [
				self: RawTransactionArgument<string>,
				feeRoute: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
				clientOrderId: RawTransactionArgument<number | bigint>,
				selfMatchingOption: RawTransactionArgument<number>,
				quantity: RawTransactionArgument<number | bigint>,
				isBid: RawTransactionArgument<boolean>,
				payWithMyso: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/**
 * Place a market order. Quantity is in base asset terms. Calls place_limit_order
 * with a price of MAX_PRICE for bids and MIN_PRICE for asks. Any quantity not
 * filled is cancelled.
 */
export function placeMarketOrder(options: PlaceMarketOrderOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [
		null,
		null,
		null,
		null,
		'u64',
		'u8',
		'u64',
		'bool',
		'bool',
		'0x2::clock::Clock',
	] satisfies (string | null)[];
	const parameterNames = [
		'self',
		'feeRoute',
		'balanceManager',
		'tradeProof',
		'clientOrderId',
		'selfMatchingOption',
		'quantity',
		'isBid',
		'payWithMyso',
	];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'place_market_order',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface SwapExactBaseForQuoteArguments {
	self: RawTransactionArgument<string>;
	feeRoute: RawTransactionArgument<string>;
	baseIn: RawTransactionArgument<string>;
	mysoIn: RawTransactionArgument<string>;
	minQuoteOut: RawTransactionArgument<number | bigint>;
	payWithMyso: RawTransactionArgument<boolean>;
}
export interface SwapExactBaseForQuoteOptions {
	package?: string;
	arguments:
		| SwapExactBaseForQuoteArguments
		| [
				self: RawTransactionArgument<string>,
				feeRoute: RawTransactionArgument<string>,
				baseIn: RawTransactionArgument<string>,
				mysoIn: RawTransactionArgument<string>,
				minQuoteOut: RawTransactionArgument<number | bigint>,
				payWithMyso: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/**
 * Swap exact base quantity without needing a `balance_manager`. MYSO quantity can
 * be overestimated. Returns three `Coin` objects: base, quote, and myso. Some base
 * quantity may be left over, if the input quantity is not divisible by lot size.
 */
export function swapExactBaseForQuote(options: SwapExactBaseForQuoteOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null, null, 'u64', 'bool', '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'feeRoute', 'baseIn', 'mysoIn', 'minQuoteOut', 'payWithMyso'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'swap_exact_base_for_quote',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface SwapExactBaseForQuoteWithManagerArguments {
	self: RawTransactionArgument<string>;
	feeRoute: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeCap: RawTransactionArgument<string>;
	depositCap: RawTransactionArgument<string>;
	withdrawCap: RawTransactionArgument<string>;
	baseIn: RawTransactionArgument<string>;
	minQuoteOut: RawTransactionArgument<number | bigint>;
	payWithMyso: RawTransactionArgument<boolean>;
}
export interface SwapExactBaseForQuoteWithManagerOptions {
	package?: string;
	arguments:
		| SwapExactBaseForQuoteWithManagerArguments
		| [
				self: RawTransactionArgument<string>,
				feeRoute: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeCap: RawTransactionArgument<string>,
				depositCap: RawTransactionArgument<string>,
				withdrawCap: RawTransactionArgument<string>,
				baseIn: RawTransactionArgument<string>,
				minQuoteOut: RawTransactionArgument<number | bigint>,
				payWithMyso: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/**
 * Swap exact base for quote with a `balance_manager`. `pay_with_myso` selects the
 * fee asset. MYSO is charged only when that flag is true and the rounded fee is
 * positive.
 */
export function swapExactBaseForQuoteWithManager(options: SwapExactBaseForQuoteWithManagerOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [
		null,
		null,
		null,
		null,
		null,
		null,
		null,
		'u64',
		'bool',
		'0x2::clock::Clock',
	] satisfies (string | null)[];
	const parameterNames = [
		'self',
		'feeRoute',
		'balanceManager',
		'tradeCap',
		'depositCap',
		'withdrawCap',
		'baseIn',
		'minQuoteOut',
		'payWithMyso',
	];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'swap_exact_base_for_quote_with_manager',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface SwapExactQuoteForBaseArguments {
	self: RawTransactionArgument<string>;
	feeRoute: RawTransactionArgument<string>;
	quoteIn: RawTransactionArgument<string>;
	mysoIn: RawTransactionArgument<string>;
	minBaseOut: RawTransactionArgument<number | bigint>;
	payWithMyso: RawTransactionArgument<boolean>;
}
export interface SwapExactQuoteForBaseOptions {
	package?: string;
	arguments:
		| SwapExactQuoteForBaseArguments
		| [
				self: RawTransactionArgument<string>,
				feeRoute: RawTransactionArgument<string>,
				quoteIn: RawTransactionArgument<string>,
				mysoIn: RawTransactionArgument<string>,
				minBaseOut: RawTransactionArgument<number | bigint>,
				payWithMyso: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/**
 * Swap exact quote quantity without needing a `balance_manager`. MYSO quantity can
 * be overestimated. Returns three `Coin` objects: base, quote, and myso. Some
 * quote quantity may be left over if the input quantity is not divisible by lot
 * size.
 */
export function swapExactQuoteForBase(options: SwapExactQuoteForBaseOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null, null, 'u64', 'bool', '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'feeRoute', 'quoteIn', 'mysoIn', 'minBaseOut', 'payWithMyso'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'swap_exact_quote_for_base',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface SwapExactQuoteForBaseWithManagerArguments {
	self: RawTransactionArgument<string>;
	feeRoute: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeCap: RawTransactionArgument<string>;
	depositCap: RawTransactionArgument<string>;
	withdrawCap: RawTransactionArgument<string>;
	quoteIn: RawTransactionArgument<string>;
	minBaseOut: RawTransactionArgument<number | bigint>;
	payWithMyso: RawTransactionArgument<boolean>;
}
export interface SwapExactQuoteForBaseWithManagerOptions {
	package?: string;
	arguments:
		| SwapExactQuoteForBaseWithManagerArguments
		| [
				self: RawTransactionArgument<string>,
				feeRoute: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeCap: RawTransactionArgument<string>,
				depositCap: RawTransactionArgument<string>,
				withdrawCap: RawTransactionArgument<string>,
				quoteIn: RawTransactionArgument<string>,
				minBaseOut: RawTransactionArgument<number | bigint>,
				payWithMyso: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/**
 * Swap exact quote for base with a `balance_manager`. `pay_with_myso` selects the
 * fee asset. MYSO is charged only when that flag is true and the rounded fee is
 * positive.
 */
export function swapExactQuoteForBaseWithManager(options: SwapExactQuoteForBaseWithManagerOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [
		null,
		null,
		null,
		null,
		null,
		null,
		null,
		'u64',
		'bool',
		'0x2::clock::Clock',
	] satisfies (string | null)[];
	const parameterNames = [
		'self',
		'feeRoute',
		'balanceManager',
		'tradeCap',
		'depositCap',
		'withdrawCap',
		'quoteIn',
		'minBaseOut',
		'payWithMyso',
	];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'swap_exact_quote_for_base_with_manager',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface SwapExactQuantityArguments {
	self: RawTransactionArgument<string>;
	feeRoute: RawTransactionArgument<string>;
	baseIn: RawTransactionArgument<string>;
	quoteIn: RawTransactionArgument<string>;
	mysoIn: RawTransactionArgument<string>;
	minOut: RawTransactionArgument<number | bigint>;
	payWithMyso: RawTransactionArgument<boolean>;
}
export interface SwapExactQuantityOptions {
	package?: string;
	arguments:
		| SwapExactQuantityArguments
		| [
				self: RawTransactionArgument<string>,
				feeRoute: RawTransactionArgument<string>,
				baseIn: RawTransactionArgument<string>,
				quoteIn: RawTransactionArgument<string>,
				mysoIn: RawTransactionArgument<string>,
				minOut: RawTransactionArgument<number | bigint>,
				payWithMyso: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/** Swap exact quantity without needing a balance_manager. */
export function swapExactQuantity(options: SwapExactQuantityOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [
		null,
		null,
		null,
		null,
		null,
		'u64',
		'bool',
		'0x2::clock::Clock',
	] satisfies (string | null)[];
	const parameterNames = [
		'self',
		'feeRoute',
		'baseIn',
		'quoteIn',
		'mysoIn',
		'minOut',
		'payWithMyso',
	];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'swap_exact_quantity',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface SwapExactQuantityWithManagerArguments {
	self: RawTransactionArgument<string>;
	feeRoute: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeCap: RawTransactionArgument<string>;
	depositCap: RawTransactionArgument<string>;
	withdrawCap: RawTransactionArgument<string>;
	baseIn: RawTransactionArgument<string>;
	quoteIn: RawTransactionArgument<string>;
	minOut: RawTransactionArgument<number | bigint>;
	payWithMyso: RawTransactionArgument<boolean>;
}
export interface SwapExactQuantityWithManagerOptions {
	package?: string;
	arguments:
		| SwapExactQuantityWithManagerArguments
		| [
				self: RawTransactionArgument<string>,
				feeRoute: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeCap: RawTransactionArgument<string>,
				depositCap: RawTransactionArgument<string>,
				withdrawCap: RawTransactionArgument<string>,
				baseIn: RawTransactionArgument<string>,
				quoteIn: RawTransactionArgument<string>,
				minOut: RawTransactionArgument<number | bigint>,
				payWithMyso: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/**
 * Swap exact quantity with a `balance_manager`. `pay_with_myso` selects the fee
 * asset. MYSO is charged only when that flag is true and the rounded fee is
 * positive.
 */
export function swapExactQuantityWithManager(options: SwapExactQuantityWithManagerOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [
		null,
		null,
		null,
		null,
		null,
		null,
		null,
		null,
		'u64',
		'bool',
		'0x2::clock::Clock',
	] satisfies (string | null)[];
	const parameterNames = [
		'self',
		'feeRoute',
		'balanceManager',
		'tradeCap',
		'depositCap',
		'withdrawCap',
		'baseIn',
		'quoteIn',
		'minOut',
		'payWithMyso',
	];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'swap_exact_quantity_with_manager',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface ModifyOrderArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
	orderId: RawTransactionArgument<number | bigint>;
	newQuantity: RawTransactionArgument<number | bigint>;
}
export interface ModifyOrderOptions {
	package?: string;
	arguments:
		| ModifyOrderArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
				orderId: RawTransactionArgument<number | bigint>,
				newQuantity: RawTransactionArgument<number | bigint>,
		  ];
	typeArguments: [string, string];
}
/**
 * Modifies an order given order_id and new_quantity. New quantity must be less
 * than the original quantity and more than the filled quantity. Order must not
 * have already expired.
 */
export function modifyOrder(options: ModifyOrderOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null, 'u128', 'u64', '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'balanceManager', 'tradeProof', 'orderId', 'newQuantity'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'modify_order',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface CancelOrderArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
	orderId: RawTransactionArgument<number | bigint>;
}
export interface CancelOrderOptions {
	package?: string;
	arguments:
		| CancelOrderArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
				orderId: RawTransactionArgument<number | bigint>,
		  ];
	typeArguments: [string, string];
}
/**
 * Cancel an order. The order must be owned by the balance_manager. The order is
 * removed from the book and the balance_manager's open orders. The
 * balance_manager's balance is updated with the order's remaining quantity. Order
 * canceled event is emitted.
 */
export function cancelOrder(options: CancelOrderOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null, 'u128', '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'balanceManager', 'tradeProof', 'orderId'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'cancel_order',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface CancelOrdersArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
	orderIds: RawTransactionArgument<number | bigint[]>;
}
export interface CancelOrdersOptions {
	package?: string;
	arguments:
		| CancelOrdersArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
				orderIds: RawTransactionArgument<number | bigint[]>,
		  ];
	typeArguments: [string, string];
}
/**
 * Cancel multiple orders within a vector. The orders must be owned by the
 * balance_manager. The orders are removed from the book and the balance_manager's
 * open orders. Order canceled events are emitted. If any order fails to cancel, no
 * orders will be cancelled.
 */
export function cancelOrders(options: CancelOrdersOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null, 'vector<u128>', '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'balanceManager', 'tradeProof', 'orderIds'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'cancel_orders',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface CancelAllOrdersArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
}
export interface CancelAllOrdersOptions {
	package?: string;
	arguments:
		| CancelAllOrdersArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/** Cancel all open orders placed by the balance manager in the pool. */
export function cancelAllOrders(options: CancelAllOrdersOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null, '0x2::clock::Clock'] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager', 'tradeProof'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'cancel_all_orders',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface WithdrawSettledAmountsArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
}
export interface WithdrawSettledAmountsOptions {
	package?: string;
	arguments:
		| WithdrawSettledAmountsArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/** Withdraw settled amounts to the `balance_manager`. */
export function withdrawSettledAmounts(options: WithdrawSettledAmountsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager', 'tradeProof'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'withdraw_settled_amounts',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface WithdrawSettledAmountsPermissionlessArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
}
export interface WithdrawSettledAmountsPermissionlessOptions {
	package?: string;
	arguments:
		| WithdrawSettledAmountsPermissionlessArguments
		| [self: RawTransactionArgument<string>, balanceManager: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Withdraw settled amounts permissionlessly to the `balance_manager`. */
export function withdrawSettledAmountsPermissionless(
	options: WithdrawSettledAmountsPermissionlessOptions,
) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'withdraw_settled_amounts_permissionless',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface StakeArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
	amount: RawTransactionArgument<number | bigint>;
}
export interface StakeOptions {
	package?: string;
	arguments:
		| StakeArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
				amount: RawTransactionArgument<number | bigint>,
		  ];
	typeArguments: [string, string];
}
/**
 * Stake MYSO tokens to the pool. The balance_manager must have enough MYSO tokens.
 * The balance_manager's data is updated with the staked amount.
 */
export function stake(options: StakeOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null, 'u64'] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager', 'tradeProof', 'amount'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'stake',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface UnstakeArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
}
export interface UnstakeOptions {
	package?: string;
	arguments:
		| UnstakeArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Unstake MYSO tokens from the pool. The balance_manager must have enough staked
 * MYSO tokens. The balance_manager's data is updated with the unstaked amount.
 * Balance is transferred to the balance_manager immediately.
 */
export function unstake(options: UnstakeOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager', 'tradeProof'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'unstake',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface SubmitProposalArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
	takerFee: RawTransactionArgument<number | bigint>;
	makerFee: RawTransactionArgument<number | bigint>;
	stakeRequired: RawTransactionArgument<number | bigint>;
	makerRebateShare: RawTransactionArgument<number | bigint>;
}
export interface SubmitProposalOptions {
	package?: string;
	arguments:
		| SubmitProposalArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
				takerFee: RawTransactionArgument<number | bigint>,
				makerFee: RawTransactionArgument<number | bigint>,
				stakeRequired: RawTransactionArgument<number | bigint>,
				makerRebateShare: RawTransactionArgument<number | bigint>,
		  ];
	typeArguments: [string, string];
}
/**
 * Submit a proposal to change the taker fee, maker fee, and stake required. The
 * balance_manager must have enough staked MYSO tokens to participate.
 * `maker_rebate_share` is scaled by 1e9: 700_000_000 means 70% for eligible
 * makers. Winning proposals apply next epoch and do not change earned rebate
 * credits. Each balance_manager can only submit one proposal per epoch. If the
 * maximum proposal is reached, the proposal with the lowest vote is removed. If
 * the balance_manager has less voting power than the lowest voted proposal, the
 * proposal is not added.
 */
export function submitProposal(options: SubmitProposalOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null, 'u64', 'u64', 'u64', 'u64'] satisfies (string | null)[];
	const parameterNames = [
		'self',
		'balanceManager',
		'tradeProof',
		'takerFee',
		'makerFee',
		'stakeRequired',
		'makerRebateShare',
	];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'submit_proposal',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface VoteArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
	proposalId: RawTransactionArgument<string>;
}
export interface VoteOptions {
	package?: string;
	arguments:
		| VoteArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
				proposalId: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Vote on a proposal. The balance_manager must have enough staked MYSO tokens to
 * participate. Full voting power of the balance_manager is used. Voting for a new
 * proposal will remove the vote from the previous proposal.
 */
export function vote(options: VoteOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null, '0x2::object::ID'] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager', 'tradeProof', 'proposalId'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'vote',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface ClaimRebatesArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	tradeProof: RawTransactionArgument<string>;
}
export interface ClaimRebatesOptions {
	package?: string;
	arguments:
		| ClaimRebatesArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				tradeProof: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Claim the rewards for the balance_manager. The balance_manager must have rewards
 * to claim. The balance_manager's data is updated with the claimed rewards.
 */
export function claimRebates(options: ClaimRebatesOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager', 'tradeProof'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'claim_rebates',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface BorrowFlashloanBaseArguments {
	self: RawTransactionArgument<string>;
	baseAmount: RawTransactionArgument<number | bigint>;
}
export interface BorrowFlashloanBaseOptions {
	package?: string;
	arguments:
		| BorrowFlashloanBaseArguments
		| [self: RawTransactionArgument<string>, baseAmount: RawTransactionArgument<number | bigint>];
	typeArguments: [string, string];
}
/**
 * Borrow base assets from the Pool. A hot potato is returned, forcing the borrower
 * to return the assets within the same transaction.
 */
export function borrowFlashloanBase(options: BorrowFlashloanBaseOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64'] satisfies (string | null)[];
	const parameterNames = ['self', 'baseAmount'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'borrow_flashloan_base',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface BorrowFlashloanQuoteArguments {
	self: RawTransactionArgument<string>;
	quoteAmount: RawTransactionArgument<number | bigint>;
}
export interface BorrowFlashloanQuoteOptions {
	package?: string;
	arguments:
		| BorrowFlashloanQuoteArguments
		| [self: RawTransactionArgument<string>, quoteAmount: RawTransactionArgument<number | bigint>];
	typeArguments: [string, string];
}
/**
 * Borrow quote assets from the Pool. A hot potato is returned, forcing the
 * borrower to return the assets within the same transaction.
 */
export function borrowFlashloanQuote(options: BorrowFlashloanQuoteOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64'] satisfies (string | null)[];
	const parameterNames = ['self', 'quoteAmount'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'borrow_flashloan_quote',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface ReturnFlashloanBaseArguments {
	self: RawTransactionArgument<string>;
	coin: RawTransactionArgument<string>;
	flashLoan: RawTransactionArgument<string>;
}
export interface ReturnFlashloanBaseOptions {
	package?: string;
	arguments:
		| ReturnFlashloanBaseArguments
		| [
				self: RawTransactionArgument<string>,
				coin: RawTransactionArgument<string>,
				flashLoan: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Return the flashloaned base assets to the Pool. FlashLoan object will only be
 * unwrapped if the assets are returned, otherwise the transaction will fail.
 */
export function returnFlashloanBase(options: ReturnFlashloanBaseOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'coin', 'flashLoan'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'return_flashloan_base',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface ReturnFlashloanQuoteArguments {
	self: RawTransactionArgument<string>;
	coin: RawTransactionArgument<string>;
	flashLoan: RawTransactionArgument<string>;
}
export interface ReturnFlashloanQuoteOptions {
	package?: string;
	arguments:
		| ReturnFlashloanQuoteArguments
		| [
				self: RawTransactionArgument<string>,
				coin: RawTransactionArgument<string>,
				flashLoan: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Return the flashloaned quote assets to the Pool. FlashLoan object will only be
 * unwrapped if the assets are returned, otherwise the transaction will fail.
 */
export function returnFlashloanQuote(options: ReturnFlashloanQuoteOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'coin', 'flashLoan'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'return_flashloan_quote',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface AddMysoPricePointArguments {
	targetPool: RawTransactionArgument<string>;
	referencePool: RawTransactionArgument<string>;
}
export interface AddMysoPricePointOptions {
	package?: string;
	arguments:
		| AddMysoPricePointArguments
		| [targetPool: RawTransactionArgument<string>, referencePool: RawTransactionArgument<string>];
	typeArguments: [string, string, string, string];
}
/**
 * Adds a price point along with a timestamp to the myso price. Allows for the
 * calculation of myso price per base asset.
 */
export function addMysoPricePoint(options: AddMysoPricePointOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, '0x2::clock::Clock'] satisfies (string | null)[];
	const parameterNames = ['targetPool', 'referencePool'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'add_myso_price_point',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface FeeCollectionStatusArguments {
	self: RawTransactionArgument<string>;
}
export interface FeeCollectionStatusOptions {
	package?: string;
	arguments: FeeCollectionStatusArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/**
 * Current epoch and the number of closed-epoch maker rebates not yet credited to
 * makers.
 */
export function feeCollectionStatus(options: FeeCollectionStatusOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'fee_collection_status',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface FinalizeMakerRebatesArguments {
	self: RawTransactionArgument<string>;
	maxMakers: RawTransactionArgument<number | bigint>;
}
export interface FinalizeMakerRebatesOptions {
	package?: string;
	arguments:
		| FinalizeMakerRebatesArguments
		| [self: RawTransactionArgument<string>, maxMakers: RawTransactionArgument<number | bigint>];
	typeArguments: [string, string];
}
/**
 * Trades credit a few queued maker rebates automatically; this lets anyone credit
 * up to `max_makers` more, e.g. for an idle pool. The ecosystem wallet is paid on
 * every trade, so nothing here moves funds.
 */
export function finalizeMakerRebates(options: FinalizeMakerRebatesOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64'] satisfies (string | null)[];
	const parameterNames = ['self', 'maxMakers'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'finalize_maker_rebates',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface CreatePoolAdminArguments {
	registry: RawTransactionArgument<string>;
	feeRoute: RawTransactionArgument<string>;
	tickSize: RawTransactionArgument<number | bigint>;
	lotSize: RawTransactionArgument<number | bigint>;
	minSize: RawTransactionArgument<number | bigint>;
	whitelistedPool: RawTransactionArgument<boolean>;
	stablePool: RawTransactionArgument<boolean>;
	Cap: RawTransactionArgument<string>;
}
export interface CreatePoolAdminOptions {
	package?: string;
	arguments:
		| CreatePoolAdminArguments
		| [
				registry: RawTransactionArgument<string>,
				feeRoute: RawTransactionArgument<string>,
				tickSize: RawTransactionArgument<number | bigint>,
				lotSize: RawTransactionArgument<number | bigint>,
				minSize: RawTransactionArgument<number | bigint>,
				whitelistedPool: RawTransactionArgument<boolean>,
				stablePool: RawTransactionArgument<boolean>,
				Cap: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Create a new pool. The pool is registered in the registry. Checks are performed
 * to ensure the tick size, lot size, and min size are valid. Returns the id of the
 * pool created
 */
export function createPoolAdmin(options: CreatePoolAdminOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, 'u64', 'u64', 'u64', 'bool', 'bool', null] satisfies (
		| string
		| null
	)[];
	const parameterNames = [
		'registry',
		'feeRoute',
		'tickSize',
		'lotSize',
		'minSize',
		'whitelistedPool',
		'stablePool',
		'Cap',
	];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'create_pool_admin',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface UnregisterPoolAdminArguments {
	self: RawTransactionArgument<string>;
	registry: RawTransactionArgument<string>;
	Cap: RawTransactionArgument<string>;
}
export interface UnregisterPoolAdminOptions {
	package?: string;
	arguments:
		| UnregisterPoolAdminArguments
		| [
				self: RawTransactionArgument<string>,
				registry: RawTransactionArgument<string>,
				Cap: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/** Unregister a pool in case it needs to be redeployed. */
export function unregisterPoolAdmin(options: UnregisterPoolAdminOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'registry', 'Cap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'unregister_pool_admin',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface UpdateAllowedVersionsArguments {
	self: RawTransactionArgument<string>;
	registry: RawTransactionArgument<string>;
	Cap: RawTransactionArgument<string>;
}
export interface UpdateAllowedVersionsOptions {
	package?: string;
	arguments:
		| UpdateAllowedVersionsArguments
		| [
				self: RawTransactionArgument<string>,
				registry: RawTransactionArgument<string>,
				Cap: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Takes the registry and updates the allowed version within pool Only admin can
 * update the allowed versions This function does not have version restrictions
 */
export function updateAllowedVersions(options: UpdateAllowedVersionsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'registry', 'Cap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'update_allowed_versions',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface UpdatePoolAllowedVersionsArguments {
	self: RawTransactionArgument<string>;
	registry: RawTransactionArgument<string>;
}
export interface UpdatePoolAllowedVersionsOptions {
	package?: string;
	arguments:
		| UpdatePoolAllowedVersionsArguments
		| [self: RawTransactionArgument<string>, registry: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/**
 * Takes the registry and updates the allowed version within pool Permissionless
 * equivalent of `update_allowed_versions` This function does not have version
 * restrictions
 */
export function updatePoolAllowedVersions(options: UpdatePoolAllowedVersionsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'registry'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'update_pool_allowed_versions',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface AdjustTickSizeAdminArguments {
	self: RawTransactionArgument<string>;
	newTickSize: RawTransactionArgument<number | bigint>;
	Cap: RawTransactionArgument<string>;
}
export interface AdjustTickSizeAdminOptions {
	package?: string;
	arguments:
		| AdjustTickSizeAdminArguments
		| [
				self: RawTransactionArgument<string>,
				newTickSize: RawTransactionArgument<number | bigint>,
				Cap: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/** Adjust the tick size of the pool. Only admin can adjust the tick size. */
export function adjustTickSizeAdmin(options: AdjustTickSizeAdminOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', null, '0x2::clock::Clock'] satisfies (string | null)[];
	const parameterNames = ['self', 'newTickSize', 'Cap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'adjust_tick_size_admin',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface AdjustMinLotSizeAdminArguments {
	self: RawTransactionArgument<string>;
	newLotSize: RawTransactionArgument<number | bigint>;
	newMinSize: RawTransactionArgument<number | bigint>;
	Cap: RawTransactionArgument<string>;
}
export interface AdjustMinLotSizeAdminOptions {
	package?: string;
	arguments:
		| AdjustMinLotSizeAdminArguments
		| [
				self: RawTransactionArgument<string>,
				newLotSize: RawTransactionArgument<number | bigint>,
				newMinSize: RawTransactionArgument<number | bigint>,
				Cap: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Adjust and lot size and min size of the pool. New lot size must be smaller than
 * current lot size. Only admin can adjust the min size and lot size.
 */
export function adjustMinLotSizeAdmin(options: AdjustMinLotSizeAdminOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', 'u64', null, '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'newLotSize', 'newMinSize', 'Cap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'adjust_min_lot_size_admin',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface EnableEwmaStateArguments {
	self: RawTransactionArgument<string>;
	Cap: RawTransactionArgument<string>;
	enable: RawTransactionArgument<boolean>;
}
export interface EnableEwmaStateOptions {
	package?: string;
	arguments:
		| EnableEwmaStateArguments
		| [
				self: RawTransactionArgument<string>,
				Cap: RawTransactionArgument<string>,
				enable: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/**
 * Enable the EWMA state for the pool. This allows the pool to use the EWMA state
 * for volatility calculations and additional taker fees.
 */
export function enableEwmaState(options: EnableEwmaStateOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, 'bool', '0x2::clock::Clock'] satisfies (string | null)[];
	const parameterNames = ['self', 'Cap', 'enable'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'enable_ewma_state',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface SetEwmaParamsArguments {
	self: RawTransactionArgument<string>;
	Cap: RawTransactionArgument<string>;
	alpha: RawTransactionArgument<number | bigint>;
	zScoreThreshold: RawTransactionArgument<number | bigint>;
	additionalTakerFee: RawTransactionArgument<number | bigint>;
}
export interface SetEwmaParamsOptions {
	package?: string;
	arguments:
		| SetEwmaParamsArguments
		| [
				self: RawTransactionArgument<string>,
				Cap: RawTransactionArgument<string>,
				alpha: RawTransactionArgument<number | bigint>,
				zScoreThreshold: RawTransactionArgument<number | bigint>,
				additionalTakerFee: RawTransactionArgument<number | bigint>,
		  ];
	typeArguments: [string, string];
}
/** Set the EWMA parameters for the pool. Only admin can set the parameters. */
export function setEwmaParams(options: SetEwmaParamsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, 'u64', 'u64', 'u64', '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'Cap', 'alpha', 'zScoreThreshold', 'additionalTakerFee'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'set_ewma_params',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface WhitelistedArguments {
	self: RawTransactionArgument<string>;
}
export interface WhitelistedOptions {
	package?: string;
	arguments: WhitelistedArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Accessor to check if the pool is whitelisted. */
export function whitelisted(options: WhitelistedOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'whitelisted',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface StablePoolArguments {
	self: RawTransactionArgument<string>;
}
export interface StablePoolOptions {
	package?: string;
	arguments: StablePoolArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Accessor to check if the pool is a stablecoin pool. */
export function stablePool(options: StablePoolOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'stable_pool',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface RegisteredPoolArguments {
	self: RawTransactionArgument<string>;
}
export interface RegisteredPoolOptions {
	package?: string;
	arguments: RegisteredPoolArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
export function registeredPool(options: RegisteredPoolOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'registered_pool',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetQuoteQuantityOutArguments {
	self: RawTransactionArgument<string>;
	baseQuantity: RawTransactionArgument<number | bigint>;
	balanceManager: RawTransactionArgument<string>;
}
export interface GetQuoteQuantityOutOptions {
	package?: string;
	arguments:
		| GetQuoteQuantityOutArguments
		| [
				self: RawTransactionArgument<string>,
				baseQuantity: RawTransactionArgument<number | bigint>,
				balanceManager: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Dry run to determine the quote quantity out for a given base quantity. Uses MYSO
 * token as fee. The MYSO amount is the fee this trader would pay in this
 * transaction.
 */
export function getQuoteQuantityOut(options: GetQuoteQuantityOutOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', '0x2::clock::Clock', null] satisfies (string | null)[];
	const parameterNames = ['self', 'baseQuantity', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_quote_quantity_out',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetBaseQuantityOutArguments {
	self: RawTransactionArgument<string>;
	quoteQuantity: RawTransactionArgument<number | bigint>;
	balanceManager: RawTransactionArgument<string>;
}
export interface GetBaseQuantityOutOptions {
	package?: string;
	arguments:
		| GetBaseQuantityOutArguments
		| [
				self: RawTransactionArgument<string>,
				quoteQuantity: RawTransactionArgument<number | bigint>,
				balanceManager: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Dry run to determine the base quantity out for a given quote quantity. Uses MYSO
 * token as fee.
 */
export function getBaseQuantityOut(options: GetBaseQuantityOutOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', '0x2::clock::Clock', null] satisfies (string | null)[];
	const parameterNames = ['self', 'quoteQuantity', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_base_quantity_out',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetQuoteQuantityOutTradingAssetFeeArguments {
	self: RawTransactionArgument<string>;
	baseQuantity: RawTransactionArgument<number | bigint>;
	balanceManager: RawTransactionArgument<string>;
}
export interface GetQuoteQuantityOutTradingAssetFeeOptions {
	package?: string;
	arguments:
		| GetQuoteQuantityOutTradingAssetFeeArguments
		| [
				self: RawTransactionArgument<string>,
				baseQuantity: RawTransactionArgument<number | bigint>,
				balanceManager: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Dry run to determine the quote quantity out for a given base quantity. Fees are
 * deducted from the received quote.
 */
export function getQuoteQuantityOutTradingAssetFee(
	options: GetQuoteQuantityOutTradingAssetFeeOptions,
) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', '0x2::clock::Clock', null] satisfies (string | null)[];
	const parameterNames = ['self', 'baseQuantity', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_quote_quantity_out_trading_asset_fee',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetBaseQuantityOutTradingAssetFeeArguments {
	self: RawTransactionArgument<string>;
	quoteQuantity: RawTransactionArgument<number | bigint>;
	balanceManager: RawTransactionArgument<string>;
}
export interface GetBaseQuantityOutTradingAssetFeeOptions {
	package?: string;
	arguments:
		| GetBaseQuantityOutTradingAssetFeeArguments
		| [
				self: RawTransactionArgument<string>,
				quoteQuantity: RawTransactionArgument<number | bigint>,
				balanceManager: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Dry run to determine the base quantity out for a given quote quantity. Fees are
 * deducted from the received base.
 */
export function getBaseQuantityOutTradingAssetFee(
	options: GetBaseQuantityOutTradingAssetFeeOptions,
) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', '0x2::clock::Clock', null] satisfies (string | null)[];
	const parameterNames = ['self', 'quoteQuantity', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_base_quantity_out_trading_asset_fee',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetQuantityOutArguments {
	self: RawTransactionArgument<string>;
	baseQuantity: RawTransactionArgument<number | bigint>;
	quoteQuantity: RawTransactionArgument<number | bigint>;
	balanceManager: RawTransactionArgument<string>;
}
export interface GetQuantityOutOptions {
	package?: string;
	arguments:
		| GetQuantityOutArguments
		| [
				self: RawTransactionArgument<string>,
				baseQuantity: RawTransactionArgument<number | bigint>,
				quoteQuantity: RawTransactionArgument<number | bigint>,
				balanceManager: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Dry run to determine the quantity out for a given base or quote quantity. Only
 * one out of base or quote quantity should be non-zero. Returns the
 * (base_quantity_out, quote_quantity_out, myso_quantity_required) Uses MYSO token
 * as fee. The third value is the MYSO this trader would owe in this transaction,
 * after the stake discount, EWMA add-on, and epoch change.
 */
export function getQuantityOut(options: GetQuantityOutOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', 'u64', '0x2::clock::Clock', null] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'baseQuantity', 'quoteQuantity', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_quantity_out',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetQuantityOutTradingAssetFeeArguments {
	self: RawTransactionArgument<string>;
	baseQuantity: RawTransactionArgument<number | bigint>;
	quoteQuantity: RawTransactionArgument<number | bigint>;
	balanceManager: RawTransactionArgument<string>;
}
export interface GetQuantityOutTradingAssetFeeOptions {
	package?: string;
	arguments:
		| GetQuantityOutTradingAssetFeeArguments
		| [
				self: RawTransactionArgument<string>,
				baseQuantity: RawTransactionArgument<number | bigint>,
				quoteQuantity: RawTransactionArgument<number | bigint>,
				balanceManager: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Dry run for a fee paid from the received asset. Returns net output. The third
 * value is always zero.
 */
export function getQuantityOutTradingAssetFee(options: GetQuantityOutTradingAssetFeeOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', 'u64', '0x2::clock::Clock', null] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'baseQuantity', 'quoteQuantity', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_quantity_out_trading_asset_fee',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface QuotePayWithMysoArguments {
	self: RawTransactionArgument<string>;
}
export interface QuotePayWithMysoOptions {
	package?: string;
	arguments: QuotePayWithMysoArguments | [self: RawTransactionArgument<string>];
}
export function quotePayWithMyso(options: QuotePayWithMysoOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'quote_pay_with_myso',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface QuoteFeeAssetArguments {
	self: RawTransactionArgument<string>;
}
export interface QuoteFeeAssetOptions {
	package?: string;
	arguments: QuoteFeeAssetArguments | [self: RawTransactionArgument<string>];
}
export function quoteFeeAsset(options: QuoteFeeAssetOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'quote_fee_asset',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface QuoteFeeAmountArguments {
	self: RawTransactionArgument<string>;
}
export interface QuoteFeeAmountOptions {
	package?: string;
	arguments: QuoteFeeAmountArguments | [self: RawTransactionArgument<string>];
}
export function quoteFeeAmount(options: QuoteFeeAmountOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'quote_fee_amount',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface QuoteGrossBaseOutArguments {
	self: RawTransactionArgument<string>;
}
export interface QuoteGrossBaseOutOptions {
	package?: string;
	arguments: QuoteGrossBaseOutArguments | [self: RawTransactionArgument<string>];
}
export function quoteGrossBaseOut(options: QuoteGrossBaseOutOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'quote_gross_base_out',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface QuoteNetBaseOutArguments {
	self: RawTransactionArgument<string>;
}
export interface QuoteNetBaseOutOptions {
	package?: string;
	arguments: QuoteNetBaseOutArguments | [self: RawTransactionArgument<string>];
}
export function quoteNetBaseOut(options: QuoteNetBaseOutOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'quote_net_base_out',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface QuoteGrossQuoteOutArguments {
	self: RawTransactionArgument<string>;
}
export interface QuoteGrossQuoteOutOptions {
	package?: string;
	arguments: QuoteGrossQuoteOutArguments | [self: RawTransactionArgument<string>];
}
export function quoteGrossQuoteOut(options: QuoteGrossQuoteOutOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'quote_gross_quote_out',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface QuoteNetQuoteOutArguments {
	self: RawTransactionArgument<string>;
}
export interface QuoteNetQuoteOutOptions {
	package?: string;
	arguments: QuoteNetQuoteOutArguments | [self: RawTransactionArgument<string>];
}
export function quoteNetQuoteOut(options: QuoteNetQuoteOutOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'quote_net_quote_out',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface QuoteMysoRequiredArguments {
	self: RawTransactionArgument<string>;
}
export interface QuoteMysoRequiredOptions {
	package?: string;
	arguments: QuoteMysoRequiredArguments | [self: RawTransactionArgument<string>];
}
export function quoteMysoRequired(options: QuoteMysoRequiredOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'quote_myso_required',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface QuoteSwapArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	baseQuantity: RawTransactionArgument<number | bigint>;
	quoteQuantity: RawTransactionArgument<number | bigint>;
	payWithMyso: RawTransactionArgument<boolean>;
}
export interface QuoteSwapOptions {
	package?: string;
	arguments:
		| QuoteSwapArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				baseQuantity: RawTransactionArgument<number | bigint>,
				quoteQuantity: RawTransactionArgument<number | bigint>,
				payWithMyso: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/**
 * Quote a swap for `balance_manager` in this transaction. Exactly one of
 * `base_quantity` and `quote_quantity` is non-zero. Net output uses the fee
 * execution would charge now: epoch parameters, this trader's stake and volume
 * discount, and the EWMA add-on. That net is what `min_out` is compared against
 * when the swap runs in this same transaction.
 */
export function quoteSwap(options: QuoteSwapOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, 'u64', 'u64', 'bool', '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'balanceManager', 'baseQuantity', 'quoteQuantity', 'payWithMyso'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'quote_swap',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetBaseQuantityInArguments {
	self: RawTransactionArgument<string>;
	targetQuoteQuantity: RawTransactionArgument<number | bigint>;
	payWithMyso: RawTransactionArgument<boolean>;
	balanceManager: RawTransactionArgument<string>;
}
export interface GetBaseQuantityInOptions {
	package?: string;
	arguments:
		| GetBaseQuantityInArguments
		| [
				self: RawTransactionArgument<string>,
				targetQuoteQuantity: RawTransactionArgument<number | bigint>,
				payWithMyso: RawTransactionArgument<boolean>,
				balanceManager: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Dry run to determine the base quantity needed to sell to receive a target quote
 * quantity. Returns (base_quantity_in, actual_quote_quantity_out,
 * myso_quantity_required) Returns (0, 0, 0) if insufficient liquidity or if result
 * would be below min_size.
 */
export function getBaseQuantityIn(options: GetBaseQuantityInOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', 'bool', '0x2::clock::Clock', null] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'targetQuoteQuantity', 'payWithMyso', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_base_quantity_in',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetQuoteQuantityInArguments {
	self: RawTransactionArgument<string>;
	targetBaseQuantity: RawTransactionArgument<number | bigint>;
	payWithMyso: RawTransactionArgument<boolean>;
	balanceManager: RawTransactionArgument<string>;
}
export interface GetQuoteQuantityInOptions {
	package?: string;
	arguments:
		| GetQuoteQuantityInArguments
		| [
				self: RawTransactionArgument<string>,
				targetBaseQuantity: RawTransactionArgument<number | bigint>,
				payWithMyso: RawTransactionArgument<boolean>,
				balanceManager: RawTransactionArgument<string>,
		  ];
	typeArguments: [string, string];
}
/**
 * Dry run to determine the quote quantity needed to buy a target base quantity.
 * Returns (actual_base_quantity_out, quote_quantity_in, myso_quantity_required)
 * Returns (0, 0, 0) if insufficient liquidity or if result would be below
 * min_size.
 */
export function getQuoteQuantityIn(options: GetQuoteQuantityInOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', 'bool', '0x2::clock::Clock', null] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'targetBaseQuantity', 'payWithMyso', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_quote_quantity_in',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface MidPriceArguments {
	self: RawTransactionArgument<string>;
}
export interface MidPriceOptions {
	package?: string;
	arguments: MidPriceArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Returns the mid price of the pool. */
export function midPrice(options: MidPriceOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, '0x2::clock::Clock'] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'mid_price',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface AccountOpenOrdersArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
}
export interface AccountOpenOrdersOptions {
	package?: string;
	arguments:
		| AccountOpenOrdersArguments
		| [self: RawTransactionArgument<string>, balanceManager: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Returns the order_id for all open order for the balance_manager in the pool. */
export function accountOpenOrders(options: AccountOpenOrdersOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'account_open_orders',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetLevel2RangeArguments {
	self: RawTransactionArgument<string>;
	priceLow: RawTransactionArgument<number | bigint>;
	priceHigh: RawTransactionArgument<number | bigint>;
	isBid: RawTransactionArgument<boolean>;
}
export interface GetLevel2RangeOptions {
	package?: string;
	arguments:
		| GetLevel2RangeArguments
		| [
				self: RawTransactionArgument<string>,
				priceLow: RawTransactionArgument<number | bigint>,
				priceHigh: RawTransactionArgument<number | bigint>,
				isBid: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/**
 * Returns the (price_vec, quantity_vec) for the level2 order book. The price_low
 * and price_high are inclusive, all orders within the range are returned. is_bid
 * is true for bids and false for asks.
 */
export function getLevel2Range(options: GetLevel2RangeOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', 'u64', 'bool', '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'priceLow', 'priceHigh', 'isBid'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_level2_range',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetLevel2TicksFromMidArguments {
	self: RawTransactionArgument<string>;
	ticks: RawTransactionArgument<number | bigint>;
}
export interface GetLevel2TicksFromMidOptions {
	package?: string;
	arguments:
		| GetLevel2TicksFromMidArguments
		| [self: RawTransactionArgument<string>, ticks: RawTransactionArgument<number | bigint>];
	typeArguments: [string, string];
}
/**
 * Returns the (price_vec, quantity_vec) for the level2 order book. Ticks are the
 * maximum number of ticks to return starting from best bid and best ask.
 * (bid_price, bid_quantity, ask_price, ask_quantity) are returned as 4 vectors.
 * The price vectors are sorted in descending order for bids and ascending order
 * for asks.
 */
export function getLevel2TicksFromMid(options: GetLevel2TicksFromMidOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', '0x2::clock::Clock'] satisfies (string | null)[];
	const parameterNames = ['self', 'ticks'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_level2_ticks_from_mid',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface VaultBalancesArguments {
	self: RawTransactionArgument<string>;
}
export interface VaultBalancesOptions {
	package?: string;
	arguments: VaultBalancesArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Get all balances held in this pool. */
export function vaultBalances(options: VaultBalancesOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'vault_balances',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetPoolIdByAssetArguments {
	registry: RawTransactionArgument<string>;
}
export interface GetPoolIdByAssetOptions {
	package?: string;
	arguments: GetPoolIdByAssetArguments | [registry: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Get the ID of the pool given the asset types. */
export function getPoolIdByAsset(options: GetPoolIdByAssetOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['registry'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_pool_id_by_asset',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetOrderArguments {
	self: RawTransactionArgument<string>;
	orderId: RawTransactionArgument<number | bigint>;
}
export interface GetOrderOptions {
	package?: string;
	arguments:
		| GetOrderArguments
		| [self: RawTransactionArgument<string>, orderId: RawTransactionArgument<number | bigint>];
	typeArguments: [string, string];
}
/** Get the Order struct */
export function getOrder(options: GetOrderOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u128'] satisfies (string | null)[];
	const parameterNames = ['self', 'orderId'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_order',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetOrdersArguments {
	self: RawTransactionArgument<string>;
	orderIds: RawTransactionArgument<number | bigint[]>;
}
export interface GetOrdersOptions {
	package?: string;
	arguments:
		| GetOrdersArguments
		| [self: RawTransactionArgument<string>, orderIds: RawTransactionArgument<number | bigint[]>];
	typeArguments: [string, string];
}
/** Get multiple orders given a vector of order_ids. */
export function getOrders(options: GetOrdersOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'vector<u128>'] satisfies (string | null)[];
	const parameterNames = ['self', 'orderIds'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_orders',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetAccountOrderDetailsArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
}
export interface GetAccountOrderDetailsOptions {
	package?: string;
	arguments:
		| GetAccountOrderDetailsArguments
		| [self: RawTransactionArgument<string>, balanceManager: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Return a copy of all orders that are in the book for this account. */
export function getAccountOrderDetails(options: GetAccountOrderDetailsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_account_order_details',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetOrderMysoPriceArguments {
	self: RawTransactionArgument<string>;
}
export interface GetOrderMysoPriceOptions {
	package?: string;
	arguments: GetOrderMysoPriceArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Return the MYSO price for the pool. */
export function getOrderMysoPrice(options: GetOrderMysoPriceOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_order_myso_price',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface GetOrderMysoRequiredArguments {
	self: RawTransactionArgument<string>;
	baseQuantity: RawTransactionArgument<number | bigint>;
	price: RawTransactionArgument<number | bigint>;
}
export interface GetOrderMysoRequiredOptions {
	package?: string;
	arguments:
		| GetOrderMysoRequiredArguments
		| [
				self: RawTransactionArgument<string>,
				baseQuantity: RawTransactionArgument<number | bigint>,
				price: RawTransactionArgument<number | bigint>,
		  ];
	typeArguments: [string, string];
}
/**
 * Returns the myso required for an order if it's taker or maker given quantity and
 * price Does not account for discounted taker fees Returns (myso_required_taker,
 * myso_required_maker)
 */
export function getOrderMysoRequired(options: GetOrderMysoRequiredOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', 'u64'] satisfies (string | null)[];
	const parameterNames = ['self', 'baseQuantity', 'price'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'get_order_myso_required',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface LockedBalanceArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
}
export interface LockedBalanceOptions {
	package?: string;
	arguments:
		| LockedBalanceArguments
		| [self: RawTransactionArgument<string>, balanceManager: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/**
 * Returns the locked balance for the balance_manager in the pool Returns
 * (base_quantity, quote_quantity, myso_quantity)
 */
export function lockedBalance(options: LockedBalanceOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'locked_balance',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface CanPlaceLimitOrderArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	price: RawTransactionArgument<number | bigint>;
	quantity: RawTransactionArgument<number | bigint>;
	isBid: RawTransactionArgument<boolean>;
	payWithMyso: RawTransactionArgument<boolean>;
	expireTimestamp: RawTransactionArgument<number | bigint>;
}
export interface CanPlaceLimitOrderOptions {
	package?: string;
	arguments:
		| CanPlaceLimitOrderArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				price: RawTransactionArgument<number | bigint>,
				quantity: RawTransactionArgument<number | bigint>,
				isBid: RawTransactionArgument<boolean>,
				payWithMyso: RawTransactionArgument<boolean>,
				expireTimestamp: RawTransactionArgument<number | bigint>,
		  ];
	typeArguments: [string, string];
}
/**
 * Check if a limit order can be placed based on balance manager balances. Returns
 * true if the balance manager has sufficient balance (accounting for fees) to
 * place the order, false otherwise. Assumes the limit order is a taker order as a
 * worst case scenario.
 */
export function canPlaceLimitOrder(options: CanPlaceLimitOrderOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [
		null,
		null,
		'u64',
		'u64',
		'bool',
		'bool',
		'u64',
		'0x2::clock::Clock',
	] satisfies (string | null)[];
	const parameterNames = [
		'self',
		'balanceManager',
		'price',
		'quantity',
		'isBid',
		'payWithMyso',
		'expireTimestamp',
	];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'can_place_limit_order',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface CanPlaceMarketOrderArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
	quantity: RawTransactionArgument<number | bigint>;
	isBid: RawTransactionArgument<boolean>;
	payWithMyso: RawTransactionArgument<boolean>;
}
export interface CanPlaceMarketOrderOptions {
	package?: string;
	arguments:
		| CanPlaceMarketOrderArguments
		| [
				self: RawTransactionArgument<string>,
				balanceManager: RawTransactionArgument<string>,
				quantity: RawTransactionArgument<number | bigint>,
				isBid: RawTransactionArgument<boolean>,
				payWithMyso: RawTransactionArgument<boolean>,
		  ];
	typeArguments: [string, string];
}
/**
 * Check if a market order can be placed based on balance manager balances. Returns
 * true if the balance manager has sufficient balance (accounting for fees) to
 * place the order, false otherwise. The taker fee includes this trader's discount,
 * the EWMA add-on, and an epoch change.
 */
export function canPlaceMarketOrder(options: CanPlaceMarketOrderOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null, 'u64', 'bool', 'bool', '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'balanceManager', 'quantity', 'isBid', 'payWithMyso'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'can_place_market_order',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface CheckMarketOrderParamsArguments {
	self: RawTransactionArgument<string>;
	quantity: RawTransactionArgument<number | bigint>;
}
export interface CheckMarketOrderParamsOptions {
	package?: string;
	arguments:
		| CheckMarketOrderParamsArguments
		| [self: RawTransactionArgument<string>, quantity: RawTransactionArgument<number | bigint>];
	typeArguments: [string, string];
}
/**
 * Check if a market order can be placed based on pool book params. Returns true if
 * the order parameters are valid, false otherwise.
 */
export function checkMarketOrderParams(options: CheckMarketOrderParamsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64'] satisfies (string | null)[];
	const parameterNames = ['self', 'quantity'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'check_market_order_params',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface CheckLimitOrderParamsArguments {
	self: RawTransactionArgument<string>;
	price: RawTransactionArgument<number | bigint>;
	quantity: RawTransactionArgument<number | bigint>;
	expireTimestamp: RawTransactionArgument<number | bigint>;
}
export interface CheckLimitOrderParamsOptions {
	package?: string;
	arguments:
		| CheckLimitOrderParamsArguments
		| [
				self: RawTransactionArgument<string>,
				price: RawTransactionArgument<number | bigint>,
				quantity: RawTransactionArgument<number | bigint>,
				expireTimestamp: RawTransactionArgument<number | bigint>,
		  ];
	typeArguments: [string, string];
}
/**
 * Check if a limit order can be placed based on pool book params. Returns true if
 * the order parameters are valid, false otherwise.
 */
export function checkLimitOrderParams(options: CheckLimitOrderParamsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', 'u64', 'u64', '0x2::clock::Clock'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'price', 'quantity', 'expireTimestamp'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'check_limit_order_params',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface PoolTradeParamsArguments {
	self: RawTransactionArgument<string>;
}
export interface PoolTradeParamsOptions {
	package?: string;
	arguments: PoolTradeParamsArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/**
 * Returns the trade params for the pool. Returns (taker_fee, maker_fee,
 * stake_required, maker_rebate_share)
 */
export function poolTradeParams(options: PoolTradeParamsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'pool_trade_params',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface PoolTradeParamsNextArguments {
	self: RawTransactionArgument<string>;
}
export interface PoolTradeParamsNextOptions {
	package?: string;
	arguments: PoolTradeParamsNextArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Returns the currently leading trade params for the next epoch for the pool */
export function poolTradeParamsNext(options: PoolTradeParamsNextOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'pool_trade_params_next',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface PoolBookParamsArguments {
	self: RawTransactionArgument<string>;
}
export interface PoolBookParamsOptions {
	package?: string;
	arguments: PoolBookParamsArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Returns the tick size, lot size, and min size for the pool. */
export function poolBookParams(options: PoolBookParamsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'pool_book_params',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface AccountExistsArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
}
export interface AccountExistsOptions {
	package?: string;
	arguments:
		| AccountExistsArguments
		| [self: RawTransactionArgument<string>, balanceManager: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
export function accountExists(options: AccountExistsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'account_exists',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface AccountArguments {
	self: RawTransactionArgument<string>;
	balanceManager: RawTransactionArgument<string>;
}
export interface AccountOptions {
	package?: string;
	arguments:
		| AccountArguments
		| [self: RawTransactionArgument<string>, balanceManager: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
export function account(options: AccountOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'balanceManager'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'account',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface QuorumArguments {
	self: RawTransactionArgument<string>;
}
export interface QuorumOptions {
	package?: string;
	arguments: QuorumArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
/** Returns the quorum needed to pass proposal in the current epoch */
export function quorum(options: QuorumOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'quorum',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface IdArguments {
	self: RawTransactionArgument<string>;
}
export interface IdOptions {
	package?: string;
	arguments: IdArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string, string];
}
export function id(options: IdOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'pool',
			function: 'id',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
