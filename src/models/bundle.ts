import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { supportedAppCategorySchema, type SupportedAppCategory } from "./supported-app-category.js";
import { supportedPlatformSchema, type SupportedPlatform } from "./supported-platform.js";

export type Bundle = {
  /** The price in US dollars (5.0) of the bundle. */
  price?: number;
  /** The number of vCPUs included in the bundle (2). */
  cpuCount?: number;
  /** The size of the SSD (30). */
  diskSizeInGb?: number;
  /** The bundle ID (micro_x_x). */
  bundleId?: string;
  /** The instance type (micro). */
  instanceType?: string;
  /** A Boolean value indicating whether the bundle is active. */
  isActive?: boolean;
  /** A friendly name for the bundle (Micro). */
  name?: string;
  /**
   * A numeric value that represents the power of the bundle (500). You can use the bundle's power
   * value in conjunction with a blueprint's minimum power value to determine whether the blueprint
   * will run on the bundle. For example, you need a bundle with a power value of 500 or more to
   * create an instance that uses a blueprint with a minimum power value of 500.
   */
  power?: number;
  /** The amount of RAM in GB (2.0). */
  ramSizeInGb?: number;
  /** The data transfer rate per month in GB (2000). */
  transferPerMonthInGb?: number;
  /**
   * The operating system platform (Linux/Unix-based or Windows Server-based) that the bundle
   * supports. You can only launch a WINDOWS bundle on a blueprint that supports the WINDOWS
   * platform. LINUX_UNIX blueprints require a LINUX_UNIX bundle.
   */
  supportedPlatforms?: SupportedPlatform[];
  /**
   * Virtual computer blueprints that are supported by a Lightsail for Research bundle. This
   * parameter only applies to Lightsail for Research resources.
   */
  supportedAppCategories?: SupportedAppCategory[];
  /**
   * An integer that indicates the public ipv4 address count included in the bundle, the value is
   * either 0 or 1.
   */
  publicIpv4AddressCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bundleSchema: Schema<Bundle> = s.object<Bundle>(
  {
    price: s.optional(s.float64()),
    cpuCount: s.optional(s.int()),
    diskSizeInGb: s.optional(s.int()),
    bundleId: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    isActive: s.optional(s.boolean()),
    name: s.optional(s.string()),
    power: s.optional(s.int()),
    ramSizeInGb: s.optional(s.float64()),
    transferPerMonthInGb: s.optional(s.int()),
    supportedPlatforms: s.optional(s.array(s.lazy(() => supportedPlatformSchema))),
    supportedAppCategories: s.optional(s.array(s.lazy(() => supportedAppCategorySchema))),
    publicIpv4AddressCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
