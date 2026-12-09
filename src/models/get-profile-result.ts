import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partnerInfoSchema, type PartnerInfo } from "./partner-info.js";
import { profileTypeSchema, type ProfileType } from "./profile-type.js";

export type GetProfileResult = {
  /**
   * The type of the profile. The following profile types are possible: Lightsailor – The account is
   * not enrolled in the Lightsail partner program. LightsailPartner – The account is enrolled in
   * the Lightsail partner program.
   */
  profileType: ProfileType;
  partner?: PartnerInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProfileResultSchema: Schema<GetProfileResult> = s.object<GetProfileResult>(
  {
    profileType: profileTypeSchema,
    partner: s.optional(s.lazy(() => partnerInfoSchema)),
  },
  { additionalProperties: s.json() },
);
