import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status code for the deletion state. Following are the possible values: SUCCEEDED - The hosted
 * zone was successfully deleted. PENDING - The hosted zone deletion is in progress. FAILED - The
 * hosted zone deletion failed. STARTED - The hosted zone deletion started.
 */
export const CodeR53HostedZoneDeletionState = {
  Succeeded: "SUCCEEDED",
  Pending: "PENDING",
  Failed: "FAILED",
  Started: "STARTED",
} as const;
export type CodeR53HostedZoneDeletionState =
  | (typeof CodeR53HostedZoneDeletionState)[keyof typeof CodeR53HostedZoneDeletionState]
  | (string & {});

export const codeR53HostedZoneDeletionStateSchema: EnumSchema<CodeR53HostedZoneDeletionState> =
  s.enumOf<CodeR53HostedZoneDeletionState>(CodeR53HostedZoneDeletionState);
