<!-- Generated file — do not edit; regenerated with the SDK. -->

# Keypairs — operations

Accessor: `client.keypairs` · Source: `src/resources/keypairs.ts` · 6 operations · Request and error types: namespace `Keypairs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createKeyPair

- **Signature**: `createKeyPair(request: Keypairs.CreateKeyPairRequestParams, options?: RequestOptions): ApiPromise<undefined, Keypairs.CreateKeyPairError>`
- **Wire**: `POST /#CreateKeyPair`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Keypairs.CreateKeyPairError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keypairs.CreateKeyPairRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailKeypairsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailKeypairsApi` | `xAmzTargetAmazonLightsailKeypairsApiSchema` | `src/models/xamz-target-amazon-lightsail-keypairs-api.ts` |

### deleteKeyPair

- **Signature**: `deleteKeyPair(request: Keypairs.DeleteKeyPairRequestParams, options?: RequestOptions): ApiPromise<undefined, Keypairs.DeleteKeyPairError>`
- **Wire**: `POST /#DeleteKeyPair`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Keypairs.DeleteKeyPairError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keypairs.DeleteKeyPairRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteKeyPair` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteKeyPair` | `xAmzTargetDeleteKeyPairSchema` | `src/models/xamz-target-delete-key-pair.ts` |

### downloadDefaultKeyPair

- **Signature**: `downloadDefaultKeyPair(request: Keypairs.DownloadDefaultKeyPairRequest, options?: RequestOptions): ApiPromise<undefined, Keypairs.DownloadDefaultKeyPairError>`
- **Wire**: `POST /#DownloadDefaultKeyPair`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Keypairs.DownloadDefaultKeyPairError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keypairs.DownloadDefaultKeyPairRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDownloadDefaultKeyPair` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDownloadDefaultKeyPair` | `xAmzTargetDownloadDefaultKeyPairSchema` | `src/models/xamz-target-download-default-key-pair.ts` |

### getKeyPair

- **Signature**: `getKeyPair(request: Keypairs.GetKeyPairRequestParams, options?: RequestOptions): ApiPromise<undefined, Keypairs.GetKeyPairError>`
- **Wire**: `POST /#GetKeyPair`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Keypairs.GetKeyPairError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keypairs.GetKeyPairRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetKeyPair` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetKeyPair` | `xAmzTargetGetKeyPairSchema` | `src/models/xamz-target-get-key-pair.ts` |

### getKeyPairs

- **Signature**: `getKeyPairs(request: Keypairs.GetKeyPairsRequestParams, options?: RequestOptions): ApiPromise<undefined, Keypairs.GetKeyPairsError>`
- **Wire**: `POST /#GetKeyPairs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Keypairs.GetKeyPairsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keypairs.GetKeyPairsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetKeyPairs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetKeyPairs` | `xAmzTargetGetKeyPairsSchema` | `src/models/xamz-target-get-key-pairs.ts` |

### importKeyPair

- **Signature**: `importKeyPair(request: Keypairs.ImportKeyPairRequestParams, options?: RequestOptions): ApiPromise<undefined, Keypairs.ImportKeyPairError>`
- **Wire**: `POST /#ImportKeyPair`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Keypairs.ImportKeyPairError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keypairs.ImportKeyPairRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetImportKeyPair` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetImportKeyPair` | `xAmzTargetImportKeyPairSchema` | `src/models/xamz-target-import-key-pair.ts` |

