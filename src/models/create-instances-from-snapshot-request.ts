import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addOnRequestSchema, type AddOnRequest } from "./add-on-request.js";
import {
  ipAddressTypeAmazonLightsailInstancesApiSchema,
  type IpAddressTypeAmazonLightsailInstancesApi,
} from "./ip-address-type-amazon-lightsail-instances-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateInstancesFromSnapshotRequest = {
  /** The names for your new instances. */
  instanceNames: string[];
  /** An object containing information about one or more disk mappings. */
  attachedDiskMapping?: Record<string, unknown>;
  /**
   * The Availability Zone where you want to create your instances. Use the following formatting:
   * us-east-2a (case sensitive). You can get a list of Availability Zones by using the get regions
   * operation. Be sure to add the include Availability Zones parameter to your request.
   */
  availabilityZone: string;
  /**
   * The name of the instance snapshot on which you are basing your new instances. Use the get
   * instance snapshots operation to return information about your existing snapshots. Constraint:
   * This parameter cannot be defined together with the source instance name parameter. The instance
   * snapshot name and source instance name parameters are mutually exclusive.
   */
  instanceSnapshotName?: string;
  /**
   * The bundle of specification information for your virtual private server (or instance),
   * including the pricing plan (micro_x_x).
   */
  bundleId: string;
  /**
   * You can create a launch script that configures a server with additional user data. For example,
   * apt-get -y update. Depending on the machine image you choose, the command to get software on
   * your instance varies. Amazon Linux and CentOS use yum, Debian and Ubuntu use apt-get, and
   * FreeBSD uses pkg. For a complete list, see the Amazon Lightsail Developer Guide.
   */
  userData?: string;
  /** The name for your key pair. */
  keyPairName?: string;
  /**
   * The tag keys and optional values to add to the resource during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /** An array of objects representing the add-ons to enable for the new instance. */
  addOns?: AddOnRequest[];
  /**
   * The IP address type for the instance. The possible values are ipv4 for IPv4 only, ipv6 for IPv6
   * only, and dualstack for IPv4 and IPv6. The default value is dualstack.
   */
  ipAddressType?: IpAddressTypeAmazonLightsailInstancesApi;
  /**
   * The name of the source instance from which the source automatic snapshot was created.
   * Constraints: This parameter cannot be defined together with the instance snapshot name
   * parameter. The source instance name and instance snapshot name parameters are mutually
   * exclusive. Define this parameter only when creating a new instance from an automatic snapshot.
   * For more information, see the Amazon Lightsail Developer Guide.
   */
  sourceInstanceName?: string;
  /**
   * The date of the automatic snapshot to use for the new instance. Use the get auto snapshots
   * operation to identify the dates of the available automatic snapshots. Constraints: Must be
   * specified in YYYY-MM-DD format. This parameter cannot be defined together with the use latest
   * restorable auto snapshot parameter. The restore date and use latest restorable auto snapshot
   * parameters are mutually exclusive. Define this parameter only when creating a new instance from
   * an automatic snapshot. For more information, see the Amazon Lightsail Developer Guide.
   */
  restoreDate?: string;
  /**
   * A Boolean value to indicate whether to use the latest available automatic snapshot.
   * Constraints: This parameter cannot be defined together with the restore date parameter. The use
   * latest restorable auto snapshot and restore date parameters are mutually exclusive. Define this
   * parameter only when creating a new instance from an automatic snapshot. For more information,
   * see the Amazon Lightsail Developer Guide.
   */
  useLatestRestorableAutoSnapshot?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstancesFromSnapshotRequestSchema: Schema<CreateInstancesFromSnapshotRequest> =
  s.object<CreateInstancesFromSnapshotRequest>(
    {
      instanceNames: s.array(s.string()),
      attachedDiskMapping: s.optional(s.record(s.string(), s.unknown())),
      availabilityZone: s.string(),
      instanceSnapshotName: s.optional(s.string()),
      bundleId: s.string(),
      userData: s.optional(s.string()),
      keyPairName: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      addOns: s.optional(s.array(s.lazy(() => addOnRequestSchema))),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeAmazonLightsailInstancesApiSchema)),
      sourceInstanceName: s.optional(s.string()),
      restoreDate: s.optional(s.string()),
      useLatestRestorableAutoSnapshot: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
