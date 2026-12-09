<!-- Generated file — do not edit; regenerated with the SDK. -->

# Buckets — operations

Accessor: `client.buckets` · Source: `src/resources/buckets.ts` · 11 operations · Request and error types: namespace `Buckets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBucket

- **Signature**: `createBucket(request: Buckets.CreateBucketRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.CreateBucketError>`
- **Wire**: `POST /#CreateBucket`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.CreateBucketError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.CreateBucketRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailBucketsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailBucketsApi` | `xAmzTargetAmazonLightsailBucketsApiSchema` | `src/models/xamz-target-amazon-lightsail-buckets-api.ts` |

### createBucketAccessKey

- **Signature**: `createBucketAccessKey(request: Buckets.CreateBucketAccessKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.CreateBucketAccessKeyError>`
- **Wire**: `POST /#CreateBucketAccessKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.CreateBucketAccessKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.CreateBucketAccessKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateBucketAccessKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateBucketAccessKey` | `xAmzTargetCreateBucketAccessKeySchema` | `src/models/xamz-target-create-bucket-access-key.ts` |

### deleteBucket

- **Signature**: `deleteBucket(request: Buckets.DeleteBucketRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.DeleteBucketError>`
- **Wire**: `POST /#DeleteBucket`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.DeleteBucketError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.DeleteBucketRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBucket` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBucket` | `xAmzTargetDeleteBucketSchema` | `src/models/xamz-target-delete-bucket.ts` |

### deleteBucketAccessKey

- **Signature**: `deleteBucketAccessKey(request: Buckets.DeleteBucketAccessKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.DeleteBucketAccessKeyError>`
- **Wire**: `POST /#DeleteBucketAccessKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.DeleteBucketAccessKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.DeleteBucketAccessKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBucketAccessKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBucketAccessKey` | `xAmzTargetDeleteBucketAccessKeySchema` | `src/models/xamz-target-delete-bucket-access-key.ts` |

### getBucketAccessKeys

- **Signature**: `getBucketAccessKeys(request: Buckets.GetBucketAccessKeysRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.GetBucketAccessKeysError>`
- **Wire**: `POST /#GetBucketAccessKeys`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.GetBucketAccessKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.GetBucketAccessKeysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBucketAccessKeys` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBucketAccessKeys` | `xAmzTargetGetBucketAccessKeysSchema` | `src/models/xamz-target-get-bucket-access-keys.ts` |

### getBucketBundles

- **Signature**: `getBucketBundles(request: Buckets.GetBucketBundlesRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.GetBucketBundlesError>`
- **Wire**: `POST /#GetBucketBundles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.GetBucketBundlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.GetBucketBundlesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBucketBundles` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBucketBundles` | `xAmzTargetGetBucketBundlesSchema` | `src/models/xamz-target-get-bucket-bundles.ts` |

### getBucketMetricData

- **Signature**: `getBucketMetricData(request: Buckets.GetBucketMetricDataRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.GetBucketMetricDataError>`
- **Wire**: `POST /#GetBucketMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.GetBucketMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.GetBucketMetricDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBucketMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBucketMetricData` | `xAmzTargetGetBucketMetricDataSchema` | `src/models/xamz-target-get-bucket-metric-data.ts` |

### getBuckets

- **Signature**: `getBuckets(request: Buckets.GetBucketsRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.GetBucketsError>`
- **Wire**: `POST /#GetBuckets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.GetBucketsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.GetBucketsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBuckets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBuckets` | `xAmzTargetGetBucketsSchema` | `src/models/xamz-target-get-buckets.ts` |

### setResourceAccessForBucket

- **Signature**: `setResourceAccessForBucket(request: Buckets.SetResourceAccessForBucketRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.SetResourceAccessForBucketError>`
- **Wire**: `POST /#SetResourceAccessForBucket`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.SetResourceAccessForBucketError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.SetResourceAccessForBucketRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetResourceAccessForBucket` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetResourceAccessForBucket` | `xAmzTargetSetResourceAccessForBucketSchema` | `src/models/xamz-target-set-resource-access-for-bucket.ts` |

### updateBucket

- **Signature**: `updateBucket(request: Buckets.UpdateBucketRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.UpdateBucketError>`
- **Wire**: `POST /#UpdateBucket`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.UpdateBucketError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.UpdateBucketRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateBucket` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateBucket` | `xAmzTargetUpdateBucketSchema` | `src/models/xamz-target-update-bucket.ts` |

### updateBucketBundle

- **Signature**: `updateBucketBundle(request: Buckets.UpdateBucketBundleRequestParams, options?: RequestOptions): ApiPromise<undefined, Buckets.UpdateBucketBundleError>`
- **Wire**: `POST /#UpdateBucketBundle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Buckets.UpdateBucketBundleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Buckets.UpdateBucketBundleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateBucketBundle` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateBucketBundle` | `xAmzTargetUpdateBucketBundleSchema` | `src/models/xamz-target-update-bucket-bundle.ts` |

