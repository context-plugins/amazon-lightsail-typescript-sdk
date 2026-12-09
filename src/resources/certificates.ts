import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailCertificatesApiSchema,
  type XAmzTargetAmazonLightsailCertificatesApi,
} from "../models/xamz-target-amazon-lightsail-certificates-api.js";
import {
  xAmzTargetAttachLoadBalancerTlsCertificateSchema,
  type XAmzTargetAttachLoadBalancerTlsCertificate,
} from "../models/xamz-target-attach-load-balancer-tls-certificate.js";
import {
  xAmzTargetCreateCertificateSchema,
  type XAmzTargetCreateCertificate,
} from "../models/xamz-target-create-certificate.js";
import {
  xAmzTargetCreateLoadBalancerTlsCertificateSchema,
  type XAmzTargetCreateLoadBalancerTlsCertificate,
} from "../models/xamz-target-create-load-balancer-tls-certificate.js";
import {
  xAmzTargetDeleteCertificateSchema,
  type XAmzTargetDeleteCertificate,
} from "../models/xamz-target-delete-certificate.js";
import {
  xAmzTargetDeleteLoadBalancerTlsCertificateSchema,
  type XAmzTargetDeleteLoadBalancerTlsCertificate,
} from "../models/xamz-target-delete-load-balancer-tls-certificate.js";
import {
  xAmzTargetDetachCertificateFromDistributionSchema,
  type XAmzTargetDetachCertificateFromDistribution,
} from "../models/xamz-target-detach-certificate-from-distribution.js";
import {
  xAmzTargetGetCertificatesSchema,
  type XAmzTargetGetCertificates,
} from "../models/xamz-target-get-certificates.js";
import {
  xAmzTargetGetLoadBalancerTlsCertificatesSchema,
  type XAmzTargetGetLoadBalancerTlsCertificates,
} from "../models/xamz-target-get-load-balancer-tls-certificates.js";
import type { Servers } from "../servers.js";

