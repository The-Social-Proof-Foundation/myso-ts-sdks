// Copyright (c) Mysten Labs, Inc.
// Copyright (c) The Social Proof Foundation, LLC.
// SPDX-License-Identifier: Apache-2.0

export { MultiSigSigner } from './signer.js';
export { type MultiSigStruct, MultiSigPublicKey, parsePartialSignatures } from './publickey.js';
export {
	createSocialAccount,
	isSocialAccountPublicKey,
	parseMultiSigSignature,
	verifyMultiSigEd25519Member,
	SocialAccountSigner,
	SOCIAL_ACCOUNT_PHRASE_INDEX,
	SOCIAL_ACCOUNT_ZKLOGIN_INDEX,
	type ParsedMultiSigSignature,
	type SocialAccount,
	type SocialAccountZkIdentity,
	type SocialAccountZkLoginMember,
} from './social-account.js';
