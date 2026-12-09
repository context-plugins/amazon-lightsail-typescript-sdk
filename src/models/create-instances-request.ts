import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addOnRequestSchema, type AddOnRequest } from "./add-on-request.js";
import {
  ipAddressTypeAmazonLightsailInstancesApiSchema,
  type IpAddressTypeAmazonLightsailInstancesApi,
} from "./ip-address-type-amazon-lightsail-instances-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateInstancesRequest = {
  /**
   * The names to use for your new Lightsail instances. Separate multiple values using quotation
   * marks and commas, for example: ["MyFirstInstance","MySecondInstance"]
   */
  instanceNames: string[];
  /**
   * The Availability Zone in which to create your instance. Use the following format: us-east-2a
   * (case sensitive). You can get a list of Availability Zones by using the get regions operation.
   * Be sure to add the include Availability Zones parameter to your request.
   */
  availabilityZone: string;
  /**
   * (Discontinued) The name for your custom image. In releases prior to June 12, 2017, this
   * parameter was ignored by the API. It is now discontinued.
   */
  customImageName?: string;
  /**
   * The ID for a virtual private server image (app_wordpress_x_x or app_lamp_x_x). Use the get
   * blueprints operation to return a list of available images (or blueprints). Use active
   * blueprints when creating new instances. Inactive blueprints are listed to support customers
   * with existing instances and are not necessarily available to create new instances. Blueprints
   * are marked inactive when they become outdated due to operating system updates or new
   * application releases.
   */
  blueprintId: string;
  /**
   * The bundle of specification information for your virtual private server (or instance),
   * including the pricing plan (medium_x_x).
   */
  bundleId: string;
  /**
   * A launch script you can create that configures a server with additional user data. For example,
   * you might want to run apt-get -y update. Depending on the machine image you choose, the command
   * to get software on your instance varies. Amazon Linux and CentOS use yum, Debian and Ubuntu use
   * apt-get, and FreeBSD uses pkg. For a complete list, see the Amazon Lightsail Developer Guide.
   */
  userData?: string;
  /** The name of your key pair. */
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstancesRequestSchema: Schema<CreateInstancesRequest> = s.object<CreateInstancesRequest>(
  {
    instanceNames: s.array(s.string()),
    availabilityZone: s.string(),
    customImageName: s.optional(s.string()),
    blueprintId: s.string(),
    bundleId: s.string(),
    userData: s.optional(s.string()),
    keyPairName: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    addOns: s.optional(s.array(s.lazy(() => addOnRequestSchema))),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeAmazonLightsailInstancesApiSchema)),
  },
  { additionalProperties: s.json() },
);
