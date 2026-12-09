import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationInfoSchema, type DestinationInfo } from "./destination-info.js";
import {
  exportSnapshotRecordSourceInfoSchema,
  type ExportSnapshotRecordSourceInfo,
} from "./export-snapshot-record-source-info.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeExportSnapshotRecordSchema,
  type ResourceTypeExportSnapshotRecord,
} from "./resource-type-export-snapshot-record.js";
import {
  stateExportSnapshotRecordSchema,
  type StateExportSnapshotRecord,
} from "./state-export-snapshot-record.js";

export type ExportSnapshotRecord = {
  /** The export snapshot record name. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the export snapshot record. */
  arn?: string;
  /** The date when the export snapshot record was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type (ExportSnapshotRecord). */
  resourceType?: ResourceTypeExportSnapshotRecord;
  /** The state of the export snapshot record. */
  state?: StateExportSnapshotRecord;
  sourceInfo?: ExportSnapshotRecordSourceInfo;
  destinationInfo?: DestinationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportSnapshotRecordSchema: Schema<ExportSnapshotRecord> = s.object<ExportSnapshotRecord>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeExportSnapshotRecordSchema)),
    state: s.optional(s.lazy(() => stateExportSnapshotRecordSchema)),
    sourceInfo: s.optional(s.lazy(() => exportSnapshotRecordSourceInfoSchema)),
    destinationInfo: s.optional(s.lazy(() => destinationInfoSchema)),
  },
  { additionalProperties: s.json() },
);
