import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portInfoSchema, type PortInfo } from "./port-info.js";

export type CloseInstancePublicPortsRequest = {
  portInfo: PortInfo;
  /** The name of the instance for which to close ports. */
  instanceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const closeInstancePublicPortsRequestSchema: Schema<CloseInstancePublicPortsRequest> =
  s.object<CloseInstancePublicPortsRequest>(
    {
      portInfo: portInfoSchema,
      instanceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
