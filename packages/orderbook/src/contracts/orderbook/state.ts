/**************************************************************
 * THIS FILE IS GENERATED AND SHOULD NOT BE MANUALLY MODIFIED *
 **************************************************************/

/**
 * State module represents the current state of the pool. It maintains all the
 * accounts, history, and fee parameters. It also processes all the transactions
 * and updates the state accordingly.
 */

import { MoveStruct } from '../utils/index.js';
import { bcs } from '@socialproof/myso/bcs';
import * as table from './deps/myso/table.js';
import * as history from './history.js';
import * as governance from './governance.js';
const $moduleName = '@orderbook/core::state';
export const State = new MoveStruct({
	name: `${$moduleName}::State`,
	fields: {
		accounts: table.Table,
		history: history.History,
		governance: governance.Governance,
	},
});
export const TakerFeePenaltyApplied = new MoveStruct({
	name: `${$moduleName}::TakerFeePenaltyApplied`,
	fields: {
		pool_id: bcs.Address,
		balance_manager_id: bcs.Address,
		order_id: bcs.u128(),
		taker_fee_without_penalty: bcs.u64(),
		taker_fee: bcs.u64(),
	},
});
