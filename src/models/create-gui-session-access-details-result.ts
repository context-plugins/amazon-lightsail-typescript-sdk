import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionSchema, type Session } from "./session.js";
import {
  statusCreateGuiSessionAccessDetailsResultSchema,
  type StatusCreateGuiSessionAccessDetailsResult,
} from "./status-create-gui-session-access-details-result.js";

export type CreateGuiSessionAccessDetailsResult = {
  /** The resource name. */
  resourceName?: string;
  /** The status of the operation. */
  status?: StatusCreateGuiSessionAccessDetailsResult;
  /** The percentage of completion for the operation. */
  percentageComplete?: number;
  /** The reason the operation failed. */
  failureReason?: string;
  /** Returns information about the specified Amazon DCV GUI session. */
  sessions?: Session[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGuiSessionAccessDetailsResultSchema: Schema<CreateGuiSessionAccessDetailsResult> =
  s.object<CreateGuiSessionAccessDetailsResult>(
    {
      resourceName: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusCreateGuiSessionAccessDetailsResultSchema)),
      percentageComplete: s.optional(s.int()),
      failureReason: s.optional(s.string()),
      sessions: s.optional(s.array(s.lazy(() => sessionSchema))),
    },
    { additionalProperties: s.json() },
  );
