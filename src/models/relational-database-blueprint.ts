import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineSchema, type Engine } from "./engine.js";

export type RelationalDatabaseBlueprint = {
  /** The ID for the database blueprint. */
  blueprintId?: string;
  /** The database software of the database blueprint (for example, MySQL). */
  engine?: Engine;
  /** The database engine version for the database blueprint (for example, 5.7.23). */
  engineVersion?: string;
  /** The description of the database engine for the database blueprint. */
  engineDescription?: string;
  /** The description of the database engine version for the database blueprint. */
  engineVersionDescription?: string;
  /**
   * A Boolean value indicating whether the engine version is the default for the database
   * blueprint.
   */
  isEngineDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationalDatabaseBlueprintSchema: Schema<RelationalDatabaseBlueprint> =
  s.object<RelationalDatabaseBlueprint>(
    {
      blueprintId: s.optional(s.string()),
      engine: s.optional(s.lazy(() => engineSchema)),
      engineVersion: s.optional(s.string()),
      engineDescription: s.optional(s.string()),
      engineVersionDescription: s.optional(s.string()),
      isEngineDefault: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
