import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portsSchema, type Ports } from "./ports.js";

export type Container = {
  /**
   * The name of the image used for the container. Container images sourced from your Lightsail
   * container service, that are registered and stored on your service, start with a colon (:). For
   * example, if your container service name is container-service-1, the container image label is
   * mystaticsite, and you want to use the third (3) version of the registered container image, then
   * you should specify :container-service-1.mystaticsite.3. To use the latest version of a
   * container image, specify latest instead of a version number (for example,
   * :container-service-1.mystaticsite.latest). Lightsail will automa
   */
  image?: string;
  /** The launch command for the container. */
  command?: string[];
  /** The environment variables of the container. */
  environment?: Record<string, string>;
  /** The open firewall ports of the container. */
  ports?: Record<string, Ports>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerSchema: Schema<Container> = s.object<Container>(
  {
    image: s.optional(s.string()),
    command: s.optional(s.array(s.string())),
    environment: s.optional(s.record(s.string(), s.string())),
    ports: s.optional(
      s.record(
        s.string(),
        s.lazy(() => portsSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
