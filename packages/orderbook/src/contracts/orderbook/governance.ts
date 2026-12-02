/**************************************************************
 * THIS FILE IS GENERATED AND SHOULD NOT BE MANUALLY MODIFIED *
 **************************************************************/

/**
 * Governance module holds the fee parameters of the `Pool` it is attached to. The
 * orderbook admin schedules changes, which apply at the start of the next epoch so
 * fills in the current epoch always use the terms they were quoted at.
 */

import { MoveStruct } from '../utils/index.js';
import { bcs } from '@socialproof/myso/bcs';
import * as trade_params from './trade_params.js';
const $moduleName = '@orderbook/core::governance';
export const Governance = new MoveStruct({
	name: `${$moduleName}::Governance`,
	fields: {
		/** Tracks refreshes. */
		epoch: bcs.u64(),
		/** If Pool is whitelisted. */
		whitelisted: bcs.bool(),
		/** If Pool is stable or volatile. */
		stable: bcs.bool(),
		/** Trade parameters for the current epoch. */
		trade_params: trade_params.TradeParams,
		/** Trade parameters for the next epoch. */
		next_trade_params: trade_params.TradeParams,
	},
});
export const TradeParamsUpdateEvent = new MoveStruct({
	name: `${$moduleName}::TradeParamsUpdateEvent`,
	fields: {
		pool_id: bcs.Address,
		taker_fee: bcs.u64(),
		maker_fee: bcs.u64(),
		maker_rebate_share: bcs.u64(),
	},
});
