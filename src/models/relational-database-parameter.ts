import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelationalDatabaseParameter = {
  /** Specifies the valid range of values for the parameter. */
  allowedValues?: string;
  /** Indicates when parameter updates are applied. Can be immediate or pending-reboot. */
  applyMethod?: string;
  /** Specifies the engine-specific parameter type. */
  applyType?: string;
  /** Specifies the valid data type for the parameter. */
  dataType?: string;
  /** Provides a description of the parameter. */
  description?: string;
  /** A Boolean value indicating whether the parameter can be modified. */
  isModifiable?: boolean;
  /** Specifies the name of the parameter. */
  parameterName?: string;
  /** Specifies the value of the parameter. */
  parameterValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationalDatabaseParameterSchema: Schema<RelationalDatabaseParameter> =
  s.object<RelationalDatabaseParameter>(
    {
      allowedValues: s.optional(s.string()),
      applyMethod: s.optional(s.string()),
      applyType: s.optional(s.string()),
      dataType: s.optional(s.string()),
      description: s.optional(s.string()),
      isModifiable: s.optional(s.boolean()),
      parameterName: s.optional(s.string()),
      parameterValue: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
