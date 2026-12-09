import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskSnapshotInfoSchema, type DiskSnapshotInfo } from "./disk-snapshot-info.js";
import { instanceSnapshotInfoSchema, type InstanceSnapshotInfo } from "./instance-snapshot-info.js";
import {
  resourceTypeExportSnapshotRecordSourceInfoSchema,
  type ResourceTypeExportSnapshotRecordSourceInfo,
} from "./resource-type-export-snapshot-record-source-info.js";

export type ExportSnapshotRecordSourceInfo = {
  /** The Lightsail resource type (InstanceSnapshot or DiskSnapshot). */
  resourceType?: ResourceTypeExportSnapshotRecordSourceInfo;
  /** The date when the source instance or disk snapshot was created. */
  createdAt?: Date;
  /** The name of the source instance or disk snapshot. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the source instance or disk snapshot. */
  arn?: string;
  /** The name of the snapshot's source instance or disk. */
  fromResourceName?: string;
  /** The Amazon Resource Name (ARN) of the snapshot's source instance or disk. */
  fromResourceArn?: string;
  instanceSnapshotInfo?: InstanceSnapshotInfo;
  diskSnapshotInfo?: DiskSnapshotInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportSnapshotRecordSourceInfoSchema: Schema<ExportSnapshotRecordSourceInfo> =
  s.object<ExportSnapshotRecordSourceInfo>(
    {
      resourceType: s.optional(s.lazy(() => resourceTypeExportSnapshotRecordSourceInfoSchema)),
      createdAt: s.optional(s.dateTime()),
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      fromResourceName: s.optional(s.string()),
      fromResourceArn: s.optional(s.string()),
      instanceSnapshotInfo: s.optional(s.lazy(() => instanceSnapshotInfoSchema)),
      diskSnapshotInfo: s.optional(s.lazy(() => diskSnapshotInfoSchema)),
    },
    { additionalProperties: s.json() },
  );
