import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The port configuration to use for the new Amazon EC2 instance. The following configuration
 * options are available: DEFAULT - Use the default firewall settings from the Lightsail instance
 * blueprint. If this is specified, then IPv4 and IPv6 will be configured for the new instance that
 * is created in Amazon EC2. INSTANCE - Use the configured firewall settings from the source
 * Lightsail instance. If this is specified, the new instance that is created in Amazon EC2 will be
 * configured to match the configuration of the source Lightsail instance. For example, if the
 * source instance is configured for dual
 */
export const PortInfoSource = {
  Default: "DEFAULT",
  Instance: "INSTANCE",
  None: "NONE",
  Closed: "CLOSED",
} as const;
export type PortInfoSource = (typeof PortInfoSource)[keyof typeof PortInfoSource] | (string & {});

export const portInfoSourceSchema: EnumSchema<PortInfoSource> = s.enumOf<PortInfoSource>(PortInfoSource);
