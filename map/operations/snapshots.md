<!-- Generated file — do not edit; regenerated with the SDK. -->

# Snapshots — operations

Accessor: `client.snapshots` · Source: `src/resources/snapshots.ts` · 15 operations · Request and error types: namespace `Snapshots`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### copySnapshot2

- **Signature**: `copySnapshot2(request: Snapshots.CopySnapshot2Request, options?: RequestOptions): ApiPromise<undefined, Snapshots.CopySnapshot2Error>`
- **Wire**: `POST /#CopySnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.CopySnapshot2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.CopySnapshot2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCopySnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCopySnapshot` | `xAmzTargetCopySnapshotSchema` | `src/models/xamz-target-copy-snapshot.ts` |

### createDiskFromSnapshot

- **Signature**: `createDiskFromSnapshot(request: Snapshots.CreateDiskFromSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.CreateDiskFromSnapshotError>`
- **Wire**: `POST /#CreateDiskFromSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.CreateDiskFromSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.CreateDiskFromSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDiskFromSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDiskFromSnapshot` | `xAmzTargetCreateDiskFromSnapshotSchema` | `src/models/xamz-target-create-disk-from-snapshot.ts` |

### createDiskSnapshot

- **Signature**: `createDiskSnapshot(request: Snapshots.CreateDiskSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.CreateDiskSnapshotError>`
- **Wire**: `POST /#CreateDiskSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.CreateDiskSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.CreateDiskSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDiskSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDiskSnapshot` | `xAmzTargetCreateDiskSnapshotSchema` | `src/models/xamz-target-create-disk-snapshot.ts` |

### createInstanceSnapshot

- **Signature**: `createInstanceSnapshot(request: Snapshots.CreateInstanceSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.CreateInstanceSnapshotError>`
- **Wire**: `POST /#CreateInstanceSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.CreateInstanceSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.CreateInstanceSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateInstanceSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateInstanceSnapshot` | `xAmzTargetCreateInstanceSnapshotSchema` | `src/models/xamz-target-create-instance-snapshot.ts` |

### createInstancesFromSnapshot2

- **Signature**: `createInstancesFromSnapshot2(request: Snapshots.CreateInstancesFromSnapshot2Request, options?: RequestOptions): ApiPromise<undefined, Snapshots.CreateInstancesFromSnapshot2Error>`
- **Wire**: `POST /#CreateInstancesFromSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.CreateInstancesFromSnapshot2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.CreateInstancesFromSnapshot2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateInstancesFromSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateInstancesFromSnapshot` | `xAmzTargetCreateInstancesFromSnapshotSchema` | `src/models/xamz-target-create-instances-from-snapshot.ts` |

### deleteAutoSnapshot

- **Signature**: `deleteAutoSnapshot(request: Snapshots.DeleteAutoSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.DeleteAutoSnapshotError>`
- **Wire**: `POST /#DeleteAutoSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.DeleteAutoSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.DeleteAutoSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAutoSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAutoSnapshot` | `xAmzTargetDeleteAutoSnapshotSchema` | `src/models/xamz-target-delete-auto-snapshot.ts` |

### deleteDiskSnapshot

- **Signature**: `deleteDiskSnapshot(request: Snapshots.DeleteDiskSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.DeleteDiskSnapshotError>`
- **Wire**: `POST /#DeleteDiskSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.DeleteDiskSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.DeleteDiskSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDiskSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDiskSnapshot` | `xAmzTargetDeleteDiskSnapshotSchema` | `src/models/xamz-target-delete-disk-snapshot.ts` |

### deleteInstanceSnapshot

- **Signature**: `deleteInstanceSnapshot(request: Snapshots.DeleteInstanceSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.DeleteInstanceSnapshotError>`
- **Wire**: `POST /#DeleteInstanceSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.DeleteInstanceSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.DeleteInstanceSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteInstanceSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteInstanceSnapshot` | `xAmzTargetDeleteInstanceSnapshotSchema` | `src/models/xamz-target-delete-instance-snapshot.ts` |

### exportSnapshot

- **Signature**: `exportSnapshot(request: Snapshots.ExportSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.ExportSnapshotError>`
- **Wire**: `POST /#ExportSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.ExportSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.ExportSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailSnapshotsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailSnapshotsApi` | `xAmzTargetAmazonLightsailSnapshotsApiSchema` | `src/models/xamz-target-amazon-lightsail-snapshots-api.ts` |

### getAutoSnapshots

- **Signature**: `getAutoSnapshots(request: Snapshots.GetAutoSnapshotsRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.GetAutoSnapshotsError>`
- **Wire**: `POST /#GetAutoSnapshots`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.GetAutoSnapshotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.GetAutoSnapshotsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAutoSnapshots` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAutoSnapshots` | `xAmzTargetGetAutoSnapshotsSchema` | `src/models/xamz-target-get-auto-snapshots.ts` |

### getDiskSnapshot

- **Signature**: `getDiskSnapshot(request: Snapshots.GetDiskSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.GetDiskSnapshotError>`
- **Wire**: `POST /#GetDiskSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.GetDiskSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.GetDiskSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDiskSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDiskSnapshot` | `xAmzTargetGetDiskSnapshotSchema` | `src/models/xamz-target-get-disk-snapshot.ts` |

### getDiskSnapshots

- **Signature**: `getDiskSnapshots(request: Snapshots.GetDiskSnapshotsRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.GetDiskSnapshotsError>`
- **Wire**: `POST /#GetDiskSnapshots`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.GetDiskSnapshotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.GetDiskSnapshotsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDiskSnapshots` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDiskSnapshots` | `xAmzTargetGetDiskSnapshotsSchema` | `src/models/xamz-target-get-disk-snapshots.ts` |

### getExportSnapshotRecords

- **Signature**: `getExportSnapshotRecords(request: Snapshots.GetExportSnapshotRecordsRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.GetExportSnapshotRecordsError>`
- **Wire**: `POST /#GetExportSnapshotRecords`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.GetExportSnapshotRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.GetExportSnapshotRecordsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetExportSnapshotRecords` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetExportSnapshotRecords` | `xAmzTargetGetExportSnapshotRecordsSchema` | `src/models/xamz-target-get-export-snapshot-records.ts` |

### getInstanceSnapshot

- **Signature**: `getInstanceSnapshot(request: Snapshots.GetInstanceSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.GetInstanceSnapshotError>`
- **Wire**: `POST /#GetInstanceSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.GetInstanceSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.GetInstanceSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstanceSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstanceSnapshot` | `xAmzTargetGetInstanceSnapshotSchema` | `src/models/xamz-target-get-instance-snapshot.ts` |

### getInstanceSnapshots

- **Signature**: `getInstanceSnapshots(request: Snapshots.GetInstanceSnapshotsRequestParams, options?: RequestOptions): ApiPromise<undefined, Snapshots.GetInstanceSnapshotsError>`
- **Wire**: `POST /#GetInstanceSnapshots`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Snapshots.GetInstanceSnapshotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Snapshots.GetInstanceSnapshotsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstanceSnapshots` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstanceSnapshots` | `xAmzTargetGetInstanceSnapshotsSchema` | `src/models/xamz-target-get-instance-snapshots.ts` |

