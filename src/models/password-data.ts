import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PasswordData = {
  /**
   * The encrypted password. Ciphertext will be an empty string if access to your new instance is
   * not ready yet. When you create an instance, it can take up to 15 minutes for the instance to be
   * ready. If you use the default key pair (LightsailDefaultKeyPair), the decrypted password will
   * be available in the password field. If you are using a custom key pair, you need to use your
   * own means of decryption. If you change the Administrator password on the instance, Lightsail
   * will continue to return the original ciphertext value. When accessing the instance using RDP,
   * you need to manually enter the Admini
   */
  ciphertext?: string;
  /**
   * The name of the key pair that you used when creating your instance. If no key pair name was
   * specified when creating the instance, Lightsail uses the default key pair
   * (LightsailDefaultKeyPair). If you are using a custom key pair, you need to use your own means
   * of decrypting your password using the ciphertext. Lightsail creates the ciphertext by
   * encrypting your password with the public key part of this key pair.
   */
  keyPairName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const passwordDataSchema: Schema<PasswordData> = s.object<PasswordData>(
  {
    ciphertext: s.optional(s.string()),
    keyPairName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
