import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HostKeyAttributes = {
  /**
   * The SSH host key algorithm or the RDP certificate format. For SSH host keys, the algorithm may
   * be ssh-rsa, ecdsa-sha2-nistp256, ssh-ed25519, etc. For RDP certificates, the algorithm is
   * always x509-cert.
   */
  algorithm?: string;
  /** The public SSH host key or the RDP certificate. */
  publicKey?: string;
  /** The time that the SSH host key or RDP certificate was recorded by Lightsail. */
  witnessedAt?: Date;
  /**
   * The SHA-1 fingerprint of the returned SSH host key or RDP certificate. Example of an SHA-1 SSH
   * fingerprint: SHA1:1CHH6FaAaXjtFOsR/t83vf91SR0 Example of an SHA-1 RDP fingerprint:
   * af:34:51:fe:09:f0:e0:da:b8:4e:56:ca:60:c2:10:ff:38:06:db:45
   */
  fingerprintSha1?: string;
  /**
   * The SHA-256 fingerprint of the returned SSH host key or RDP certificate. Example of an SHA-256
   * SSH fingerprint: SHA256:KTsMnRBh1IhD17HpdfsbzeGA4jOijm5tyXsMjKVbB8o Example of an SHA-256 RDP
   * fingerprint:
   * 03:9b:36:9f:4b:de:4e:61:70:fc:7c:c9:78:e7:d2:1a:1c:25:a8:0c:91:f6:7c:e4:d6:a0:85:c8:b4:53:99:68
   */
  fingerprintSha256?: string;
  /**
   * The returned RDP certificate is valid after this point in time. This value is listed only for
   * RDP certificates.
   */
  notValidBefore?: Date;
  /**
   * The returned RDP certificate is not valid after this point in time. This value is listed only
   * for RDP certificates.
   */
  notValidAfter?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostKeyAttributesSchema: Schema<HostKeyAttributes> = s.object<HostKeyAttributes>(
  {
    algorithm: s.optional(s.string()),
    publicKey: s.optional(s.string()),
    witnessedAt: s.optional(s.dateTime()),
    fingerprintSha1: s.optional(s.string()),
    fingerprintSha256: s.optional(s.string()),
    notValidBefore: s.optional(s.dateTime()),
    notValidAfter: s.optional(s.dateTime()),
    _keysMap: {
      fingerprintSha1: "fingerprintSHA1",
      fingerprintSha256: "fingerprintSHA256",
    },
  },
  { additionalProperties: s.json() },
);
