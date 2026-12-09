<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContainerServices — operations

Accessor: `client.containerServices` · Source: `src/resources/container-services.ts` · 14 operations · Request and error types: namespace `ContainerServices`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContainerService

- **Signature**: `createContainerService(request: ContainerServices.CreateContainerServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.CreateContainerServiceError>`
- **Wire**: `POST /#CreateContainerService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.CreateContainerServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.CreateContainerServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailContainerServicesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailContainerServicesApi` | `xAmzTargetAmazonLightsailContainerServicesApiSchema` | `src/models/xamz-target-amazon-lightsail-container-services-api.ts` |

### createContainerServiceDeployment

- **Signature**: `createContainerServiceDeployment(request: ContainerServices.CreateContainerServiceDeploymentRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.CreateContainerServiceDeploymentError>`
- **Wire**: `POST /#CreateContainerServiceDeployment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.CreateContainerServiceDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.CreateContainerServiceDeploymentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateContainerServiceDeployment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateContainerServiceDeployment` | `xAmzTargetCreateContainerServiceDeploymentSchema` | `src/models/xamz-target-create-container-service-deployment.ts` |

### createContainerServiceRegistryLogin

- **Signature**: `createContainerServiceRegistryLogin(request: ContainerServices.CreateContainerServiceRegistryLoginRequest, options?: RequestOptions): ApiPromise<undefined, ContainerServices.CreateContainerServiceRegistryLoginError>`
- **Wire**: `POST /#CreateContainerServiceRegistryLogin`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.CreateContainerServiceRegistryLoginError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.CreateContainerServiceRegistryLoginRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateContainerServiceRegistryLogin` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateContainerServiceRegistryLogin` | `xAmzTargetCreateContainerServiceRegistryLoginSchema` | `src/models/xamz-target-create-container-service-registry-login.ts` |

### deleteContainerImage

- **Signature**: `deleteContainerImage(request: ContainerServices.DeleteContainerImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.DeleteContainerImageError>`
- **Wire**: `POST /#DeleteContainerImage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.DeleteContainerImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.DeleteContainerImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteContainerImage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteContainerImage` | `xAmzTargetDeleteContainerImageSchema` | `src/models/xamz-target-delete-container-image.ts` |

### deleteContainerService

- **Signature**: `deleteContainerService(request: ContainerServices.DeleteContainerServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.DeleteContainerServiceError>`
- **Wire**: `POST /#DeleteContainerService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.DeleteContainerServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.DeleteContainerServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteContainerService` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteContainerService` | `xAmzTargetDeleteContainerServiceSchema` | `src/models/xamz-target-delete-container-service.ts` |

### getContainerApiMetadata

- **Signature**: `getContainerApiMetadata(request: ContainerServices.GetContainerApiMetadataRequest, options?: RequestOptions): ApiPromise<undefined, ContainerServices.GetContainerApiMetadataError>`
- **Wire**: `POST /#GetContainerAPIMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.GetContainerApiMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.GetContainerApiMetadataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContainerApiMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContainerApiMetadata` | `xAmzTargetGetContainerApiMetadataSchema` | `src/models/xamz-target-get-container-api-metadata.ts` |

### getContainerImages

- **Signature**: `getContainerImages(request: ContainerServices.GetContainerImagesRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.GetContainerImagesError>`
- **Wire**: `POST /#GetContainerImages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.GetContainerImagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.GetContainerImagesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContainerImages` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContainerImages` | `xAmzTargetGetContainerImagesSchema` | `src/models/xamz-target-get-container-images.ts` |

### getContainerLog

- **Signature**: `getContainerLog(request: ContainerServices.GetContainerLogRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.GetContainerLogError>`
- **Wire**: `POST /#GetContainerLog`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.GetContainerLogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.GetContainerLogRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContainerLog` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContainerLog` | `xAmzTargetGetContainerLogSchema` | `src/models/xamz-target-get-container-log.ts` |

### getContainerServiceDeployments

- **Signature**: `getContainerServiceDeployments(request: ContainerServices.GetContainerServiceDeploymentsRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.GetContainerServiceDeploymentsError>`
- **Wire**: `POST /#GetContainerServiceDeployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.GetContainerServiceDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.GetContainerServiceDeploymentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContainerServiceDeployments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContainerServiceDeployments` | `xAmzTargetGetContainerServiceDeploymentsSchema` | `src/models/xamz-target-get-container-service-deployments.ts` |

### getContainerServiceMetricData

- **Signature**: `getContainerServiceMetricData(request: ContainerServices.GetContainerServiceMetricDataRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.GetContainerServiceMetricDataError>`
- **Wire**: `POST /#GetContainerServiceMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.GetContainerServiceMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.GetContainerServiceMetricDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContainerServiceMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContainerServiceMetricData` | `xAmzTargetGetContainerServiceMetricDataSchema` | `src/models/xamz-target-get-container-service-metric-data.ts` |

### getContainerServicePowers

- **Signature**: `getContainerServicePowers(request: ContainerServices.GetContainerServicePowersRequest, options?: RequestOptions): ApiPromise<undefined, ContainerServices.GetContainerServicePowersError>`
- **Wire**: `POST /#GetContainerServicePowers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.GetContainerServicePowersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.GetContainerServicePowersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContainerServicePowers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContainerServicePowers` | `xAmzTargetGetContainerServicePowersSchema` | `src/models/xamz-target-get-container-service-powers.ts` |

### getContainerServices

- **Signature**: `getContainerServices(request: ContainerServices.GetContainerServicesRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.GetContainerServicesError>`
- **Wire**: `POST /#GetContainerServices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.GetContainerServicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.GetContainerServicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContainerServices` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContainerServices` | `xAmzTargetGetContainerServicesSchema` | `src/models/xamz-target-get-container-services.ts` |

### registerContainerImage

- **Signature**: `registerContainerImage(request: ContainerServices.RegisterContainerImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.RegisterContainerImageError>`
- **Wire**: `POST /#RegisterContainerImage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.RegisterContainerImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.RegisterContainerImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterContainerImage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterContainerImage` | `xAmzTargetRegisterContainerImageSchema` | `src/models/xamz-target-register-container-image.ts` |

### updateContainerService

- **Signature**: `updateContainerService(request: ContainerServices.UpdateContainerServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerServices.UpdateContainerServiceError>`
- **Wire**: `POST /#UpdateContainerService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContainerServices.UpdateContainerServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerServices.UpdateContainerServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateContainerService` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateContainerService` | `xAmzTargetUpdateContainerServiceSchema` | `src/models/xamz-target-update-container-service.ts` |

