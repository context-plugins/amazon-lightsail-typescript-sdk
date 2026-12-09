import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerServiceRegistryLogin = {
  /**
   * The container service registry username to use to push container images to the container image
   * registry of a Lightsail account.
   */
  username?: string;
  /**
   * The container service registry password to use to push container images to the container image
   * registry of a Lightsail account
   */
  password?: string;
  /**
   * The timestamp of when the container image registry sign-in credentials expire. The log in
   * credentials expire 12 hours after they are created, at which point you will need to create a
   * new set of log in credentials using the CreateContainerServiceRegistryLogin action.
   */
  expiresAt?: Date;
  /**
   * The address to use to push container images to the container image registry of a Lightsail
   * account.
   */
  registry?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServiceRegistryLoginSchema: Schema<ContainerServiceRegistryLogin> =
  s.object<ContainerServiceRegistryLogin>(
    {
      username: s.optional(s.string()),
      password: s.optional(s.string()),
      expiresAt: s.optional(s.dateTime()),
      registry: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
