<!-- Generated file — do not edit; regenerated with the SDK. -->

# Blockstorage — operations

Accessor: `client.blockstorage` · Source: `src/resources/blockstorage.ts` · 6 operations · Request and error types: namespace `Blockstorage`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachDisk

- **Signature**: `attachDisk(request: Blockstorage.AttachDiskRequestParams, options?: RequestOptions): ApiPromise<undefined, Blockstorage.AttachDiskError>`
- **Wire**: `POST /#AttachDisk`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Blockstorage.AttachDiskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blockstorage.AttachDiskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailBlockstorageApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailBlockstorageApi` | `xAmzTargetAmazonLightsailBlockstorageApiSchema` | `src/models/xamz-target-amazon-lightsail-blockstorage-api.ts` |

### createDisk

- **Signature**: `createDisk(request: Blockstorage.CreateDiskRequestParams, options?: RequestOptions): ApiPromise<undefined, Blockstorage.CreateDiskError>`
- **Wire**: `POST /#CreateDisk`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Blockstorage.CreateDiskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blockstorage.CreateDiskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDisk` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDisk` | `xAmzTargetCreateDiskSchema` | `src/models/xamz-target-create-disk.ts` |

### deleteDisk

- **Signature**: `deleteDisk(request: Blockstorage.DeleteDiskRequestParams, options?: RequestOptions): ApiPromise<undefined, Blockstorage.DeleteDiskError>`
- **Wire**: `POST /#DeleteDisk`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Blockstorage.DeleteDiskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blockstorage.DeleteDiskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDisk` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDisk` | `xAmzTargetDeleteDiskSchema` | `src/models/xamz-target-delete-disk.ts` |

### detachDisk

- **Signature**: `detachDisk(request: Blockstorage.DetachDiskRequestParams, options?: RequestOptions): ApiPromise<undefined, Blockstorage.DetachDiskError>`
- **Wire**: `POST /#DetachDisk`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Blockstorage.DetachDiskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blockstorage.DetachDiskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetachDisk` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetachDisk` | `xAmzTargetDetachDiskSchema` | `src/models/xamz-target-detach-disk.ts` |

### getDisk

- **Signature**: `getDisk(request: Blockstorage.GetDiskRequestParams, options?: RequestOptions): ApiPromise<undefined, Blockstorage.GetDiskError>`
- **Wire**: `POST /#GetDisk`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Blockstorage.GetDiskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blockstorage.GetDiskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDisk` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDisk` | `xAmzTargetGetDiskSchema` | `src/models/xamz-target-get-disk.ts` |

### getDisks

- **Signature**: `getDisks(request: Blockstorage.GetDisksRequestParams, options?: RequestOptions): ApiPromise<undefined, Blockstorage.GetDisksError>`
- **Wire**: `POST /#GetDisks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Blockstorage.GetDisksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blockstorage.GetDisksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDisks` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDisks` | `xAmzTargetGetDisksSchema` | `src/models/xamz-target-get-disks.ts` |

