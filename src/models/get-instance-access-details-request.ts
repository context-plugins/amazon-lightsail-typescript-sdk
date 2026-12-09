import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolGetInstanceAccessDetailsRequestSchema,
  type ProtocolGetInstanceAccessDetailsRequest,
} from "./protocol-get-instance-access-details-request.js";

export type GetInstanceAccessDetailsRequest = {
  /** The name of the instance to access. */
  instanceName: string;
  /** The protocol to use to connect to your instance. Defaults to ssh. */
  protocol?: ProtocolGetInstanceAccessDetailsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceAccessDetailsRequestSchema: Schema<GetInstanceAccessDetailsRequest> =
  s.object<GetInstanceAccessDetailsRequest>(
    {
      instanceName: s.string(),
      protocol: s.optional(s.lazy(() => protocolGetInstanceAccessDetailsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
