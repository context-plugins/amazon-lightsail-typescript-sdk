import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeAmazonLightsailKeypairsApiSchema,
  type ResourceTypeAmazonLightsailKeypairsApi,
} from "./resource-type-amazon-lightsail-keypairs-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type KeyPair = {
  /** The friendly name of the SSH key pair. */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) of the key pair
   * (arn:aws:lightsail:us-east-2:123456789101:KeyPair/05859e3d-331d-48ba-9034-12345EXAMPLE).
   */
  arn?: string;
  /**
   * The support code. Include this code in your email to support when you have questions about an
   * instance or another resource in Lightsail. This code enables our support team to look up your
   * Lightsail information more easily.
   */
  supportCode?: string;
  /** The timestamp when the key pair was created (1479816991.349). */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The resource type (usually KeyPair). */
  resourceType?: ResourceTypeAmazonLightsailKeypairsApi;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** The RSA fingerprint of the key pair. */
  fingerprint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyPairSchema: Schema<KeyPair> = s.object<KeyPair>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeAmazonLightsailKeypairsApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    fingerprint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
