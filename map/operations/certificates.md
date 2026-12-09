<!-- Generated file — do not edit; regenerated with the SDK. -->

# Certificates — operations

Accessor: `client.certificates` · Source: `src/resources/certificates.ts` · 9 operations · Request and error types: namespace `Certificates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachCertificateToDistribution

- **Signature**: `attachCertificateToDistribution(request: Certificates.AttachCertificateToDistributionRequestParams, options?: RequestOptions): ApiPromise<undefined, Certificates.AttachCertificateToDistributionError>`
- **Wire**: `POST /#AttachCertificateToDistribution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Certificates.AttachCertificateToDistributionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.AttachCertificateToDistributionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailCertificatesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailCertificatesApi` | `xAmzTargetAmazonLightsailCertificatesApiSchema` | `src/models/xamz-target-amazon-lightsail-certificates-api.ts` |

### attachLoadBalancerTlsCertificate

- **Signature**: `attachLoadBalancerTlsCertificate(request: Certificates.AttachLoadBalancerTlsCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, Certificates.AttachLoadBalancerTlsCertificateError>`
- **Wire**: `POST /#AttachLoadBalancerTlsCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Certificates.AttachLoadBalancerTlsCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.AttachLoadBalancerTlsCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAttachLoadBalancerTlsCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAttachLoadBalancerTlsCertificate` | `xAmzTargetAttachLoadBalancerTlsCertificateSchema` | `src/models/xamz-target-attach-load-balancer-tls-certificate.ts` |

### createCertificate

- **Signature**: `createCertificate(request: Certificates.CreateCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, Certificates.CreateCertificateError>`
- **Wire**: `POST /#CreateCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Certificates.CreateCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.CreateCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCertificate` | `xAmzTargetCreateCertificateSchema` | `src/models/xamz-target-create-certificate.ts` |

### createLoadBalancerTlsCertificate

- **Signature**: `createLoadBalancerTlsCertificate(request: Certificates.CreateLoadBalancerTlsCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, Certificates.CreateLoadBalancerTlsCertificateError>`
- **Wire**: `POST /#CreateLoadBalancerTlsCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Certificates.CreateLoadBalancerTlsCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.CreateLoadBalancerTlsCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateLoadBalancerTlsCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateLoadBalancerTlsCertificate` | `xAmzTargetCreateLoadBalancerTlsCertificateSchema` | `src/models/xamz-target-create-load-balancer-tls-certificate.ts` |

### deleteCertificate

- **Signature**: `deleteCertificate(request: Certificates.DeleteCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, Certificates.DeleteCertificateError>`
- **Wire**: `POST /#DeleteCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Certificates.DeleteCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.DeleteCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCertificate` | `xAmzTargetDeleteCertificateSchema` | `src/models/xamz-target-delete-certificate.ts` |

### deleteLoadBalancerTlsCertificate

- **Signature**: `deleteLoadBalancerTlsCertificate(request: Certificates.DeleteLoadBalancerTlsCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, Certificates.DeleteLoadBalancerTlsCertificateError>`
- **Wire**: `POST /#DeleteLoadBalancerTlsCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Certificates.DeleteLoadBalancerTlsCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.DeleteLoadBalancerTlsCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLoadBalancerTlsCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLoadBalancerTlsCertificate` | `xAmzTargetDeleteLoadBalancerTlsCertificateSchema` | `src/models/xamz-target-delete-load-balancer-tls-certificate.ts` |

### detachCertificateFromDistribution

- **Signature**: `detachCertificateFromDistribution(request: Certificates.DetachCertificateFromDistributionRequestParams, options?: RequestOptions): ApiPromise<undefined, Certificates.DetachCertificateFromDistributionError>`
- **Wire**: `POST /#DetachCertificateFromDistribution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Certificates.DetachCertificateFromDistributionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.DetachCertificateFromDistributionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetachCertificateFromDistribution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetachCertificateFromDistribution` | `xAmzTargetDetachCertificateFromDistributionSchema` | `src/models/xamz-target-detach-certificate-from-distribution.ts` |

### getCertificates

- **Signature**: `getCertificates(request: Certificates.GetCertificatesRequestParams, options?: RequestOptions): ApiPromise<undefined, Certificates.GetCertificatesError>`
- **Wire**: `POST /#GetCertificates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Certificates.GetCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.GetCertificatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCertificates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCertificates` | `xAmzTargetGetCertificatesSchema` | `src/models/xamz-target-get-certificates.ts` |

### getLoadBalancerTlsCertificates

- **Signature**: `getLoadBalancerTlsCertificates(request: Certificates.GetLoadBalancerTlsCertificatesRequestParams, options?: RequestOptions): ApiPromise<undefined, Certificates.GetLoadBalancerTlsCertificatesError>`
- **Wire**: `POST /#GetLoadBalancerTlsCertificates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Certificates.GetLoadBalancerTlsCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.GetLoadBalancerTlsCertificatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLoadBalancerTlsCertificates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLoadBalancerTlsCertificates` | `xAmzTargetGetLoadBalancerTlsCertificatesSchema` | `src/models/xamz-target-get-load-balancer-tls-certificates.ts` |

