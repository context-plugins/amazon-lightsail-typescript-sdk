import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactMethodSchema, type ContactMethod } from "./contact-method.js";

export type GetContactMethodsResult = {
  /** An array of objects that describe the contact methods. */
  contactMethods?: ContactMethod[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContactMethodsResultSchema: Schema<GetContactMethodsResult> =
  s.object<GetContactMethodsResult>(
    {
      contactMethods: s.optional(s.array(s.lazy(() => contactMethodSchema))),
    },
    { additionalProperties: s.json() },
  );
