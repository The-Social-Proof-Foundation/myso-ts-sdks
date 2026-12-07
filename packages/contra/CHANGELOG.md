# @socialproof/contra

## 1.0.0

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @socialproof/myso@0.1.0

## 0.1.1

### Patch Changes

- Republish 0.1.0 with real dependency versions; 0.1.0 shipped `workspace:^` ranges that fail to install outside this repo.

## 0.1.0

### Minor Changes

- e4a457d: Add performance-oriented APIs and internal decrypt optimizations:
  - `DiscreteLogTable.createAsync()` builds the discrete-log table off the main thread in browsers (with `@socialproof/contra/workers/compute-table-entries` subpath export)
  - `ContraClient.warmUpProofs()` prefetches bulletproofs WASM before the first transfer
  - `EncryptedAmount.decryptWithInverse()` and `MultiRecipientEncryption.decryptWithInverse()` for batch decrypt under one key inverse
  - Internal hoists and caching on balance reads, auditor key recovery, and `TokenAccount`

  See the README browser startup section for recommended `createAsync` + `warmUpProofs` usage.
