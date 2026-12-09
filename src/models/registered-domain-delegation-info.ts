import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameServersUpdateStateSchema, type NameServersUpdateState } from "./name-servers-update-state.js";
import {
  r53HostedZoneDeletionStateSchema,
  type R53HostedZoneDeletionState,
} from "./r53-hosted-zone-deletion-state.js";

export type RegisteredDomainDelegationInfo = {
  nameServersUpdateState?: NameServersUpdateState;
  r53HostedZoneDeletionState?: R53HostedZoneDeletionState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registeredDomainDelegationInfoSchema: Schema<RegisteredDomainDelegationInfo> =
  s.object<RegisteredDomainDelegationInfo>(
    {
      nameServersUpdateState: s.optional(s.lazy(() => nameServersUpdateStateSchema)),
      r53HostedZoneDeletionState: s.optional(s.lazy(() => r53HostedZoneDeletionStateSchema)),
    },
    { additionalProperties: s.json() },
  );
