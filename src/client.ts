import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Account } from "./resources/account.js";
import { Alarms } from "./resources/alarms.js";
import { Blockstorage } from "./resources/blockstorage.js";
import { Blueprints } from "./resources/blueprints.js";
import { Buckets } from "./resources/buckets.js";
import { Bundles } from "./resources/bundles.js";
import { Certificates } from "./resources/certificates.js";
import { ContactMethods } from "./resources/contact-methods.js";
import { ContainerServices } from "./resources/container-services.js";
import { CostEstimateApi } from "./resources/cost-estimate-api.js";
import { Distributions } from "./resources/distributions.js";
import { Domains } from "./resources/domains.js";
import { Instances } from "./resources/instances.js";
import { Keypairs } from "./resources/keypairs.js";
import { LoadBalancers } from "./resources/load-balancers.js";
import { Operations } from "./resources/operations.js";
import { Regions } from "./resources/regions.js";
import { RelationalDatabases } from "./resources/relational-databases.js";
import { Setup } from "./resources/setup.js";
import { Snapshots } from "./resources/snapshots.js";
import { StaticIps } from "./resources/static-ips.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Lightsail. 14 operation(s).
 */
export class AmazonLightsailClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #account?: Account;
  #alarms?: Alarms;
  #blockstorage?: Blockstorage;
  #blueprints?: Blueprints;
  #buckets?: Buckets;
  #bundles?: Bundles;
  #certificates?: Certificates;
  #contactMethods?: ContactMethods;
  #containerServices?: ContainerServices;
  #costEstimateApi?: CostEstimateApi;
  #distributions?: Distributions;
  #domains?: Domains;
  #instances?: Instances;
  #keypairs?: Keypairs;
  #loadBalancers?: LoadBalancers;
  #operations?: Operations;
  #regions?: Regions;
  #relationalDatabases?: RelationalDatabases;
  #setup?: Setup;
  #snapshots?: Snapshots;
  #staticIps?: StaticIps;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_LIGHTSAIL_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonLightsailClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get account(): Account {
    return (this.#account ??= new Account(this.#rawClient, this.#servers, this.#auth));
  }

  get alarms(): Alarms {
    return (this.#alarms ??= new Alarms(this.#rawClient, this.#servers, this.#auth));
  }

  get blockstorage(): Blockstorage {
    return (this.#blockstorage ??= new Blockstorage(this.#rawClient, this.#servers, this.#auth));
  }

  get blueprints(): Blueprints {
    return (this.#blueprints ??= new Blueprints(this.#rawClient, this.#servers, this.#auth));
  }

  get buckets(): Buckets {
    return (this.#buckets ??= new Buckets(this.#rawClient, this.#servers, this.#auth));
  }

  get bundles(): Bundles {
    return (this.#bundles ??= new Bundles(this.#rawClient, this.#servers, this.#auth));
  }

  get certificates(): Certificates {
    return (this.#certificates ??= new Certificates(this.#rawClient, this.#servers, this.#auth));
  }

  get contactMethods(): ContactMethods {
    return (this.#contactMethods ??= new ContactMethods(this.#rawClient, this.#servers, this.#auth));
  }

  get containerServices(): ContainerServices {
    return (this.#containerServices ??= new ContainerServices(this.#rawClient, this.#servers, this.#auth));
  }

  get costEstimateApi(): CostEstimateApi {
    return (this.#costEstimateApi ??= new CostEstimateApi(this.#rawClient, this.#servers, this.#auth));
  }

  get distributions(): Distributions {
    return (this.#distributions ??= new Distributions(this.#rawClient, this.#servers, this.#auth));
  }

  get domains(): Domains {
    return (this.#domains ??= new Domains(this.#rawClient, this.#servers, this.#auth));
  }

  get instances(): Instances {
    return (this.#instances ??= new Instances(this.#rawClient, this.#servers, this.#auth));
  }

  get keypairs(): Keypairs {
    return (this.#keypairs ??= new Keypairs(this.#rawClient, this.#servers, this.#auth));
  }

  get loadBalancers(): LoadBalancers {
    return (this.#loadBalancers ??= new LoadBalancers(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get regions(): Regions {
    return (this.#regions ??= new Regions(this.#rawClient, this.#servers, this.#auth));
  }

  get relationalDatabases(): RelationalDatabases {
    return (this.#relationalDatabases ??= new RelationalDatabases(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get setup(): Setup {
    return (this.#setup ??= new Setup(this.#rawClient, this.#servers, this.#auth));
  }

  get snapshots(): Snapshots {
    return (this.#snapshots ??= new Snapshots(this.#rawClient, this.#servers, this.#auth));
  }

  get staticIps(): StaticIps {
    return (this.#staticIps ??= new StaticIps(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
