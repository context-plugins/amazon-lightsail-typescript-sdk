# Reference

> Source: [AmazonLightsailClient](src/client.ts)

## Account

> Source: [Account](src/resources/account.ts)

<details>
<summary><code>createCloudFormationStack(request: Account.CreateCloudFormationStackRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.CreateCloudFormationStackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an AWS CloudFormation stack, which creates a new Amazon EC2 instance from an exported Amazon Lightsail snapshot. This operation results in a CloudFormation stack record that can be used to track the AWS CloudFormation stack created. Use the get cloud formation stack records operation to get a list of the CloudFormation stacks created. Wait until after your new Amazon EC2 instance is created before running the create cloud formation stack operation again with the same export snapshot record.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.createCloudFormationStack({
    xAmzTarget: XAmzTargetCreateCloudFormationStack.Lightsail20161128CreateCloudFormationStack,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.CreateCloudFormationStackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .createCloudFormationStack({
    xAmzTarget: XAmzTargetCreateCloudFormationStack.Lightsail20161128CreateCloudFormationStack,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCloudFormationStack](src/models/xamz-target-create-cloud-formation-stack.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.createCloudFormationStack(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.CreateCloudFormationStackError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.createCloudFormationStack(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.CreateCloudFormationStackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGuiSessionAccessDetails(request: Account.CreateGuiSessionAccessDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.CreateGuiSessionAccessDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates two URLs that are used to access a virtual computer’s graphical user interface (GUI) session. The primary URL initiates a web-based Amazon DCV session to the virtual computer's application. The secondary URL initiates a web-based Amazon DCV session to the virtual computer's operating session. Use StartGUISession to open the session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.createGuiSessionAccessDetails({
    xAmzTarget: XAmzTargetCreateGuiSessionAccessDetails.Lightsail20161128CreateGuiSessionAccessDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.CreateGuiSessionAccessDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .createGuiSessionAccessDetails({
    xAmzTarget: XAmzTargetCreateGuiSessionAccessDetails.Lightsail20161128CreateGuiSessionAccessDetails,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateGuiSessionAccessDetails](src/models/xamz-target-create-gui-session-access-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.createGuiSessionAccessDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.CreateGuiSessionAccessDetailsError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.createGuiSessionAccessDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.CreateGuiSessionAccessDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteKnownHostKeys(request: Account.DeleteKnownHostKeysRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.DeleteKnownHostKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the known host key or certificate used by the Amazon Lightsail browser-based SSH or RDP clients to authenticate an instance. This operation enables the Lightsail browser-based SSH or RDP clients to connect to the instance after a host key mismatch. Perform this operation only if you were expecting the host key or certificate mismatch or if you are familiar with the new host key or certificate on the instance. For more information, see Troubleshooting connection issues when using the Amazon Lightsail browser-based SSH or RDP client.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.deleteKnownHostKeys({
    xAmzTarget: XAmzTargetDeleteKnownHostKeys.Lightsail20161128DeleteKnownHostKeys,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.DeleteKnownHostKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .deleteKnownHostKeys({ xAmzTarget: XAmzTargetDeleteKnownHostKeys.Lightsail20161128DeleteKnownHostKeys })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteKnownHostKeys](src/models/xamz-target-delete-known-host-keys.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.deleteKnownHostKeys(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.DeleteKnownHostKeysError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.deleteKnownHostKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.DeleteKnownHostKeysError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableAddOn(request: Account.DisableAddOnRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.DisableAddOnError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables an add-on for an Amazon Lightsail resource. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.disableAddOn({ xAmzTarget: XAmzTargetDisableAddOn.Lightsail20161128DisableAddOn });
} catch (err) {
  // TODO: Handle 'err' of type Account.DisableAddOnError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .disableAddOn({ xAmzTarget: XAmzTargetDisableAddOn.Lightsail20161128DisableAddOn })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableAddOn](src/models/xamz-target-disable-add-on.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.disableAddOn(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.DisableAddOnError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.disableAddOn(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.DisableAddOnError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableAddOn(request: Account.EnableAddOnRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.EnableAddOnError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables or modifies an add-on for an Amazon Lightsail resource. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.enableAddOn({ xAmzTarget: XAmzTargetEnableAddOn.Lightsail20161128EnableAddOn });
} catch (err) {
  // TODO: Handle 'err' of type Account.EnableAddOnError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .enableAddOn({ xAmzTarget: XAmzTargetEnableAddOn.Lightsail20161128EnableAddOn })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableAddOn](src/models/xamz-target-enable-add-on.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.enableAddOn(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.EnableAddOnError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.enableAddOn(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.EnableAddOnError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getActiveNames(request: Account.GetActiveNamesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.GetActiveNamesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the names of all active (not deleted) resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.getActiveNames({
    xAmzTarget: XAmzTargetGetActiveNames.Lightsail20161128GetActiveNames,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.GetActiveNamesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .getActiveNames({ xAmzTarget: XAmzTargetGetActiveNames.Lightsail20161128GetActiveNames })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetActiveNames](src/models/xamz-target-get-active-names.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.getActiveNames(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.GetActiveNamesError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.getActiveNames(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.GetActiveNamesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCloudFormationStackRecords(request: Account.GetCloudFormationStackRecordsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.GetCloudFormationStackRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the CloudFormation stack record created as a result of the create cloud formation stack operation. An AWS CloudFormation stack is used to create a new Amazon EC2 instance from an exported Lightsail snapshot.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.getCloudFormationStackRecords({
    xAmzTarget: XAmzTargetGetCloudFormationStackRecords.Lightsail20161128GetCloudFormationStackRecords,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.GetCloudFormationStackRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .getCloudFormationStackRecords({
    xAmzTarget: XAmzTargetGetCloudFormationStackRecords.Lightsail20161128GetCloudFormationStackRecords,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCloudFormationStackRecords](src/models/xamz-target-get-cloud-formation-stack-records.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.getCloudFormationStackRecords(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.GetCloudFormationStackRecordsError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.getCloudFormationStackRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.GetCloudFormationStackRecordsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProfile(request: Account.GetProfileRequest, options?: RequestOptions): ApiPromise&lt;undefined, Account.GetProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the profile of the Amazon Lightsail account that makes the request. The response includes the profile type and, for accounts enrolled in the Lightsail partner program, the partner membership details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.getProfile({ xAmzTarget: XAmzTargetGetProfile.Lightsail20161128GetProfile });
} catch (err) {
  // TODO: Handle 'err' of type Account.GetProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .getProfile({ xAmzTarget: XAmzTargetGetProfile.Lightsail20161128GetProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetProfile](src/models/xamz-target-get-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.getProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.GetProfileError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.getProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.GetProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>isVpcPeered(request: Account.IsVpcPeeredRequest, options?: RequestOptions): ApiPromise&lt;undefined, Account.IsVpcPeeredError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a Boolean value indicating whether your Lightsail VPC is peered.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.isVpcPeered({ xAmzTarget: XAmzTarget.Lightsail20161128IsVpcPeered });
} catch (err) {
  // TODO: Handle 'err' of type Account.IsVpcPeeredError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .isVpcPeered({ xAmzTarget: XAmzTarget.Lightsail20161128IsVpcPeered })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.isVpcPeered(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.IsVpcPeeredError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.isVpcPeered(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.IsVpcPeeredError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>peerVpc(request: Account.PeerVpcRequest, options?: RequestOptions): ApiPromise&lt;undefined, Account.PeerVpcError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Peers the Lightsail VPC with the user's default VPC.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.peerVpc({ xAmzTarget: XAmzTargetPeerVpc.Lightsail20161128PeerVpc });
} catch (err) {
  // TODO: Handle 'err' of type Account.PeerVpcError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .peerVpc({ xAmzTarget: XAmzTargetPeerVpc.Lightsail20161128PeerVpc })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPeerVpc](src/models/xamz-target-peer-vpc.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.peerVpc(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.PeerVpcError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.peerVpc(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.PeerVpcError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setIpAddressType(request: Account.SetIpAddressTypeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.SetIpAddressTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the IP address type for an Amazon Lightsail resource. Use this action to enable dual-stack for a resource, which enables IPv4 and IPv6 for the specified resource. Alternately, you can use this action to disable dual-stack, and enable IPv4 only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.setIpAddressType({
    xAmzTarget: XAmzTargetSetIpAddressType.Lightsail20161128SetIpAddressType,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.SetIpAddressTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .setIpAddressType({ xAmzTarget: XAmzTargetSetIpAddressType.Lightsail20161128SetIpAddressType })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetIpAddressType](src/models/xamz-target-set-ip-address-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.setIpAddressType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.SetIpAddressTypeError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.setIpAddressType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.SetIpAddressTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startGuiSession(request: Account.StartGuiSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.StartGuiSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a graphical user interface (GUI) session that’s used to access a virtual computer’s operating system and application. The session will be active for 1 hour. Use this action to resume the session after it expires.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.startGuiSession({
    xAmzTarget: XAmzTargetStartGuiSession.Lightsail20161128StartGuiSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.StartGuiSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .startGuiSession({ xAmzTarget: XAmzTargetStartGuiSession.Lightsail20161128StartGuiSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartGuiSession](src/models/xamz-target-start-gui-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.startGuiSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.StartGuiSessionError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.startGuiSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.StartGuiSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopGuiSession(request: Account.StopGuiSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.StopGuiSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Terminates a web-based Amazon DCV session that’s used to access a virtual computer’s operating system or application. The session will close and any unsaved data will be lost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.stopGuiSession({
    xAmzTarget: XAmzTargetStopGuiSession.Lightsail20161128StopGuiSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.StopGuiSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .stopGuiSession({ xAmzTarget: XAmzTargetStopGuiSession.Lightsail20161128StopGuiSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopGuiSession](src/models/xamz-target-stop-gui-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.stopGuiSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.StopGuiSessionError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.stopGuiSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.StopGuiSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unpeerVpc(request: Account.UnpeerVpcRequest, options?: RequestOptions): ApiPromise&lt;undefined, Account.UnpeerVpcError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unpeers the Lightsail VPC from the user's default VPC.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.unpeerVpc({ xAmzTarget: XAmzTargetUnpeerVpc.Lightsail20161128UnpeerVpc });
} catch (err) {
  // TODO: Handle 'err' of type Account.UnpeerVpcError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .unpeerVpc({ xAmzTarget: XAmzTargetUnpeerVpc.Lightsail20161128UnpeerVpc })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUnpeerVpc](src/models/xamz-target-unpeer-vpc.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.unpeerVpc(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.UnpeerVpcError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.unpeerVpc(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.UnpeerVpcError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Alarms

> Source: [Alarms](src/resources/alarms.ts)

<details>
<summary><code>deleteAlarm(request: Alarms.DeleteAlarmRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Alarms.DeleteAlarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an alarm. An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see Alarms in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarms.deleteAlarm({
    xAmzTarget: XAmzTargetAmazonLightsailAlarmsApi.Lightsail20161128DeleteAlarm,
  });
} catch (err) {
  // TODO: Handle 'err' of type Alarms.DeleteAlarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarms
  .deleteAlarm({ xAmzTarget: XAmzTargetAmazonLightsailAlarmsApi.Lightsail20161128DeleteAlarm })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailAlarmsApi](src/models/xamz-target-amazon-lightsail-alarms-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarms.deleteAlarm(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Alarms.DeleteAlarmError](src/resources/alarms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alarms.deleteAlarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Alarms.DeleteAlarmError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAlarms(request: Alarms.GetAlarmsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Alarms.GetAlarmsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the configured alarms. Specify an alarm name in your request to return information about a specific alarm, or specify a monitored resource name to return information about all alarms for a specific resource. An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see Alarms in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarms.getAlarms({ xAmzTarget: XAmzTargetGetAlarms.Lightsail20161128GetAlarms });
} catch (err) {
  // TODO: Handle 'err' of type Alarms.GetAlarmsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarms
  .getAlarms({ xAmzTarget: XAmzTargetGetAlarms.Lightsail20161128GetAlarms })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAlarms](src/models/xamz-target-get-alarms.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarms.getAlarms(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Alarms.GetAlarmsError](src/resources/alarms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alarms.getAlarms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Alarms.GetAlarmsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAlarm(request: Alarms.PutAlarmRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Alarms.PutAlarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an alarm, and associates it with the specified metric. An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see Alarms in Amazon Lightsail. When this action creates an alarm, the alarm state is immediately set to INSUFFICIENT_DATA. The alarm is then evaluated and its state is set appropriately. Any actions associated with the new state are then executed. When you update an existing alarm, its state is left unchanged, but the update completely overwrites the previous configuration of the alarm. The alarm is then evaluated with the updated configuration. The put alarm operation supports tag-based access control via request tags. For more information, see the Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarms.putAlarm({ xAmzTarget: XAmzTargetPutAlarm.Lightsail20161128PutAlarm });
} catch (err) {
  // TODO: Handle 'err' of type Alarms.PutAlarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarms
  .putAlarm({ xAmzTarget: XAmzTargetPutAlarm.Lightsail20161128PutAlarm })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAlarm](src/models/xamz-target-put-alarm.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarms.putAlarm(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Alarms.PutAlarmError](src/resources/alarms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alarms.putAlarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Alarms.PutAlarmError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testAlarm(request: Alarms.TestAlarmRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Alarms.TestAlarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tests an alarm by displaying a banner on the Amazon Lightsail console. If a notification trigger is configured for the specified alarm, the test also sends a notification to the notification protocol (Email and/or SMS) configured for the alarm. An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see Alarms in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarms.testAlarm({ xAmzTarget: XAmzTargetTestAlarm.Lightsail20161128TestAlarm });
} catch (err) {
  // TODO: Handle 'err' of type Alarms.TestAlarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarms
  .testAlarm({ xAmzTarget: XAmzTargetTestAlarm.Lightsail20161128TestAlarm })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTestAlarm](src/models/xamz-target-test-alarm.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarms.testAlarm(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Alarms.TestAlarmError](src/resources/alarms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alarms.testAlarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Alarms.TestAlarmError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Blockstorage

> Source: [Blockstorage](src/resources/blockstorage.ts)

<details>
<summary><code>attachDisk(request: Blockstorage.AttachDiskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Blockstorage.AttachDiskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a block storage disk to a running or stopped Lightsail instance and exposes it to the instance with the specified disk name. The attach disk operation supports tag-based access control via resource tags applied to the resource identified by disk name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.blockstorage.attachDisk({
    xAmzTarget: XAmzTargetAmazonLightsailBlockstorageApi.Lightsail20161128AttachDisk,
  });
} catch (err) {
  // TODO: Handle 'err' of type Blockstorage.AttachDiskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blockstorage
  .attachDisk({ xAmzTarget: XAmzTargetAmazonLightsailBlockstorageApi.Lightsail20161128AttachDisk })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailBlockstorageApi](src/models/xamz-target-amazon-lightsail-blockstorage-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blockstorage.attachDisk(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Blockstorage.AttachDiskError](src/resources/blockstorage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blockstorage.attachDisk(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Blockstorage.AttachDiskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDisk(request: Blockstorage.CreateDiskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Blockstorage.CreateDiskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a block storage disk that can be attached to an Amazon Lightsail instance in the same Availability Zone (us-east-2a). The create disk operation supports tag-based access control via request tags. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.blockstorage.createDisk({ xAmzTarget: XAmzTargetCreateDisk.Lightsail20161128CreateDisk });
} catch (err) {
  // TODO: Handle 'err' of type Blockstorage.CreateDiskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blockstorage
  .createDisk({ xAmzTarget: XAmzTargetCreateDisk.Lightsail20161128CreateDisk })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateDisk](src/models/xamz-target-create-disk.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blockstorage.createDisk(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Blockstorage.CreateDiskError](src/resources/blockstorage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blockstorage.createDisk(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Blockstorage.CreateDiskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDisk(request: Blockstorage.DeleteDiskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Blockstorage.DeleteDiskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified block storage disk. The disk must be in the available state (not attached to a Lightsail instance). The disk may remain in the deleting state for several minutes. The delete disk operation supports tag-based access control via resource tags applied to the resource identified by disk name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.blockstorage.deleteDisk({ xAmzTarget: XAmzTargetDeleteDisk.Lightsail20161128DeleteDisk });
} catch (err) {
  // TODO: Handle 'err' of type Blockstorage.DeleteDiskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blockstorage
  .deleteDisk({ xAmzTarget: XAmzTargetDeleteDisk.Lightsail20161128DeleteDisk })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDisk](src/models/xamz-target-delete-disk.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blockstorage.deleteDisk(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Blockstorage.DeleteDiskError](src/resources/blockstorage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blockstorage.deleteDisk(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Blockstorage.DeleteDiskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachDisk(request: Blockstorage.DetachDiskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Blockstorage.DetachDiskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches a stopped block storage disk from a Lightsail instance. Make sure to unmount any file systems on the device within your operating system before stopping the instance and detaching the disk. The detach disk operation supports tag-based access control via resource tags applied to the resource identified by disk name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.blockstorage.detachDisk({ xAmzTarget: XAmzTargetDetachDisk.Lightsail20161128DetachDisk });
} catch (err) {
  // TODO: Handle 'err' of type Blockstorage.DetachDiskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blockstorage
  .detachDisk({ xAmzTarget: XAmzTargetDetachDisk.Lightsail20161128DetachDisk })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDetachDisk](src/models/xamz-target-detach-disk.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blockstorage.detachDisk(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Blockstorage.DetachDiskError](src/resources/blockstorage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blockstorage.detachDisk(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Blockstorage.DetachDiskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDisk(request: Blockstorage.GetDiskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Blockstorage.GetDiskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific block storage disk.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.blockstorage.getDisk({ xAmzTarget: XAmzTargetGetDisk.Lightsail20161128GetDisk });
} catch (err) {
  // TODO: Handle 'err' of type Blockstorage.GetDiskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blockstorage
  .getDisk({ xAmzTarget: XAmzTargetGetDisk.Lightsail20161128GetDisk })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDisk](src/models/xamz-target-get-disk.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blockstorage.getDisk(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Blockstorage.GetDiskError](src/resources/blockstorage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blockstorage.getDisk(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Blockstorage.GetDiskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDisks(request: Blockstorage.GetDisksRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Blockstorage.GetDisksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all block storage disks in your AWS account and region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.blockstorage.getDisks({ xAmzTarget: XAmzTargetGetDisks.Lightsail20161128GetDisks });
} catch (err) {
  // TODO: Handle 'err' of type Blockstorage.GetDisksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blockstorage
  .getDisks({ xAmzTarget: XAmzTargetGetDisks.Lightsail20161128GetDisks })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDisks](src/models/xamz-target-get-disks.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blockstorage.getDisks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Blockstorage.GetDisksError](src/resources/blockstorage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blockstorage.getDisks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Blockstorage.GetDisksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Blueprints

> Source: [Blueprints](src/resources/blueprints.ts)

<details>
<summary><code>getBlueprints(request: Blueprints.GetBlueprintsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Blueprints.GetBlueprintsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of available instance images, or blueprints. You can use a blueprint to create a new instance already running a specific operating system, as well as a preinstalled app or development stack. The software each instance is running depends on the blueprint image you choose. Use active blueprints when creating new instances. Inactive blueprints are listed to support customers with existing instances and are not necessarily available to create new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.blueprints.getBlueprints({
    xAmzTarget: XAmzTargetAmazonLightsailBlueprintsApi.Lightsail20161128GetBlueprints,
  });
} catch (err) {
  // TODO: Handle 'err' of type Blueprints.GetBlueprintsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blueprints
  .getBlueprints({ xAmzTarget: XAmzTargetAmazonLightsailBlueprintsApi.Lightsail20161128GetBlueprints })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailBlueprintsApi](src/models/xamz-target-amazon-lightsail-blueprints-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blueprints.getBlueprints(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Blueprints.GetBlueprintsError](src/resources/blueprints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blueprints.getBlueprints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Blueprints.GetBlueprintsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Buckets

> Source: [Buckets](src/resources/buckets.ts)

<details>
<summary><code>createBucket(request: Buckets.CreateBucketRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.CreateBucketError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon Lightsail bucket. A bucket is a cloud storage resource available in the Lightsail object storage service. Use buckets to store objects such as data and its descriptive metadata. For more information about buckets, see Buckets in Amazon Lightsail in the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.createBucket({
    xAmzTarget: XAmzTargetAmazonLightsailBucketsApi.Lightsail20161128CreateBucket,
  });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.CreateBucketError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .createBucket({ xAmzTarget: XAmzTargetAmazonLightsailBucketsApi.Lightsail20161128CreateBucket })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailBucketsApi](src/models/xamz-target-amazon-lightsail-buckets-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.createBucket(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.CreateBucketError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.createBucket(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.CreateBucketError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createBucketAccessKey(request: Buckets.CreateBucketAccessKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.CreateBucketAccessKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new access key for the specified Amazon Lightsail bucket. Access keys consist of an access key ID and corresponding secret access key. Access keys grant full programmatic access to the specified bucket and its objects. You can have a maximum of two access keys per bucket. Use the GetBucketAccessKeys action to get a list of current access keys for a specific bucket. For more information about access keys, see Creating access keys for a bucket in Amazon Lightsail in the Amazon Lightsail Developer Guide. The secretAccessKey value is returned only in response to the CreateBucketAccessKey action. You can get a secret access key only when you first create an access key; you cannot get the secret access key later. If you lose the secret access key, you must create a new access key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.createBucketAccessKey({
    xAmzTarget: XAmzTargetCreateBucketAccessKey.Lightsail20161128CreateBucketAccessKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.CreateBucketAccessKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .createBucketAccessKey({
    xAmzTarget: XAmzTargetCreateBucketAccessKey.Lightsail20161128CreateBucketAccessKey,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateBucketAccessKey](src/models/xamz-target-create-bucket-access-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.createBucketAccessKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.CreateBucketAccessKeyError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.createBucketAccessKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.CreateBucketAccessKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBucket(request: Buckets.DeleteBucketRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.DeleteBucketError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Amazon Lightsail bucket. When you delete your bucket, the bucket name is released and can be reused for a new bucket in your account or another Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.deleteBucket({ xAmzTarget: XAmzTargetDeleteBucket.Lightsail20161128DeleteBucket });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.DeleteBucketError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .deleteBucket({ xAmzTarget: XAmzTargetDeleteBucket.Lightsail20161128DeleteBucket })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBucket](src/models/xamz-target-delete-bucket.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.deleteBucket(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.DeleteBucketError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.deleteBucket(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.DeleteBucketError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBucketAccessKey(request: Buckets.DeleteBucketAccessKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.DeleteBucketAccessKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an access key for the specified Amazon Lightsail bucket. We recommend that you delete an access key if the secret access key is compromised. For more information about access keys, see Creating access keys for a bucket in Amazon Lightsail in the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.deleteBucketAccessKey({
    xAmzTarget: XAmzTargetDeleteBucketAccessKey.Lightsail20161128DeleteBucketAccessKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.DeleteBucketAccessKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .deleteBucketAccessKey({
    xAmzTarget: XAmzTargetDeleteBucketAccessKey.Lightsail20161128DeleteBucketAccessKey,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBucketAccessKey](src/models/xamz-target-delete-bucket-access-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.deleteBucketAccessKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.DeleteBucketAccessKeyError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.deleteBucketAccessKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.DeleteBucketAccessKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBucketAccessKeys(request: Buckets.GetBucketAccessKeysRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.GetBucketAccessKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the existing access key IDs for the specified Amazon Lightsail bucket. This action does not return the secret access key value of an access key. You can get a secret access key only when you create it from the response of the CreateBucketAccessKey action. If you lose the secret access key, you must create a new access key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.getBucketAccessKeys({
    xAmzTarget: XAmzTargetGetBucketAccessKeys.Lightsail20161128GetBucketAccessKeys,
  });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.GetBucketAccessKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .getBucketAccessKeys({ xAmzTarget: XAmzTargetGetBucketAccessKeys.Lightsail20161128GetBucketAccessKeys })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBucketAccessKeys](src/models/xamz-target-get-bucket-access-keys.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.getBucketAccessKeys(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.GetBucketAccessKeysError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.getBucketAccessKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.GetBucketAccessKeysError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBucketBundles(request: Buckets.GetBucketBundlesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.GetBucketBundlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the bundles that you can apply to a Amazon Lightsail bucket. The bucket bundle specifies the monthly cost, storage quota, and data transfer quota for a bucket. Use the UpdateBucketBundle action to update the bundle for a bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.getBucketBundles({
    xAmzTarget: XAmzTargetGetBucketBundles.Lightsail20161128GetBucketBundles,
  });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.GetBucketBundlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .getBucketBundles({ xAmzTarget: XAmzTargetGetBucketBundles.Lightsail20161128GetBucketBundles })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBucketBundles](src/models/xamz-target-get-bucket-bundles.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.getBucketBundles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.GetBucketBundlesError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.getBucketBundles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.GetBucketBundlesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBucketMetricData(request: Buckets.GetBucketMetricDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.GetBucketMetricDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data points of a specific metric for an Amazon Lightsail bucket. Metrics report the utilization of a bucket. View and collect metric data regularly to monitor the number of objects stored in a bucket (including object versions) and the storage space used by those objects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.getBucketMetricData({
    xAmzTarget: XAmzTargetGetBucketMetricData.Lightsail20161128GetBucketMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.GetBucketMetricDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .getBucketMetricData({ xAmzTarget: XAmzTargetGetBucketMetricData.Lightsail20161128GetBucketMetricData })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBucketMetricData](src/models/xamz-target-get-bucket-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.getBucketMetricData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.GetBucketMetricDataError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.getBucketMetricData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.GetBucketMetricDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBuckets(request: Buckets.GetBucketsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.GetBucketsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one or more Amazon Lightsail buckets. The information returned includes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access feature for your Lightsail buckets. For more information about buckets, see Buckets in Amazon Lightsail in the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.getBuckets({ xAmzTarget: XAmzTargetGetBuckets.Lightsail20161128GetBuckets });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.GetBucketsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .getBuckets({ xAmzTarget: XAmzTargetGetBuckets.Lightsail20161128GetBuckets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBuckets](src/models/xamz-target-get-buckets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.getBuckets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.GetBucketsError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.getBuckets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.GetBucketsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setResourceAccessForBucket(request: Buckets.SetResourceAccessForBucketRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.SetResourceAccessForBucketError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the Amazon Lightsail resources that can access the specified Lightsail bucket. Lightsail buckets currently support setting access for Lightsail instances in the same Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.setResourceAccessForBucket({
    xAmzTarget: XAmzTargetSetResourceAccessForBucket.Lightsail20161128SetResourceAccessForBucket,
  });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.SetResourceAccessForBucketError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .setResourceAccessForBucket({
    xAmzTarget: XAmzTargetSetResourceAccessForBucket.Lightsail20161128SetResourceAccessForBucket,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetResourceAccessForBucket](src/models/xamz-target-set-resource-access-for-bucket.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.setResourceAccessForBucket(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.SetResourceAccessForBucketError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.setResourceAccessForBucket(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.SetResourceAccessForBucketError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBucket(request: Buckets.UpdateBucketRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.UpdateBucketError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing Amazon Lightsail bucket. Use this action to update the configuration of an existing bucket, such as versioning, public accessibility, and the Amazon Web Services accounts that can access the bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.updateBucket({ xAmzTarget: XAmzTargetUpdateBucket.Lightsail20161128UpdateBucket });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.UpdateBucketError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .updateBucket({ xAmzTarget: XAmzTargetUpdateBucket.Lightsail20161128UpdateBucket })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateBucket](src/models/xamz-target-update-bucket.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.updateBucket(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.UpdateBucketError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.updateBucket(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.UpdateBucketError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBucketBundle(request: Buckets.UpdateBucketBundleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Buckets.UpdateBucketBundleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the bundle, or storage plan, of an existing Amazon Lightsail bucket. A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket. You can update a bucket's bundle only one time within a monthly Amazon Web Services billing cycle. To determine if you can update a bucket's bundle, use the GetBuckets action. The ableToUpdateBundle parameter in the response will indicate whether you can currently update a bucket's bundle. Update a bucket's bundle if it's consistently going over its storage space or data transfer quota, or if a bucket's usage is consistently in the lower range of its storage space or data transfer quota. Due to the unpredictable usage fluctuations that a bucket might experience, we strongly recommend that you update a bucket's bundle only as a long-term strategy, instead of as a short-term, monthly cost-cutting measure. Choose a bucket bundle that will provide the bucket with ample storage space and data transfer for a long time to come.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.buckets.updateBucketBundle({
    xAmzTarget: XAmzTargetUpdateBucketBundle.Lightsail20161128UpdateBucketBundle,
  });
} catch (err) {
  // TODO: Handle 'err' of type Buckets.UpdateBucketBundleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.buckets
  .updateBucketBundle({ xAmzTarget: XAmzTargetUpdateBucketBundle.Lightsail20161128UpdateBucketBundle })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateBucketBundle](src/models/xamz-target-update-bucket-bundle.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.buckets.updateBucketBundle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Buckets.UpdateBucketBundleError](src/resources/buckets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.buckets.updateBucketBundle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Buckets.UpdateBucketBundleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Bundles

> Source: [Bundles](src/resources/bundles.ts)

<details>
<summary><code>getBundles(request: Bundles.GetBundlesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Bundles.GetBundlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the bundles that you can apply to an Amazon Lightsail instance when you create it. A bundle describes the specifications of an instance, such as the monthly cost, amount of memory, the number of vCPUs, amount of storage space, and monthly network data transfer quota. Bundles are referred to as instance plans in the Lightsail console.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bundles.getBundles({
    xAmzTarget: XAmzTargetAmazonLightsailBundlesApi.Lightsail20161128GetBundles,
  });
} catch (err) {
  // TODO: Handle 'err' of type Bundles.GetBundlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bundles
  .getBundles({ xAmzTarget: XAmzTargetAmazonLightsailBundlesApi.Lightsail20161128GetBundles })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailBundlesApi](src/models/xamz-target-amazon-lightsail-bundles-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bundles.getBundles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Bundles.GetBundlesError](src/resources/bundles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bundles.getBundles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Bundles.GetBundlesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Certificates

> Source: [Certificates](src/resources/certificates.ts)

<details>
<summary><code>attachCertificateToDistribution(request: Certificates.AttachCertificateToDistributionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.AttachCertificateToDistributionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches an SSL/TLS certificate to your Amazon Lightsail content delivery network (CDN) distribution. After the certificate is attached, your distribution accepts HTTPS traffic for all of the domains that are associated with the certificate. Use the CreateCertificate action to create a certificate that you can attach to your distribution. Only certificates created in the us-east-1 Amazon Web Services Region can be attached to Lightsail distributions. Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the us-east-1 Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.attachCertificateToDistribution({
    xAmzTarget: XAmzTargetAmazonLightsailCertificatesApi.Lightsail20161128AttachCertificateToDistribution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.AttachCertificateToDistributionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .attachCertificateToDistribution({
    xAmzTarget: XAmzTargetAmazonLightsailCertificatesApi.Lightsail20161128AttachCertificateToDistribution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailCertificatesApi](src/models/xamz-target-amazon-lightsail-certificates-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.attachCertificateToDistribution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.AttachCertificateToDistributionError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.attachCertificateToDistribution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.AttachCertificateToDistributionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>attachLoadBalancerTlsCertificate(request: Certificates.AttachLoadBalancerTlsCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.AttachLoadBalancerTlsCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a Transport Layer Security (TLS) certificate to your load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL). Once you create and validate your certificate, you can attach it to your load balancer. You can also use this API to rotate the certificates on your account. Use the AttachLoadBalancerTlsCertificate action with the non-attached certificate, and it will replace the existing one and become the attached certificate. The AttachLoadBalancerTlsCertificate operation supports tag-based access control via resource tags applied to the resource identified by load balancer name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.attachLoadBalancerTlsCertificate({
    xAmzTarget: XAmzTargetAttachLoadBalancerTlsCertificate.Lightsail20161128AttachLoadBalancerTlsCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.AttachLoadBalancerTlsCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .attachLoadBalancerTlsCertificate({
    xAmzTarget: XAmzTargetAttachLoadBalancerTlsCertificate.Lightsail20161128AttachLoadBalancerTlsCertificate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAttachLoadBalancerTlsCertificate](src/models/xamz-target-attach-load-balancer-tls-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.attachLoadBalancerTlsCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.AttachLoadBalancerTlsCertificateError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.attachLoadBalancerTlsCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.AttachLoadBalancerTlsCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCertificate(request: Certificates.CreateCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.CreateCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an SSL/TLS certificate for an Amazon Lightsail content delivery network (CDN) distribution and a container service. After the certificate is valid, use the AttachCertificateToDistribution action to use the certificate and its domains with your distribution. Or use the UpdateContainerService action to use the certificate and its domains with your container service. Only certificates created in the us-east-1 Amazon Web Services Region can be attached to Lightsail distributions. Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the us-east-1 Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.createCertificate({
    xAmzTarget: XAmzTargetCreateCertificate.Lightsail20161128CreateCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.CreateCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .createCertificate({ xAmzTarget: XAmzTargetCreateCertificate.Lightsail20161128CreateCertificate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCertificate](src/models/xamz-target-create-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.createCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.CreateCertificateError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.createCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.CreateCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLoadBalancerTlsCertificate(request: Certificates.CreateLoadBalancerTlsCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.CreateLoadBalancerTlsCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an SSL/TLS certificate for an Amazon Lightsail load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL). The CreateLoadBalancerTlsCertificate operation supports tag-based access control via resource tags applied to the resource identified by load balancer name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.createLoadBalancerTlsCertificate({
    xAmzTarget: XAmzTargetCreateLoadBalancerTlsCertificate.Lightsail20161128CreateLoadBalancerTlsCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.CreateLoadBalancerTlsCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .createLoadBalancerTlsCertificate({
    xAmzTarget: XAmzTargetCreateLoadBalancerTlsCertificate.Lightsail20161128CreateLoadBalancerTlsCertificate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateLoadBalancerTlsCertificate](src/models/xamz-target-create-load-balancer-tls-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.createLoadBalancerTlsCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.CreateLoadBalancerTlsCertificateError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.createLoadBalancerTlsCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.CreateLoadBalancerTlsCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCertificate(request: Certificates.DeleteCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.DeleteCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an SSL/TLS certificate for your Amazon Lightsail content delivery network (CDN) distribution. Certificates that are currently attached to a distribution cannot be deleted. Use the DetachCertificateFromDistribution action to detach a certificate from a distribution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.deleteCertificate({
    xAmzTarget: XAmzTargetDeleteCertificate.Lightsail20161128DeleteCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.DeleteCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .deleteCertificate({ xAmzTarget: XAmzTargetDeleteCertificate.Lightsail20161128DeleteCertificate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCertificate](src/models/xamz-target-delete-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.deleteCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.DeleteCertificateError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.deleteCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.DeleteCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLoadBalancerTlsCertificate(request: Certificates.DeleteLoadBalancerTlsCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.DeleteLoadBalancerTlsCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an SSL/TLS certificate associated with a Lightsail load balancer. The DeleteLoadBalancerTlsCertificate operation supports tag-based access control via resource tags applied to the resource identified by load balancer name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.deleteLoadBalancerTlsCertificate({
    xAmzTarget: XAmzTargetDeleteLoadBalancerTlsCertificate.Lightsail20161128DeleteLoadBalancerTlsCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.DeleteLoadBalancerTlsCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .deleteLoadBalancerTlsCertificate({
    xAmzTarget: XAmzTargetDeleteLoadBalancerTlsCertificate.Lightsail20161128DeleteLoadBalancerTlsCertificate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLoadBalancerTlsCertificate](src/models/xamz-target-delete-load-balancer-tls-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.deleteLoadBalancerTlsCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.DeleteLoadBalancerTlsCertificateError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.deleteLoadBalancerTlsCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.DeleteLoadBalancerTlsCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachCertificateFromDistribution(request: Certificates.DetachCertificateFromDistributionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.DetachCertificateFromDistributionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN) distribution. After the certificate is detached, your distribution stops accepting traffic for all of the domains that are associated with the certificate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.detachCertificateFromDistribution({
    xAmzTarget:
      XAmzTargetDetachCertificateFromDistribution.Lightsail20161128DetachCertificateFromDistribution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.DetachCertificateFromDistributionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .detachCertificateFromDistribution({
    xAmzTarget:
      XAmzTargetDetachCertificateFromDistribution.Lightsail20161128DetachCertificateFromDistribution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDetachCertificateFromDistribution](src/models/xamz-target-detach-certificate-from-distribution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.detachCertificateFromDistribution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.DetachCertificateFromDistributionError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.detachCertificateFromDistribution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.DetachCertificateFromDistributionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCertificates(request: Certificates.GetCertificatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.GetCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one or more Amazon Lightsail SSL/TLS certificates. To get a summary of a certificate, omit includeCertificateDetails from your request. The response will include only the certificate Amazon Resource Name (ARN), certificate name, domain name, and tags.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.getCertificates({
    xAmzTarget: XAmzTargetGetCertificates.Lightsail20161128GetCertificates,
  });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.GetCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .getCertificates({ xAmzTarget: XAmzTargetGetCertificates.Lightsail20161128GetCertificates })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCertificates](src/models/xamz-target-get-certificates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.getCertificates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.GetCertificatesError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.getCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.GetCertificatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLoadBalancerTlsCertificates(request: Certificates.GetLoadBalancerTlsCertificatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.GetLoadBalancerTlsCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the TLS certificates that are associated with the specified Lightsail load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL). You can have a maximum of 2 certificates associated with a Lightsail load balancer. One is active and the other is inactive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.getLoadBalancerTlsCertificates({
    xAmzTarget: XAmzTargetGetLoadBalancerTlsCertificates.Lightsail20161128GetLoadBalancerTlsCertificates,
  });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.GetLoadBalancerTlsCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .getLoadBalancerTlsCertificates({
    xAmzTarget: XAmzTargetGetLoadBalancerTlsCertificates.Lightsail20161128GetLoadBalancerTlsCertificates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLoadBalancerTlsCertificates](src/models/xamz-target-get-load-balancer-tls-certificates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.getLoadBalancerTlsCertificates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.GetLoadBalancerTlsCertificatesError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.getLoadBalancerTlsCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.GetLoadBalancerTlsCertificatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ContactMethods

> Source: [ContactMethods](src/resources/contact-methods.ts)

<details>
<summary><code>createContactMethod(request: ContactMethods.CreateContactMethodRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactMethods.CreateContactMethodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an email or SMS text message contact method. A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see Notifications in Amazon Lightsail. The create contact method operation supports tag-based access control via request tags. For more information, see the Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactMethods.createContactMethod({
    xAmzTarget: XAmzTargetAmazonLightsailContactMethodsApi.Lightsail20161128CreateContactMethod,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContactMethods.CreateContactMethodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactMethods
  .createContactMethod({
    xAmzTarget: XAmzTargetAmazonLightsailContactMethodsApi.Lightsail20161128CreateContactMethod,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailContactMethodsApi](src/models/xamz-target-amazon-lightsail-contact-methods-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactMethods.createContactMethod(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactMethods.CreateContactMethodError](src/resources/contact-methods.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactMethods.createContactMethod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactMethods.CreateContactMethodError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContactMethod(request: ContactMethods.DeleteContactMethodRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactMethods.DeleteContactMethodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a contact method. A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see Notifications in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactMethods.deleteContactMethod({
    xAmzTarget: XAmzTargetDeleteContactMethod.Lightsail20161128DeleteContactMethod,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContactMethods.DeleteContactMethodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactMethods
  .deleteContactMethod({ xAmzTarget: XAmzTargetDeleteContactMethod.Lightsail20161128DeleteContactMethod })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteContactMethod](src/models/xamz-target-delete-contact-method.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactMethods.deleteContactMethod(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactMethods.DeleteContactMethodError](src/resources/contact-methods.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactMethods.deleteContactMethod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactMethods.DeleteContactMethodError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactMethods(request: ContactMethods.GetContactMethodsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactMethods.GetContactMethodsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the configured contact methods. Specify a protocol in your request to return information about a specific contact method. A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see Notifications in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactMethods.getContactMethods({
    xAmzTarget: XAmzTargetGetContactMethods.Lightsail20161128GetContactMethods,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContactMethods.GetContactMethodsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactMethods
  .getContactMethods({ xAmzTarget: XAmzTargetGetContactMethods.Lightsail20161128GetContactMethods })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContactMethods](src/models/xamz-target-get-contact-methods.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactMethods.getContactMethods(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactMethods.GetContactMethodsError](src/resources/contact-methods.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactMethods.getContactMethods(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactMethods.GetContactMethodsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendContactMethodVerification(request: ContactMethods.SendContactMethodVerificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactMethods.SendContactMethodVerificationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a verification request to an email contact method to ensure it's owned by the requester. SMS contact methods don't need to be verified. A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see Notifications in Amazon Lightsail. A verification request is sent to the contact method when you initially create it. Use this action to send another verification request if a previous verification request was deleted, or has expired. Notifications are not sent to an email contact method until after it is verified, and confirmed as valid.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactMethods.sendContactMethodVerification({
    xAmzTarget: XAmzTargetSendContactMethodVerification.Lightsail20161128SendContactMethodVerification,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContactMethods.SendContactMethodVerificationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactMethods
  .sendContactMethodVerification({
    xAmzTarget: XAmzTargetSendContactMethodVerification.Lightsail20161128SendContactMethodVerification,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSendContactMethodVerification](src/models/xamz-target-send-contact-method-verification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactMethods.sendContactMethodVerification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactMethods.SendContactMethodVerificationError](src/resources/contact-methods.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactMethods.sendContactMethodVerification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactMethods.SendContactMethodVerificationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ContainerServices

> Source: [ContainerServices](src/resources/container-services.ts)

<details>
<summary><code>createContainerService(request: ContainerServices.CreateContainerServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.CreateContainerServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon Lightsail container service. A Lightsail container service is a compute resource to which you can deploy containers. For more information, see Container services in Amazon Lightsail in the Lightsail Dev Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.createContainerService({
    xAmzTarget: XAmzTargetAmazonLightsailContainerServicesApi.Lightsail20161128CreateContainerService,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.CreateContainerServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .createContainerService({
    xAmzTarget: XAmzTargetAmazonLightsailContainerServicesApi.Lightsail20161128CreateContainerService,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailContainerServicesApi](src/models/xamz-target-amazon-lightsail-container-services-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.createContainerService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.CreateContainerServiceError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.createContainerService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.CreateContainerServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createContainerServiceDeployment(request: ContainerServices.CreateContainerServiceDeploymentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.CreateContainerServiceDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a deployment for your Amazon Lightsail container service. A deployment specifies the containers that will be launched on the container service and their settings, such as the ports to open, the environment variables to apply, and the launch command to run. It also specifies the container that will serve as the public endpoint of the deployment and its settings, such as the HTTP or HTTPS port to use, and the health check configuration. You can deploy containers to your container service using container images from a public registry such as Amazon ECR Public, or from your local machine. For more information, see Creating container images for your Amazon Lightsail container services in the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.createContainerServiceDeployment({
    xAmzTarget: XAmzTargetCreateContainerServiceDeployment.Lightsail20161128CreateContainerServiceDeployment,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.CreateContainerServiceDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .createContainerServiceDeployment({
    xAmzTarget: XAmzTargetCreateContainerServiceDeployment.Lightsail20161128CreateContainerServiceDeployment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateContainerServiceDeployment](src/models/xamz-target-create-container-service-deployment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.createContainerServiceDeployment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.CreateContainerServiceDeploymentError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.createContainerServiceDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.CreateContainerServiceDeploymentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createContainerServiceRegistryLogin(request: ContainerServices.CreateContainerServiceRegistryLoginRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.CreateContainerServiceRegistryLoginError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a temporary set of log in credentials that you can use to log in to the Docker process on your local machine. After you're logged in, you can use the native Docker commands to push your local container images to the container image registry of your Amazon Lightsail account so that you can use them with your Lightsail container service. The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials. You can only push container images to the container service registry of your Lightsail account. You cannot pull container images or perform any other container image management actions on the container service registry. After you push your container images to the container image registry of your Lightsail account, use the RegisterContainerImage action to register the pushed images to a specific Lightsail container service. This action is not required if you install and use the Lightsail Control (lightsailctl) plugin to push container images to your Lightsail container service. For more information, see Pushing and managing container images on your Amazon Lightsail container services in the Amazon Lightsail Dev

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.createContainerServiceRegistryLogin({
    xAmzTarget:
      XAmzTargetCreateContainerServiceRegistryLogin.Lightsail20161128CreateContainerServiceRegistryLogin,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.CreateContainerServiceRegistryLoginError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .createContainerServiceRegistryLogin({
    xAmzTarget:
      XAmzTargetCreateContainerServiceRegistryLogin.Lightsail20161128CreateContainerServiceRegistryLogin,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateContainerServiceRegistryLogin](src/models/xamz-target-create-container-service-registry-login.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.createContainerServiceRegistryLogin(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.CreateContainerServiceRegistryLoginError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.createContainerServiceRegistryLogin(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.CreateContainerServiceRegistryLoginError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContainerImage(request: ContainerServices.DeleteContainerImageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.DeleteContainerImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a container image that is registered to your Amazon Lightsail container service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.deleteContainerImage({
    xAmzTarget: XAmzTargetDeleteContainerImage.Lightsail20161128DeleteContainerImage,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.DeleteContainerImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .deleteContainerImage({ xAmzTarget: XAmzTargetDeleteContainerImage.Lightsail20161128DeleteContainerImage })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteContainerImage](src/models/xamz-target-delete-container-image.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.deleteContainerImage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.DeleteContainerImageError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.deleteContainerImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.DeleteContainerImageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContainerService(request: ContainerServices.DeleteContainerServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.DeleteContainerServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes your Amazon Lightsail container service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.deleteContainerService({
    xAmzTarget: XAmzTargetDeleteContainerService.Lightsail20161128DeleteContainerService,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.DeleteContainerServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .deleteContainerService({
    xAmzTarget: XAmzTargetDeleteContainerService.Lightsail20161128DeleteContainerService,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteContainerService](src/models/xamz-target-delete-container-service.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.deleteContainerService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.DeleteContainerServiceError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.deleteContainerService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.DeleteContainerServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContainerApiMetadata(request: ContainerServices.GetContainerApiMetadataRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.GetContainerApiMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about Amazon Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.getContainerApiMetadata({
    xAmzTarget: XAmzTargetGetContainerApiMetadata.Lightsail20161128GetContainerApiMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.GetContainerApiMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .getContainerApiMetadata({
    xAmzTarget: XAmzTargetGetContainerApiMetadata.Lightsail20161128GetContainerApiMetadata,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContainerApiMetadata](src/models/xamz-target-get-container-api-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.getContainerApiMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.GetContainerApiMetadataError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.getContainerApiMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.GetContainerApiMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContainerImages(request: ContainerServices.GetContainerImagesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.GetContainerImagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the container images that are registered to your Amazon Lightsail container service. If you created a deployment on your Lightsail container service that uses container images from a public registry like Docker Hub, those images are not returned as part of this action. Those images are not registered to your Lightsail container service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.getContainerImages({
    xAmzTarget: XAmzTargetGetContainerImages.Lightsail20161128GetContainerImages,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.GetContainerImagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .getContainerImages({ xAmzTarget: XAmzTargetGetContainerImages.Lightsail20161128GetContainerImages })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContainerImages](src/models/xamz-target-get-container-images.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.getContainerImages(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.GetContainerImagesError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.getContainerImages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.GetContainerImagesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContainerLog(request: ContainerServices.GetContainerLogRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.GetContainerLogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the log events of a container of your Amazon Lightsail container service. If your container service has more than one node (i.e., a scale greater than 1), then the log events that are returned for the specified container are merged from all nodes on your container service. Container logs are retained for a certain amount of time. For more information, see Amazon Lightsail endpoints and quotas in the Amazon Web Services General Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.getContainerLog({
    xAmzTarget: XAmzTargetGetContainerLog.Lightsail20161128GetContainerLog,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.GetContainerLogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .getContainerLog({ xAmzTarget: XAmzTargetGetContainerLog.Lightsail20161128GetContainerLog })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContainerLog](src/models/xamz-target-get-container-log.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.getContainerLog(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.GetContainerLogError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.getContainerLog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.GetContainerLogError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContainerServiceDeployments(request: ContainerServices.GetContainerServiceDeploymentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.GetContainerServiceDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the deployments for your Amazon Lightsail container service A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service. The deployments are ordered by version in ascending order. The newest version is listed at the top of the response. A set number of deployments are kept before the oldest one is replaced with the newest one. For more information, see Amazon Lightsail endpoints and quotas in the Amazon Web Services General Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.getContainerServiceDeployments({
    xAmzTarget: XAmzTargetGetContainerServiceDeployments.Lightsail20161128GetContainerServiceDeployments,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.GetContainerServiceDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .getContainerServiceDeployments({
    xAmzTarget: XAmzTargetGetContainerServiceDeployments.Lightsail20161128GetContainerServiceDeployments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContainerServiceDeployments](src/models/xamz-target-get-container-service-deployments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.getContainerServiceDeployments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.GetContainerServiceDeploymentsError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.getContainerServiceDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.GetContainerServiceDeploymentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContainerServiceMetricData(request: ContainerServices.GetContainerServiceMetricDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.GetContainerServiceMetricDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data points of a specific metric of your Amazon Lightsail container service. Metrics report the utilization of your resources. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.getContainerServiceMetricData({
    xAmzTarget: XAmzTargetGetContainerServiceMetricData.Lightsail20161128GetContainerServiceMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.GetContainerServiceMetricDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .getContainerServiceMetricData({
    xAmzTarget: XAmzTargetGetContainerServiceMetricData.Lightsail20161128GetContainerServiceMetricData,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContainerServiceMetricData](src/models/xamz-target-get-container-service-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.getContainerServiceMetricData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.GetContainerServiceMetricDataError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.getContainerServiceMetricData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.GetContainerServiceMetricDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContainerServicePowers(request: ContainerServices.GetContainerServicePowersRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.GetContainerServicePowersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of powers that can be specified for your Amazon Lightsail container services. The power specifies the amount of memory, the number of vCPUs, and the base price of the container service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.getContainerServicePowers({
    xAmzTarget: XAmzTargetGetContainerServicePowers.Lightsail20161128GetContainerServicePowers,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.GetContainerServicePowersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .getContainerServicePowers({
    xAmzTarget: XAmzTargetGetContainerServicePowers.Lightsail20161128GetContainerServicePowers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContainerServicePowers](src/models/xamz-target-get-container-service-powers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.getContainerServicePowers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.GetContainerServicePowersError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.getContainerServicePowers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.GetContainerServicePowersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContainerServices(request: ContainerServices.GetContainerServicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.GetContainerServicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one or more of your Amazon Lightsail container services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.getContainerServices({
    xAmzTarget: XAmzTargetGetContainerServices.Lightsail20161128GetContainerServices,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.GetContainerServicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .getContainerServices({ xAmzTarget: XAmzTargetGetContainerServices.Lightsail20161128GetContainerServices })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContainerServices](src/models/xamz-target-get-container-services.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.getContainerServices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.GetContainerServicesError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.getContainerServices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.GetContainerServicesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerContainerImage(request: ContainerServices.RegisterContainerImageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.RegisterContainerImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a container image to your Amazon Lightsail container service. This action is not required if you install and use the Lightsail Control (lightsailctl) plugin to push container images to your Lightsail container service. For more information, see Pushing and managing container images on your Amazon Lightsail container services in the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.registerContainerImage({
    xAmzTarget: XAmzTargetRegisterContainerImage.Lightsail20161128RegisterContainerImage,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.RegisterContainerImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .registerContainerImage({
    xAmzTarget: XAmzTargetRegisterContainerImage.Lightsail20161128RegisterContainerImage,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterContainerImage](src/models/xamz-target-register-container-image.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.registerContainerImage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.RegisterContainerImageError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.registerContainerImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.RegisterContainerImageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContainerService(request: ContainerServices.UpdateContainerServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerServices.UpdateContainerServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of your Amazon Lightsail container service, such as its power, scale, and public domain names.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerServices.updateContainerService({
    xAmzTarget: XAmzTargetUpdateContainerService.Lightsail20161128UpdateContainerService,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerServices.UpdateContainerServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerServices
  .updateContainerService({
    xAmzTarget: XAmzTargetUpdateContainerService.Lightsail20161128UpdateContainerService,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateContainerService](src/models/xamz-target-update-container-service.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerServices.updateContainerService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerServices.UpdateContainerServiceError](src/resources/container-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerServices.updateContainerService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerServices.UpdateContainerServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CostEstimateApi

> Source: [CostEstimateApi](src/resources/cost-estimate-api.ts)

<details>
<summary><code>getCostEstimate(request: CostEstimateApi.GetCostEstimateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CostEstimateApi.GetCostEstimateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the cost estimate for a specified resource. A cost estimate will not generate for a resource that has been deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costEstimateApi.getCostEstimate({
    xAmzTarget: XAmzTargetAmazonLightsailCostEstimateApi.Lightsail20161128GetCostEstimate,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostEstimateApi.GetCostEstimateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costEstimateApi
  .getCostEstimate({ xAmzTarget: XAmzTargetAmazonLightsailCostEstimateApi.Lightsail20161128GetCostEstimate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailCostEstimateApi](src/models/xamz-target-amazon-lightsail-cost-estimate-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costEstimateApi.getCostEstimate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostEstimateApi.GetCostEstimateError](src/resources/cost-estimate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costEstimateApi.getCostEstimate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostEstimateApi.GetCostEstimateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Distributions

> Source: [Distributions](src/resources/distributions.ts)

<details>
<summary><code>attachCertificateToDistribution2(request: Distributions.AttachCertificateToDistribution2Request, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.AttachCertificateToDistribution2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches an SSL/TLS certificate to your Amazon Lightsail content delivery network (CDN) distribution. After the certificate is attached, your distribution accepts HTTPS traffic for all of the domains that are associated with the certificate. Use the CreateCertificate action to create a certificate that you can attach to your distribution. Only certificates created in the us-east-1 Amazon Web Services Region can be attached to Lightsail distributions. Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the us-east-1 Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.attachCertificateToDistribution2({
    xAmzTarget: XAmzTargetAttachCertificateToDistribution.Lightsail20161128AttachCertificateToDistribution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.AttachCertificateToDistribution2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .attachCertificateToDistribution2({
    xAmzTarget: XAmzTargetAttachCertificateToDistribution.Lightsail20161128AttachCertificateToDistribution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAttachCertificateToDistribution](src/models/xamz-target-attach-certificate-to-distribution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.attachCertificateToDistribution2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.AttachCertificateToDistribution2Error](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.attachCertificateToDistribution2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.AttachCertificateToDistribution2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDistribution(request: Distributions.CreateDistributionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.CreateDistributionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon Lightsail content delivery network (CDN) distribution. A distribution is a globally distributed network of caching servers that improve the performance of your website or web application hosted on a Lightsail instance. For more information, see Content delivery networks in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.createDistribution({
    xAmzTarget: XAmzTargetAmazonLightsailDistributionsApi.Lightsail20161128CreateDistribution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.CreateDistributionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .createDistribution({
    xAmzTarget: XAmzTargetAmazonLightsailDistributionsApi.Lightsail20161128CreateDistribution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailDistributionsApi](src/models/xamz-target-amazon-lightsail-distributions-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.createDistribution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.CreateDistributionError](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.createDistribution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.CreateDistributionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDistribution(request: Distributions.DeleteDistributionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.DeleteDistributionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes your Amazon Lightsail content delivery network (CDN) distribution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.deleteDistribution({
    xAmzTarget: XAmzTargetDeleteDistribution.Lightsail20161128DeleteDistribution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.DeleteDistributionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .deleteDistribution({ xAmzTarget: XAmzTargetDeleteDistribution.Lightsail20161128DeleteDistribution })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDistribution](src/models/xamz-target-delete-distribution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.deleteDistribution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.DeleteDistributionError](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.deleteDistribution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.DeleteDistributionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachCertificateFromDistribution2(request: Distributions.DetachCertificateFromDistribution2Request, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.DetachCertificateFromDistribution2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN) distribution. After the certificate is detached, your distribution stops accepting traffic for all of the domains that are associated with the certificate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.detachCertificateFromDistribution2({
    xAmzTarget:
      XAmzTargetDetachCertificateFromDistribution.Lightsail20161128DetachCertificateFromDistribution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.DetachCertificateFromDistribution2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .detachCertificateFromDistribution2({
    xAmzTarget:
      XAmzTargetDetachCertificateFromDistribution.Lightsail20161128DetachCertificateFromDistribution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDetachCertificateFromDistribution](src/models/xamz-target-detach-certificate-from-distribution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.detachCertificateFromDistribution2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.DetachCertificateFromDistribution2Error](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.detachCertificateFromDistribution2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.DetachCertificateFromDistribution2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDistributionBundles(request: Distributions.GetDistributionBundlesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.GetDistributionBundlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the bundles that can be applied to your Amazon Lightsail content delivery network (CDN) distributions. A distribution bundle specifies the monthly network transfer quota and monthly cost of your distribution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.getDistributionBundles({
    xAmzTarget: XAmzTargetGetDistributionBundles.Lightsail20161128GetDistributionBundles,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.GetDistributionBundlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .getDistributionBundles({
    xAmzTarget: XAmzTargetGetDistributionBundles.Lightsail20161128GetDistributionBundles,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDistributionBundles](src/models/xamz-target-get-distribution-bundles.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.getDistributionBundles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.GetDistributionBundlesError](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.getDistributionBundles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.GetDistributionBundlesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDistributionLatestCacheReset(request: Distributions.GetDistributionLatestCacheResetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.GetDistributionLatestCacheResetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the timestamp and status of the last cache reset of a specific Amazon Lightsail content delivery network (CDN) distribution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.getDistributionLatestCacheReset({
    xAmzTarget: XAmzTargetGetDistributionLatestCacheReset.Lightsail20161128GetDistributionLatestCacheReset,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.GetDistributionLatestCacheResetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .getDistributionLatestCacheReset({
    xAmzTarget: XAmzTargetGetDistributionLatestCacheReset.Lightsail20161128GetDistributionLatestCacheReset,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDistributionLatestCacheReset](src/models/xamz-target-get-distribution-latest-cache-reset.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.getDistributionLatestCacheReset(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.GetDistributionLatestCacheResetError](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.getDistributionLatestCacheReset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.GetDistributionLatestCacheResetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDistributionMetricData(request: Distributions.GetDistributionMetricDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.GetDistributionMetricDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data points of a specific metric for an Amazon Lightsail content delivery network (CDN) distribution. Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.getDistributionMetricData({
    xAmzTarget: XAmzTargetGetDistributionMetricData.Lightsail20161128GetDistributionMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.GetDistributionMetricDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .getDistributionMetricData({
    xAmzTarget: XAmzTargetGetDistributionMetricData.Lightsail20161128GetDistributionMetricData,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDistributionMetricData](src/models/xamz-target-get-distribution-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.getDistributionMetricData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.GetDistributionMetricDataError](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.getDistributionMetricData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.GetDistributionMetricDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDistributions(request: Distributions.GetDistributionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.GetDistributionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one or more of your Amazon Lightsail content delivery network (CDN) distributions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.getDistributions({
    xAmzTarget: XAmzTargetGetDistributions.Lightsail20161128GetDistributions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.GetDistributionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .getDistributions({ xAmzTarget: XAmzTargetGetDistributions.Lightsail20161128GetDistributions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDistributions](src/models/xamz-target-get-distributions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.getDistributions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.GetDistributionsError](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.getDistributions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.GetDistributionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetDistributionCache(request: Distributions.ResetDistributionCacheRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.ResetDistributionCacheError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes currently cached content from your Amazon Lightsail content delivery network (CDN) distribution. After resetting the cache, the next time a content request is made, your distribution pulls, serves, and caches it from the origin.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.resetDistributionCache({
    xAmzTarget: XAmzTargetResetDistributionCache.Lightsail20161128ResetDistributionCache,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.ResetDistributionCacheError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .resetDistributionCache({
    xAmzTarget: XAmzTargetResetDistributionCache.Lightsail20161128ResetDistributionCache,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetResetDistributionCache](src/models/xamz-target-reset-distribution-cache.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.resetDistributionCache(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.ResetDistributionCacheError](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.resetDistributionCache(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.ResetDistributionCacheError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDistribution(request: Distributions.UpdateDistributionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.UpdateDistributionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing Amazon Lightsail content delivery network (CDN) distribution. Use this action to update the configuration of your existing distribution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.updateDistribution({
    xAmzTarget: XAmzTargetUpdateDistribution.Lightsail20161128UpdateDistribution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.UpdateDistributionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .updateDistribution({ xAmzTarget: XAmzTargetUpdateDistribution.Lightsail20161128UpdateDistribution })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDistribution](src/models/xamz-target-update-distribution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.updateDistribution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.UpdateDistributionError](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.updateDistribution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.UpdateDistributionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDistributionBundle(request: Distributions.UpdateDistributionBundleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Distributions.UpdateDistributionBundleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the bundle of your Amazon Lightsail content delivery network (CDN) distribution. A distribution bundle specifies the monthly network transfer quota and monthly cost of your distribution. Update your distribution's bundle if your distribution is going over its monthly network transfer quota and is incurring an overage fee. You can update your distribution's bundle only one time within your monthly Amazon Web Services billing cycle. To determine if you can update your distribution's bundle, use the GetDistributions action. The ableToUpdateBundle parameter in the result will indicate whether you can currently update your distribution's bundle.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.distributions.updateDistributionBundle({
    xAmzTarget: XAmzTargetUpdateDistributionBundle.Lightsail20161128UpdateDistributionBundle,
  });
} catch (err) {
  // TODO: Handle 'err' of type Distributions.UpdateDistributionBundleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.distributions
  .updateDistributionBundle({
    xAmzTarget: XAmzTargetUpdateDistributionBundle.Lightsail20161128UpdateDistributionBundle,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDistributionBundle](src/models/xamz-target-update-distribution-bundle.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.distributions.updateDistributionBundle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Distributions.UpdateDistributionBundleError](src/resources/distributions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.distributions.updateDistributionBundle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Distributions.UpdateDistributionBundleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Domains

> Source: [Domains](src/resources/domains.ts)

<details>
<summary><code>createDomain(request: Domains.CreateDomainRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Domains.CreateDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a domain resource for the specified domain (example.com). The create domain operation supports tag-based access control via request tags. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.domains.createDomain({
    xAmzTarget: XAmzTargetAmazonLightsailDomainsApi.Lightsail20161128CreateDomain,
  });
} catch (err) {
  // TODO: Handle 'err' of type Domains.CreateDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .createDomain({ xAmzTarget: XAmzTargetAmazonLightsailDomainsApi.Lightsail20161128CreateDomain })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailDomainsApi](src/models/xamz-target-amazon-lightsail-domains-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.createDomain(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Domains.CreateDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.createDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Domains.CreateDomainError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDomainEntry(request: Domains.CreateDomainEntryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Domains.CreateDomainEntryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates one of the following domain name system (DNS) records in a domain DNS zone: Address (A), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT). The create domain entry operation supports tag-based access control via resource tags applied to the resource identified by domain name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.domains.createDomainEntry({
    xAmzTarget: XAmzTargetCreateDomainEntry.Lightsail20161128CreateDomainEntry,
  });
} catch (err) {
  // TODO: Handle 'err' of type Domains.CreateDomainEntryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .createDomainEntry({ xAmzTarget: XAmzTargetCreateDomainEntry.Lightsail20161128CreateDomainEntry })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateDomainEntry](src/models/xamz-target-create-domain-entry.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.createDomainEntry(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Domains.CreateDomainEntryError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.createDomainEntry(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Domains.CreateDomainEntryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomain(request: Domains.DeleteDomainRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Domains.DeleteDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified domain recordset and all of its domain records. The delete domain operation supports tag-based access control via resource tags applied to the resource identified by domain name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.domains.deleteDomain({ xAmzTarget: XAmzTargetDeleteDomain.Lightsail20161128DeleteDomain });
} catch (err) {
  // TODO: Handle 'err' of type Domains.DeleteDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .deleteDomain({ xAmzTarget: XAmzTargetDeleteDomain.Lightsail20161128DeleteDomain })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDomain](src/models/xamz-target-delete-domain.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.deleteDomain(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Domains.DeleteDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.deleteDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Domains.DeleteDomainError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomainEntry(request: Domains.DeleteDomainEntryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Domains.DeleteDomainEntryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific domain entry. The delete domain entry operation supports tag-based access control via resource tags applied to the resource identified by domain name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.domains.deleteDomainEntry({
    xAmzTarget: XAmzTargetDeleteDomainEntry.Lightsail20161128DeleteDomainEntry,
  });
} catch (err) {
  // TODO: Handle 'err' of type Domains.DeleteDomainEntryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .deleteDomainEntry({ xAmzTarget: XAmzTargetDeleteDomainEntry.Lightsail20161128DeleteDomainEntry })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDomainEntry](src/models/xamz-target-delete-domain-entry.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.deleteDomainEntry(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Domains.DeleteDomainEntryError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.deleteDomainEntry(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Domains.DeleteDomainEntryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomain(request: Domains.GetDomainRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Domains.GetDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific domain recordset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.domains.getDomain({ xAmzTarget: XAmzTargetGetDomain.Lightsail20161128GetDomain });
} catch (err) {
  // TODO: Handle 'err' of type Domains.GetDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .getDomain({ xAmzTarget: XAmzTargetGetDomain.Lightsail20161128GetDomain })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDomain](src/models/xamz-target-get-domain.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.getDomain(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Domains.GetDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.getDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Domains.GetDomainError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomains(request: Domains.GetDomainsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Domains.GetDomainsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all domains in the user's account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.domains.getDomains({ xAmzTarget: XAmzTargetGetDomains.Lightsail20161128GetDomains });
} catch (err) {
  // TODO: Handle 'err' of type Domains.GetDomainsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .getDomains({ xAmzTarget: XAmzTargetGetDomains.Lightsail20161128GetDomains })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDomains](src/models/xamz-target-get-domains.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.getDomains(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Domains.GetDomainsError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.getDomains(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Domains.GetDomainsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDomainEntry(request: Domains.UpdateDomainEntryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Domains.UpdateDomainEntryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a domain recordset after it is created. The update domain entry operation supports tag-based access control via resource tags applied to the resource identified by domain name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.domains.updateDomainEntry({
    xAmzTarget: XAmzTargetUpdateDomainEntry.Lightsail20161128UpdateDomainEntry,
  });
} catch (err) {
  // TODO: Handle 'err' of type Domains.UpdateDomainEntryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .updateDomainEntry({ xAmzTarget: XAmzTargetUpdateDomainEntry.Lightsail20161128UpdateDomainEntry })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDomainEntry](src/models/xamz-target-update-domain-entry.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.updateDomainEntry(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Domains.UpdateDomainEntryError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.updateDomainEntry(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Domains.UpdateDomainEntryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Instances

> Source: [Instances](src/resources/instances.ts)

<details>
<summary><code>attachInstancesToLoadBalancer(request: Instances.AttachInstancesToLoadBalancerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.AttachInstancesToLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches one or more Lightsail instances to a load balancer. After some time, the instances are attached to the load balancer and the health check status is available. The attach instances to load balancer operation supports tag-based access control via resource tags applied to the resource identified by load balancer name. For more information, see the Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.attachInstancesToLoadBalancer({
    xAmzTarget: XAmzTargetAmazonLightsailInstancesApi.Lightsail20161128AttachInstancesToLoadBalancer,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.AttachInstancesToLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .attachInstancesToLoadBalancer({
    xAmzTarget: XAmzTargetAmazonLightsailInstancesApi.Lightsail20161128AttachInstancesToLoadBalancer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailInstancesApi](src/models/xamz-target-amazon-lightsail-instances-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.attachInstancesToLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.AttachInstancesToLoadBalancerError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.attachInstancesToLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.AttachInstancesToLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>closeInstancePublicPorts(request: Instances.CloseInstancePublicPortsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.CloseInstancePublicPortsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Closes ports for a specific Amazon Lightsail instance. The CloseInstancePublicPorts action supports tag-based access control via resource tags applied to the resource identified by instanceName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.closeInstancePublicPorts({
    xAmzTarget: XAmzTargetCloseInstancePublicPorts.Lightsail20161128CloseInstancePublicPorts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.CloseInstancePublicPortsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .closeInstancePublicPorts({
    xAmzTarget: XAmzTargetCloseInstancePublicPorts.Lightsail20161128CloseInstancePublicPorts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCloseInstancePublicPorts](src/models/xamz-target-close-instance-public-ports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.closeInstancePublicPorts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.CloseInstancePublicPortsError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.closeInstancePublicPorts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.CloseInstancePublicPortsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInstances(request: Instances.CreateInstancesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.CreateInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates one or more Amazon Lightsail instances. The create instances operation supports tag-based access control via request tags. For more information, see the Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.createInstances({
    xAmzTarget: XAmzTargetCreateInstances.Lightsail20161128CreateInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.CreateInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .createInstances({ xAmzTarget: XAmzTargetCreateInstances.Lightsail20161128CreateInstances })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateInstances](src/models/xamz-target-create-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.createInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.CreateInstancesError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.createInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.CreateInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInstancesFromSnapshot(request: Instances.CreateInstancesFromSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.CreateInstancesFromSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates one or more new instances from a manual or automatic snapshot of an instance. The create instances from snapshot operation supports tag-based access control via request tags and resource tags applied to the resource identified by instance snapshot name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.createInstancesFromSnapshot({
    xAmzTarget: XAmzTargetCreateInstancesFromSnapshot.Lightsail20161128CreateInstancesFromSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.CreateInstancesFromSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .createInstancesFromSnapshot({
    xAmzTarget: XAmzTargetCreateInstancesFromSnapshot.Lightsail20161128CreateInstancesFromSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateInstancesFromSnapshot](src/models/xamz-target-create-instances-from-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.createInstancesFromSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.CreateInstancesFromSnapshotError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.createInstancesFromSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.CreateInstancesFromSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInstance(request: Instances.DeleteInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.DeleteInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon Lightsail instance. The delete instance operation supports tag-based access control via resource tags applied to the resource identified by instance name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.deleteInstance({
    xAmzTarget: XAmzTargetDeleteInstance.Lightsail20161128DeleteInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.DeleteInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .deleteInstance({ xAmzTarget: XAmzTargetDeleteInstance.Lightsail20161128DeleteInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteInstance](src/models/xamz-target-delete-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.deleteInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.DeleteInstanceError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.deleteInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.DeleteInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachInstancesFromLoadBalancer(request: Instances.DetachInstancesFromLoadBalancerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.DetachInstancesFromLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches the specified instances from a Lightsail load balancer. This operation waits until the instances are no longer needed before they are detached from the load balancer. The detach instances from load balancer operation supports tag-based access control via resource tags applied to the resource identified by load balancer name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.detachInstancesFromLoadBalancer({
    xAmzTarget: XAmzTargetDetachInstancesFromLoadBalancer.Lightsail20161128DetachInstancesFromLoadBalancer,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.DetachInstancesFromLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .detachInstancesFromLoadBalancer({
    xAmzTarget: XAmzTargetDetachInstancesFromLoadBalancer.Lightsail20161128DetachInstancesFromLoadBalancer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDetachInstancesFromLoadBalancer](src/models/xamz-target-detach-instances-from-load-balancer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.detachInstancesFromLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.DetachInstancesFromLoadBalancerError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.detachInstancesFromLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.DetachInstancesFromLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstance(request: Instances.GetInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.GetInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific Amazon Lightsail instance, which is a virtual private server.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.getInstance({ xAmzTarget: XAmzTargetGetInstance.Lightsail20161128GetInstance });
} catch (err) {
  // TODO: Handle 'err' of type Instances.GetInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .getInstance({ xAmzTarget: XAmzTargetGetInstance.Lightsail20161128GetInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstance](src/models/xamz-target-get-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.getInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.GetInstanceError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.getInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.GetInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstanceAccessDetails(request: Instances.GetInstanceAccessDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.GetInstanceAccessDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns temporary SSH keys you can use to connect to a specific virtual private server, or instance. The get instance access details operation supports tag-based access control via resource tags applied to the resource identified by instance name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.getInstanceAccessDetails({
    xAmzTarget: XAmzTargetGetInstanceAccessDetails.Lightsail20161128GetInstanceAccessDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.GetInstanceAccessDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .getInstanceAccessDetails({
    xAmzTarget: XAmzTargetGetInstanceAccessDetails.Lightsail20161128GetInstanceAccessDetails,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstanceAccessDetails](src/models/xamz-target-get-instance-access-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.getInstanceAccessDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.GetInstanceAccessDetailsError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.getInstanceAccessDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.GetInstanceAccessDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstanceMetricData(request: Instances.GetInstanceMetricDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.GetInstanceMetricDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data points for the specified Amazon Lightsail instance metric, given an instance name. Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.getInstanceMetricData({
    xAmzTarget: XAmzTargetGetInstanceMetricData.Lightsail20161128GetInstanceMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.GetInstanceMetricDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .getInstanceMetricData({
    xAmzTarget: XAmzTargetGetInstanceMetricData.Lightsail20161128GetInstanceMetricData,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstanceMetricData](src/models/xamz-target-get-instance-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.getInstanceMetricData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.GetInstanceMetricDataError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.getInstanceMetricData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.GetInstanceMetricDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstancePortStates(request: Instances.GetInstancePortStatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.GetInstancePortStatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the firewall port states for a specific Amazon Lightsail instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.getInstancePortStates({
    xAmzTarget: XAmzTargetGetInstancePortStates.Lightsail20161128GetInstancePortStates,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.GetInstancePortStatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .getInstancePortStates({
    xAmzTarget: XAmzTargetGetInstancePortStates.Lightsail20161128GetInstancePortStates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstancePortStates](src/models/xamz-target-get-instance-port-states.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.getInstancePortStates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.GetInstancePortStatesError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.getInstancePortStates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.GetInstancePortStatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstanceState(request: Instances.GetInstanceStateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.GetInstanceStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the state of a specific instance. Works on one instance at a time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.getInstanceState({
    xAmzTarget: XAmzTargetGetInstanceState.Lightsail20161128GetInstanceState,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.GetInstanceStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .getInstanceState({ xAmzTarget: XAmzTargetGetInstanceState.Lightsail20161128GetInstanceState })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstanceState](src/models/xamz-target-get-instance-state.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.getInstanceState(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.GetInstanceStateError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.getInstanceState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.GetInstanceStateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstances(request: Instances.GetInstancesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.GetInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all Amazon Lightsail virtual private servers, or instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.getInstances({ xAmzTarget: XAmzTargetGetInstances.Lightsail20161128GetInstances });
} catch (err) {
  // TODO: Handle 'err' of type Instances.GetInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .getInstances({ xAmzTarget: XAmzTargetGetInstances.Lightsail20161128GetInstances })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstances](src/models/xamz-target-get-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.getInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.GetInstancesError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.getInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.GetInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>openInstancePublicPorts(request: Instances.OpenInstancePublicPortsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.OpenInstancePublicPortsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. The OpenInstancePublicPorts action supports tag-based access control via resource tags applied to the resource identified by instanceName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.openInstancePublicPorts({
    xAmzTarget: XAmzTargetOpenInstancePublicPorts.Lightsail20161128OpenInstancePublicPorts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.OpenInstancePublicPortsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .openInstancePublicPorts({
    xAmzTarget: XAmzTargetOpenInstancePublicPorts.Lightsail20161128OpenInstancePublicPorts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetOpenInstancePublicPorts](src/models/xamz-target-open-instance-public-ports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.openInstancePublicPorts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.OpenInstancePublicPortsError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.openInstancePublicPorts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.OpenInstancePublicPortsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putInstancePublicPorts(request: Instances.PutInstancePublicPortsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.PutInstancePublicPortsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. This action also closes all currently open ports that are not included in the request. Include all of the ports and the protocols you want to open in your PutInstancePublicPortsrequest. Or use the OpenInstancePublicPorts action to open ports without closing currently open ports. The PutInstancePublicPorts action supports tag-based access control via resource tags applied to the resource identified by instanceName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.putInstancePublicPorts({
    xAmzTarget: XAmzTargetPutInstancePublicPorts.Lightsail20161128PutInstancePublicPorts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.PutInstancePublicPortsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .putInstancePublicPorts({
    xAmzTarget: XAmzTargetPutInstancePublicPorts.Lightsail20161128PutInstancePublicPorts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutInstancePublicPorts](src/models/xamz-target-put-instance-public-ports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.putInstancePublicPorts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.PutInstancePublicPortsError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.putInstancePublicPorts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.PutInstancePublicPortsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootInstance(request: Instances.RebootInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.RebootInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restarts a specific instance. The reboot instance operation supports tag-based access control via resource tags applied to the resource identified by instance name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.rebootInstance({
    xAmzTarget: XAmzTargetRebootInstance.Lightsail20161128RebootInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.RebootInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .rebootInstance({ xAmzTarget: XAmzTargetRebootInstance.Lightsail20161128RebootInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRebootInstance](src/models/xamz-target-reboot-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.rebootInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.RebootInstanceError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.rebootInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.RebootInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setupInstanceHttps(request: Instances.SetupInstanceHttpsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.SetupInstanceHttpsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an SSL/TLS certificate that secures traffic for your website. After the certificate is created, it is installed on the specified Lightsail instance. If you provide more than one domain name in the request, at least one name must be less than or equal to 63 characters in length.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.setupInstanceHttps({
    xAmzTarget: XAmzTargetSetupInstanceHttps.Lightsail20161128SetupInstanceHttps,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.SetupInstanceHttpsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .setupInstanceHttps({ xAmzTarget: XAmzTargetSetupInstanceHttps.Lightsail20161128SetupInstanceHttps })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetupInstanceHttps](src/models/xamz-target-setup-instance-https.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.setupInstanceHttps(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.SetupInstanceHttpsError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.setupInstanceHttps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.SetupInstanceHttpsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startInstance(request: Instances.StartInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.StartInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a specific Amazon Lightsail instance from a stopped state. To restart an instance, use the reboot instance operation. When you start a stopped instance, Lightsail assigns a new public IP address to the instance. To use the same IP address after stopping and starting an instance, create a static IP address and attach it to the instance. For more information, see the Amazon Lightsail Developer Guide. The start instance operation supports tag-based access control via resource tags applied to the resource identified by instance name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.startInstance({
    xAmzTarget: XAmzTargetStartInstance.Lightsail20161128StartInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.StartInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .startInstance({ xAmzTarget: XAmzTargetStartInstance.Lightsail20161128StartInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartInstance](src/models/xamz-target-start-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.startInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.StartInstanceError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.startInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.StartInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopInstance(request: Instances.StopInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.StopInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a specific Amazon Lightsail instance that is currently running. When you start a stopped instance, Lightsail assigns a new public IP address to the instance. To use the same IP address after stopping and starting an instance, create a static IP address and attach it to the instance. For more information, see the Amazon Lightsail Developer Guide. The stop instance operation supports tag-based access control via resource tags applied to the resource identified by instance name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.stopInstance({ xAmzTarget: XAmzTargetStopInstance.Lightsail20161128StopInstance });
} catch (err) {
  // TODO: Handle 'err' of type Instances.StopInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .stopInstance({ xAmzTarget: XAmzTargetStopInstance.Lightsail20161128StopInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopInstance](src/models/xamz-target-stop-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.stopInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.StopInstanceError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.stopInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.StopInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInstanceMetadataOptions(request: Instances.UpdateInstanceMetadataOptionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.UpdateInstanceMetadataOptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the Amazon Lightsail instance metadata parameters on a running or stopped instance. When you modify the parameters on a running instance, the GetInstance or GetInstances API operation initially responds with a state of pending. After the parameter modifications are successfully applied, the state changes to applied in subsequent GetInstance or GetInstances API calls. For more information, see Use IMDSv2 with an Amazon Lightsail instance in the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.updateInstanceMetadataOptions({
    xAmzTarget: XAmzTargetUpdateInstanceMetadataOptions.Lightsail20161128UpdateInstanceMetadataOptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.UpdateInstanceMetadataOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .updateInstanceMetadataOptions({
    xAmzTarget: XAmzTargetUpdateInstanceMetadataOptions.Lightsail20161128UpdateInstanceMetadataOptions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateInstanceMetadataOptions](src/models/xamz-target-update-instance-metadata-options.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.updateInstanceMetadataOptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.UpdateInstanceMetadataOptionsError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.updateInstanceMetadataOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.UpdateInstanceMetadataOptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Keypairs

> Source: [Keypairs](src/resources/keypairs.ts)

<details>
<summary><code>createKeyPair(request: Keypairs.CreateKeyPairRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keypairs.CreateKeyPairError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a custom SSH key pair that you can use with an Amazon Lightsail instance. Use the DownloadDefaultKeyPair action to create a Lightsail default key pair in an Amazon Web Services Region where a default key pair does not currently exist. The create key pair operation supports tag-based access control via request tags. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keypairs.createKeyPair({
    xAmzTarget: XAmzTargetAmazonLightsailKeypairsApi.Lightsail20161128CreateKeyPair,
  });
} catch (err) {
  // TODO: Handle 'err' of type Keypairs.CreateKeyPairError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keypairs
  .createKeyPair({ xAmzTarget: XAmzTargetAmazonLightsailKeypairsApi.Lightsail20161128CreateKeyPair })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailKeypairsApi](src/models/xamz-target-amazon-lightsail-keypairs-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keypairs.createKeyPair(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keypairs.CreateKeyPairError](src/resources/keypairs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keypairs.createKeyPair(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keypairs.CreateKeyPairError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteKeyPair(request: Keypairs.DeleteKeyPairRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keypairs.DeleteKeyPairError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified key pair by removing the public key from Amazon Lightsail. You can delete key pairs that were created using the ImportKeyPair and CreateKeyPair actions, as well as the Lightsail default key pair. A new default key pair will not be created unless you launch an instance without specifying a custom key pair, or you call the DownloadDefaultKeyPair API. The delete key pair operation supports tag-based access control via resource tags applied to the resource identified by key pair name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keypairs.deleteKeyPair({ xAmzTarget: XAmzTargetDeleteKeyPair.Lightsail20161128DeleteKeyPair });
} catch (err) {
  // TODO: Handle 'err' of type Keypairs.DeleteKeyPairError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keypairs
  .deleteKeyPair({ xAmzTarget: XAmzTargetDeleteKeyPair.Lightsail20161128DeleteKeyPair })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteKeyPair](src/models/xamz-target-delete-key-pair.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keypairs.deleteKeyPair(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keypairs.DeleteKeyPairError](src/resources/keypairs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keypairs.deleteKeyPair(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keypairs.DeleteKeyPairError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>downloadDefaultKeyPair(request: Keypairs.DownloadDefaultKeyPairRequest, options?: RequestOptions): ApiPromise&lt;undefined, Keypairs.DownloadDefaultKeyPairError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads the regional Amazon Lightsail default key pair. This action also creates a Lightsail default key pair if a default key pair does not currently exist in the Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keypairs.downloadDefaultKeyPair({
    xAmzTarget: XAmzTargetDownloadDefaultKeyPair.Lightsail20161128DownloadDefaultKeyPair,
  });
} catch (err) {
  // TODO: Handle 'err' of type Keypairs.DownloadDefaultKeyPairError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keypairs
  .downloadDefaultKeyPair({
    xAmzTarget: XAmzTargetDownloadDefaultKeyPair.Lightsail20161128DownloadDefaultKeyPair,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDownloadDefaultKeyPair](src/models/xamz-target-download-default-key-pair.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keypairs.downloadDefaultKeyPair(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keypairs.DownloadDefaultKeyPairError](src/resources/keypairs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keypairs.downloadDefaultKeyPair(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keypairs.DownloadDefaultKeyPairError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getKeyPair(request: Keypairs.GetKeyPairRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keypairs.GetKeyPairError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific key pair.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keypairs.getKeyPair({ xAmzTarget: XAmzTargetGetKeyPair.Lightsail20161128GetKeyPair });
} catch (err) {
  // TODO: Handle 'err' of type Keypairs.GetKeyPairError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keypairs
  .getKeyPair({ xAmzTarget: XAmzTargetGetKeyPair.Lightsail20161128GetKeyPair })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetKeyPair](src/models/xamz-target-get-key-pair.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keypairs.getKeyPair(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keypairs.GetKeyPairError](src/resources/keypairs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keypairs.getKeyPair(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keypairs.GetKeyPairError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getKeyPairs(request: Keypairs.GetKeyPairsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keypairs.GetKeyPairsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all key pairs in the user's account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keypairs.getKeyPairs({ xAmzTarget: XAmzTargetGetKeyPairs.Lightsail20161128GetKeyPairs });
} catch (err) {
  // TODO: Handle 'err' of type Keypairs.GetKeyPairsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keypairs
  .getKeyPairs({ xAmzTarget: XAmzTargetGetKeyPairs.Lightsail20161128GetKeyPairs })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetKeyPairs](src/models/xamz-target-get-key-pairs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keypairs.getKeyPairs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keypairs.GetKeyPairsError](src/resources/keypairs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keypairs.getKeyPairs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keypairs.GetKeyPairsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importKeyPair(request: Keypairs.ImportKeyPairRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keypairs.ImportKeyPairError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports a public SSH key from a specific key pair.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keypairs.importKeyPair({ xAmzTarget: XAmzTargetImportKeyPair.Lightsail20161128ImportKeyPair });
} catch (err) {
  // TODO: Handle 'err' of type Keypairs.ImportKeyPairError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keypairs
  .importKeyPair({ xAmzTarget: XAmzTargetImportKeyPair.Lightsail20161128ImportKeyPair })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetImportKeyPair](src/models/xamz-target-import-key-pair.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keypairs.importKeyPair(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keypairs.ImportKeyPairError](src/resources/keypairs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keypairs.importKeyPair(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keypairs.ImportKeyPairError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LoadBalancers

> Source: [LoadBalancers](src/resources/load-balancers.ts)

<details>
<summary><code>attachInstancesToLoadBalancer2(request: LoadBalancers.AttachInstancesToLoadBalancer2Request, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.AttachInstancesToLoadBalancer2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches one or more Lightsail instances to a load balancer. After some time, the instances are attached to the load balancer and the health check status is available. The attach instances to load balancer operation supports tag-based access control via resource tags applied to the resource identified by load balancer name. For more information, see the Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.attachInstancesToLoadBalancer2({
    xAmzTarget: XAmzTargetAttachInstancesToLoadBalancer.Lightsail20161128AttachInstancesToLoadBalancer,
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.AttachInstancesToLoadBalancer2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .attachInstancesToLoadBalancer2({
    xAmzTarget: XAmzTargetAttachInstancesToLoadBalancer.Lightsail20161128AttachInstancesToLoadBalancer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAttachInstancesToLoadBalancer](src/models/xamz-target-attach-instances-to-load-balancer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.attachInstancesToLoadBalancer2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.AttachInstancesToLoadBalancer2Error](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.attachInstancesToLoadBalancer2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.AttachInstancesToLoadBalancer2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLoadBalancer(request: LoadBalancers.CreateLoadBalancerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.CreateLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Lightsail load balancer. To learn more about deciding whether to load balance your application, see Configure your Lightsail instances for load balancing. You can create up to 10 load balancers per AWS Region in your account. When you create a load balancer, you can specify a unique name and port settings. To change additional load balancer settings, use the UpdateLoadBalancerAttribute operation. The create load balancer operation supports tag-based access control via request tags. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.createLoadBalancer({
    xAmzTarget: XAmzTargetAmazonLightsailLoadBalancersApi.Lightsail20161128CreateLoadBalancer,
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.CreateLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .createLoadBalancer({
    xAmzTarget: XAmzTargetAmazonLightsailLoadBalancersApi.Lightsail20161128CreateLoadBalancer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailLoadBalancersApi](src/models/xamz-target-amazon-lightsail-load-balancers-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.createLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.CreateLoadBalancerError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.createLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.CreateLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLoadBalancer(request: LoadBalancers.DeleteLoadBalancerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.DeleteLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Lightsail load balancer and all its associated SSL/TLS certificates. Once the load balancer is deleted, you will need to create a new load balancer, create a new certificate, and verify domain ownership again. The delete load balancer operation supports tag-based access control via resource tags applied to the resource identified by load balancer name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.deleteLoadBalancer({
    xAmzTarget: XAmzTargetDeleteLoadBalancer.Lightsail20161128DeleteLoadBalancer,
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.DeleteLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .deleteLoadBalancer({ xAmzTarget: XAmzTargetDeleteLoadBalancer.Lightsail20161128DeleteLoadBalancer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLoadBalancer](src/models/xamz-target-delete-load-balancer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.deleteLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.DeleteLoadBalancerError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.deleteLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.DeleteLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachInstancesFromLoadBalancer2(request: LoadBalancers.DetachInstancesFromLoadBalancer2Request, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.DetachInstancesFromLoadBalancer2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches the specified instances from a Lightsail load balancer. This operation waits until the instances are no longer needed before they are detached from the load balancer. The detach instances from load balancer operation supports tag-based access control via resource tags applied to the resource identified by load balancer name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.detachInstancesFromLoadBalancer2({
    xAmzTarget: XAmzTargetDetachInstancesFromLoadBalancer.Lightsail20161128DetachInstancesFromLoadBalancer,
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.DetachInstancesFromLoadBalancer2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .detachInstancesFromLoadBalancer2({
    xAmzTarget: XAmzTargetDetachInstancesFromLoadBalancer.Lightsail20161128DetachInstancesFromLoadBalancer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDetachInstancesFromLoadBalancer](src/models/xamz-target-detach-instances-from-load-balancer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.detachInstancesFromLoadBalancer2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.DetachInstancesFromLoadBalancer2Error](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.detachInstancesFromLoadBalancer2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.DetachInstancesFromLoadBalancer2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLoadBalancer(request: LoadBalancers.GetLoadBalancerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.GetLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the specified Lightsail load balancer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.getLoadBalancer({
    xAmzTarget: XAmzTargetGetLoadBalancer.Lightsail20161128GetLoadBalancer,
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.GetLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .getLoadBalancer({ xAmzTarget: XAmzTargetGetLoadBalancer.Lightsail20161128GetLoadBalancer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLoadBalancer](src/models/xamz-target-get-load-balancer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.getLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.GetLoadBalancerError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.getLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.GetLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLoadBalancerMetricData(request: LoadBalancers.GetLoadBalancerMetricDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.GetLoadBalancerMetricDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about health metrics for your Lightsail load balancer. Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.getLoadBalancerMetricData({
    xAmzTarget: XAmzTargetGetLoadBalancerMetricData.Lightsail20161128GetLoadBalancerMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.GetLoadBalancerMetricDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .getLoadBalancerMetricData({
    xAmzTarget: XAmzTargetGetLoadBalancerMetricData.Lightsail20161128GetLoadBalancerMetricData,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLoadBalancerMetricData](src/models/xamz-target-get-load-balancer-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.getLoadBalancerMetricData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.GetLoadBalancerMetricDataError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.getLoadBalancerMetricData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.GetLoadBalancerMetricDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLoadBalancerTlsPolicies(request: LoadBalancers.GetLoadBalancerTlsPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.GetLoadBalancerTlsPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of TLS security policies that you can apply to Lightsail load balancers. For more information about load balancer TLS security policies, see Configuring TLS security policies on your Amazon Lightsail load balancers in the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.getLoadBalancerTlsPolicies({
    xAmzTarget: XAmzTargetGetLoadBalancerTlsPolicies.Lightsail20161128GetLoadBalancerTlsPolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.GetLoadBalancerTlsPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .getLoadBalancerTlsPolicies({
    xAmzTarget: XAmzTargetGetLoadBalancerTlsPolicies.Lightsail20161128GetLoadBalancerTlsPolicies,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLoadBalancerTlsPolicies](src/models/xamz-target-get-load-balancer-tls-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.getLoadBalancerTlsPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.GetLoadBalancerTlsPoliciesError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.getLoadBalancerTlsPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.GetLoadBalancerTlsPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLoadBalancers(request: LoadBalancers.GetLoadBalancersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.GetLoadBalancersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all load balancers in an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.getLoadBalancers({
    xAmzTarget: XAmzTargetGetLoadBalancers.Lightsail20161128GetLoadBalancers,
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.GetLoadBalancersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .getLoadBalancers({ xAmzTarget: XAmzTargetGetLoadBalancers.Lightsail20161128GetLoadBalancers })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLoadBalancers](src/models/xamz-target-get-load-balancers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.getLoadBalancers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.GetLoadBalancersError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.getLoadBalancers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.GetLoadBalancersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLoadBalancerAttribute(request: LoadBalancers.UpdateLoadBalancerAttributeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.UpdateLoadBalancerAttributeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified attribute for a load balancer. You can only update one attribute at a time. The update load balancer attribute operation supports tag-based access control via resource tags applied to the resource identified by load balancer name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.updateLoadBalancerAttribute({
    xAmzTarget: XAmzTargetUpdateLoadBalancerAttribute.Lightsail20161128UpdateLoadBalancerAttribute,
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.UpdateLoadBalancerAttributeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .updateLoadBalancerAttribute({
    xAmzTarget: XAmzTargetUpdateLoadBalancerAttribute.Lightsail20161128UpdateLoadBalancerAttribute,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLoadBalancerAttribute](src/models/xamz-target-update-load-balancer-attribute.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.updateLoadBalancerAttribute(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.UpdateLoadBalancerAttributeError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.updateLoadBalancerAttribute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.UpdateLoadBalancerAttributeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>allocateStaticIp(request: Operations.AllocateStaticIpRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AllocateStaticIpError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allocates a static IP address.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.allocateStaticIp({
    xAmzTarget: XAmzTargetAmazonLightsailOperationsApi.Lightsail20161128AllocateStaticIp,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AllocateStaticIpError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .allocateStaticIp({ xAmzTarget: XAmzTargetAmazonLightsailOperationsApi.Lightsail20161128AllocateStaticIp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailOperationsApi](src/models/xamz-target-amazon-lightsail-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.allocateStaticIp(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AllocateStaticIpError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.allocateStaticIp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AllocateStaticIpError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>closeInstancePublicPorts2(request: Operations.CloseInstancePublicPorts2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CloseInstancePublicPorts2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Closes ports for a specific Amazon Lightsail instance. The CloseInstancePublicPorts action supports tag-based access control via resource tags applied to the resource identified by instanceName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.closeInstancePublicPorts2({
    xAmzTarget: XAmzTargetCloseInstancePublicPorts.Lightsail20161128CloseInstancePublicPorts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CloseInstancePublicPorts2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .closeInstancePublicPorts2({
    xAmzTarget: XAmzTargetCloseInstancePublicPorts.Lightsail20161128CloseInstancePublicPorts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCloseInstancePublicPorts](src/models/xamz-target-close-instance-public-ports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.closeInstancePublicPorts2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CloseInstancePublicPorts2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.closeInstancePublicPorts2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CloseInstancePublicPorts2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>copySnapshot(request: Operations.CopySnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CopySnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copies a manual snapshot of an instance or disk as another manual snapshot, or copies an automatic snapshot of an instance or disk as a manual snapshot. This operation can also be used to copy a manual or automatic snapshot of an instance or a disk from one Amazon Web Services Region to another in Amazon Lightsail. When copying a manual snapshot, be sure to define the source region, source snapshot name, and target snapshot name parameters. When copying an automatic snapshot, be sure to define the source region, source resource name, target snapshot name, and either the restore date or the use latest restorable auto snapshot parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.copySnapshot({ xAmzTarget: XAmzTargetCopySnapshot.Lightsail20161128CopySnapshot });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CopySnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .copySnapshot({ xAmzTarget: XAmzTargetCopySnapshot.Lightsail20161128CopySnapshot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCopySnapshot](src/models/xamz-target-copy-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.copySnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CopySnapshotError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.copySnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CopySnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>downloadDefaultKeyPair2(request: Operations.DownloadDefaultKeyPair2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DownloadDefaultKeyPair2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads the regional Amazon Lightsail default key pair. This action also creates a Lightsail default key pair if a default key pair does not currently exist in the Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.downloadDefaultKeyPair2({
    xAmzTarget: XAmzTargetDownloadDefaultKeyPair.Lightsail20161128DownloadDefaultKeyPair,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DownloadDefaultKeyPair2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .downloadDefaultKeyPair2({
    xAmzTarget: XAmzTargetDownloadDefaultKeyPair.Lightsail20161128DownloadDefaultKeyPair,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDownloadDefaultKeyPair](src/models/xamz-target-download-default-key-pair.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.downloadDefaultKeyPair2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DownloadDefaultKeyPair2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.downloadDefaultKeyPair2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DownloadDefaultKeyPair2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOperation(request: Operations.GetOperationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetOperationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific operation. Operations include events such as when you create an instance, allocate a static IP, attach a static IP, and so on.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getOperation({ xAmzTarget: XAmzTargetGetOperation.Lightsail20161128GetOperation });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetOperationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getOperation({ xAmzTarget: XAmzTargetGetOperation.Lightsail20161128GetOperation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOperation](src/models/xamz-target-get-operation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getOperation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetOperationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getOperation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetOperationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOperations(request: Operations.GetOperationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetOperationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all operations. Results are returned from oldest to newest, up to a maximum of 200. Results can be paged by making each subsequent call to GetOperations use the maximum (last) statusChangedAt value from the previous request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getOperations({
    xAmzTarget: XAmzTargetGetOperations.Lightsail20161128GetOperations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetOperationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getOperations({ xAmzTarget: XAmzTargetGetOperations.Lightsail20161128GetOperations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOperations](src/models/xamz-target-get-operations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getOperations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetOperationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getOperations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetOperationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOperationsForResource(request: Operations.GetOperationsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetOperationsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets operations for a specific resource (an instance or a static IP).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getOperationsForResource({
    xAmzTarget: XAmzTargetGetOperationsForResource.Lightsail20161128GetOperationsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetOperationsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getOperationsForResource({
    xAmzTarget: XAmzTargetGetOperationsForResource.Lightsail20161128GetOperationsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOperationsForResource](src/models/xamz-target-get-operations-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getOperationsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetOperationsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getOperationsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetOperationsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>isVpcPeered2(request: Operations.IsVpcPeered2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.IsVpcPeered2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a Boolean value indicating whether your Lightsail VPC is peered.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.isVpcPeered2({ xAmzTarget: XAmzTargetIsVpcPeered.Lightsail20161128IsVpcPeered });
} catch (err) {
  // TODO: Handle 'err' of type Operations.IsVpcPeered2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .isVpcPeered2({ xAmzTarget: XAmzTargetIsVpcPeered.Lightsail20161128IsVpcPeered })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetIsVpcPeered](src/models/xamz-target-is-vpc-peered.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.isVpcPeered2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.IsVpcPeered2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.isVpcPeered2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.IsVpcPeered2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>openInstancePublicPorts2(request: Operations.OpenInstancePublicPorts2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.OpenInstancePublicPorts2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. The OpenInstancePublicPorts action supports tag-based access control via resource tags applied to the resource identified by instanceName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.openInstancePublicPorts2({
    xAmzTarget: XAmzTargetOpenInstancePublicPorts.Lightsail20161128OpenInstancePublicPorts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.OpenInstancePublicPorts2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .openInstancePublicPorts2({
    xAmzTarget: XAmzTargetOpenInstancePublicPorts.Lightsail20161128OpenInstancePublicPorts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetOpenInstancePublicPorts](src/models/xamz-target-open-instance-public-ports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.openInstancePublicPorts2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.OpenInstancePublicPorts2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.openInstancePublicPorts2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.OpenInstancePublicPorts2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>peerVpc2(request: Operations.PeerVpc2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PeerVpc2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Peers the Lightsail VPC with the user's default VPC.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.peerVpc2({ xAmzTarget: XAmzTargetPeerVpc.Lightsail20161128PeerVpc });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PeerVpc2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .peerVpc2({ xAmzTarget: XAmzTargetPeerVpc.Lightsail20161128PeerVpc })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPeerVpc](src/models/xamz-target-peer-vpc.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.peerVpc2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PeerVpc2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.peerVpc2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PeerVpc2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootInstance2(request: Operations.RebootInstance2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RebootInstance2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restarts a specific instance. The reboot instance operation supports tag-based access control via resource tags applied to the resource identified by instance name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rebootInstance2({
    xAmzTarget: XAmzTargetRebootInstance.Lightsail20161128RebootInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RebootInstance2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rebootInstance2({ xAmzTarget: XAmzTargetRebootInstance.Lightsail20161128RebootInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRebootInstance](src/models/xamz-target-reboot-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rebootInstance2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RebootInstance2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rebootInstance2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RebootInstance2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootRelationalDatabase(request: Operations.RebootRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RebootRelationalDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restarts a specific database in Amazon Lightsail. The reboot relational database operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rebootRelationalDatabase({
    xAmzTarget: XAmzTargetRebootRelationalDatabase.Lightsail20161128RebootRelationalDatabase,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RebootRelationalDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rebootRelationalDatabase({
    xAmzTarget: XAmzTargetRebootRelationalDatabase.Lightsail20161128RebootRelationalDatabase,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRebootRelationalDatabase](src/models/xamz-target-reboot-relational-database.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rebootRelationalDatabase(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RebootRelationalDatabaseError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rebootRelationalDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RebootRelationalDatabaseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>releaseStaticIp(request: Operations.ReleaseStaticIpRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ReleaseStaticIpError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific static IP from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.releaseStaticIp({
    xAmzTarget: XAmzTargetReleaseStaticIp.Lightsail20161128ReleaseStaticIp,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ReleaseStaticIpError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .releaseStaticIp({ xAmzTarget: XAmzTargetReleaseStaticIp.Lightsail20161128ReleaseStaticIp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetReleaseStaticIp](src/models/xamz-target-release-static-ip.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.releaseStaticIp(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ReleaseStaticIpError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.releaseStaticIp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ReleaseStaticIpError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unpeerVpc2(request: Operations.UnpeerVpc2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UnpeerVpc2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unpeers the Lightsail VPC from the user's default VPC.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.unpeerVpc2({ xAmzTarget: XAmzTargetUnpeerVpc.Lightsail20161128UnpeerVpc });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UnpeerVpc2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .unpeerVpc2({ xAmzTarget: XAmzTargetUnpeerVpc.Lightsail20161128UnpeerVpc })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUnpeerVpc](src/models/xamz-target-unpeer-vpc.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.unpeerVpc2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UnpeerVpc2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.unpeerVpc2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UnpeerVpc2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Regions

> Source: [Regions](src/resources/regions.ts)

<details>
<summary><code>getRegions(request: Regions.GetRegionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Regions.GetRegionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all valid regions for Amazon Lightsail. Use the include availability zones parameter to also return the Availability Zones in a region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.regions.getRegions({
    xAmzTarget: XAmzTargetAmazonLightsailRegionsApi.Lightsail20161128GetRegions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Regions.GetRegionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.regions
  .getRegions({ xAmzTarget: XAmzTargetAmazonLightsailRegionsApi.Lightsail20161128GetRegions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailRegionsApi](src/models/xamz-target-amazon-lightsail-regions-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.regions.getRegions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Regions.GetRegionsError](src/resources/regions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.regions.getRegions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Regions.GetRegionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RelationalDatabases

> Source: [RelationalDatabases](src/resources/relational-databases.ts)

<details>
<summary><code>createRelationalDatabase(request: RelationalDatabases.CreateRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.CreateRelationalDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new database in Amazon Lightsail. The create relational database operation supports tag-based access control via request tags. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.createRelationalDatabase({
    xAmzTarget: XAmzTargetAmazonLightsailRelationalDatabasesApi.Lightsail20161128CreateRelationalDatabase,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.CreateRelationalDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .createRelationalDatabase({
    xAmzTarget: XAmzTargetAmazonLightsailRelationalDatabasesApi.Lightsail20161128CreateRelationalDatabase,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailRelationalDatabasesApi](src/models/xamz-target-amazon-lightsail-relational-databases-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.createRelationalDatabase(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.CreateRelationalDatabaseError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.createRelationalDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.CreateRelationalDatabaseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRelationalDatabaseFromSnapshot(request: RelationalDatabases.CreateRelationalDatabaseFromSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.CreateRelationalDatabaseFromSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new database from an existing database snapshot in Amazon Lightsail. You can create a new database from a snapshot in if something goes wrong with your original database, or to change it to a different plan, such as a high availability or standard plan. The create relational database from snapshot operation supports tag-based access control via request tags and resource tags applied to the resource identified by relationalDatabaseSnapshotName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.createRelationalDatabaseFromSnapshot({
    xAmzTarget:
      XAmzTargetCreateRelationalDatabaseFromSnapshot.Lightsail20161128CreateRelationalDatabaseFromSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.CreateRelationalDatabaseFromSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .createRelationalDatabaseFromSnapshot({
    xAmzTarget:
      XAmzTargetCreateRelationalDatabaseFromSnapshot.Lightsail20161128CreateRelationalDatabaseFromSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateRelationalDatabaseFromSnapshot](src/models/xamz-target-create-relational-database-from-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.createRelationalDatabaseFromSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.CreateRelationalDatabaseFromSnapshotError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.createRelationalDatabaseFromSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.CreateRelationalDatabaseFromSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRelationalDatabaseSnapshot(request: RelationalDatabases.CreateRelationalDatabaseSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.CreateRelationalDatabaseSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a snapshot of your database in Amazon Lightsail. You can use snapshots for backups, to make copies of a database, and to save data before deleting a database. The create relational database snapshot operation supports tag-based access control via request tags. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.createRelationalDatabaseSnapshot({
    xAmzTarget: XAmzTargetCreateRelationalDatabaseSnapshot.Lightsail20161128CreateRelationalDatabaseSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.CreateRelationalDatabaseSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .createRelationalDatabaseSnapshot({
    xAmzTarget: XAmzTargetCreateRelationalDatabaseSnapshot.Lightsail20161128CreateRelationalDatabaseSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateRelationalDatabaseSnapshot](src/models/xamz-target-create-relational-database-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.createRelationalDatabaseSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.CreateRelationalDatabaseSnapshotError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.createRelationalDatabaseSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.CreateRelationalDatabaseSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRelationalDatabase(request: RelationalDatabases.DeleteRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.DeleteRelationalDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a database in Amazon Lightsail. The delete relational database operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.deleteRelationalDatabase({
    xAmzTarget: XAmzTargetDeleteRelationalDatabase.Lightsail20161128DeleteRelationalDatabase,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.DeleteRelationalDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .deleteRelationalDatabase({
    xAmzTarget: XAmzTargetDeleteRelationalDatabase.Lightsail20161128DeleteRelationalDatabase,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRelationalDatabase](src/models/xamz-target-delete-relational-database.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.deleteRelationalDatabase(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.DeleteRelationalDatabaseError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.deleteRelationalDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.DeleteRelationalDatabaseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRelationalDatabaseSnapshot(request: RelationalDatabases.DeleteRelationalDatabaseSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.DeleteRelationalDatabaseSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a database snapshot in Amazon Lightsail. The delete relational database snapshot operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.deleteRelationalDatabaseSnapshot({
    xAmzTarget: XAmzTargetDeleteRelationalDatabaseSnapshot.Lightsail20161128DeleteRelationalDatabaseSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.DeleteRelationalDatabaseSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .deleteRelationalDatabaseSnapshot({
    xAmzTarget: XAmzTargetDeleteRelationalDatabaseSnapshot.Lightsail20161128DeleteRelationalDatabaseSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRelationalDatabaseSnapshot](src/models/xamz-target-delete-relational-database-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.deleteRelationalDatabaseSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.DeleteRelationalDatabaseSnapshotError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.deleteRelationalDatabaseSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.DeleteRelationalDatabaseSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabase(request: RelationalDatabases.GetRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific database in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabase({
    xAmzTarget: XAmzTargetGetRelationalDatabase.Lightsail20161128GetRelationalDatabase,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabase({
    xAmzTarget: XAmzTargetGetRelationalDatabase.Lightsail20161128GetRelationalDatabase,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabase](src/models/xamz-target-get-relational-database.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabase(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabaseBlueprints(request: RelationalDatabases.GetRelationalDatabaseBlueprintsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseBlueprintsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of available database blueprints in Amazon Lightsail. A blueprint describes the major engine version of a database. You can use a blueprint ID to create a new database that runs a specific database engine.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabaseBlueprints({
    xAmzTarget: XAmzTargetGetRelationalDatabaseBlueprints.Lightsail20161128GetRelationalDatabaseBlueprints,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseBlueprintsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabaseBlueprints({
    xAmzTarget: XAmzTargetGetRelationalDatabaseBlueprints.Lightsail20161128GetRelationalDatabaseBlueprints,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabaseBlueprints](src/models/xamz-target-get-relational-database-blueprints.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabaseBlueprints(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseBlueprintsError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabaseBlueprints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseBlueprintsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabaseBundles(request: RelationalDatabases.GetRelationalDatabaseBundlesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseBundlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of bundles that are available in Amazon Lightsail. A bundle describes the performance specifications for a database. You can use a bundle ID to create a new database with explicit performance specifications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabaseBundles({
    xAmzTarget: XAmzTargetGetRelationalDatabaseBundles.Lightsail20161128GetRelationalDatabaseBundles,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseBundlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabaseBundles({
    xAmzTarget: XAmzTargetGetRelationalDatabaseBundles.Lightsail20161128GetRelationalDatabaseBundles,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabaseBundles](src/models/xamz-target-get-relational-database-bundles.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabaseBundles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseBundlesError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabaseBundles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseBundlesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabaseEvents(request: RelationalDatabases.GetRelationalDatabaseEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of events for a specific database in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabaseEvents({
    xAmzTarget: XAmzTargetGetRelationalDatabaseEvents.Lightsail20161128GetRelationalDatabaseEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabaseEvents({
    xAmzTarget: XAmzTargetGetRelationalDatabaseEvents.Lightsail20161128GetRelationalDatabaseEvents,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabaseEvents](src/models/xamz-target-get-relational-database-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabaseEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseEventsError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabaseEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabaseLogEvents(request: RelationalDatabases.GetRelationalDatabaseLogEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseLogEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of log events for a database in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabaseLogEvents({
    xAmzTarget: XAmzTargetGetRelationalDatabaseLogEvents.Lightsail20161128GetRelationalDatabaseLogEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseLogEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabaseLogEvents({
    xAmzTarget: XAmzTargetGetRelationalDatabaseLogEvents.Lightsail20161128GetRelationalDatabaseLogEvents,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabaseLogEvents](src/models/xamz-target-get-relational-database-log-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabaseLogEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseLogEventsError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabaseLogEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseLogEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabaseLogStreams(request: RelationalDatabases.GetRelationalDatabaseLogStreamsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseLogStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of available log streams for a specific database in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabaseLogStreams({
    xAmzTarget: XAmzTargetGetRelationalDatabaseLogStreams.Lightsail20161128GetRelationalDatabaseLogStreams,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseLogStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabaseLogStreams({
    xAmzTarget: XAmzTargetGetRelationalDatabaseLogStreams.Lightsail20161128GetRelationalDatabaseLogStreams,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabaseLogStreams](src/models/xamz-target-get-relational-database-log-streams.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabaseLogStreams(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseLogStreamsError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabaseLogStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseLogStreamsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabaseMasterUserPassword(request: RelationalDatabases.GetRelationalDatabaseMasterUserPasswordRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseMasterUserPasswordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current, previous, or pending versions of the master user password for a Lightsail database. The GetRelationalDatabaseMasterUserPassword operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabaseMasterUserPassword({
    xAmzTarget:
      XAmzTargetGetRelationalDatabaseMasterUserPassword.Lightsail20161128GetRelationalDatabaseMasterUserPassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseMasterUserPasswordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabaseMasterUserPassword({
    xAmzTarget:
      XAmzTargetGetRelationalDatabaseMasterUserPassword.Lightsail20161128GetRelationalDatabaseMasterUserPassword,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabaseMasterUserPassword](src/models/xamz-target-get-relational-database-master-user-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabaseMasterUserPassword(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseMasterUserPasswordError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabaseMasterUserPassword(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseMasterUserPasswordError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabaseMetricData(request: RelationalDatabases.GetRelationalDatabaseMetricDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseMetricDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data points of the specified metric for a database in Amazon Lightsail. Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabaseMetricData({
    xAmzTarget: XAmzTargetGetRelationalDatabaseMetricData.Lightsail20161128GetRelationalDatabaseMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseMetricDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabaseMetricData({
    xAmzTarget: XAmzTargetGetRelationalDatabaseMetricData.Lightsail20161128GetRelationalDatabaseMetricData,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabaseMetricData](src/models/xamz-target-get-relational-database-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabaseMetricData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseMetricDataError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabaseMetricData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseMetricDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabaseParameters(request: RelationalDatabases.GetRelationalDatabaseParametersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseParametersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all of the runtime parameters offered by the underlying database software, or engine, for a specific database in Amazon Lightsail. In addition to the parameter names and values, this operation returns other information about each parameter. This information includes whether changes require a reboot, whether the parameter is modifiable, the allowed values, and the data types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabaseParameters({
    xAmzTarget: XAmzTargetGetRelationalDatabaseParameters.Lightsail20161128GetRelationalDatabaseParameters,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseParametersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabaseParameters({
    xAmzTarget: XAmzTargetGetRelationalDatabaseParameters.Lightsail20161128GetRelationalDatabaseParameters,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabaseParameters](src/models/xamz-target-get-relational-database-parameters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabaseParameters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseParametersError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabaseParameters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseParametersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabaseSnapshot(request: RelationalDatabases.GetRelationalDatabaseSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific database snapshot in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabaseSnapshot({
    xAmzTarget: XAmzTargetGetRelationalDatabaseSnapshot.Lightsail20161128GetRelationalDatabaseSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabaseSnapshot({
    xAmzTarget: XAmzTargetGetRelationalDatabaseSnapshot.Lightsail20161128GetRelationalDatabaseSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabaseSnapshot](src/models/xamz-target-get-relational-database-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabaseSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseSnapshotError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabaseSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabaseSnapshots(request: RelationalDatabases.GetRelationalDatabaseSnapshotsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabaseSnapshotsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all of your database snapshots in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabaseSnapshots({
    xAmzTarget: XAmzTargetGetRelationalDatabaseSnapshots.Lightsail20161128GetRelationalDatabaseSnapshots,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabaseSnapshotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabaseSnapshots({
    xAmzTarget: XAmzTargetGetRelationalDatabaseSnapshots.Lightsail20161128GetRelationalDatabaseSnapshots,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabaseSnapshots](src/models/xamz-target-get-relational-database-snapshots.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabaseSnapshots(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabaseSnapshotsError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabaseSnapshots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabaseSnapshotsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRelationalDatabases(request: RelationalDatabases.GetRelationalDatabasesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.GetRelationalDatabasesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all of your databases in Amazon Lightsail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.getRelationalDatabases({
    xAmzTarget: XAmzTargetGetRelationalDatabases.Lightsail20161128GetRelationalDatabases,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.GetRelationalDatabasesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .getRelationalDatabases({
    xAmzTarget: XAmzTargetGetRelationalDatabases.Lightsail20161128GetRelationalDatabases,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRelationalDatabases](src/models/xamz-target-get-relational-databases.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.getRelationalDatabases(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.GetRelationalDatabasesError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.getRelationalDatabases(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.GetRelationalDatabasesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootRelationalDatabase2(request: RelationalDatabases.RebootRelationalDatabase2Request, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.RebootRelationalDatabase2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restarts a specific database in Amazon Lightsail. The reboot relational database operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.rebootRelationalDatabase2({
    xAmzTarget: XAmzTargetRebootRelationalDatabase.Lightsail20161128RebootRelationalDatabase,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.RebootRelationalDatabase2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .rebootRelationalDatabase2({
    xAmzTarget: XAmzTargetRebootRelationalDatabase.Lightsail20161128RebootRelationalDatabase,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRebootRelationalDatabase](src/models/xamz-target-reboot-relational-database.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.rebootRelationalDatabase2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.RebootRelationalDatabase2Error](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.rebootRelationalDatabase2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.RebootRelationalDatabase2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startRelationalDatabase(request: RelationalDatabases.StartRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.StartRelationalDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a specific database from a stopped state in Amazon Lightsail. To restart a database, use the reboot relational database operation. The start relational database operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.startRelationalDatabase({
    xAmzTarget: XAmzTargetStartRelationalDatabase.Lightsail20161128StartRelationalDatabase,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.StartRelationalDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .startRelationalDatabase({
    xAmzTarget: XAmzTargetStartRelationalDatabase.Lightsail20161128StartRelationalDatabase,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartRelationalDatabase](src/models/xamz-target-start-relational-database.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.startRelationalDatabase(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.StartRelationalDatabaseError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.startRelationalDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.StartRelationalDatabaseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopRelationalDatabase(request: RelationalDatabases.StopRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.StopRelationalDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a specific database that is currently running in Amazon Lightsail. If you don't manually start your database instance after it has been stopped for seven consecutive days, Amazon Lightsail automatically starts it for you. This action helps ensure that your database instance doesn't fall behind on any required maintenance updates. The stop relational database operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.stopRelationalDatabase({
    xAmzTarget: XAmzTargetStopRelationalDatabase.Lightsail20161128StopRelationalDatabase,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.StopRelationalDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .stopRelationalDatabase({
    xAmzTarget: XAmzTargetStopRelationalDatabase.Lightsail20161128StopRelationalDatabase,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopRelationalDatabase](src/models/xamz-target-stop-relational-database.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.stopRelationalDatabase(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.StopRelationalDatabaseError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.stopRelationalDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.StopRelationalDatabaseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRelationalDatabase(request: RelationalDatabases.UpdateRelationalDatabaseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.UpdateRelationalDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the update of one or more attributes of a database in Amazon Lightsail. Updates are applied immediately, or in cases where the updates could result in an outage, are applied during the database's predefined maintenance window. The update relational database operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.updateRelationalDatabase({
    xAmzTarget: XAmzTargetUpdateRelationalDatabase.Lightsail20161128UpdateRelationalDatabase,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.UpdateRelationalDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .updateRelationalDatabase({
    xAmzTarget: XAmzTargetUpdateRelationalDatabase.Lightsail20161128UpdateRelationalDatabase,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRelationalDatabase](src/models/xamz-target-update-relational-database.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.updateRelationalDatabase(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.UpdateRelationalDatabaseError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.updateRelationalDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.UpdateRelationalDatabaseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRelationalDatabaseParameters(request: RelationalDatabases.UpdateRelationalDatabaseParametersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RelationalDatabases.UpdateRelationalDatabaseParametersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the update of one or more parameters of a database in Amazon Lightsail. Parameter updates don't cause outages; therefore, their application is not subject to the preferred maintenance window. However, there are two ways in which parameter updates are applied: dynamic or pending-reboot. Parameters marked with a dynamic apply type are applied immediately. Parameters marked with a pending-reboot apply type are applied only after the database is rebooted using the reboot relational database operation. The update relational database parameters operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.relationalDatabases.updateRelationalDatabaseParameters({
    xAmzTarget:
      XAmzTargetUpdateRelationalDatabaseParameters.Lightsail20161128UpdateRelationalDatabaseParameters,
  });
} catch (err) {
  // TODO: Handle 'err' of type RelationalDatabases.UpdateRelationalDatabaseParametersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.relationalDatabases
  .updateRelationalDatabaseParameters({
    xAmzTarget:
      XAmzTargetUpdateRelationalDatabaseParameters.Lightsail20161128UpdateRelationalDatabaseParameters,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRelationalDatabaseParameters](src/models/xamz-target-update-relational-database-parameters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.relationalDatabases.updateRelationalDatabaseParameters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RelationalDatabases.UpdateRelationalDatabaseParametersError](src/resources/relational-databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.relationalDatabases.updateRelationalDatabaseParameters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RelationalDatabases.UpdateRelationalDatabaseParametersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Setup

> Source: [Setup](src/resources/setup.ts)

<details>
<summary><code>getSetupHistory(request: Setup.GetSetupHistoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Setup.GetSetupHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information for five of the most recent SetupInstanceHttps requests that were ran on the target instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.setup.getSetupHistory({
    xAmzTarget: XAmzTargetAmazonLightsailSetupApi.Lightsail20161128GetSetupHistory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Setup.GetSetupHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.setup
  .getSetupHistory({ xAmzTarget: XAmzTargetAmazonLightsailSetupApi.Lightsail20161128GetSetupHistory })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailSetupApi](src/models/xamz-target-amazon-lightsail-setup-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.setup.getSetupHistory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Setup.GetSetupHistoryError](src/resources/setup.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.setup.getSetupHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Setup.GetSetupHistoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Snapshots

> Source: [Snapshots](src/resources/snapshots.ts)

<details>
<summary><code>copySnapshot2(request: Snapshots.CopySnapshot2Request, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.CopySnapshot2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copies a manual snapshot of an instance or disk as another manual snapshot, or copies an automatic snapshot of an instance or disk as a manual snapshot. This operation can also be used to copy a manual or automatic snapshot of an instance or a disk from one Amazon Web Services Region to another in Amazon Lightsail. When copying a manual snapshot, be sure to define the source region, source snapshot name, and target snapshot name parameters. When copying an automatic snapshot, be sure to define the source region, source resource name, target snapshot name, and either the restore date or the use latest restorable auto snapshot parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.copySnapshot2({ xAmzTarget: XAmzTargetCopySnapshot.Lightsail20161128CopySnapshot });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.CopySnapshot2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .copySnapshot2({ xAmzTarget: XAmzTargetCopySnapshot.Lightsail20161128CopySnapshot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCopySnapshot](src/models/xamz-target-copy-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.copySnapshot2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.CopySnapshot2Error](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.copySnapshot2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.CopySnapshot2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDiskFromSnapshot(request: Snapshots.CreateDiskFromSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.CreateDiskFromSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a block storage disk from a manual or automatic snapshot of a disk. The resulting disk can be attached to an Amazon Lightsail instance in the same Availability Zone (us-east-2a). The create disk from snapshot operation supports tag-based access control via request tags and resource tags applied to the resource identified by disk snapshot name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.createDiskFromSnapshot({
    xAmzTarget: XAmzTargetCreateDiskFromSnapshot.Lightsail20161128CreateDiskFromSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.CreateDiskFromSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .createDiskFromSnapshot({
    xAmzTarget: XAmzTargetCreateDiskFromSnapshot.Lightsail20161128CreateDiskFromSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateDiskFromSnapshot](src/models/xamz-target-create-disk-from-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.createDiskFromSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.CreateDiskFromSnapshotError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.createDiskFromSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.CreateDiskFromSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDiskSnapshot(request: Snapshots.CreateDiskSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.CreateDiskSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a snapshot of a block storage disk. You can use snapshots for backups, to make copies of disks, and to save data before shutting down a Lightsail instance. You can take a snapshot of an attached disk that is in use; however, snapshots only capture data that has been written to your disk at the time the snapshot command is issued. This may exclude any data that has been cached by any applications or the operating system. If you can pause any file systems on the disk long enough to take a snapshot, your snapshot should be complete. Nevertheless, if you cannot pause all file writes to the disk, you should unmount the disk from within the Lightsail instance, issue the create disk snapshot command, and then remount the disk to ensure a consistent and complete snapshot. You may remount and use your disk while the snapshot status is pending. You can also use this operation to create a snapshot of an instance's system volume. You might want to do this, for example, to recover data from the system volume of a botched instance or to create a backup of the system volume like you would for a block storage disk. To create a snapshot of a system volume, just define the instance name para

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.createDiskSnapshot({
    xAmzTarget: XAmzTargetCreateDiskSnapshot.Lightsail20161128CreateDiskSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.CreateDiskSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .createDiskSnapshot({ xAmzTarget: XAmzTargetCreateDiskSnapshot.Lightsail20161128CreateDiskSnapshot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateDiskSnapshot](src/models/xamz-target-create-disk-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.createDiskSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.CreateDiskSnapshotError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.createDiskSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.CreateDiskSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInstanceSnapshot(request: Snapshots.CreateInstanceSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.CreateInstanceSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a snapshot of a specific virtual private server, or instance. You can use a snapshot to create a new instance that is based on that snapshot. The create instance snapshot operation supports tag-based access control via request tags. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.createInstanceSnapshot({
    xAmzTarget: XAmzTargetCreateInstanceSnapshot.Lightsail20161128CreateInstanceSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.CreateInstanceSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .createInstanceSnapshot({
    xAmzTarget: XAmzTargetCreateInstanceSnapshot.Lightsail20161128CreateInstanceSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateInstanceSnapshot](src/models/xamz-target-create-instance-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.createInstanceSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.CreateInstanceSnapshotError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.createInstanceSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.CreateInstanceSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInstancesFromSnapshot2(request: Snapshots.CreateInstancesFromSnapshot2Request, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.CreateInstancesFromSnapshot2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates one or more new instances from a manual or automatic snapshot of an instance. The create instances from snapshot operation supports tag-based access control via request tags and resource tags applied to the resource identified by instance snapshot name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.createInstancesFromSnapshot2({
    xAmzTarget: XAmzTargetCreateInstancesFromSnapshot.Lightsail20161128CreateInstancesFromSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.CreateInstancesFromSnapshot2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .createInstancesFromSnapshot2({
    xAmzTarget: XAmzTargetCreateInstancesFromSnapshot.Lightsail20161128CreateInstancesFromSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateInstancesFromSnapshot](src/models/xamz-target-create-instances-from-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.createInstancesFromSnapshot2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.CreateInstancesFromSnapshot2Error](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.createInstancesFromSnapshot2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.CreateInstancesFromSnapshot2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAutoSnapshot(request: Snapshots.DeleteAutoSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.DeleteAutoSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an automatic snapshot of an instance or disk. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.deleteAutoSnapshot({
    xAmzTarget: XAmzTargetDeleteAutoSnapshot.Lightsail20161128DeleteAutoSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.DeleteAutoSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .deleteAutoSnapshot({ xAmzTarget: XAmzTargetDeleteAutoSnapshot.Lightsail20161128DeleteAutoSnapshot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAutoSnapshot](src/models/xamz-target-delete-auto-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.deleteAutoSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.DeleteAutoSnapshotError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.deleteAutoSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.DeleteAutoSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDiskSnapshot(request: Snapshots.DeleteDiskSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.DeleteDiskSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified disk snapshot. When you make periodic snapshots of a disk, the snapshots are incremental, and only the blocks on the device that have changed since your last snapshot are saved in the new snapshot. When you delete a snapshot, only the data not needed for any other snapshot is removed. So regardless of which prior snapshots have been deleted, all active snapshots will have access to all the information needed to restore the disk. The delete disk snapshot operation supports tag-based access control via resource tags applied to the resource identified by disk snapshot name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.deleteDiskSnapshot({
    xAmzTarget: XAmzTargetDeleteDiskSnapshot.Lightsail20161128DeleteDiskSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.DeleteDiskSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .deleteDiskSnapshot({ xAmzTarget: XAmzTargetDeleteDiskSnapshot.Lightsail20161128DeleteDiskSnapshot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDiskSnapshot](src/models/xamz-target-delete-disk-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.deleteDiskSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.DeleteDiskSnapshotError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.deleteDiskSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.DeleteDiskSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInstanceSnapshot(request: Snapshots.DeleteInstanceSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.DeleteInstanceSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific snapshot of a virtual private server (or instance). The delete instance snapshot operation supports tag-based access control via resource tags applied to the resource identified by instance snapshot name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.deleteInstanceSnapshot({
    xAmzTarget: XAmzTargetDeleteInstanceSnapshot.Lightsail20161128DeleteInstanceSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.DeleteInstanceSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .deleteInstanceSnapshot({
    xAmzTarget: XAmzTargetDeleteInstanceSnapshot.Lightsail20161128DeleteInstanceSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteInstanceSnapshot](src/models/xamz-target-delete-instance-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.deleteInstanceSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.DeleteInstanceSnapshotError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.deleteInstanceSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.DeleteInstanceSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportSnapshot(request: Snapshots.ExportSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.ExportSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports an Amazon Lightsail instance or block storage disk snapshot to Amazon Elastic Compute Cloud (Amazon EC2). This operation results in an export snapshot record that can be used with the create cloud formation stack operation to create new Amazon EC2 instances. Exported instance snapshots appear in Amazon EC2 as Amazon Machine Images (AMIs), and the instance system disk appears as an Amazon Elastic Block Store (Amazon EBS) volume. Exported disk snapshots appear in Amazon EC2 as Amazon EBS volumes. Snapshots are exported to the same Amazon Web Services Region in Amazon EC2 as the source Lightsail snapshot. The export snapshot operation supports tag-based access control via resource tags applied to the resource identified by source snapshot name. For more information, see the Amazon Lightsail Developer Guide. Use the get instance snapshots or get disk snapshots operations to get a list of snapshots that you can export to Amazon EC2.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.exportSnapshot({
    xAmzTarget: XAmzTargetAmazonLightsailSnapshotsApi.Lightsail20161128ExportSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.ExportSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .exportSnapshot({ xAmzTarget: XAmzTargetAmazonLightsailSnapshotsApi.Lightsail20161128ExportSnapshot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailSnapshotsApi](src/models/xamz-target-amazon-lightsail-snapshots-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.exportSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.ExportSnapshotError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.exportSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.ExportSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAutoSnapshots(request: Snapshots.GetAutoSnapshotsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.GetAutoSnapshotsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the available automatic snapshots for an instance or disk. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.getAutoSnapshots({
    xAmzTarget: XAmzTargetGetAutoSnapshots.Lightsail20161128GetAutoSnapshots,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.GetAutoSnapshotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .getAutoSnapshots({ xAmzTarget: XAmzTargetGetAutoSnapshots.Lightsail20161128GetAutoSnapshots })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAutoSnapshots](src/models/xamz-target-get-auto-snapshots.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.getAutoSnapshots(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.GetAutoSnapshotsError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.getAutoSnapshots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.GetAutoSnapshotsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDiskSnapshot(request: Snapshots.GetDiskSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.GetDiskSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific block storage disk snapshot.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.getDiskSnapshot({
    xAmzTarget: XAmzTargetGetDiskSnapshot.Lightsail20161128GetDiskSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.GetDiskSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .getDiskSnapshot({ xAmzTarget: XAmzTargetGetDiskSnapshot.Lightsail20161128GetDiskSnapshot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDiskSnapshot](src/models/xamz-target-get-disk-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.getDiskSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.GetDiskSnapshotError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.getDiskSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.GetDiskSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDiskSnapshots(request: Snapshots.GetDiskSnapshotsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.GetDiskSnapshotsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all block storage disk snapshots in your AWS account and region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.getDiskSnapshots({
    xAmzTarget: XAmzTargetGetDiskSnapshots.Lightsail20161128GetDiskSnapshots,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.GetDiskSnapshotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .getDiskSnapshots({ xAmzTarget: XAmzTargetGetDiskSnapshots.Lightsail20161128GetDiskSnapshots })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDiskSnapshots](src/models/xamz-target-get-disk-snapshots.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.getDiskSnapshots(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.GetDiskSnapshotsError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.getDiskSnapshots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.GetDiskSnapshotsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExportSnapshotRecords(request: Snapshots.GetExportSnapshotRecordsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.GetExportSnapshotRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all export snapshot records created as a result of the export snapshot operation. An export snapshot record can be used to create a new Amazon EC2 instance and its related resources with the CreateCloudFormationStack action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.getExportSnapshotRecords({
    xAmzTarget: XAmzTargetGetExportSnapshotRecords.Lightsail20161128GetExportSnapshotRecords,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.GetExportSnapshotRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .getExportSnapshotRecords({
    xAmzTarget: XAmzTargetGetExportSnapshotRecords.Lightsail20161128GetExportSnapshotRecords,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetExportSnapshotRecords](src/models/xamz-target-get-export-snapshot-records.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.getExportSnapshotRecords(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.GetExportSnapshotRecordsError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.getExportSnapshotRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.GetExportSnapshotRecordsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstanceSnapshot(request: Snapshots.GetInstanceSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.GetInstanceSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific instance snapshot.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.getInstanceSnapshot({
    xAmzTarget: XAmzTargetGetInstanceSnapshot.Lightsail20161128GetInstanceSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.GetInstanceSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .getInstanceSnapshot({ xAmzTarget: XAmzTargetGetInstanceSnapshot.Lightsail20161128GetInstanceSnapshot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstanceSnapshot](src/models/xamz-target-get-instance-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.getInstanceSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.GetInstanceSnapshotError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.getInstanceSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.GetInstanceSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstanceSnapshots(request: Snapshots.GetInstanceSnapshotsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Snapshots.GetInstanceSnapshotsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all instance snapshots for the user's account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.snapshots.getInstanceSnapshots({
    xAmzTarget: XAmzTargetGetInstanceSnapshots.Lightsail20161128GetInstanceSnapshots,
  });
} catch (err) {
  // TODO: Handle 'err' of type Snapshots.GetInstanceSnapshotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.snapshots
  .getInstanceSnapshots({ xAmzTarget: XAmzTargetGetInstanceSnapshots.Lightsail20161128GetInstanceSnapshots })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstanceSnapshots](src/models/xamz-target-get-instance-snapshots.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.snapshots.getInstanceSnapshots(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Snapshots.GetInstanceSnapshotsError](src/resources/snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.snapshots.getInstanceSnapshots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Snapshots.GetInstanceSnapshotsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StaticIps

> Source: [StaticIps](src/resources/static-ips.ts)

<details>
<summary><code>allocateStaticIp2(request: StaticIps.AllocateStaticIp2Request, options?: RequestOptions): ApiPromise&lt;undefined, StaticIps.AllocateStaticIp2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allocates a static IP address.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.staticIps.allocateStaticIp2({
    xAmzTarget: XAmzTargetAllocateStaticIp.Lightsail20161128AllocateStaticIp,
  });
} catch (err) {
  // TODO: Handle 'err' of type StaticIps.AllocateStaticIp2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.staticIps
  .allocateStaticIp2({ xAmzTarget: XAmzTargetAllocateStaticIp.Lightsail20161128AllocateStaticIp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAllocateStaticIp](src/models/xamz-target-allocate-static-ip.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.staticIps.allocateStaticIp2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StaticIps.AllocateStaticIp2Error](src/resources/static-ips.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.staticIps.allocateStaticIp2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StaticIps.AllocateStaticIp2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>attachStaticIp(request: StaticIps.AttachStaticIpRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, StaticIps.AttachStaticIpError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a static IP address to a specific Amazon Lightsail instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.staticIps.attachStaticIp({
    xAmzTarget: XAmzTargetAmazonLightsailStaticIpsApi.Lightsail20161128AttachStaticIp,
  });
} catch (err) {
  // TODO: Handle 'err' of type StaticIps.AttachStaticIpError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.staticIps
  .attachStaticIp({ xAmzTarget: XAmzTargetAmazonLightsailStaticIpsApi.Lightsail20161128AttachStaticIp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailStaticIpsApi](src/models/xamz-target-amazon-lightsail-static-ips-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.staticIps.attachStaticIp(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StaticIps.AttachStaticIpError](src/resources/static-ips.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.staticIps.attachStaticIp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StaticIps.AttachStaticIpError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachStaticIp(request: StaticIps.DetachStaticIpRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, StaticIps.DetachStaticIpError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches a static IP from the Amazon Lightsail instance to which it is attached.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.staticIps.detachStaticIp({
    xAmzTarget: XAmzTargetDetachStaticIp.Lightsail20161128DetachStaticIp,
  });
} catch (err) {
  // TODO: Handle 'err' of type StaticIps.DetachStaticIpError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.staticIps
  .detachStaticIp({ xAmzTarget: XAmzTargetDetachStaticIp.Lightsail20161128DetachStaticIp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDetachStaticIp](src/models/xamz-target-detach-static-ip.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.staticIps.detachStaticIp(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StaticIps.DetachStaticIpError](src/resources/static-ips.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.staticIps.detachStaticIp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StaticIps.DetachStaticIpError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStaticIp(request: StaticIps.GetStaticIpRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, StaticIps.GetStaticIpError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about an Amazon Lightsail static IP.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.staticIps.getStaticIp({ xAmzTarget: XAmzTargetGetStaticIp.Lightsail20161128GetStaticIp });
} catch (err) {
  // TODO: Handle 'err' of type StaticIps.GetStaticIpError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.staticIps
  .getStaticIp({ xAmzTarget: XAmzTargetGetStaticIp.Lightsail20161128GetStaticIp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetStaticIp](src/models/xamz-target-get-static-ip.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.staticIps.getStaticIp(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StaticIps.GetStaticIpError](src/resources/static-ips.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.staticIps.getStaticIp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StaticIps.GetStaticIpError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStaticIps(request: StaticIps.GetStaticIpsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, StaticIps.GetStaticIpsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all static IPs in the user's account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.staticIps.getStaticIps({ xAmzTarget: XAmzTargetGetStaticIps.Lightsail20161128GetStaticIps });
} catch (err) {
  // TODO: Handle 'err' of type StaticIps.GetStaticIpsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.staticIps
  .getStaticIps({ xAmzTarget: XAmzTargetGetStaticIps.Lightsail20161128GetStaticIps })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetStaticIps](src/models/xamz-target-get-static-ips.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.staticIps.getStaticIps(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StaticIps.GetStaticIpsError](src/resources/static-ips.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.staticIps.getStaticIps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StaticIps.GetStaticIpsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>releaseStaticIp2(request: StaticIps.ReleaseStaticIp2Request, options?: RequestOptions): ApiPromise&lt;undefined, StaticIps.ReleaseStaticIp2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific static IP from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.staticIps.releaseStaticIp2({
    xAmzTarget: XAmzTargetReleaseStaticIp.Lightsail20161128ReleaseStaticIp,
  });
} catch (err) {
  // TODO: Handle 'err' of type StaticIps.ReleaseStaticIp2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.staticIps
  .releaseStaticIp2({ xAmzTarget: XAmzTargetReleaseStaticIp.Lightsail20161128ReleaseStaticIp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetReleaseStaticIp](src/models/xamz-target-release-static-ip.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.staticIps.releaseStaticIp2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StaticIps.ReleaseStaticIp2Error](src/resources/static-ips.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.staticIps.releaseStaticIp2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StaticIps.ReleaseStaticIp2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>tagResource(request: Tags.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to the specified Amazon Lightsail resource. Each resource can have a maximum of 50 tags. Each tag consists of a key and an optional value. Tag keys must be unique per resource. For more information about tags, see the Amazon Lightsail Developer Guide. The tag resource operation supports tag-based access control via request tags and resource tags applied to the resource identified by resource name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.tagResource({
    xAmzTarget: XAmzTargetAmazonLightsailTagsApi.Lightsail20161128TagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .tagResource({ xAmzTarget: XAmzTargetAmazonLightsailTagsApi.Lightsail20161128TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonLightsailTagsApi](src/models/xamz-target-amazon-lightsail-tags-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified set of tag keys and their values from the specified Amazon Lightsail resource. The untag resource operation supports tag-based access control via request tags and resource tags applied to the resource identified by resource name. For more information, see the Amazon Lightsail Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.untagResource({ xAmzTarget: XAmzTargetUntagResource.Lightsail20161128UntagResource });
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.Lightsail20161128UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLightsailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

