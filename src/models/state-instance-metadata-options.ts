import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the metadata option changes. The following states are possible: pending - The
 * metadata options are being updated. The instance is not yet ready to process metadata traffic
 * with the new selection. applied - The metadata options have been successfully applied to the
 * instance.
 */
export const StateInstanceMetadataOptions = {
  Pending: "pending",
  Applied: "applied",
} as const;
export type StateInstanceMetadataOptions =
  | (typeof StateInstanceMetadataOptions)[keyof typeof StateInstanceMetadataOptions]
  | (string & {});

export const stateInstanceMetadataOptionsSchema: EnumSchema<StateInstanceMetadataOptions> =
  s.enumOf<StateInstanceMetadataOptions>(StateInstanceMetadataOptions);
