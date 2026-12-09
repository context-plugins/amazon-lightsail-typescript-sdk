import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the profile. The following profile types are possible: Lightsailor – The account is
 * not enrolled in the Lightsail partner program. LightsailPartner – The account is enrolled in the
 * Lightsail partner program.
 */
export const ProfileType = {
  Lightsailor: "Lightsailor",
  LightsailPartner: "LightsailPartner",
} as const;
export type ProfileType = (typeof ProfileType)[keyof typeof ProfileType] | (string & {});

export const profileTypeSchema: EnumSchema<ProfileType> = s.enumOf<ProfileType>(ProfileType);
