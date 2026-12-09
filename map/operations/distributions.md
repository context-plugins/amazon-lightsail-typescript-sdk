<!-- Generated file — do not edit; regenerated with the SDK. -->

# Distributions — operations

Accessor: `client.distributions` · Source: `src/resources/distributions.ts` · 11 operations · Request and error types: namespace `Distributions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachCertificateToDistribution2

- **Signature**: `attachCertificateToDistribution2(request: Distributions.AttachCertificateToDistribution2Request, options?: RequestOptions): ApiPromise<undefined, Distributions.AttachCertificateToDistribution2Error>`
- **Wire**: `POST /#AttachCertificateToDistribution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.AttachCertificateToDistribution2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.AttachCertificateToDistribution2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAttachCertificateToDistribution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAttachCertificateToDistribution` | `xAmzTargetAttachCertificateToDistributionSchema` | `src/models/xamz-target-attach-certificate-to-distribution.ts` |

### createDistribution

- **Signature**: `createDistribution(request: Distributions.CreateDistributionRequestParams, options?: RequestOptions): ApiPromise<undefined, Distributions.CreateDistributionError>`
- **Wire**: `POST /#CreateDistribution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.CreateDistributionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.CreateDistributionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailDistributionsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailDistributionsApi` | `xAmzTargetAmazonLightsailDistributionsApiSchema` | `src/models/xamz-target-amazon-lightsail-distributions-api.ts` |

### deleteDistribution

- **Signature**: `deleteDistribution(request: Distributions.DeleteDistributionRequestParams, options?: RequestOptions): ApiPromise<undefined, Distributions.DeleteDistributionError>`
- **Wire**: `POST /#DeleteDistribution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.DeleteDistributionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.DeleteDistributionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDistribution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDistribution` | `xAmzTargetDeleteDistributionSchema` | `src/models/xamz-target-delete-distribution.ts` |

### detachCertificateFromDistribution2

- **Signature**: `detachCertificateFromDistribution2(request: Distributions.DetachCertificateFromDistribution2Request, options?: RequestOptions): ApiPromise<undefined, Distributions.DetachCertificateFromDistribution2Error>`
- **Wire**: `POST /#DetachCertificateFromDistribution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.DetachCertificateFromDistribution2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.DetachCertificateFromDistribution2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetachCertificateFromDistribution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetachCertificateFromDistribution` | `xAmzTargetDetachCertificateFromDistributionSchema` | `src/models/xamz-target-detach-certificate-from-distribution.ts` |

### getDistributionBundles

- **Signature**: `getDistributionBundles(request: Distributions.GetDistributionBundlesRequest, options?: RequestOptions): ApiPromise<undefined, Distributions.GetDistributionBundlesError>`
- **Wire**: `POST /#GetDistributionBundles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.GetDistributionBundlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.GetDistributionBundlesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDistributionBundles` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDistributionBundles` | `xAmzTargetGetDistributionBundlesSchema` | `src/models/xamz-target-get-distribution-bundles.ts` |

### getDistributionLatestCacheReset

- **Signature**: `getDistributionLatestCacheReset(request: Distributions.GetDistributionLatestCacheResetRequestParams, options?: RequestOptions): ApiPromise<undefined, Distributions.GetDistributionLatestCacheResetError>`
- **Wire**: `POST /#GetDistributionLatestCacheReset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.GetDistributionLatestCacheResetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.GetDistributionLatestCacheResetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDistributionLatestCacheReset` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDistributionLatestCacheReset` | `xAmzTargetGetDistributionLatestCacheResetSchema` | `src/models/xamz-target-get-distribution-latest-cache-reset.ts` |

### getDistributionMetricData

- **Signature**: `getDistributionMetricData(request: Distributions.GetDistributionMetricDataRequestParams, options?: RequestOptions): ApiPromise<undefined, Distributions.GetDistributionMetricDataError>`
- **Wire**: `POST /#GetDistributionMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.GetDistributionMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.GetDistributionMetricDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDistributionMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDistributionMetricData` | `xAmzTargetGetDistributionMetricDataSchema` | `src/models/xamz-target-get-distribution-metric-data.ts` |

### getDistributions

- **Signature**: `getDistributions(request: Distributions.GetDistributionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Distributions.GetDistributionsError>`
- **Wire**: `POST /#GetDistributions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.GetDistributionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.GetDistributionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDistributions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDistributions` | `xAmzTargetGetDistributionsSchema` | `src/models/xamz-target-get-distributions.ts` |

### resetDistributionCache

- **Signature**: `resetDistributionCache(request: Distributions.ResetDistributionCacheRequestParams, options?: RequestOptions): ApiPromise<undefined, Distributions.ResetDistributionCacheError>`
- **Wire**: `POST /#ResetDistributionCache`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.ResetDistributionCacheError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.ResetDistributionCacheRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetResetDistributionCache` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetResetDistributionCache` | `xAmzTargetResetDistributionCacheSchema` | `src/models/xamz-target-reset-distribution-cache.ts` |

### updateDistribution

- **Signature**: `updateDistribution(request: Distributions.UpdateDistributionRequestParams, options?: RequestOptions): ApiPromise<undefined, Distributions.UpdateDistributionError>`
- **Wire**: `POST /#UpdateDistribution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.UpdateDistributionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.UpdateDistributionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDistribution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDistribution` | `xAmzTargetUpdateDistributionSchema` | `src/models/xamz-target-update-distribution.ts` |

### updateDistributionBundle

- **Signature**: `updateDistributionBundle(request: Distributions.UpdateDistributionBundleRequestParams, options?: RequestOptions): ApiPromise<undefined, Distributions.UpdateDistributionBundleError>`
- **Wire**: `POST /#UpdateDistributionBundle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Distributions.UpdateDistributionBundleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Distributions.UpdateDistributionBundleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDistributionBundle` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDistributionBundle` | `xAmzTargetUpdateDistributionBundleSchema` | `src/models/xamz-target-update-distribution-bundle.ts` |

