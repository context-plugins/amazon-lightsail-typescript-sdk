import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Ports = {
  Http: "HTTP",
  Https: "HTTPS",
  Tcp: "TCP",
  Udp: "UDP",
} as const;
export type Ports = (typeof Ports)[keyof typeof Ports] | (string & {});

export const portsSchema: EnumSchema<Ports> = s.enumOf<Ports>(Ports);
