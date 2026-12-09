import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portInfoSourceSchema, type PortInfoSource } from "./port-info-source.js";

export type InstanceEntry = {
  /**
   * The name of the export snapshot record, which contains the exported Lightsail instance snapshot
   * that will be used as the source of the new Amazon EC2 instance. Use the get export snapshot
   * records operation to get a list of export snapshot records that you can use to create a
   * CloudFormation stack.
   */
  sourceName: string;
  /** The instance type (t2.micro) to use for the new Amazon EC2 instance. */
  instanceType: string;
  /**
   * The port configuration to use for the new Amazon EC2 instance. The following configuration
   * options are available: DEFAULT - Use the default firewall settings from the Lightsail instance
   * blueprint. If this is specified, then IPv4 and IPv6 will be configured for the new instance
   * that is created in Amazon EC2. INSTANCE - Use the configured firewall settings from the source
   * Lightsail instance. If this is specified, the new instance that is created in Amazon EC2 will
   * be configured to match the configuration of the source Lightsail instance. For example, if the
   * source instance is configured for dual
   */
  portInfoSource: PortInfoSource;
  /**
   * A launch script you can create that configures a server with additional user data. For example,
   * you might want to run apt-get -y update. Depending on the machine image you choose, the command
   * to get software on your instance varies. Amazon Linux and CentOS use yum, Debian and Ubuntu use
   * apt-get, and FreeBSD uses pkg.
   */
  userData?: string;
  /** The Availability Zone for the new Amazon EC2 instance. */
  availabilityZone: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceEntrySchema: Schema<InstanceEntry> = s.object<InstanceEntry>(
  {
    sourceName: s.string(),
    instanceType: s.string(),
    portInfoSource: portInfoSourceSchema,
    userData: s.optional(s.string()),
    availabilityZone: s.string(),
  },
  { additionalProperties: s.json() },
);
