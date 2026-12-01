/**************************************************************
 * THIS FILE IS GENERATED AND SHOULD NOT BE MANUALLY MODIFIED *
 **************************************************************/

/** Registry holds all created pools. */

import { MoveStruct, normalizeMoveArguments, type RawTransactionArgument } from '../utils/index.js';
import { bcs, type BcsType } from '@socialproof/myso/bcs';
import { type Transaction } from '@socialproof/myso/transactions';
import * as versioned from './deps/myso/versioned.js';
import * as vec_set from './deps/myso/vec_set.js';
import * as bag from './deps/myso/bag.js';
import * as type_name from './deps/std/type_name.js';
const $moduleName = '@orderbook/core::registry';
export const OrderbookAdminCap = new MoveStruct({
	name: `${$moduleName}::OrderbookAdminCap`,
	fields: {
		id: bcs.Address,
	},
});
export const Registry = new MoveStruct({
	name: `${$moduleName}::Registry`,
	fields: {
		id: bcs.Address,
		inner: versioned.Versioned,
	},
});
export const RegistryInner = new MoveStruct({
	name: `${$moduleName}::RegistryInner`,
	fields: {
		allowed_versions: vec_set.VecSet(bcs.u64()),
		pools: bag.Bag,
		pool_ids: bcs.vector(bcs.Address),
		ecosystem_treasury: bcs.option(bcs.Address),
	},
});
export const PoolKey = new MoveStruct({
	name: `${$moduleName}::PoolKey`,
	fields: {
		base: type_name.TypeName,
		quote: type_name.TypeName,
	},
});
export const StableCoinKey = new MoveStruct({
	name: `${$moduleName}::StableCoinKey`,
	fields: {
		dummy_field: bcs.bool(),
	},
});
export const BalanceManagerKey = new MoveStruct({
	name: `${$moduleName}::BalanceManagerKey`,
	fields: {
		dummy_field: bcs.bool(),
	},
});
export const AppKey = new MoveStruct({
	name: `${$moduleName}::AppKey<phantom App>`,
	fields: {
		dummy_field: bcs.bool(),
	},
});
export const FeeRecipient = new MoveStruct({
	name: `${$moduleName}::FeeRecipient`,
	fields: {
		treasury: bcs.Address,
		wallet: bcs.Address,
	},
});
export interface AuthorizeAppArguments {
	self: RawTransactionArgument<string>;
	AdminCap: RawTransactionArgument<string>;
}
export interface AuthorizeAppOptions {
	package?: string;
	arguments:
		| AuthorizeAppArguments
		| [self: RawTransactionArgument<string>, AdminCap: RawTransactionArgument<string>];
	typeArguments: [string];
}
/** Authorize an application to access protected features of the Orderbook. */
export function authorizeApp(options: AuthorizeAppOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'AdminCap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'authorize_app',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface DeauthorizeAppArguments {
	self: RawTransactionArgument<string>;
	AdminCap: RawTransactionArgument<string>;
}
export interface DeauthorizeAppOptions {
	package?: string;
	arguments:
		| DeauthorizeAppArguments
		| [self: RawTransactionArgument<string>, AdminCap: RawTransactionArgument<string>];
	typeArguments: [string];
}
/** Deauthorize an application by removing its authorization key. */
export function deauthorizeApp(options: DeauthorizeAppOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'AdminCap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'deauthorize_app',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface AssertAppIsAuthorizedArguments {
	self: RawTransactionArgument<string>;
}
export interface AssertAppIsAuthorizedOptions {
	package?: string;
	arguments: AssertAppIsAuthorizedArguments | [self: RawTransactionArgument<string>];
	typeArguments: [string];
}
/**
 * Assert that an application is authorized to access protected features of
 * Orderbook.
 */
