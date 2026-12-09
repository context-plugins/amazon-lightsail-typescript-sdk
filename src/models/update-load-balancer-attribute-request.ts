import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeNameSchema, type AttributeName } from "./attribute-name.js";

export type UpdateLoadBalancerAttributeRequest = {
  /** The name of the load balancer that you want to modify (my-load-balancer. */
  loadBalancerName: string;
  /** The name of the attribute you want to update. */
  attributeName: AttributeName;
  /**
   * The value that you want to specify for the attribute name. The following values are supported
   * depending on what you specify for the attributeName request parameter: If you specify
   * HealthCheckPath for the attributeName request parameter, then the attributeValue request
   * parameter must be the path to ping on the target (for example, /weather/us/wa/seattle). If you
   * specify SessionStickinessEnabled for the attributeName request parameter, then the
   * attributeValue request parameter must be true to activate session stickiness or false to
   * deactivate session stickiness. If you specify SessionStickiness_
   */
  attributeValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLoadBalancerAttributeRequestSchema: Schema<UpdateLoadBalancerAttributeRequest> =
  s.object<UpdateLoadBalancerAttributeRequest>(
    {
      loadBalancerName: s.string(),
      attributeName: attributeNameSchema,
      attributeValue: s.string(),
    },
    { additionalProperties: s.json() },
  );
