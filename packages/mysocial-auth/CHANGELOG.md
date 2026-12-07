# @socialproof/mysocial-auth

## 0.12.5

### Patch Changes

- Social accounts use an ML-DSA-65 phrase member: `createSocialAccount` and
  `isSocialAccountPublicKey` require it, and `verifyMultiSigPhraseMember` verifies ML-DSA-65 (and
  Ed25519) member signatures (`verifyMultiSigEd25519Member` is deprecated). `SocialAccountSigner`
  takes `requirePq` to stop falling back to the zkLogin member once the network requires
  post-quantum authorization. New helpers: `isPqReady`, `getRequirePqAuthorization`,
  `addPostQuantumAlias` and `enableAddressAliases`.

## 0.12.4

### Patch Changes

- Redirect callback promotes JWT-shaped `code` query param to `id_token` when hash fragment is
  missing (iOS Safari).
- Shared `resolveOAuthSubForSession` prefers provider `id_token.sub` over session JWT composite
  `sub`.
- Popup flow uses the same sub resolution when building sessions.

## 0.12.3

### Patch Changes

- Fix npm publish: `@socialproof/utils` is `^0.0.2` (replaces broken `workspace:^` in 0.12.2).

## 0.12.2

### Patch Changes

- Restored `src/auth.ts` core module (was misplaced in ledgerjs-hw-app-myso); package builds
  correctly again.
- `@socialproof/utils` dependency uses `^0.0.2` for npm consumers.

## 0.12.1

### Patch Changes

- Added session jwt

## 0.12.0

### Minor Changes

- Added keyring passback to the frontend for signing.

## 0.11.0

### Minor Changes

- Passed down keypair to the dapp for local wallets.

## 0.10.0

### Minor Changes

- Added JWT session & local import and generate wallets.

## 0.9.0

### Minor Changes

- Added id_token

## 0.8.0

### Minor Changes

- handleRedirectCallback updates

## 0.7.0

### Minor Changes

- Updated handleRedirectCallback

## 0.6.0

### Minor Changes

- Added support for for salt + sub derivation.

## 0.5.0

### Minor Changes

- added wallet address

## 0.4.0

### Minor Changes

- fixed

## 0.3.0

### Minor Changes

- Fixed auth route

## 0.2.0

### Minor Changes

- improved auth callback

## 0.1.0

### Minor Changes

- Initial release: MySocial Auth SDK for "Login with MySocial" via popup or redirect. Supports PKCE,
  request_id flow, session storage (memory/session/custom), signIn, signOut, getSession, refresh,
  handleRedirectCallback, onAuthStateChange.

## 0.0.1

### Minor Changes

- Initial release: MySocial Auth SDK for "Login with MySocial" via popup or redirect
