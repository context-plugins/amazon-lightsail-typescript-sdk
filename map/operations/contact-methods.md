<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContactMethods — operations

Accessor: `client.contactMethods` · Source: `src/resources/contact-methods.ts` · 4 operations · Request and error types: namespace `ContactMethods`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContactMethod

- **Signature**: `createContactMethod(request: ContactMethods.CreateContactMethodRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactMethods.CreateContactMethodError>`
- **Wire**: `POST /#CreateContactMethod`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContactMethods.CreateContactMethodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactMethods.CreateContactMethodRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailContactMethodsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailContactMethodsApi` | `xAmzTargetAmazonLightsailContactMethodsApiSchema` | `src/models/xamz-target-amazon-lightsail-contact-methods-api.ts` |

### deleteContactMethod

- **Signature**: `deleteContactMethod(request: ContactMethods.DeleteContactMethodRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactMethods.DeleteContactMethodError>`
- **Wire**: `POST /#DeleteContactMethod`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContactMethods.DeleteContactMethodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactMethods.DeleteContactMethodRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteContactMethod` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteContactMethod` | `xAmzTargetDeleteContactMethodSchema` | `src/models/xamz-target-delete-contact-method.ts` |

### getContactMethods

- **Signature**: `getContactMethods(request: ContactMethods.GetContactMethodsRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactMethods.GetContactMethodsError>`
- **Wire**: `POST /#GetContactMethods`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContactMethods.GetContactMethodsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactMethods.GetContactMethodsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContactMethods` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContactMethods` | `xAmzTargetGetContactMethodsSchema` | `src/models/xamz-target-get-contact-methods.ts` |

### sendContactMethodVerification

- **Signature**: `sendContactMethodVerification(request: ContactMethods.SendContactMethodVerificationRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactMethods.SendContactMethodVerificationError>`
- **Wire**: `POST /#SendContactMethodVerification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `ContactMethods.SendContactMethodVerificationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactMethods.SendContactMethodVerificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSendContactMethodVerification` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSendContactMethodVerification` | `xAmzTargetSendContactMethodVerificationSchema` | `src/models/xamz-target-send-contact-method-verification.ts` |

