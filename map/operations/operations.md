<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 14 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### allocateStaticIp

- **Signature**: `allocateStaticIp(request: Operations.AllocateStaticIpRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AllocateStaticIpError>`
- **Wire**: `POST /#AllocateStaticIp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.AllocateStaticIpError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AllocateStaticIpRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailOperationsApi` | `xAmzTargetAmazonLightsailOperationsApiSchema` | `src/models/xamz-target-amazon-lightsail-operations-api.ts` |

### closeInstancePublicPorts2

- **Signature**: `closeInstancePublicPorts2(request: Operations.CloseInstancePublicPorts2Request, options?: RequestOptions): ApiPromise<undefined, Operations.CloseInstancePublicPorts2Error>`
- **Wire**: `POST /#CloseInstancePublicPorts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.CloseInstancePublicPorts2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CloseInstancePublicPorts2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCloseInstancePublicPorts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCloseInstancePublicPorts` | `xAmzTargetCloseInstancePublicPortsSchema` | `src/models/xamz-target-close-instance-public-ports.ts` |

### copySnapshot

- **Signature**: `copySnapshot(request: Operations.CopySnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CopySnapshotError>`
- **Wire**: `POST /#CopySnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.CopySnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CopySnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCopySnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCopySnapshot` | `xAmzTargetCopySnapshotSchema` | `src/models/xamz-target-copy-snapshot.ts` |

### downloadDefaultKeyPair2

- **Signature**: `downloadDefaultKeyPair2(request: Operations.DownloadDefaultKeyPair2Request, options?: RequestOptions): ApiPromise<undefined, Operations.DownloadDefaultKeyPair2Error>`
- **Wire**: `POST /#DownloadDefaultKeyPair`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.DownloadDefaultKeyPair2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DownloadDefaultKeyPair2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDownloadDefaultKeyPair` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDownloadDefaultKeyPair` | `xAmzTargetDownloadDefaultKeyPairSchema` | `src/models/xamz-target-download-default-key-pair.ts` |

### getOperation

- **Signature**: `getOperation(request: Operations.GetOperationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetOperationError>`
- **Wire**: `POST /#GetOperation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.GetOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetOperationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOperation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOperation` | `xAmzTargetGetOperationSchema` | `src/models/xamz-target-get-operation.ts` |

### getOperations

- **Signature**: `getOperations(request: Operations.GetOperationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetOperationsError>`
- **Wire**: `POST /#GetOperations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.GetOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetOperationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOperations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOperations` | `xAmzTargetGetOperationsSchema` | `src/models/xamz-target-get-operations.ts` |

### getOperationsForResource

- **Signature**: `getOperationsForResource(request: Operations.GetOperationsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetOperationsForResourceError>`
- **Wire**: `POST /#GetOperationsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.GetOperationsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetOperationsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOperationsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOperationsForResource` | `xAmzTargetGetOperationsForResourceSchema` | `src/models/xamz-target-get-operations-for-resource.ts` |

### isVpcPeered2

- **Signature**: `isVpcPeered2(request: Operations.IsVpcPeered2Request, options?: RequestOptions): ApiPromise<undefined, Operations.IsVpcPeered2Error>`
- **Wire**: `POST /#IsVpcPeered`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.IsVpcPeered2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.IsVpcPeered2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetIsVpcPeered` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetIsVpcPeered` | `xAmzTargetIsVpcPeeredSchema` | `src/models/xamz-target-is-vpc-peered.ts` |

### openInstancePublicPorts2

- **Signature**: `openInstancePublicPorts2(request: Operations.OpenInstancePublicPorts2Request, options?: RequestOptions): ApiPromise<undefined, Operations.OpenInstancePublicPorts2Error>`
- **Wire**: `POST /#OpenInstancePublicPorts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.OpenInstancePublicPorts2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.OpenInstancePublicPorts2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetOpenInstancePublicPorts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetOpenInstancePublicPorts` | `xAmzTargetOpenInstancePublicPortsSchema` | `src/models/xamz-target-open-instance-public-ports.ts` |

### peerVpc2

- **Signature**: `peerVpc2(request: Operations.PeerVpc2Request, options?: RequestOptions): ApiPromise<undefined, Operations.PeerVpc2Error>`
- **Wire**: `POST /#PeerVpc`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.PeerVpc2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PeerVpc2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPeerVpc` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPeerVpc` | `xAmzTargetPeerVpcSchema` | `src/models/xamz-target-peer-vpc.ts` |

### rebootInstance2

- **Signature**: `rebootInstance2(request: Operations.RebootInstance2Request, options?: RequestOptions): ApiPromise<undefined, Operations.RebootInstance2Error>`
- **Wire**: `POST /#RebootInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.RebootInstance2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RebootInstance2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRebootInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRebootInstance` | `xAmzTargetRebootInstanceSchema` | `src/models/xamz-target-reboot-instance.ts` |

### rebootRelationalDatabase

- **Signature**: `rebootRelationalDatabase(request: Operations.RebootRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RebootRelationalDatabaseError>`
- **Wire**: `POST /#RebootRelationalDatabase`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.RebootRelationalDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RebootRelationalDatabaseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRebootRelationalDatabase` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRebootRelationalDatabase` | `xAmzTargetRebootRelationalDatabaseSchema` | `src/models/xamz-target-reboot-relational-database.ts` |

### releaseStaticIp

- **Signature**: `releaseStaticIp(request: Operations.ReleaseStaticIpRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ReleaseStaticIpError>`
- **Wire**: `POST /#ReleaseStaticIp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.ReleaseStaticIpError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ReleaseStaticIpRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetReleaseStaticIp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetReleaseStaticIp` | `xAmzTargetReleaseStaticIpSchema` | `src/models/xamz-target-release-static-ip.ts` |

### unpeerVpc2

- **Signature**: `unpeerVpc2(request: Operations.UnpeerVpc2Request, options?: RequestOptions): ApiPromise<undefined, Operations.UnpeerVpc2Error>`
- **Wire**: `POST /#UnpeerVpc`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Operations.UnpeerVpc2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UnpeerVpc2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUnpeerVpc` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUnpeerVpc` | `xAmzTargetUnpeerVpcSchema` | `src/models/xamz-target-unpeer-vpc.ts` |

