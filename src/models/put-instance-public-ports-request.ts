import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portInfoSchema, type PortInfo } from "./port-info.js";

export type PutInstancePublicPortsRequest = {
  /** An array of objects to describe the ports to open for the specified instance. */
  portInfos: PortInfo[];
  /** The name of the instance for which to open ports. */
  instanceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putInstancePublicPortsRequestSchema: Schema<PutInstancePublicPortsRequest> =
  s.object<PutInstancePublicPortsRequest>(
    {
      portInfos: s.array(s.lazy(() => portInfoSchema)),
      instanceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
