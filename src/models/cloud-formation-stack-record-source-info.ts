import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeCloudFormationStackRecordSourceInfoSchema,
  type ResourceTypeCloudFormationStackRecordSourceInfo,
} from "./resource-type-cloud-formation-stack-record-source-info.js";

export type CloudFormationStackRecordSourceInfo = {
  /** The Lightsail resource type (ExportSnapshotRecord). */
  resourceType?: ResourceTypeCloudFormationStackRecordSourceInfo;
  /** The name of the record. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the export snapshot record. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudFormationStackRecordSourceInfoSchema: Schema<CloudFormationStackRecordSourceInfo> =
  s.object<CloudFormationStackRecordSourceInfo>(
    {
      resourceType: s.optional(s.lazy(() => resourceTypeCloudFormationStackRecordSourceInfoSchema)),
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
