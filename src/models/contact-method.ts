import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protocolSchema, type Protocol } from "./protocol.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeAmazonLightsailContactMethodsApiSchema,
  type ResourceTypeAmazonLightsailContactMethodsApi,
} from "./resource-type-amazon-lightsail-contact-methods-api.js";
import {
  statusAmazonLightsailContactMethodsApiSchema,
  type StatusAmazonLightsailContactMethodsApi,
} from "./status-amazon-lightsail-contact-methods-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type ContactMethod = {
  /** The destination of the contact method, such as an email address or a mobile phone number. */
  contactEndpoint?: string;
  /**
   * The current status of the contact method. A contact method has the following possible status:
   * PendingVerification - The contact method has not yet been verified, and the verification has
   * not yet expired. Valid - The contact method has been verified. InValid - An attempt was made to
   * verify the contact method, but the verification has expired.
   */
  status?: StatusAmazonLightsailContactMethodsApi;
  /** The protocol of the contact method, such as email or SMS (text messaging). */
  protocol?: Protocol;
  /** The name of the contact method. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the contact method. */
  arn?: string;
  /** The timestamp when the contact method was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type of the contact method. */
  resourceType?: ResourceTypeAmazonLightsailContactMethodsApi;
  /**
   * The support code. Include this code in your email to support when you have questions about your
   * Lightsail contact method. This code enables our support team to look up your Lightsail
   * information more easily.
   */
  supportCode?: string;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactMethodSchema: Schema<ContactMethod> = s.object<ContactMethod>(
  {
    contactEndpoint: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonLightsailContactMethodsApiSchema)),
    protocol: s.optional(s.lazy(() => protocolSchema)),
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeAmazonLightsailContactMethodsApiSchema)),
    supportCode: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
