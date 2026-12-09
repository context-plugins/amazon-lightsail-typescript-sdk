<!-- Generated file — do not edit; regenerated with the SDK. -->

# Domains — operations

Accessor: `client.domains` · Source: `src/resources/domains.ts` · 7 operations · Request and error types: namespace `Domains`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDomain

- **Signature**: `createDomain(request: Domains.CreateDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, Domains.CreateDomainError>`
- **Wire**: `POST /#CreateDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Domains.CreateDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.CreateDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailDomainsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailDomainsApi` | `xAmzTargetAmazonLightsailDomainsApiSchema` | `src/models/xamz-target-amazon-lightsail-domains-api.ts` |

### createDomainEntry

- **Signature**: `createDomainEntry(request: Domains.CreateDomainEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, Domains.CreateDomainEntryError>`
- **Wire**: `POST /#CreateDomainEntry`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Domains.CreateDomainEntryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.CreateDomainEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDomainEntry` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDomainEntry` | `xAmzTargetCreateDomainEntrySchema` | `src/models/xamz-target-create-domain-entry.ts` |

### deleteDomain

- **Signature**: `deleteDomain(request: Domains.DeleteDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, Domains.DeleteDomainError>`
- **Wire**: `POST /#DeleteDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Domains.DeleteDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.DeleteDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDomain` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDomain` | `xAmzTargetDeleteDomainSchema` | `src/models/xamz-target-delete-domain.ts` |

### deleteDomainEntry

- **Signature**: `deleteDomainEntry(request: Domains.DeleteDomainEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, Domains.DeleteDomainEntryError>`
- **Wire**: `POST /#DeleteDomainEntry`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Domains.DeleteDomainEntryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.DeleteDomainEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDomainEntry` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDomainEntry` | `xAmzTargetDeleteDomainEntrySchema` | `src/models/xamz-target-delete-domain-entry.ts` |

### getDomain

- **Signature**: `getDomain(request: Domains.GetDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, Domains.GetDomainError>`
- **Wire**: `POST /#GetDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Domains.GetDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.GetDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDomain` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDomain` | `xAmzTargetGetDomainSchema` | `src/models/xamz-target-get-domain.ts` |

### getDomains

- **Signature**: `getDomains(request: Domains.GetDomainsRequestParams, options?: RequestOptions): ApiPromise<undefined, Domains.GetDomainsError>`
- **Wire**: `POST /#GetDomains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Domains.GetDomainsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.GetDomainsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDomains` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDomains` | `xAmzTargetGetDomainsSchema` | `src/models/xamz-target-get-domains.ts` |

### updateDomainEntry

- **Signature**: `updateDomainEntry(request: Domains.UpdateDomainEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, Domains.UpdateDomainEntryError>`
- **Wire**: `POST /#UpdateDomainEntry`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Domains.UpdateDomainEntryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error428"` [428] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.UpdateDomainEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDomainEntry` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDomainEntry` | `xAmzTargetUpdateDomainEntrySchema` | `src/models/xamz-target-update-domain-entry.ts` |

