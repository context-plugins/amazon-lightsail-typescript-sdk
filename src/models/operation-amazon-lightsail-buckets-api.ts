import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationTypeSchema, type OperationType } from "./operation-type.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import { resourceTypeOperationSchema, type ResourceTypeOperation } from "./resource-type-operation.js";
import { statusOperationSchema, type StatusOperation } from "./status-operation.js";

export type OperationAmazonLightsailBucketsApi = {
  /** The ID of the operation. */
  id?: string;
  /** The resource name. */
  resourceName?: string;
  /** The resource type. */
  resourceType?: ResourceTypeOperation;
  /** The timestamp when the operation was initialized (1479816991.349). */
  createdAt?: Date;
  location?: ResourceLocation;
  /** A Boolean value indicating whether the operation is terminal. */
  isTerminal?: boolean;
  /** Details about the operation (Debian-1GB-Ohio-1). */
  operationDetails?: string;
  /** The type of operation. */
  operationType?: OperationType;
  /** The status of the operation. */
  status?: StatusOperation;
  /** The timestamp when the status was changed (1479816991.349). */
  statusChangedAt?: Date;
  /** The error code. */
  errorCode?: string;
  /** The error details. */
  errorDetails?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationAmazonLightsailBucketsApiSchema: Schema<OperationAmazonLightsailBucketsApi> =
  s.object<OperationAmazonLightsailBucketsApi>(
    {
      id: s.optional(s.string()),
      resourceName: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeOperationSchema)),
      createdAt: s.optional(s.dateTime()),
      location: s.optional(s.lazy(() => resourceLocationSchema)),
      isTerminal: s.optional(s.boolean()),
      operationDetails: s.optional(s.string()),
      operationType: s.optional(s.lazy(() => operationTypeSchema)),
      status: s.optional(s.lazy(() => statusOperationSchema)),
      statusChangedAt: s.optional(s.dateTime()),
      errorCode: s.optional(s.string()),
      errorDetails: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
