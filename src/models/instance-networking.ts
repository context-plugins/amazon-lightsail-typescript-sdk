import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instancePortInfoSchema, type InstancePortInfo } from "./instance-port-info.js";
import { monthlyTransferSchema, type MonthlyTransfer } from "./monthly-transfer.js";

export type InstanceNetworking = {
  monthlyTransfer?: MonthlyTransfer;
  /** An array of key-value pairs containing information about the ports on the instance. */
  ports?: InstancePortInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceNetworkingSchema: Schema<InstanceNetworking> = s.object<InstanceNetworking>(
  {
    monthlyTransfer: s.optional(s.lazy(() => monthlyTransferSchema)),
    ports: s.optional(s.array(s.lazy(() => instancePortInfoSchema))),
  },
  { additionalProperties: s.json() },
);
