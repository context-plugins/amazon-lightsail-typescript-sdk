<!-- Generated file — do not edit; regenerated with the SDK. -->

# StaticIps — operations

Accessor: `client.staticIps` · Source: `src/resources/static-ips.ts` · 6 operations · Request and error types: namespace `StaticIps`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### allocateStaticIp2

- **Signature**: `allocateStaticIp2(request: StaticIps.AllocateStaticIp2Request, options?: RequestOptions): ApiPromise<undefined, StaticIps.AllocateStaticIp2Error>`
- **Wire**: `POST /#AllocateStaticIp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `StaticIps.AllocateStaticIp2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StaticIps.AllocateStaticIp2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocateStaticIp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocateStaticIp` | `xAmzTargetAllocateStaticIpSchema` | `src/models/xamz-target-allocate-static-ip.ts` |

### attachStaticIp

- **Signature**: `attachStaticIp(request: StaticIps.AttachStaticIpRequestParams, options?: RequestOptions): ApiPromise<undefined, StaticIps.AttachStaticIpError>`
- **Wire**: `POST /#AttachStaticIp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `StaticIps.AttachStaticIpError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StaticIps.AttachStaticIpRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailStaticIpsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailStaticIpsApi` | `xAmzTargetAmazonLightsailStaticIpsApiSchema` | `src/models/xamz-target-amazon-lightsail-static-ips-api.ts` |

### detachStaticIp

- **Signature**: `detachStaticIp(request: StaticIps.DetachStaticIpRequestParams, options?: RequestOptions): ApiPromise<undefined, StaticIps.DetachStaticIpError>`
- **Wire**: `POST /#DetachStaticIp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `StaticIps.DetachStaticIpError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StaticIps.DetachStaticIpRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetachStaticIp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetachStaticIp` | `xAmzTargetDetachStaticIpSchema` | `src/models/xamz-target-detach-static-ip.ts` |

### getStaticIp

- **Signature**: `getStaticIp(request: StaticIps.GetStaticIpRequestParams, options?: RequestOptions): ApiPromise<undefined, StaticIps.GetStaticIpError>`
- **Wire**: `POST /#GetStaticIp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `StaticIps.GetStaticIpError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StaticIps.GetStaticIpRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetStaticIp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetStaticIp` | `xAmzTargetGetStaticIpSchema` | `src/models/xamz-target-get-static-ip.ts` |

### getStaticIps

- **Signature**: `getStaticIps(request: StaticIps.GetStaticIpsRequestParams, options?: RequestOptions): ApiPromise<undefined, StaticIps.GetStaticIpsError>`
- **Wire**: `POST /#GetStaticIps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `StaticIps.GetStaticIpsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StaticIps.GetStaticIpsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetStaticIps` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetStaticIps` | `xAmzTargetGetStaticIpsSchema` | `src/models/xamz-target-get-static-ips.ts` |

### releaseStaticIp2

- **Signature**: `releaseStaticIp2(request: StaticIps.ReleaseStaticIp2Request, options?: RequestOptions): ApiPromise<undefined, StaticIps.ReleaseStaticIp2Error>`
- **Wire**: `POST /#ReleaseStaticIp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `StaticIps.ReleaseStaticIp2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StaticIps.ReleaseStaticIp2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetReleaseStaticIp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetReleaseStaticIp` | `xAmzTargetReleaseStaticIpSchema` | `src/models/xamz-target-release-static-ip.ts` |