export function assertAppIsAuthorized(options: AssertAppIsAuthorizedOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'assert_app_is_authorized',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface CreateOrderbookAdminCapForBootstrapArguments {
	BootstrapKey: RawTransactionArgument<string>;
}
export interface CreateOrderbookAdminCapForBootstrapOptions {
	package?: string;
	arguments:
		| CreateOrderbookAdminCapForBootstrapArguments
		| [BootstrapKey: RawTransactionArgument<string>];
}
/**
 * Create OrderbookAdminCap for bootstrap (called by bootstrap module). Requires
 * BootstrapKey parameter for security; bootstrap entry asserts single use before
 * calling.
 */
export function createOrderbookAdminCapForBootstrap(
	options: CreateOrderbookAdminCapForBootstrapOptions,
) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['BootstrapKey'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'create_orderbook_admin_cap_for_bootstrap',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface BindEcosystemTreasuryArguments<Route extends BcsType<any>> {
	self: RawTransactionArgument<string>;
	Route: RawTransactionArgument<Route>;
	treasury: RawTransactionArgument<string>;
}
export interface BindEcosystemTreasuryOptions<Route extends BcsType<any>> {
	package?: string;
	arguments:
		| BindEcosystemTreasuryArguments<Route>
		| [
				self: RawTransactionArgument<string>,
				Route: RawTransactionArgument<Route>,
				treasury: RawTransactionArgument<string>,
		  ];
	typeArguments: [string];
}
/**
 * Social bootstrap binds the treasury identity once. Payout wallets are resolved
 * per transaction, and an orderbook admin cannot substitute a different treasury.
 */
export function bindEcosystemTreasury<Route extends BcsType<any>>(
	options: BindEcosystemTreasuryOptions<Route>,
) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, `${options.typeArguments[0]}`, '0x2::object::ID'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['self', 'Route', 'treasury'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'bind_ecosystem_treasury',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface EcosystemTreasuryIdArguments {
	self: RawTransactionArgument<string>;
}
export interface EcosystemTreasuryIdOptions {
	package?: string;
	arguments: EcosystemTreasuryIdArguments | [self: RawTransactionArgument<string>];
}
export function ecosystemTreasuryId(options: EcosystemTreasuryIdOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null] satisfies (string | null)[];
	const parameterNames = ['self'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'ecosystem_treasury_id',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface NewFeeRecipientArguments<Route extends BcsType<any>> {
	Route: RawTransactionArgument<Route>;
	treasury: RawTransactionArgument<string>;
	wallet: RawTransactionArgument<string>;
}
export interface NewFeeRecipientOptions<Route extends BcsType<any>> {
	package?: string;
	arguments:
		| NewFeeRecipientArguments<Route>
		| [
				Route: RawTransactionArgument<Route>,
				treasury: RawTransactionArgument<string>,
				wallet: RawTransactionArgument<string>,
		  ];
	typeArguments: [string];
}
export function newFeeRecipient<Route extends BcsType<any>>(
	options: NewFeeRecipientOptions<Route>,
) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [`${options.typeArguments[0]}`, '0x2::object::ID', 'address'] satisfies (
		| string
		| null
	)[];
	const parameterNames = ['Route', 'treasury', 'wallet'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'new_fee_recipient',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface EnableVersionArguments {
	self: RawTransactionArgument<string>;
	version: RawTransactionArgument<number | bigint>;
	Cap: RawTransactionArgument<string>;
}
export interface EnableVersionOptions {
	package?: string;
	arguments:
		| EnableVersionArguments
		| [
				self: RawTransactionArgument<string>,
				version: RawTransactionArgument<number | bigint>,
				Cap: RawTransactionArgument<string>,
		  ];
}
/**
 * Enables a package version Only Admin can enable a package version This function
 * does not have version restrictions
 */
export function enableVersion(options: EnableVersionOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', null] satisfies (string | null)[];
	const parameterNames = ['self', 'version', 'Cap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'enable_version',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface DisableVersionArguments {
	self: RawTransactionArgument<string>;
	version: RawTransactionArgument<number | bigint>;
	Cap: RawTransactionArgument<string>;
}
export interface DisableVersionOptions {
	package?: string;
	arguments:
		| DisableVersionArguments
		| [
				self: RawTransactionArgument<string>,
				version: RawTransactionArgument<number | bigint>,
				Cap: RawTransactionArgument<string>,
		  ];
}
/**
 * Disables a package version Only Admin can disable a package version This
 * function does not have version restrictions
 */
export function disableVersion(options: DisableVersionOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', null] satisfies (string | null)[];
	const parameterNames = ['self', 'version', 'Cap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'disable_version',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface AddStablecoinArguments {
	self: RawTransactionArgument<string>;
	Cap: RawTransactionArgument<string>;
}
export interface AddStablecoinOptions {
	package?: string;
	arguments:
		| AddStablecoinArguments
		| [self: RawTransactionArgument<string>, Cap: RawTransactionArgument<string>];
	typeArguments: [string];
}
/** Adds a stablecoin to the whitelist Only Admin can add stablecoin */
export function addStablecoin(options: AddStablecoinOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'Cap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'add_stablecoin',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface RemoveStablecoinArguments {
	self: RawTransactionArgument<string>;
	Cap: RawTransactionArgument<string>;
}
export interface RemoveStablecoinOptions {
	package?: string;
	arguments:
		| RemoveStablecoinArguments
		| [self: RawTransactionArgument<string>, Cap: RawTransactionArgument<string>];
	typeArguments: [string];
}
/** Removes a stablecoin from the whitelist Only Admin can remove stablecoin */
export function removeStablecoin(options: RemoveStablecoinOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'Cap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'remove_stablecoin',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
			typeArguments: options.typeArguments,
		});
}
export interface InitBalanceManagerMapArguments {
	self: RawTransactionArgument<string>;
	Cap: RawTransactionArgument<string>;
}
export interface InitBalanceManagerMapOptions {
	package?: string;
	arguments:
		| InitBalanceManagerMapArguments
		| [self: RawTransactionArgument<string>, Cap: RawTransactionArgument<string>];
}
/** Adds the BalanceManagerKey dynamic field to the registry */
export function initBalanceManagerMap(options: InitBalanceManagerMapOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'Cap'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'init_balance_manager_map',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface GetBalanceManagerIdsArguments {
	self: RawTransactionArgument<string>;
	owner: RawTransactionArgument<string>;
}
export interface GetBalanceManagerIdsOptions {
	package?: string;
	arguments:
		| GetBalanceManagerIdsArguments
		| [self: RawTransactionArgument<string>, owner: RawTransactionArgument<string>];
}
/** Get the balance manager IDs for a given owner */
export function getBalanceManagerIds(options: GetBalanceManagerIdsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'address'] satisfies (string | null)[];
	const parameterNames = ['self', 'owner'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'get_balance_manager_ids',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface IsStablecoinArguments {
	self: RawTransactionArgument<string>;
	stableType: RawTransactionArgument<string>;
}
export interface IsStablecoinOptions {
	package?: string;
	arguments:
		| IsStablecoinArguments
		| [self: RawTransactionArgument<string>, stableType: RawTransactionArgument<string>];
}
/** Returns whether the given coin is whitelisted */
export function isStablecoin(options: IsStablecoinOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, null] satisfies (string | null)[];
	const parameterNames = ['self', 'stableType'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'is_stablecoin',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
export interface PoolIdsArguments {
	self: RawTransactionArgument<string>;
	start: RawTransactionArgument<number | bigint>;
	limit: RawTransactionArgument<number | bigint>;
}
export interface PoolIdsOptions {
	package?: string;
	arguments:
		| PoolIdsArguments
		| [
				self: RawTransactionArgument<string>,
				start: RawTransactionArgument<number | bigint>,
				limit: RawTransactionArgument<number | bigint>,
		  ];
}
/**
 * Enumerate every created pool, including unregistered pools with outstanding
 * fees.
 */
export function poolIds(options: PoolIdsOptions) {
	const packageAddress = options.package ?? '@orderbook/core';
	const argumentsTypes = [null, 'u64', 'u64'] satisfies (string | null)[];
	const parameterNames = ['self', 'start', 'limit'];
	return (tx: Transaction) =>
		tx.moveCall({
			package: packageAddress,
			module: 'registry',
			function: 'pool_ids',
			arguments: normalizeMoveArguments(options.arguments, argumentsTypes, parameterNames),
		});
}
