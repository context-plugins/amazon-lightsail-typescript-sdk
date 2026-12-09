import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonOperatorSchema, type ComparisonOperator } from "./comparison-operator.js";
import { contactProtocolSchema, type ContactProtocol } from "./contact-protocol.js";
import { metricNameSchema, type MetricName } from "./metric-name.js";
import { monitoredResourceInfoSchema, type MonitoredResourceInfo } from "./monitored-resource-info.js";
import { notificationTriggerSchema, type NotificationTrigger } from "./notification-trigger.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeAmazonLightsailAlarmsApiSchema,
  type ResourceTypeAmazonLightsailAlarmsApi,
} from "./resource-type-amazon-lightsail-alarms-api.js";
import {
  stateAmazonLightsailAlarmsApiSchema,
  type StateAmazonLightsailAlarmsApi,
} from "./state-amazon-lightsail-alarms-api.js";
import { statisticSchema, type Statistic } from "./statistic.js";
import { tagSchema, type Tag } from "./tag.js";
import { treatMissingDataSchema, type TreatMissingData } from "./treat-missing-data.js";
import { unitSchema, type Unit } from "./unit.js";

export type Alarm = {
  /** The name of the alarm. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the alarm. */
  arn?: string;
  /** The timestamp when the alarm was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type of the alarm. */
  resourceType?: ResourceTypeAmazonLightsailAlarmsApi;
  /**
   * The support code. Include this code in your email to support when you have questions about your
   * Lightsail alarm. This code enables our support team to look up your Lightsail information more
   * easily.
   */
  supportCode?: string;
  monitoredResourceInfo?: MonitoredResourceInfo;
  /** The arithmetic operation used when comparing the specified statistic and threshold. */
  comparisonOperator?: ComparisonOperator;
  /** The number of periods over which data is compared to the specified threshold. */
  evaluationPeriods?: number;
  /** The period, in seconds, over which the statistic is applied. */
  period?: number;
  /** The value against which the specified statistic is compared. */
  threshold?: number;
  /**
   * The number of data points that must not within the specified threshold to trigger the alarm.
   */
  datapointsToAlarm?: number;
  /**
   * Specifies how the alarm handles missing data points. An alarm can treat missing data in the
   * following ways: breaching - Assume the missing data is not within the threshold. Missing data
   * counts towards the number of times the metric is not within the threshold. notBreaching -
   * Assume the missing data is within the threshold. Missing data does not count towards the number
   * of times the metric is not within the threshold. ignore - Ignore the missing data. Maintains
   * the current alarm state. missing - Missing data is treated as missing.
   */
  treatMissingData?: TreatMissingData;
  /**
   * The statistic for the metric associated with the alarm. The following statistics are available:
   * Minimum - The lowest value observed during the specified period. Use this value to determine
   * low volumes of activity for your application. Maximum - The highest value observed during the
   * specified period. Use this value to determine high volumes of activity for your application.
   * Sum - All values submitted for the matching metric added together. You can use this statistic
   * to determine the total volume of a metric. Average - The value of Sum / SampleCount during the
   * specified period. By comparing this
   */
  statistic?: Statistic;
  /** The name of the metric associated with the alarm. */
  metricName?: MetricName;
  /**
   * The current state of the alarm. An alarm has the following possible states: ALARM - The metric
   * is outside of the defined threshold. INSUFFICIENT_DATA - The alarm has just started, the metric
   * is not available, or not enough data is available for the metric to determine the alarm state.
   * OK - The metric is within the defined threshold.
   */
  state?: StateAmazonLightsailAlarmsApi;
  /** The unit of the metric associated with the alarm. */
  unit?: Unit;
  /** The contact protocols for the alarm, such as Email, SMS (text messaging), or both. */
  contactProtocols?: ContactProtocol[];
  /** The alarm states that trigger a notification. */
  notificationTriggers?: NotificationTrigger[];
  /** Indicates whether the alarm is enabled. */
  notificationEnabled?: boolean;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alarmSchema: Schema<Alarm> = s.object<Alarm>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeAmazonLightsailAlarmsApiSchema)),
    supportCode: s.optional(s.string()),
    monitoredResourceInfo: s.optional(s.lazy(() => monitoredResourceInfoSchema)),
    comparisonOperator: s.optional(s.lazy(() => comparisonOperatorSchema)),
    evaluationPeriods: s.optional(s.int()),
    period: s.optional(s.int()),
    threshold: s.optional(s.float64()),
    datapointsToAlarm: s.optional(s.int()),
    treatMissingData: s.optional(s.lazy(() => treatMissingDataSchema)),
    statistic: s.optional(s.lazy(() => statisticSchema)),
    metricName: s.optional(s.lazy(() => metricNameSchema)),
    state: s.optional(s.lazy(() => stateAmazonLightsailAlarmsApiSchema)),
    unit: s.optional(s.lazy(() => unitSchema)),
    contactProtocols: s.optional(s.array(s.lazy(() => contactProtocolSchema))),
    notificationTriggers: s.optional(s.array(s.lazy(() => notificationTriggerSchema))),
    notificationEnabled: s.optional(s.boolean()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
