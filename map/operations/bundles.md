<!-- Generated file — do not edit; regenerated with the SDK. -->

# Bundles — operations

Accessor: `client.bundles` · Source: `src/resources/bundles.ts` · 1 operation · Request and error types: namespace `Bundles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getBundles

- **Signature**: `getBundles(request: Bundles.GetBundlesRequestParams, options?: RequestOptions): ApiPromise<undefined, Bundles.GetBundlesError>`
- **Wire**: `POST /#GetBundles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Bundles.GetBundlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bundles.GetBundlesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailBundlesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailBundlesApi` | `xAmzTargetAmazonLightsailBundlesApiSchema` | `src/models/xamz-target-amazon-lightsail-bundles-api.ts` |

