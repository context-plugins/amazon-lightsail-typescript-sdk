import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostKeyAttributesSchema, type HostKeyAttributes } from "./host-key-attributes.js";
import { passwordDataSchema, type PasswordData } from "./password-data.js";
import {
  protocolInstanceAccessDetailsSchema,
  type ProtocolInstanceAccessDetails,
} from "./protocol-instance-access-details.js";

export type InstanceAccessDetails = {
  /**
   * For SSH access, the public key to use when accessing your instance For OpenSSH clients (command
   * line SSH), you should save this value to tempkey-cert.pub.
   */
  certKey?: string;
  /** For SSH access, the date on which the temporary keys expire. */
  expiresAt?: Date;
  /** The public IP address of the Amazon Lightsail instance. */
  ipAddress?: string;
  /** The IPv6 address of the Amazon Lightsail instance. */
  ipv6Addresses?: string[];
  /**
   * For RDP access, the password for your Amazon Lightsail instance. Password will be an empty
   * string if the password for your new instance is not ready yet. When you create an instance, it
   * can take up to 15 minutes for the instance to be ready. If you create an instance using any key
   * pair other than the default (LightsailDefaultKeyPair), password will always be an empty string.
   * If you change the Administrator password on the instance, Lightsail will continue to return the
   * original password value. When accessing the instance using RDP, you need to manually enter the
   * Administrator password after ch
   */
  password?: string;
  passwordData?: PasswordData;
  /**
   * For SSH access, the temporary private key. For OpenSSH clients (command line SSH), you should
   * save this value to tempkey).
   */
  privateKey?: string;
  /** The protocol for these Amazon Lightsail instance access details. */
  protocol?: ProtocolInstanceAccessDetails;
  /** The name of this Amazon Lightsail instance. */
  instanceName?: string;
  /** The user name to use when logging in to the Amazon Lightsail instance. */
  username?: string;
  /** Describes the public SSH host keys or the RDP certificate. */
  hostKeys?: HostKeyAttributes[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceAccessDetailsSchema: Schema<InstanceAccessDetails> = s.object<InstanceAccessDetails>(
  {
    certKey: s.optional(s.string()),
    expiresAt: s.optional(s.dateTime()),
    ipAddress: s.optional(s.string()),
    ipv6Addresses: s.optional(s.array(s.string())),
    password: s.optional(s.string()),
    passwordData: s.optional(s.lazy(() => passwordDataSchema)),
    privateKey: s.optional(s.string()),
    protocol: s.optional(s.lazy(() => protocolInstanceAccessDetailsSchema)),
    instanceName: s.optional(s.string()),
    username: s.optional(s.string()),
    hostKeys: s.optional(s.array(s.lazy(() => hostKeyAttributesSchema))),
  },
  { additionalProperties: s.json() },
);
