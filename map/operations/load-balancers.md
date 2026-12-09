<!-- Generated file — do not edit; regenerated with the SDK. -->

# LoadBalancers — operations

Accessor: `client.loadBalancers` · Source: `src/resources/load-balancers.ts` · 9 operations · Request and error types: namespace `LoadBalancers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachInstancesToLoadBalancer2

- **Signature**: `attachInstancesToLoadBalancer2(request: LoadBalancers.AttachInstancesToLoadBalancer2Request, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.AttachInstancesToLoadBalancer2Error>`
- **Wire**: `POST /#AttachInstancesToLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `LoadBalancers.AttachInstancesToLoadBalancer2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.AttachInstancesToLoadBalancer2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAttachInstancesToLoadBalancer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAttachInstancesToLoadBalancer` | `xAmzTargetAttachInstancesToLoadBalancerSchema` | `src/models/xamz-target-attach-instances-to-load-balancer.ts` |

### createLoadBalancer

- **Signature**: `createLoadBalancer(request: LoadBalancers.CreateLoadBalancerRequestParams, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.CreateLoadBalancerError>`
- **Wire**: `POST /#CreateLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `LoadBalancers.CreateLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.CreateLoadBalancerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailLoadBalancersApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailLoadBalancersApi` | `xAmzTargetAmazonLightsailLoadBalancersApiSchema` | `src/models/xamz-target-amazon-lightsail-load-balancers-api.ts` |

### deleteLoadBalancer

- **Signature**: `deleteLoadBalancer(request: LoadBalancers.DeleteLoadBalancerRequestParams, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.DeleteLoadBalancerError>`
- **Wire**: `POST /#DeleteLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `LoadBalancers.DeleteLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.DeleteLoadBalancerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLoadBalancer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLoadBalancer` | `xAmzTargetDeleteLoadBalancerSchema` | `src/models/xamz-target-delete-load-balancer.ts` |

### detachInstancesFromLoadBalancer2

- **Signature**: `detachInstancesFromLoadBalancer2(request: LoadBalancers.DetachInstancesFromLoadBalancer2Request, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.DetachInstancesFromLoadBalancer2Error>`
- **Wire**: `POST /#DetachInstancesFromLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `LoadBalancers.DetachInstancesFromLoadBalancer2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.DetachInstancesFromLoadBalancer2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetachInstancesFromLoadBalancer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetachInstancesFromLoadBalancer` | `xAmzTargetDetachInstancesFromLoadBalancerSchema` | `src/models/xamz-target-detach-instances-from-load-balancer.ts` |

### getLoadBalancer

- **Signature**: `getLoadBalancer(request: LoadBalancers.GetLoadBalancerRequestParams, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.GetLoadBalancerError>`
- **Wire**: `POST /#GetLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `LoadBalancers.GetLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.GetLoadBalancerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLoadBalancer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLoadBalancer` | `xAmzTargetGetLoadBalancerSchema` | `src/models/xamz-target-get-load-balancer.ts` |

### getLoadBalancerMetricData

- **Signature**: `getLoadBalancerMetricData(request: LoadBalancers.GetLoadBalancerMetricDataRequestParams, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.GetLoadBalancerMetricDataError>`
- **Wire**: `POST /#GetLoadBalancerMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `LoadBalancers.GetLoadBalancerMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.GetLoadBalancerMetricDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLoadBalancerMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLoadBalancerMetricData` | `xAmzTargetGetLoadBalancerMetricDataSchema` | `src/models/xamz-target-get-load-balancer-metric-data.ts` |

### getLoadBalancerTlsPolicies

- **Signature**: `getLoadBalancerTlsPolicies(request: LoadBalancers.GetLoadBalancerTlsPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.GetLoadBalancerTlsPoliciesError>`
- **Wire**: `POST /#GetLoadBalancerTlsPolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `LoadBalancers.GetLoadBalancerTlsPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.GetLoadBalancerTlsPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLoadBalancerTlsPolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLoadBalancerTlsPolicies` | `xAmzTargetGetLoadBalancerTlsPoliciesSchema` | `src/models/xamz-target-get-load-balancer-tls-policies.ts` |

### getLoadBalancers

- **Signature**: `getLoadBalancers(request: LoadBalancers.GetLoadBalancersRequestParams, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.GetLoadBalancersError>`
- **Wire**: `POST /#GetLoadBalancers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `LoadBalancers.GetLoadBalancersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.GetLoadBalancersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLoadBalancers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLoadBalancers` | `xAmzTargetGetLoadBalancersSchema` | `src/models/xamz-target-get-load-balancers.ts` |

### updateLoadBalancerAttribute

- **Signature**: `updateLoadBalancerAttribute(request: LoadBalancers.UpdateLoadBalancerAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.UpdateLoadBalancerAttributeError>`
- **Wire**: `POST /#UpdateLoadBalancerAttribute`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `LoadBalancers.UpdateLoadBalancerAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.UpdateLoadBalancerAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLoadBalancerAttribute` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLoadBalancerAttribute` | `xAmzTargetUpdateLoadBalancerAttributeSchema` | `src/models/xamz-target-update-load-balancer-attribute.ts` |

