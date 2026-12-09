<!-- Generated file — do not edit; regenerated with the SDK. -->

# Blueprints — operations

Accessor: `client.blueprints` · Source: `src/resources/blueprints.ts` · 1 operation · Request and error types: namespace `Blueprints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getBlueprints

- **Signature**: `getBlueprints(request: Blueprints.GetBlueprintsRequestParams, options?: RequestOptions): ApiPromise<undefined, Blueprints.GetBlueprintsError>`
- **Wire**: `POST /#GetBlueprints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Blueprints.GetBlueprintsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blueprints.GetBlueprintsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailBlueprintsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailBlueprintsApi` | `xAmzTargetAmazonLightsailBlueprintsApiSchema` | `src/models/xamz-target-amazon-lightsail-blueprints-api.ts` |

