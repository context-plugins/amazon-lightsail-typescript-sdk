import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolCreateContactMethodRequestSchema,
  type ProtocolCreateContactMethodRequest,
} from "./protocol-create-contact-method-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateContactMethodRequest = {
  /**
   * The protocol of the contact method, such as Email or SMS (text messaging). The SMS protocol is
   * supported only in the following Amazon Web Services Regions. US East (N. Virginia) (us-east-1)
   * US West (Oregon) (us-west-2) Europe (Ireland) (eu-west-1) Asia Pacific (Tokyo) (ap-northeast-1)
   * Asia Pacific (Singapore) (ap-southeast-1) Asia Pacific (Sydney) (ap-southeast-2) For a list of
   * countries/regions where SMS text messages can be sent, and the latest Amazon Web Services
   * Regions where SMS text messaging is supported, see Supported Regions and Countries in the
   * Amazon SNS Developer Guide. For more in
   */
  protocol: ProtocolCreateContactMethodRequest;
  /**
   * The destination of the contact method, such as an email address or a mobile phone number. Use
   * the E.164 format when specifying a mobile phone number. E.164 is a standard for the phone
   * number structure used for international telecommunication. Phone numbers that follow this
   * format can have a maximum of 15 digits, and they are prefixed with the plus character (+) and
   * the country code. For example, a U.S. phone number in E.164 format would be specified as
   * +1XXX5550100. For more information, see E.164 on Wikipedia.
   */
  contactEndpoint: string;
  /**
   * The tag keys and optional values to add to the contact method during create. Use the
   * TagResource action to tag a resource after it's created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactMethodRequestSchema: Schema<CreateContactMethodRequest> =
  s.object<CreateContactMethodRequest>(
    {
      protocol: protocolCreateContactMethodRequestSchema,
      contactEndpoint: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
