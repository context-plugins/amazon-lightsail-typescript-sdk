<!-- Generated file — do not edit; regenerated with the SDK. -->

# Regions — operations

Accessor: `client.regions` · Source: `src/resources/regions.ts` · 1 operation · Request and error types: namespace `Regions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRegions

- **Signature**: `getRegions(request: Regions.GetRegionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Regions.GetRegionsError>`
- **Wire**: `POST /#GetRegions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Regions.GetRegionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Regions.GetRegionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailRegionsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailRegionsApi` | `xAmzTargetAmazonLightsailRegionsApiSchema` | `src/models/xamz-target-amazon-lightsail-regions-api.ts` |

