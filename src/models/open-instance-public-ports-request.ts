import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portInfoSchema, type PortInfo } from "./port-info.js";

export type OpenInstancePublicPortsRequest = {
  portInfo: PortInfo;
  /** The name of the instance for which to open ports. */
  instanceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openInstancePublicPortsRequestSchema: Schema<OpenInstancePublicPortsRequest> =
  s.object<OpenInstancePublicPortsRequest>(
    {
      portInfo: portInfoSchema,
      instanceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
