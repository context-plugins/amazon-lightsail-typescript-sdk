<!-- Generated file — do not edit; regenerated with the SDK. -->

# Account — operations

Accessor: `client.account` · Source: `src/resources/account.ts` · 14 operations · Request and error types: namespace `Account`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCloudFormationStack

- **Signature**: `createCloudFormationStack(request: Account.CreateCloudFormationStackRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.CreateCloudFormationStackError>`
- **Wire**: `POST /#CreateCloudFormationStack`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.CreateCloudFormationStackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.CreateCloudFormationStackRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCloudFormationStack` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCloudFormationStack` | `xAmzTargetCreateCloudFormationStackSchema` | `src/models/xamz-target-create-cloud-formation-stack.ts` |

### createGuiSessionAccessDetails

- **Signature**: `createGuiSessionAccessDetails(request: Account.CreateGuiSessionAccessDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.CreateGuiSessionAccessDetailsError>`
- **Wire**: `POST /#CreateGUISessionAccessDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.CreateGuiSessionAccessDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.CreateGuiSessionAccessDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateGuiSessionAccessDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateGuiSessionAccessDetails` | `xAmzTargetCreateGuiSessionAccessDetailsSchema` | `src/models/xamz-target-create-gui-session-access-details.ts` |

### deleteKnownHostKeys

- **Signature**: `deleteKnownHostKeys(request: Account.DeleteKnownHostKeysRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.DeleteKnownHostKeysError>`
- **Wire**: `POST /#DeleteKnownHostKeys`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.DeleteKnownHostKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.DeleteKnownHostKeysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteKnownHostKeys` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteKnownHostKeys` | `xAmzTargetDeleteKnownHostKeysSchema` | `src/models/xamz-target-delete-known-host-keys.ts` |

### disableAddOn

- **Signature**: `disableAddOn(request: Account.DisableAddOnRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.DisableAddOnError>`
- **Wire**: `POST /#DisableAddOn`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.DisableAddOnError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.DisableAddOnRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableAddOn` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableAddOn` | `xAmzTargetDisableAddOnSchema` | `src/models/xamz-target-disable-add-on.ts` |

### enableAddOn

- **Signature**: `enableAddOn(request: Account.EnableAddOnRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.EnableAddOnError>`
- **Wire**: `POST /#EnableAddOn`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.EnableAddOnError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.EnableAddOnRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableAddOn` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableAddOn` | `xAmzTargetEnableAddOnSchema` | `src/models/xamz-target-enable-add-on.ts` |

### getActiveNames

- **Signature**: `getActiveNames(request: Account.GetActiveNamesRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.GetActiveNamesError>`
- **Wire**: `POST /#GetActiveNames`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.GetActiveNamesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.GetActiveNamesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetActiveNames` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetActiveNames` | `xAmzTargetGetActiveNamesSchema` | `src/models/xamz-target-get-active-names.ts` |

### getCloudFormationStackRecords

- **Signature**: `getCloudFormationStackRecords(request: Account.GetCloudFormationStackRecordsRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.GetCloudFormationStackRecordsError>`
- **Wire**: `POST /#GetCloudFormationStackRecords`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.GetCloudFormationStackRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.GetCloudFormationStackRecordsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCloudFormationStackRecords` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCloudFormationStackRecords` | `xAmzTargetGetCloudFormationStackRecordsSchema` | `src/models/xamz-target-get-cloud-formation-stack-records.ts` |

### getProfile

- **Signature**: `getProfile(request: Account.GetProfileRequest, options?: RequestOptions): ApiPromise<undefined, Account.GetProfileError>`
- **Wire**: `POST /#GetProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.GetProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.GetProfileRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetProfile` | `xAmzTargetGetProfileSchema` | `src/models/xamz-target-get-profile.ts` |

### isVpcPeered

- **Signature**: `isVpcPeered(request: Account.IsVpcPeeredRequest, options?: RequestOptions): ApiPromise<undefined, Account.IsVpcPeeredError>`
- **Wire**: `POST /#IsVpcPeered`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.IsVpcPeeredError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.IsVpcPeeredRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### peerVpc

- **Signature**: `peerVpc(request: Account.PeerVpcRequest, options?: RequestOptions): ApiPromise<undefined, Account.PeerVpcError>`
- **Wire**: `POST /#PeerVpc`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.PeerVpcError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.PeerVpcRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPeerVpc` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPeerVpc` | `xAmzTargetPeerVpcSchema` | `src/models/xamz-target-peer-vpc.ts` |

### setIpAddressType

- **Signature**: `setIpAddressType(request: Account.SetIpAddressTypeRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.SetIpAddressTypeError>`
- **Wire**: `POST /#SetIpAddressType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.SetIpAddressTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.SetIpAddressTypeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetIpAddressType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetIpAddressType` | `xAmzTargetSetIpAddressTypeSchema` | `src/models/xamz-target-set-ip-address-type.ts` |

### startGuiSession

- **Signature**: `startGuiSession(request: Account.StartGuiSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.StartGuiSessionError>`
- **Wire**: `POST /#StartGUISession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.StartGuiSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.StartGuiSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartGuiSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartGuiSession` | `xAmzTargetStartGuiSessionSchema` | `src/models/xamz-target-start-gui-session.ts` |

### stopGuiSession

- **Signature**: `stopGuiSession(request: Account.StopGuiSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.StopGuiSessionError>`
- **Wire**: `POST /#StopGUISession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.StopGuiSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.StopGuiSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopGuiSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopGuiSession` | `xAmzTargetStopGuiSessionSchema` | `src/models/xamz-target-stop-gui-session.ts` |

### unpeerVpc

- **Signature**: `unpeerVpc(request: Account.UnpeerVpcRequest, options?: RequestOptions): ApiPromise<undefined, Account.UnpeerVpcError>`
- **Wire**: `POST /#UnpeerVpc`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Account.UnpeerVpcError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.UnpeerVpcRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUnpeerVpc` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUnpeerVpc` | `xAmzTargetUnpeerVpcSchema` | `src/models/xamz-target-unpeer-vpc.ts` |

