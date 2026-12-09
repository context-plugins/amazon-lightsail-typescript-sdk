import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the container service. The following container service states are possible:
 * PENDING - The container service is being created. READY - The container service is running but it
 * does not have an active container deployment. DEPLOYING - The container service is launching a
 * container deployment. RUNNING - The container service is running and it has an active container
 * deployment. UPDATING - The container service capacity or its custom domains are being updated.
 * DELETING - The container service is being deleted. DISABLED - The container service is disabled,
 * and its active deploym
 */
export const StateAmazonLightsailContainerServicesApi = {
  Pending: "PENDING",
  Ready: "READY",
  Running: "RUNNING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Disabled: "DISABLED",
  Deploying: "DEPLOYING",
} as const;
export type StateAmazonLightsailContainerServicesApi =
  | (typeof StateAmazonLightsailContainerServicesApi)[keyof typeof StateAmazonLightsailContainerServicesApi]
  | (string & {});

export const stateAmazonLightsailContainerServicesApiSchema: EnumSchema<StateAmazonLightsailContainerServicesApi> =
  s.enumOf<StateAmazonLightsailContainerServicesApi>(StateAmazonLightsailContainerServicesApi);
