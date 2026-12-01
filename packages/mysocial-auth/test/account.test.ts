// Copyright (c) The Social Proof Foundation, LLC.
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from 'vitest';

import { accountLookupMessage, phraseAccountMessage, socialAccountMessage } from '../src/account.js';
import { accountFieldsForSession } from '../src/session-build.js';

// Byte-for-byte with myso-salt-service `security::account`.
describe('account messages', () => {
	const pk = '656bc488c55e1264da1112f803da8e0a8f3b9988a9fdaa0c6fde7f5caa811c35';
	it('formats every message like the salt service', () => {
		expect(socialAccountMessage('https://accounts.google.com', '1', pk, 'n')).toBe(
			`mysocial/account/v1\nhttps://accounts.google.com\n1\n${pk}\nn`,
		);
		expect(phraseAccountMessage(pk, 'n')).toBe(`mysocial/account-phrase/v1\n${pk}\nn`);
		expect(accountLookupMessage(pk, 'n')).toBe(`mysocial/account-lookup/v1\n${pk}\nn`);
	});
});

function jwt(payload: object): string {
	const enc = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '');
	return `${enc({ alg: 'EdDSA' })}.${enc(payload)}.sig`;
}

describe('accountFieldsForSession', () => {
	it('marks a Google/Apple sign-in without an account', () => {
		expect(accountFieldsForSession({}, { needsAccount: true })).toEqual({ needsAccount: true });
	});

	it('reads the account address and infers its kind from the session subject', () => {
		expect(
			accountFieldsForSession({ address: '0xabc' }, { sessionAccessToken: jwt({ sub: 'https://accounts.google.com:1' }) }),
		).toEqual({ accountAddress: '0xabc', accountKind: 'social' });
		expect(
			accountFieldsForSession({ address: '0xabc' }, { sessionAccessToken: jwt({ sub: 'wallet:0xabc' }) }),
		).toEqual({ accountAddress: '0xabc', accountKind: 'phrase' });
		expect(accountFieldsForSession({ address: '0xabc', accountKind: 'phrase' }, {})).toEqual({
			accountAddress: '0xabc',
			accountKind: 'phrase',
		});
	});
});
