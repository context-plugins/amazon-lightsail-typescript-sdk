import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailContactMethodsApiSchema,
  type XAmzTargetAmazonLightsailContactMethodsApi,
} from "../models/xamz-target-amazon-lightsail-contact-methods-api.js";
import {
  xAmzTargetDeleteContactMethodSchema,
  type XAmzTargetDeleteContactMethod,
} from "../models/xamz-target-delete-contact-method.js";
import {
  xAmzTargetGetContactMethodsSchema,
  type XAmzTargetGetContactMethods,
} from "../models/xamz-target-get-contact-methods.js";
import {
  xAmzTargetSendContactMethodVerificationSchema,
  type XAmzTargetSendContactMethodVerification,
} from "../models/xamz-target-send-contact-method-verification.js";
import type { Servers } from "../servers.js";

export class ContactMethods {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Contact Method
   *
   * @remarks
   * Creates an email or SMS text message contact method. A contact method is used to send you
   * notifications about your Amazon Lightsail resources. You can add one email address and one
   * mobile phone number contact method in each Amazon Web Services Region. However, SMS text
   * messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be
   * sent to some countries/regions. For more information, see Notifications in Amazon Lightsail.
   * The create contact method operation supports tag-based access control via request tags. For
   * more information, see the Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link ContactMethods.CreateContactMethodError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createContactMethod(
    request: ContactMethods.CreateContactMethodRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContactMethods.CreateContactMethodError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateContactMethod"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailContactMethodsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContactMethods.CreateContactMethodError,
      },
      options,
    );
  }

  /**
   * Delete Contact Method
   *
   * @remarks
   * Deletes a contact method. A contact method is used to send you notifications about your Amazon
   * Lightsail resources. You can add one email address and one mobile phone number contact method
   * in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon
   * Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more
   * information, see Notifications in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link ContactMethods.DeleteContactMethodError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteContactMethod(
    request: ContactMethods.DeleteContactMethodRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContactMethods.DeleteContactMethodError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteContactMethod"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteContactMethodSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContactMethods.DeleteContactMethodError,
      },
      options,
    );
  }

  /**
   * Get Contact Methods
   *
   * @remarks
   * Returns information about the configured contact methods. Specify a protocol in your request to
   * return information about a specific contact method. A contact method is used to send you
   * notifications about your Amazon Lightsail resources. You can add one email address and one
   * mobile phone number contact method in each Amazon Web Services Region. However, SMS text
   * messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be
   * sent to some countries/regions. For more information, see Notifications in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link ContactMethods.GetContactMethodsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContactMethods(
    request: ContactMethods.GetContactMethodsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContactMethods.GetContactMethodsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetContactMethods"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetContactMethodsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContactMethods.GetContactMethodsError,
      },
      options,
    );
  }

  /**
   * Send Contact Method Verification
   *
   * @remarks
   * Sends a verification request to an email contact method to ensure it's owned by the requester.
   * SMS contact methods don't need to be verified. A contact method is used to send you
   * notifications about your Amazon Lightsail resources. You can add one email address and one
   * mobile phone number contact method in each Amazon Web Services Region. However, SMS text
   * messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be
   * sent to some countries/regions. For more information, see Notifications in Amazon Lightsail. A
   * verification request is sent to the contact method when you initially create it. Use this
   * action to send another verification request if a previous verification request was deleted, or
   * has expired. Notifications are not sent to an email contact method until after it is verified,
   * and confirmed as valid.
   *
   * @returns Success
   *
   * @throws {@link ContactMethods.SendContactMethodVerificationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  sendContactMethodVerification(
    request: ContactMethods.SendContactMethodVerificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContactMethods.SendContactMethodVerificationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SendContactMethodVerification"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSendContactMethodVerificationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContactMethods.SendContactMethodVerificationError,
      },
      options,
    );
  }
}

export namespace ContactMethods {
  export type CreateContactMethodRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailContactMethodsApi;
  };

  export class CreateContactMethodError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactMethodError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteContactMethodRequestParams = {
    xAmzTarget: XAmzTargetDeleteContactMethod;
  };

  export class DeleteContactMethodError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactMethodError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetContactMethodsRequestParams = {
    xAmzTarget: XAmzTargetGetContactMethods;
  };

  export class GetContactMethodsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactMethodsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type SendContactMethodVerificationRequestParams = {
    xAmzTarget: XAmzTargetSendContactMethodVerification;
  };

  export class SendContactMethodVerificationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendContactMethodVerificationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
