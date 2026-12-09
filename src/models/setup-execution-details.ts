import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonLightsailSetupApiSchema,
  type StatusAmazonLightsailSetupApi,
} from "./status-amazon-lightsail-setup-api.js";

export type SetupExecutionDetails = {
  /** The command that was executed. */
  command?: string;
  /** The timestamp for when the request was run. */
  dateTime?: Date;
  /** The name of the target resource. */
  name?: string;
  /** The status of the SetupInstanceHttps request. */
  status?: StatusAmazonLightsailSetupApi;
  /** The text written by the command to stderr. */
  standardError?: string;
  /** The text written by the command to stdout. */
  standardOutput?: string;
  /** The current version of the script.. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setupExecutionDetailsSchema: Schema<SetupExecutionDetails> = s.object<SetupExecutionDetails>(
  {
    command: s.optional(s.string()),
    dateTime: s.optional(s.dateTime()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonLightsailSetupApiSchema)),
    standardError: s.optional(s.string()),
    standardOutput: s.optional(s.string()),
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
