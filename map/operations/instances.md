<!-- Generated file — do not edit; regenerated with the SDK. -->

# Instances — operations

Accessor: `client.instances` · Source: `src/resources/instances.ts` · 19 operations · Request and error types: namespace `Instances`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachInstancesToLoadBalancer

- **Signature**: `attachInstancesToLoadBalancer(request: Instances.AttachInstancesToLoadBalancerRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.AttachInstancesToLoadBalancerError>`
- **Wire**: `POST /#AttachInstancesToLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.AttachInstancesToLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.AttachInstancesToLoadBalancerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailInstancesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailInstancesApi` | `xAmzTargetAmazonLightsailInstancesApiSchema` | `src/models/xamz-target-amazon-lightsail-instances-api.ts` |

### closeInstancePublicPorts

- **Signature**: `closeInstancePublicPorts(request: Instances.CloseInstancePublicPortsRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.CloseInstancePublicPortsError>`
- **Wire**: `POST /#CloseInstancePublicPorts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.CloseInstancePublicPortsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.CloseInstancePublicPortsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCloseInstancePublicPorts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCloseInstancePublicPorts` | `xAmzTargetCloseInstancePublicPortsSchema` | `src/models/xamz-target-close-instance-public-ports.ts` |

### createInstances

- **Signature**: `createInstances(request: Instances.CreateInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.CreateInstancesError>`
- **Wire**: `POST /#CreateInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.CreateInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.CreateInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateInstances` | `xAmzTargetCreateInstancesSchema` | `src/models/xamz-target-create-instances.ts` |

### createInstancesFromSnapshot

- **Signature**: `createInstancesFromSnapshot(request: Instances.CreateInstancesFromSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.CreateInstancesFromSnapshotError>`
- **Wire**: `POST /#CreateInstancesFromSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.CreateInstancesFromSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.CreateInstancesFromSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateInstancesFromSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateInstancesFromSnapshot` | `xAmzTargetCreateInstancesFromSnapshotSchema` | `src/models/xamz-target-create-instances-from-snapshot.ts` |

### deleteInstance

- **Signature**: `deleteInstance(request: Instances.DeleteInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.DeleteInstanceError>`
- **Wire**: `POST /#DeleteInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.DeleteInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.DeleteInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteInstance` | `xAmzTargetDeleteInstanceSchema` | `src/models/xamz-target-delete-instance.ts` |

### detachInstancesFromLoadBalancer

- **Signature**: `detachInstancesFromLoadBalancer(request: Instances.DetachInstancesFromLoadBalancerRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.DetachInstancesFromLoadBalancerError>`
- **Wire**: `POST /#DetachInstancesFromLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.DetachInstancesFromLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.DetachInstancesFromLoadBalancerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetachInstancesFromLoadBalancer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetachInstancesFromLoadBalancer` | `xAmzTargetDetachInstancesFromLoadBalancerSchema` | `src/models/xamz-target-detach-instances-from-load-balancer.ts` |

### getInstance

- **Signature**: `getInstance(request: Instances.GetInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.GetInstanceError>`
- **Wire**: `POST /#GetInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.GetInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.GetInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstance` | `xAmzTargetGetInstanceSchema` | `src/models/xamz-target-get-instance.ts` |

### getInstanceAccessDetails

- **Signature**: `getInstanceAccessDetails(request: Instances.GetInstanceAccessDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.GetInstanceAccessDetailsError>`
- **Wire**: `POST /#GetInstanceAccessDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.GetInstanceAccessDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.GetInstanceAccessDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstanceAccessDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstanceAccessDetails` | `xAmzTargetGetInstanceAccessDetailsSchema` | `src/models/xamz-target-get-instance-access-details.ts` |

### getInstanceMetricData

- **Signature**: `getInstanceMetricData(request: Instances.GetInstanceMetricDataRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.GetInstanceMetricDataError>`
- **Wire**: `POST /#GetInstanceMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.GetInstanceMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.GetInstanceMetricDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstanceMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstanceMetricData` | `xAmzTargetGetInstanceMetricDataSchema` | `src/models/xamz-target-get-instance-metric-data.ts` |