export class Certificates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Certificate To Distribution
   *
   * @remarks
   * Attaches an SSL/TLS certificate to your Amazon Lightsail content delivery network (CDN)
   * distribution. After the certificate is attached, your distribution accepts HTTPS traffic for
   * all of the domains that are associated with the certificate. Use the CreateCertificate action
   * to create a certificate that you can attach to your distribution. Only certificates created in
   * the us-east-1 Amazon Web Services Region can be attached to Lightsail distributions. Lightsail
   * distributions are global resources that can reference an origin in any Amazon Web Services
   * Region, and distribute its content globally. However, all distributions are located in the
   * us-east-1 Region.
   *
   * @returns Success
   *
   * @throws {@link Certificates.AttachCertificateToDistributionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachCertificateToDistribution(
    request: Certificates.AttachCertificateToDistributionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.AttachCertificateToDistributionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AttachCertificateToDistribution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailCertificatesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Certificates.AttachCertificateToDistributionError,
      },
      options,
    );
  }

  /**
   * Attach Load Balancer Tls Certificate
   *
   * @remarks
   * Attaches a Transport Layer Security (TLS) certificate to your load balancer. TLS is just an
   * updated, more secure version of Secure Socket Layer (SSL). Once you create and validate your
   * certificate, you can attach it to your load balancer. You can also use this API to rotate the
   * certificates on your account. Use the AttachLoadBalancerTlsCertificate action with the
   * non-attached certificate, and it will replace the existing one and become the attached
   * certificate. The AttachLoadBalancerTlsCertificate operation supports tag-based access control
   * via resource tags applied to the resource identified by load balancer name. For more
   * information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Certificates.AttachLoadBalancerTlsCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachLoadBalancerTlsCertificate(
    request: Certificates.AttachLoadBalancerTlsCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.AttachLoadBalancerTlsCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AttachLoadBalancerTlsCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAttachLoadBalancerTlsCertificateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Certificates.AttachLoadBalancerTlsCertificateError,
      },
      options,
    );
  }

  /**
   * Create Certificate
   *
   * @remarks
   * Creates an SSL/TLS certificate for an Amazon Lightsail content delivery network (CDN)
   * distribution and a container service. After the certificate is valid, use the
   * AttachCertificateToDistribution action to use the certificate and its domains with your
   * distribution. Or use the UpdateContainerService action to use the certificate and its domains
   * with your container service. Only certificates created in the us-east-1 Amazon Web Services
   * Region can be attached to Lightsail distributions. Lightsail distributions are global resources
   * that can reference an origin in any Amazon Web Services Region, and distribute its content
   * globally. However, all distributions are located in the us-east-1 Region.
   *
   * @returns Success
   *
   * @throws {@link Certificates.CreateCertificateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCertificate(
    request: Certificates.CreateCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.CreateCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateCertificateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Certificates.CreateCertificateError,
      },
      options,
    );
  }

  /**
   * Create Load Balancer Tls Certificate
   *
   * @remarks
   * Creates an SSL/TLS certificate for an Amazon Lightsail load balancer. TLS is just an updated,
   * more secure version of Secure Socket Layer (SSL). The CreateLoadBalancerTlsCertificate
   * operation supports tag-based access control via resource tags applied to the resource
   * identified by load balancer name. For more information, see the Amazon Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Certificates.CreateLoadBalancerTlsCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLoadBalancerTlsCertificate(
    request: Certificates.CreateLoadBalancerTlsCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.CreateLoadBalancerTlsCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLoadBalancerTlsCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateLoadBalancerTlsCertificateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Certificates.CreateLoadBalancerTlsCertificateError,
      },
      options,
    );
  }

  /**
   * Delete Certificate
   *
   * @remarks
   * Deletes an SSL/TLS certificate for your Amazon Lightsail content delivery network (CDN)
   * distribution. Certificates that are currently attached to a distribution cannot be deleted. Use
   * the DetachCertificateFromDistribution action to detach a certificate from a distribution.
   *
   * @returns Success
   *
   * @throws {@link Certificates.DeleteCertificateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCertificate(
    request: Certificates.DeleteCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.DeleteCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteCertificateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Certificates.DeleteCertificateError,
      },
      options,
    );
  }

  /**
   * Delete Load Balancer Tls Certificate
   *
   * @remarks
   * Deletes an SSL/TLS certificate associated with a Lightsail load balancer. The
   * DeleteLoadBalancerTlsCertificate operation supports tag-based access control via resource tags
   * applied to the resource identified by load balancer name. For more information, see the Amazon
   * Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Certificates.DeleteLoadBalancerTlsCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLoadBalancerTlsCertificate(
    request: Certificates.DeleteLoadBalancerTlsCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.DeleteLoadBalancerTlsCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLoadBalancerTlsCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteLoadBalancerTlsCertificateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Certificates.DeleteLoadBalancerTlsCertificateError,
      },
      options,
    );
  }

  /**
   * Detach Certificate From Distribution
   *
   * @remarks
   * Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN)
   * distribution. After the certificate is detached, your distribution stops accepting traffic for
   * all of the domains that are associated with the certificate.
   *
   * @returns Success
   *
   * @throws {@link Certificates.DetachCertificateFromDistributionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachCertificateFromDistribution(
    request: Certificates.DetachCertificateFromDistributionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.DetachCertificateFromDistributionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetachCertificateFromDistribution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDetachCertificateFromDistributionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Certificates.DetachCertificateFromDistributionError,
      },
      options,
    );
  }

  /**
   * Get Certificates
   *
   * @remarks
   * Returns information about one or more Amazon Lightsail SSL/TLS certificates. To get a summary
   * of a certificate, omit includeCertificateDetails from your request. The response will include
   * only the certificate Amazon Resource Name (ARN), certificate name, domain name, and tags.
   *
   * @returns Success
   *
   * @throws {@link Certificates.GetCertificatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCertificates(
    request: Certificates.GetCertificatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.GetCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetCertificatesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Certificates.GetCertificatesError,
      },
      options,
    );
  }

  /**
   * Get Load Balancer Tls Certificates
   *
   * @remarks
   * Returns information about the TLS certificates that are associated with the specified Lightsail
   * load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL). You
   * can have a maximum of 2 certificates associated with a Lightsail load balancer. One is active
   * and the other is inactive.
   *
   * @returns Success
   *
   * @throws {@link Certificates.GetLoadBalancerTlsCertificatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLoadBalancerTlsCertificates(
    request: Certificates.GetLoadBalancerTlsCertificatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.GetLoadBalancerTlsCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLoadBalancerTlsCertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetLoadBalancerTlsCertificatesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Certificates.GetLoadBalancerTlsCertificatesError,
      },
      options,
    );
  }
}

export namespace Certificates {
  export type AttachCertificateToDistributionRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailCertificatesApi;
  };

  export class AttachCertificateToDistributionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachCertificateToDistributionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type AttachLoadBalancerTlsCertificateRequestParams = {
    xAmzTarget: XAmzTargetAttachLoadBalancerTlsCertificate;
  };

  export class AttachLoadBalancerTlsCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachLoadBalancerTlsCertificateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateCertificateRequestParams = {
    xAmzTarget: XAmzTargetCreateCertificate;
  };

  export class CreateCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCertificateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateLoadBalancerTlsCertificateRequestParams = {
    xAmzTarget: XAmzTargetCreateLoadBalancerTlsCertificate;
  };

  export class CreateLoadBalancerTlsCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLoadBalancerTlsCertificateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCertificateRequestParams = {
    xAmzTarget: XAmzTargetDeleteCertificate;
  };

  export class DeleteCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCertificateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLoadBalancerTlsCertificateRequestParams = {
    xAmzTarget: XAmzTargetDeleteLoadBalancerTlsCertificate;
  };

  export class DeleteLoadBalancerTlsCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLoadBalancerTlsCertificateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DetachCertificateFromDistributionRequestParams = {
    xAmzTarget: XAmzTargetDetachCertificateFromDistribution;
  };

  export class DetachCertificateFromDistributionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachCertificateFromDistributionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetCertificatesRequestParams = {
    xAmzTarget: XAmzTargetGetCertificates;
  };

  export class GetCertificatesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCertificatesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetLoadBalancerTlsCertificatesRequestParams = {
    xAmzTarget: XAmzTargetGetLoadBalancerTlsCertificates;
  };

  export class GetLoadBalancerTlsCertificatesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLoadBalancerTlsCertificatesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
