<!-- Generated file — do not edit; regenerated with the SDK. -->

# Setup — operations

Accessor: `client.setup` · Source: `src/resources/setup.ts` · 1 operation · Request and error types: namespace `Setup`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSetupHistory

- **Signature**: `getSetupHistory(request: Setup.GetSetupHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, Setup.GetSetupHistoryError>`
- **Wire**: `POST /#GetSetupHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Setup.GetSetupHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Setup.GetSetupHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailSetupApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailSetupApi` | `xAmzTargetAmazonLightsailSetupApiSchema` | `src/models/xamz-target-amazon-lightsail-setup-api.ts` |