### getInstancePortStates

- **Signature**: `getInstancePortStates(request: Instances.GetInstancePortStatesRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.GetInstancePortStatesError>`
- **Wire**: `POST /#GetInstancePortStates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.GetInstancePortStatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.GetInstancePortStatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstancePortStates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstancePortStates` | `xAmzTargetGetInstancePortStatesSchema` | `src/models/xamz-target-get-instance-port-states.ts` |

### getInstanceState

- **Signature**: `getInstanceState(request: Instances.GetInstanceStateRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.GetInstanceStateError>`
- **Wire**: `POST /#GetInstanceState`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.GetInstanceStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.GetInstanceStateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstanceState` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstanceState` | `xAmzTargetGetInstanceStateSchema` | `src/models/xamz-target-get-instance-state.ts` |

### getInstances

- **Signature**: `getInstances(request: Instances.GetInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.GetInstancesError>`
- **Wire**: `POST /#GetInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.GetInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.GetInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstances` | `xAmzTargetGetInstancesSchema` | `src/models/xamz-target-get-instances.ts` |

### openInstancePublicPorts

- **Signature**: `openInstancePublicPorts(request: Instances.OpenInstancePublicPortsRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.OpenInstancePublicPortsError>`
- **Wire**: `POST /#OpenInstancePublicPorts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.OpenInstancePublicPortsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.OpenInstancePublicPortsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetOpenInstancePublicPorts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetOpenInstancePublicPorts` | `xAmzTargetOpenInstancePublicPortsSchema` | `src/models/xamz-target-open-instance-public-ports.ts` |

### putInstancePublicPorts

- **Signature**: `putInstancePublicPorts(request: Instances.PutInstancePublicPortsRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.PutInstancePublicPortsError>`
- **Wire**: `POST /#PutInstancePublicPorts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.PutInstancePublicPortsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.PutInstancePublicPortsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutInstancePublicPorts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutInstancePublicPorts` | `xAmzTargetPutInstancePublicPortsSchema` | `src/models/xamz-target-put-instance-public-ports.ts` |

### rebootInstance

- **Signature**: `rebootInstance(request: Instances.RebootInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.RebootInstanceError>`
- **Wire**: `POST /#RebootInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.RebootInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.RebootInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRebootInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRebootInstance` | `xAmzTargetRebootInstanceSchema` | `src/models/xamz-target-reboot-instance.ts` |

### setupInstanceHttps

- **Signature**: `setupInstanceHttps(request: Instances.SetupInstanceHttpsRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.SetupInstanceHttpsError>`
- **Wire**: `POST /#SetupInstanceHttps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.SetupInstanceHttpsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.SetupInstanceHttpsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetupInstanceHttps` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetupInstanceHttps` | `xAmzTargetSetupInstanceHttpsSchema` | `src/models/xamz-target-setup-instance-https.ts` |

### startInstance

- **Signature**: `startInstance(request: Instances.StartInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.StartInstanceError>`
- **Wire**: `POST /#StartInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.StartInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.StartInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartInstance` | `xAmzTargetStartInstanceSchema` | `src/models/xamz-target-start-instance.ts` |

### stopInstance

- **Signature**: `stopInstance(request: Instances.StopInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.StopInstanceError>`
- **Wire**: `POST /#StopInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.StopInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.StopInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopInstance` | `xAmzTargetStopInstanceSchema` | `src/models/xamz-target-stop-instance.ts` |

### updateInstanceMetadataOptions

- **Signature**: `updateInstanceMetadataOptions(request: Instances.UpdateInstanceMetadataOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.UpdateInstanceMetadataOptionsError>`
- **Wire**: `POST /#UpdateInstanceMetadataOptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Instances.UpdateInstanceMetadataOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.UpdateInstanceMetadataOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateInstanceMetadataOptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateInstanceMetadataOptions` | `xAmzTargetUpdateInstanceMetadataOptionsSchema` | `src/models/xamz-target-update-instance-metadata-options.ts` |

