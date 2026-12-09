<!-- Generated file — do not edit; regenerated with the SDK. -->

# RelationalDatabases — operations

Accessor: `client.relationalDatabases` · Source: `src/resources/relational-databases.ts` · 22 operations · Request and error types: namespace `RelationalDatabases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRelationalDatabase

- **Signature**: `createRelationalDatabase(request: RelationalDatabases.CreateRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.CreateRelationalDatabaseError>`
- **Wire**: `POST /#CreateRelationalDatabase`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.CreateRelationalDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.CreateRelationalDatabaseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailRelationalDatabasesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailRelationalDatabasesApi` | `xAmzTargetAmazonLightsailRelationalDatabasesApiSchema` | `src/models/xamz-target-amazon-lightsail-relational-databases-api.ts` |

### createRelationalDatabaseFromSnapshot

- **Signature**: `createRelationalDatabaseFromSnapshot(request: RelationalDatabases.CreateRelationalDatabaseFromSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.CreateRelationalDatabaseFromSnapshotError>`
- **Wire**: `POST /#CreateRelationalDatabaseFromSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.CreateRelationalDatabaseFromSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.CreateRelationalDatabaseFromSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateRelationalDatabaseFromSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateRelationalDatabaseFromSnapshot` | `xAmzTargetCreateRelationalDatabaseFromSnapshotSchema` | `src/models/xamz-target-create-relational-database-from-snapshot.ts` |

### createRelationalDatabaseSnapshot

- **Signature**: `createRelationalDatabaseSnapshot(request: RelationalDatabases.CreateRelationalDatabaseSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.CreateRelationalDatabaseSnapshotError>`
- **Wire**: `POST /#CreateRelationalDatabaseSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.CreateRelationalDatabaseSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.CreateRelationalDatabaseSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateRelationalDatabaseSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateRelationalDatabaseSnapshot` | `xAmzTargetCreateRelationalDatabaseSnapshotSchema` | `src/models/xamz-target-create-relational-database-snapshot.ts` |

### deleteRelationalDatabase

- **Signature**: `deleteRelationalDatabase(request: RelationalDatabases.DeleteRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.DeleteRelationalDatabaseError>`
- **Wire**: `POST /#DeleteRelationalDatabase`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.DeleteRelationalDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.DeleteRelationalDatabaseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRelationalDatabase` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRelationalDatabase` | `xAmzTargetDeleteRelationalDatabaseSchema` | `src/models/xamz-target-delete-relational-database.ts` |

### deleteRelationalDatabaseSnapshot

- **Signature**: `deleteRelationalDatabaseSnapshot(request: RelationalDatabases.DeleteRelationalDatabaseSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.DeleteRelationalDatabaseSnapshotError>`
- **Wire**: `POST /#DeleteRelationalDatabaseSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.DeleteRelationalDatabaseSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.DeleteRelationalDatabaseSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRelationalDatabaseSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRelationalDatabaseSnapshot` | `xAmzTargetDeleteRelationalDatabaseSnapshotSchema` | `src/models/xamz-target-delete-relational-database-snapshot.ts` |

### getRelationalDatabase

- **Signature**: `getRelationalDatabase(request: RelationalDatabases.GetRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseError>`
- **Wire**: `POST /#GetRelationalDatabase`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabase` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabase` | `xAmzTargetGetRelationalDatabaseSchema` | `src/models/xamz-target-get-relational-database.ts` |

### getRelationalDatabaseBlueprints

- **Signature**: `getRelationalDatabaseBlueprints(request: RelationalDatabases.GetRelationalDatabaseBlueprintsRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseBlueprintsError>`
- **Wire**: `POST /#GetRelationalDatabaseBlueprints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseBlueprintsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseBlueprintsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabaseBlueprints` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabaseBlueprints` | `xAmzTargetGetRelationalDatabaseBlueprintsSchema` | `src/models/xamz-target-get-relational-database-blueprints.ts` |

### getRelationalDatabaseBundles

- **Signature**: `getRelationalDatabaseBundles(request: RelationalDatabases.GetRelationalDatabaseBundlesRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseBundlesError>`
- **Wire**: `POST /#GetRelationalDatabaseBundles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseBundlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseBundlesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabaseBundles` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabaseBundles` | `xAmzTargetGetRelationalDatabaseBundlesSchema` | `src/models/xamz-target-get-relational-database-bundles.ts` |

### getRelationalDatabaseEvents

- **Signature**: `getRelationalDatabaseEvents(request: RelationalDatabases.GetRelationalDatabaseEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseEventsError>`
- **Wire**: `POST /#GetRelationalDatabaseEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabaseEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabaseEvents` | `xAmzTargetGetRelationalDatabaseEventsSchema` | `src/models/xamz-target-get-relational-database-events.ts` |

### getRelationalDatabaseLogEvents

- **Signature**: `getRelationalDatabaseLogEvents(request: RelationalDatabases.GetRelationalDatabaseLogEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseLogEventsError>`
- **Wire**: `POST /#GetRelationalDatabaseLogEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseLogEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseLogEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabaseLogEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabaseLogEvents` | `xAmzTargetGetRelationalDatabaseLogEventsSchema` | `src/models/xamz-target-get-relational-database-log-events.ts` |

### getRelationalDatabaseLogStreams

- **Signature**: `getRelationalDatabaseLogStreams(request: RelationalDatabases.GetRelationalDatabaseLogStreamsRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseLogStreamsError>`
- **Wire**: `POST /#GetRelationalDatabaseLogStreams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseLogStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseLogStreamsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabaseLogStreams` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabaseLogStreams` | `xAmzTargetGetRelationalDatabaseLogStreamsSchema` | `src/models/xamz-target-get-relational-database-log-streams.ts` |

### getRelationalDatabaseMasterUserPassword

- **Signature**: `getRelationalDatabaseMasterUserPassword(request: RelationalDatabases.GetRelationalDatabaseMasterUserPasswordRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseMasterUserPasswordError>`
- **Wire**: `POST /#GetRelationalDatabaseMasterUserPassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseMasterUserPasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseMasterUserPasswordRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabaseMasterUserPassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabaseMasterUserPassword` | `xAmzTargetGetRelationalDatabaseMasterUserPasswordSchema` | `src/models/xamz-target-get-relational-database-master-user-password.ts` |

### getRelationalDatabaseMetricData

- **Signature**: `getRelationalDatabaseMetricData(request: RelationalDatabases.GetRelationalDatabaseMetricDataRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseMetricDataError>`
- **Wire**: `POST /#GetRelationalDatabaseMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseMetricDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabaseMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabaseMetricData` | `xAmzTargetGetRelationalDatabaseMetricDataSchema` | `src/models/xamz-target-get-relational-database-metric-data.ts` |

### getRelationalDatabaseParameters

- **Signature**: `getRelationalDatabaseParameters(request: RelationalDatabases.GetRelationalDatabaseParametersRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseParametersError>`
- **Wire**: `POST /#GetRelationalDatabaseParameters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseParametersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseParametersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabaseParameters` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabaseParameters` | `xAmzTargetGetRelationalDatabaseParametersSchema` | `src/models/xamz-target-get-relational-database-parameters.ts` |

### getRelationalDatabaseSnapshot

- **Signature**: `getRelationalDatabaseSnapshot(request: RelationalDatabases.GetRelationalDatabaseSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseSnapshotError>`
- **Wire**: `POST /#GetRelationalDatabaseSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabaseSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabaseSnapshot` | `xAmzTargetGetRelationalDatabaseSnapshotSchema` | `src/models/xamz-target-get-relational-database-snapshot.ts` |

### getRelationalDatabaseSnapshots

- **Signature**: `getRelationalDatabaseSnapshots(request: RelationalDatabases.GetRelationalDatabaseSnapshotsRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseSnapshotsError>`
- **Wire**: `POST /#GetRelationalDatabaseSnapshots`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabaseSnapshotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabaseSnapshotsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabaseSnapshots` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabaseSnapshots` | `xAmzTargetGetRelationalDatabaseSnapshotsSchema` | `src/models/xamz-target-get-relational-database-snapshots.ts` |

### getRelationalDatabases

- **Signature**: `getRelationalDatabases(request: RelationalDatabases.GetRelationalDatabasesRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabasesError>`
- **Wire**: `POST /#GetRelationalDatabases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.GetRelationalDatabasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.GetRelationalDatabasesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRelationalDatabases` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRelationalDatabases` | `xAmzTargetGetRelationalDatabasesSchema` | `src/models/xamz-target-get-relational-databases.ts` |

### rebootRelationalDatabase2

- **Signature**: `rebootRelationalDatabase2(request: RelationalDatabases.RebootRelationalDatabase2Request, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.RebootRelationalDatabase2Error>`
- **Wire**: `POST /#RebootRelationalDatabase`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.RebootRelationalDatabase2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.RebootRelationalDatabase2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRebootRelationalDatabase` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRebootRelationalDatabase` | `xAmzTargetRebootRelationalDatabaseSchema` | `src/models/xamz-target-reboot-relational-database.ts` |

### startRelationalDatabase

- **Signature**: `startRelationalDatabase(request: RelationalDatabases.StartRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.StartRelationalDatabaseError>`
- **Wire**: `POST /#StartRelationalDatabase`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.StartRelationalDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.StartRelationalDatabaseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartRelationalDatabase` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartRelationalDatabase` | `xAmzTargetStartRelationalDatabaseSchema` | `src/models/xamz-target-start-relational-database.ts` |

### stopRelationalDatabase

- **Signature**: `stopRelationalDatabase(request: RelationalDatabases.StopRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.StopRelationalDatabaseError>`
- **Wire**: `POST /#StopRelationalDatabase`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.StopRelationalDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.StopRelationalDatabaseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopRelationalDatabase` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopRelationalDatabase` | `xAmzTargetStopRelationalDatabaseSchema` | `src/models/xamz-target-stop-relational-database.ts` |

### updateRelationalDatabase

- **Signature**: `updateRelationalDatabase(request: RelationalDatabases.UpdateRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.UpdateRelationalDatabaseError>`
- **Wire**: `POST /#UpdateRelationalDatabase`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.UpdateRelationalDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.UpdateRelationalDatabaseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRelationalDatabase` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRelationalDatabase` | `xAmzTargetUpdateRelationalDatabaseSchema` | `src/models/xamz-target-update-relational-database.ts` |

### updateRelationalDatabaseParameters

- **Signature**: `updateRelationalDatabaseParameters(request: RelationalDatabases.UpdateRelationalDatabaseParametersRequestParams, options?: RequestOptions): ApiPromise<undefined, RelationalDatabases.UpdateRelationalDatabaseParametersError>`
- **Wire**: `POST /#UpdateRelationalDatabaseParameters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `RelationalDatabases.UpdateRelationalDatabaseParametersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelationalDatabases.UpdateRelationalDatabaseParametersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRelationalDatabaseParameters` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRelationalDatabaseParameters` | `xAmzTargetUpdateRelationalDatabaseParametersSchema` | `src/models/xamz-target-update-relational-database-parameters.ts` |

