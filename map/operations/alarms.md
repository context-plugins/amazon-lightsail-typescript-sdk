<!-- Generated file — do not edit; regenerated with the SDK. -->

# Alarms — operations

Accessor: `client.alarms` · Source: `src/resources/alarms.ts` · 4 operations · Request and error types: namespace `Alarms`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-lightsail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAlarm

- **Signature**: `deleteAlarm(request: Alarms.DeleteAlarmRequestParams, options?: RequestOptions): ApiPromise<undefined, Alarms.DeleteAlarmError>`
- **Wire**: `POST /#DeleteAlarm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Alarms.DeleteAlarmError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alarms.DeleteAlarmRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonLightsailAlarmsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonLightsailAlarmsApi` | `xAmzTargetAmazonLightsailAlarmsApiSchema` | `src/models/xamz-target-amazon-lightsail-alarms-api.ts` |

### getAlarms

- **Signature**: `getAlarms(request: Alarms.GetAlarmsRequestParams, options?: RequestOptions): ApiPromise<undefined, Alarms.GetAlarmsError>`
- **Wire**: `POST /#GetAlarms`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Alarms.GetAlarmsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alarms.GetAlarmsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAlarms` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAlarms` | `xAmzTargetGetAlarmsSchema` | `src/models/xamz-target-get-alarms.ts` |

### putAlarm

- **Signature**: `putAlarm(request: Alarms.PutAlarmRequestParams, options?: RequestOptions): ApiPromise<undefined, Alarms.PutAlarmError>`
- **Wire**: `POST /#PutAlarm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Alarms.PutAlarmError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alarms.PutAlarmRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAlarm` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAlarm` | `xAmzTargetPutAlarmSchema` | `src/models/xamz-target-put-alarm.ts` |

### testAlarm

- **Signature**: `testAlarm(request: Alarms.TestAlarmRequestParams, options?: RequestOptions): ApiPromise<undefined, Alarms.TestAlarmError>`
- **Wire**: `POST /#TestAlarm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLightsailError` with `kind: "api"`, an instance of `Alarms.TestAlarmError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error428"` [428] no body · `"error500"` [500] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alarms.TestAlarmRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTestAlarm` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTestAlarm` | `xAmzTargetTestAlarmSchema` | `src/models/xamz-target-test-alarm.ts` |

