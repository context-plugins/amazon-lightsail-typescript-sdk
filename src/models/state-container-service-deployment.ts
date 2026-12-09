import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the deployment. A deployment can be in one of the following states: ACTIVATING - The
 * deployment is being created. ACTIVE - The deployment was successfully created, and it's currently
 * running on the container service. The container service can have only one deployment in an active
 * state at a time. INACTIVE - The deployment was previously successfully created, but it is not
 * currently running on the container service. FAILED - The deployment failed. Use the
 * GetContainerLog action to view the log events for the containers in the deployment to try to
 * determine the reason for the failur
 */
export const StateContainerServiceDeployment = {
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Failed: "FAILED",
} as const;
export type StateContainerServiceDeployment =
  | (typeof StateContainerServiceDeployment)[keyof typeof StateContainerServiceDeployment]
  | (string & {});

export const stateContainerServiceDeploymentSchema: EnumSchema<StateContainerServiceDeployment> =
  s.enumOf<StateContainerServiceDeployment>(StateContainerServiceDeployment);
