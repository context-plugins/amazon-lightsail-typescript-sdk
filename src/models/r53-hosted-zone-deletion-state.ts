import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeR53HostedZoneDeletionStateSchema,
  type CodeR53HostedZoneDeletionState,
} from "./code-r53-hosted-zone-deletion-state.js";

export type R53HostedZoneDeletionState = {
  /**
   * The status code for the deletion state. Following are the possible values: SUCCEEDED - The
   * hosted zone was successfully deleted. PENDING - The hosted zone deletion is in progress. FAILED
   * - The hosted zone deletion failed. STARTED - The hosted zone deletion started.
   */
  code?: CodeR53HostedZoneDeletionState;
  /** The message that describes the reason for the status code. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const r53HostedZoneDeletionStateSchema: Schema<R53HostedZoneDeletionState> =
  s.object<R53HostedZoneDeletionState>(
    {
      code: s.optional(s.lazy(() => codeR53HostedZoneDeletionStateSchema)),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
