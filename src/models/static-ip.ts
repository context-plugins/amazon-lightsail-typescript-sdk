import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import { resourceTypeStaticIpSchema, type ResourceTypeStaticIp } from "./resource-type-static-ip.js";

export type StaticIp = {
  /** The name of the static IP (StaticIP-Ohio-EXAMPLE). */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) of the static IP
   * (arn:aws:lightsail:us-east-2:123456789101:StaticIp/9cbb4a9e-f8e3-4dfe-b57e-12345EXAMPLE).
   */
  arn?: string;
  /**
   * The support code. Include this code in your email to support when you have questions about an
   * instance or another resource in Lightsail. This code enables our support team to look up your
   * Lightsail information more easily.
   */
  supportCode?: string;
  /** The timestamp when the static IP was created (1479735304.222). */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The resource type (usually StaticIp). */
  resourceType?: ResourceTypeStaticIp;
  /** The static IP address. */
  ipAddress?: string;
  /** The instance where the static IP is attached (Amazon_Linux-1GB-Ohio-1). */
  attachedTo?: string;
  /** A Boolean value indicating whether the static IP is attached. */
  isAttached?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staticIpSchema: Schema<StaticIp> = s.object<StaticIp>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeStaticIpSchema)),
    ipAddress: s.optional(s.string()),
    attachedTo: s.optional(s.string()),
    isAttached: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
