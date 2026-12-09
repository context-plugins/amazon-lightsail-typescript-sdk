import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceAttributeUpdates = {
  /**
   * The ID of the bundle to update the instance to. Specify one of the following values for the
   * bundle ID: auto – Updates an instance that runs on a previous-generation bundle to the
   * newer-generation equivalent of that bundle. For example, specify auto to update an instance
   * that runs on small_2_0 to small_3_0. Newer-generation bundle ID – Updates an instance that runs
   * on a previous-generation bundle to the specified bundle. For example, specify small_3_0 to
   * update an instance that runs on small_2_0 to small_3_0. Original bundle ID – Updates an
   * instance to the previous-generation bundle that it ran
   */
  bundleId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceAttributeUpdatesSchema: Schema<InstanceAttributeUpdates> =
  s.object<InstanceAttributeUpdates>(
    {
      bundleId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
