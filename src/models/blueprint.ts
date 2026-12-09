import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appCategorySchema, type AppCategory } from "./app-category.js";
import { platformSchema, type Platform } from "./platform.js";
import { typeSchema, type Type } from "./type.js";

export type Blueprint = {
  /** The ID for the virtual private server image (app_wordpress_x_x or app_lamp_x_x). */
  blueprintId?: string;
  /** The friendly name of the blueprint (Amazon Linux). */
  name?: string;
  /** The group name of the blueprint (amazon-linux). */
  group?: string;
  /** The type of the blueprint (os or app). */
  type?: Type;
  /** The description of the blueprint. */
  description?: string;
  /**
   * A Boolean value indicating whether the blueprint is active. Inactive blueprints are listed to
   * support customers with existing instances but are not necessarily available for launch of new
   * instances. Blueprints are marked inactive when they become outdated due to operating system
   * updates or new application releases.
   */
  isActive?: boolean;
  /**
   * The minimum bundle power required to run this blueprint. For example, you need a bundle with a
   * power value of 500 or more to create an instance that uses a blueprint with a minimum power
   * value of 500. 0 indicates that the blueprint runs on all instance sizes.
   */
  minPower?: number;
  /** The version number of the operating system, application, or stack ( 2016.03.0). */
  version?: string;
  /** The version code. */
  versionCode?: string;
  /** The product URL to learn more about the image or blueprint. */
  productUrl?: string;
  /** The end-user license agreement URL for the image or blueprint. */
  licenseUrl?: string;
  /**
   * The operating system platform (either Linux/Unix-based or Windows Server-based) of the
   * blueprint.
   */
  platform?: Platform;
  /**
   * Virtual computer blueprints that are supported by Lightsail for Research. This parameter only
   * applies to Lightsail for Research resources.
   */
  appCategory?: AppCategory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintSchema: Schema<Blueprint> = s.object<Blueprint>(
  {
    blueprintId: s.optional(s.string()),
    name: s.optional(s.string()),
    group: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeSchema)),
    description: s.optional(s.string()),
    isActive: s.optional(s.boolean()),
    minPower: s.optional(s.int()),
    version: s.optional(s.string()),
    versionCode: s.optional(s.string()),
    productUrl: s.optional(s.string()),
    licenseUrl: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformSchema)),
    appCategory: s.optional(s.lazy(() => appCategorySchema)),
  },
  { additionalProperties: s.json() },
);
