import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type AttachLoadBalancerTlsCertificateResult = {
  /**
   * An array of objects that describe the result of the action, such as the status of the request,
   * the timestamp of the request, and the resources affected by the request. These SSL/TLS
   * certificates are only usable by Lightsail load balancers. You can't get the certificate and use
   * it for another purpose.
   */
  operations?: Operation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachLoadBalancerTlsCertificateResultSchema: Schema<AttachLoadBalancerTlsCertificateResult> =
  s.object<AttachLoadBalancerTlsCertificateResult>(
    {
      operations: s.optional(s.array(s.lazy(() => operationSchema))),
    },
    { additionalProperties: s.json() },
  );
