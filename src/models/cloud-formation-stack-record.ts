import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudFormationStackRecordSourceInfoSchema,
  type CloudFormationStackRecordSourceInfo,
} from "./cloud-formation-stack-record-source-info.js";
import { destinationInfoSchema, type DestinationInfo } from "./destination-info.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";
import { stateSchema, type State } from "./state.js";

export type CloudFormationStackRecord = {
  /**
   * The name of the CloudFormation stack record. It starts with CloudFormationStackRecord followed
   * by a GUID.
   */
  name?: string;
  /** The Amazon Resource Name (ARN) of the CloudFormation stack record. */
  arn?: string;
  /** The date when the CloudFormation stack record was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type (CloudFormationStackRecord). */
  resourceType?: ResourceType;
  /** The current state of the CloudFormation stack record. */
  state?: State;
  /** A list of objects describing the source of the CloudFormation stack record. */
  sourceInfo?: CloudFormationStackRecordSourceInfo[];
  destinationInfo?: DestinationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudFormationStackRecordSchema: Schema<CloudFormationStackRecord> =
  s.object<CloudFormationStackRecord>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      location: s.optional(s.lazy(() => resourceLocationSchema)),
      resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
      state: s.optional(s.lazy(() => stateSchema)),
      sourceInfo: s.optional(s.array(s.lazy(() => cloudFormationStackRecordSourceInfoSchema))),
      destinationInfo: s.optional(s.lazy(() => destinationInfoSchema)),
    },
    { additionalProperties: s.json() },
  );
