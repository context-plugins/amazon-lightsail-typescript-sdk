import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainEntrySchema, type DomainEntry } from "./domain-entry.js";
import {
  registeredDomainDelegationInfoSchema,
  type RegisteredDomainDelegationInfo,
} from "./registered-domain-delegation-info.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import { resourceTypeOperationSchema, type ResourceTypeOperation } from "./resource-type-operation.js";
import { tagSchema, type Tag } from "./tag.js";

export type Domain = {
  /** The name of the domain. */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) of the domain recordset
   * (arn:aws:lightsail:global:123456789101:Domain/824cede0-abc7-4f84-8dbc-12345EXAMPLE).
   */
  arn?: string;
  /**
   * The support code. Include this code in your email to support when you have questions about an
   * instance or another resource in Lightsail. This code enables our support team to look up your
   * Lightsail information more easily.
   */
  supportCode?: string;
  /** The date when the domain recordset was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The resource type. */
  resourceType?: ResourceTypeOperation;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** An array of key-value pairs containing information about the domain entries. */
  domainEntries?: DomainEntry[];
  registeredDomainDelegationInfo?: RegisteredDomainDelegationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainSchema: Schema<Domain> = s.object<Domain>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeOperationSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    domainEntries: s.optional(s.array(s.lazy(() => domainEntrySchema))),
    registeredDomainDelegationInfo: s.optional(s.lazy(() => registeredDomainDelegationInfoSchema)),
  },
  { additionalProperties: s.json() },
);
