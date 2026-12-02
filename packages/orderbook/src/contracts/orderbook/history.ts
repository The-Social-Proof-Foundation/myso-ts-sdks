/**************************************************************
 * THIS FILE IS GENERATED AND SHOULD NOT BE MANUALLY MODIFIED *
 **************************************************************/

/**
 * History module tracks the volume and fee data for the current epoch and past
 * epochs. Past maker fees are used to calculate fills for old orders.
 */

import { MoveStruct } from '../utils/index.js';
import { bcs } from '@socialproof/myso/bcs';
import * as balances from './balances.js';
import * as trade_params from './trade_params.js';
import * as table from './deps/myso/table.js';
const $moduleName = '@orderbook/core::history';
export const Volumes = new MoveStruct({
	name: `${$moduleName}::Volumes`,
	fields: {
		total_volume: bcs.u128(),
		total_fees_collected: balances.Balances,
		maker_rebates_paid: balances.Balances,
		trade_params: trade_params.TradeParams,
	},
});
export const History = new MoveStruct({
	name: `${$moduleName}::History`,
	fields: {
		epoch: bcs.u64(),
		volumes: Volumes,
		historic_volumes: table.Table,
	},
});
export const EpochData = new MoveStruct({
	name: `${$moduleName}::EpochData`,
	fields: {
		epoch: bcs.u64(),
		pool_id: bcs.Address,
		total_volume: bcs.u128(),
		base_fees_collected: bcs.u64(),
		quote_fees_collected: bcs.u64(),
		myso_fees_collected: bcs.u64(),
		base_maker_rebates: bcs.u64(),
		quote_maker_rebates: bcs.u64(),
		myso_maker_rebates: bcs.u64(),
		taker_fee: bcs.u64(),
		maker_fee: bcs.u64(),
		maker_rebate_share: bcs.u64(),
	},
});
