export interface ServiceField {
  id: string;
  label: string;
  type: "select" | "number" | "text";
  options?: string[];
  defaultValue?: string;
  unit?: string;
  min?: number;
  max?: number;
}

export interface CloudService {
  id: string;
  name: string;
  category: "Compute" | "Storage" | "Database" | "Networking" | "AI/ML" | "Serverless" | "Security" | "Analytics";
  description: string;
  icon: string;
  fields: ServiceField[];
}

export const services: CloudService[] = [
  {
    id: "ec2",
    name: "EC2",
    category: "Compute",
    description: "Resizable compute capacity in the cloud",
    icon: "Server",
    fields: [
      {
        id: "instanceType",
        label: "Instance Type",
        type: "select",
        options: ["t3.micro", "t3.small", "t3.medium", "t3.large", "t3.xlarge", "m5.large", "m5.xlarge", "m5.2xlarge", "c5.large", "c5.xlarge", "r5.large", "r5.xlarge"],
        defaultValue: "t3.medium",
      },
      {
        id: "os",
        label: "Operating System",
        type: "select",
        options: ["Linux", "Windows", "RHEL", "SUSE"],
        defaultValue: "Linux",
      },
      {
        id: "region",
        label: "Region",
        type: "select",
        options: ["us-east-1", "us-west-2", "eu-west-1", "ap-southeast-1", "ap-northeast-1"],
        defaultValue: "us-east-1",
      },
      {
        id: "hours",
        label: "Usage Hours/Month",
        type: "number",
        defaultValue: "730",
        unit: "hours",
        min: 1,
        max: 744,
      },
      {
        id: "storageGb",
        label: "Storage (EBS gp3)",
        type: "number",
        defaultValue: "30",
        unit: "GB",
        min: 1,
        max: 16384,
      },
    ],
  },
  {
    id: "s3",
    name: "S3",
    category: "Storage",
    description: "Scalable object storage with 99.999999999% durability",
    icon: "HardDrive",
    fields: [
      {
        id: "storageClass",
        label: "Storage Class",
        type: "select",
        options: ["Standard", "Standard-IA", "Glacier", "Glacier Deep Archive", "Intelligent-Tiering"],
        defaultValue: "Standard",
      },
      {
        id: "storageGb",
        label: "Storage Amount",
        type: "number",
        defaultValue: "100",
        unit: "GB",
        min: 1,
      },
      {
        id: "getRequests",
        label: "GET Requests",
        type: "number",
        defaultValue: "10000",
        unit: "requests/month",
        min: 0,
      },
      {
        id: "putRequests",
        label: "PUT/COPY/POST/LIST Requests",
        type: "number",
        defaultValue: "1000",
        unit: "requests/month",
        min: 0,
      },
      {
        id: "dataTransferGb",
        label: "Data Transfer Out",
        type: "number",
        defaultValue: "10",
        unit: "GB",
        min: 0,
      },
    ],
  },
  {
    id: "rds",
    name: "RDS",
    category: "Database",
    description: "Managed relational database service",
    icon: "Database",
    fields: [
      {
        id: "engine",
        label: "Database Engine",
        type: "select",
        options: ["MySQL", "PostgreSQL", "MariaDB", "Oracle", "SQL Server", "Aurora MySQL", "Aurora PostgreSQL"],
        defaultValue: "PostgreSQL",
      },
      {
        id: "instanceClass",
        label: "Instance Class",
        type: "select",
        options: ["db.t3.micro", "db.t3.small", "db.t3.medium", "db.m5.large", "db.m5.xlarge", "db.r5.large", "db.r5.xlarge"],
        defaultValue: "db.t3.medium",
      },
      {
        id: "deploymentType",
        label: "Deployment",
        type: "select",
        options: ["Single-AZ", "Multi-AZ"],
        defaultValue: "Single-AZ",
      },
      {
        id: "storageGb",
        label: "Storage",
        type: "number",
        defaultValue: "100",
        unit: "GB",
        min: 20,
        max: 65536,
      },
      {
        id: "hours",
        label: "Usage Hours/Month",
        type: "number",
        defaultValue: "730",
        unit: "hours",
        min: 1,
        max: 744,
      },
    ],
  },
  {
    id: "lambda",
    name: "Lambda",
    category: "Serverless",
    description: "Run code without provisioning servers",
    icon: "Zap",
    fields: [
      {
        id: "requests",
        label: "Number of Requests",
        type: "number",
        defaultValue: "1000000",
        unit: "requests/month",
        min: 0,
      },
      {
        id: "durationMs",
        label: "Average Duration",
        type: "number",
        defaultValue: "200",
        unit: "ms",
        min: 1,
        max: 900000,
      },
      {
        id: "memoryMb",
        label: "Memory",
        type: "select",
        options: ["128", "256", "512", "1024", "2048", "3008", "10240"],
        defaultValue: "512",
      },
      {
        id: "architecture",
        label: "Architecture",
        type: "select",
        options: ["x86_64", "arm64"],
        defaultValue: "x86_64",
      },
    ],
  },
  {
    id: "cloudfront",
    name: "CloudFront",
    category: "Networking",
    description: "Fast, secure CDN service",
    icon: "Globe",
    fields: [
      {
        id: "dataTransferGb",
        label: "Data Transfer to Internet",
        type: "number",
        defaultValue: "100",
        unit: "GB",
        min: 0,
      },
      {
        id: "httpRequests",
        label: "HTTP Requests",
        type: "number",
        defaultValue: "1000000",
        unit: "requests/month",
        min: 0,
      },
      {
        id: "httpsRequests",
        label: "HTTPS Requests",
        type: "number",
        defaultValue: "5000000",
        unit: "requests/month",
        min: 0,
      },
      {
        id: "region",
        label: "Primary Region",
        type: "select",
        options: ["US & Europe", "Asia Pacific", "South America"],
        defaultValue: "US & Europe",
      },
    ],
  },
  {
    id: "dynamodb",
    name: "DynamoDB",
    category: "Database",
    description: "Serverless NoSQL key-value and document database",
    icon: "DatabaseZap",
    fields: [
      {
        id: "mode",
        label: "Capacity Mode",
        type: "select",
        options: ["On-Demand", "Provisioned"],
        defaultValue: "On-Demand",
      },
      {
        id: "readUnits",
        label: "Read Capacity Units (RCU)",
        type: "number",
        defaultValue: "25",
        unit: "RCU",
        min: 0,
      },
      {
        id: "writeUnits",
        label: "Write Capacity Units (WCU)",
        type: "number",
        defaultValue: "25",
        unit: "WCU",
        min: 0,
      },
      {
        id: "storageGb",
        label: "Storage",
        type: "number",
        defaultValue: "10",
        unit: "GB",
        min: 0,
      },
    ],
  },
  {
    id: "elb",
    name: "Elastic Load Balancing",
    category: "Networking",
    description: "Distribute incoming application traffic",
    icon: "Network",
    fields: [
      {
        id: "lbType",
        label: "Load Balancer Type",
        type: "select",
        options: ["Application LB", "Network LB", "Gateway LB"],
        defaultValue: "Application LB",
      },
      {
        id: "hours",
        label: "Usage Hours/Month",
        type: "number",
        defaultValue: "730",
        unit: "hours",
        min: 0,
        max: 744,
      },
      {
        id: "dataProcessedGb",
        label: "Data Processed",
        type: "number",
        defaultValue: "50",
        unit: "GB",
        min: 0,
      },
    ],
  },
  {
    id: "elasticache",
    name: "ElastiCache",
    category: "Database",
    description: "In-memory caching service",
    icon: "Cpu",
    fields: [
      {
        id: "engine",
        label: "Engine",
        type: "select",
        options: ["Redis", "Memcached"],
        defaultValue: "Redis",
      },
      {
        id: "nodeType",
        label: "Node Type",
        type: "select",
        options: ["cache.t3.micro", "cache.t3.small", "cache.t3.medium", "cache.m5.large", "cache.r5.large"],
        defaultValue: "cache.t3.medium",
      },
      {
        id: "nodes",
        label: "Number of Nodes",
        type: "number",
        defaultValue: "1",
        unit: "nodes",
        min: 1,
        max: 500,
      },
      {
        id: "hours",
        label: "Usage Hours/Month",
        type: "number",
        defaultValue: "730",
        unit: "hours",
        min: 1,
        max: 744,
      },
    ],
  },
  {
    id: "sagemaker",
    name: "SageMaker",
    category: "AI/ML",
    description: "Build, train, and deploy machine learning models",
    icon: "Brain",
    fields: [
      {
        id: "instanceType",
        label: "Instance Type",
        type: "select",
        options: ["ml.t3.medium", "ml.m5.large", "ml.m5.xlarge", "ml.c5.xlarge", "ml.p3.2xlarge", "ml.g4dn.xlarge"],
        defaultValue: "ml.m5.large",
      },
      {
        id: "usage",
        label: "Usage",
        type: "select",
        options: ["Notebook", "Training", "Inference"],
        defaultValue: "Inference",
      },
      {
        id: "hours",
        label: "Usage Hours/Month",
        type: "number",
        defaultValue: "200",
        unit: "hours",
        min: 1,
        max: 744,
      },
    ],
  },
  {
    id: "vpc",
    name: "VPC NAT Gateway",
    category: "Networking",
    description: "Enable private subnet internet access",
    icon: "Shield",
    fields: [
      {
        id: "hours",
        label: "Usage Hours/Month",
        type: "number",
        defaultValue: "730",
        unit: "hours",
        min: 1,
        max: 744,
      },
      {
        id: "dataProcessedGb",
        label: "Data Processed",
        type: "number",
        defaultValue: "100",
        unit: "GB",
        min: 0,
      },
    ],
  },
  {
    id: "waf",
    name: "WAF",
    category: "Security",
    description: "Web Application Firewall protection",
    icon: "ShieldCheck",
    fields: [
      {
        id: "webAcls",
        label: "Number of Web ACLs",
        type: "number",
        defaultValue: "1",
        unit: "ACLs",
        min: 1,
      },
      {
        id: "rules",
        label: "Rules per Web ACL",
        type: "number",
        defaultValue: "5",
        unit: "rules",
        min: 0,
      },
      {
        id: "requests",
        label: "Web Requests",
        type: "number",
        defaultValue: "10000000",
        unit: "requests/month",
        min: 0,
      },
    ],
  },
  {
    id: "kinesis",
    name: "Kinesis Data Streams",
    category: "Analytics",
    description: "Real-time data streaming at scale",
    icon: "Activity",
    fields: [
      {
        id: "shards",
        label: "Number of Shards",
        type: "number",
        defaultValue: "2",
        unit: "shards",
        min: 1,
        max: 500,
      },
      {
        id: "hours",
        label: "Usage Hours/Month",
        type: "number",
        defaultValue: "730",
        unit: "hours",
        min: 1,
        max: 744,
      },
      {
        id: "extendedRetention",
        label: "Extended Retention (7 days)",
        type: "select",
        options: ["No", "Yes"],
        defaultValue: "No",
      },
    ],
  },
];

// Pricing data per service (USD/hour or per-unit rates)
const ec2Pricing: Record<string, Record<string, number>> = {
  "t3.micro": { Linux: 0.0104, Windows: 0.0136 },
  "t3.small": { Linux: 0.0208, Windows: 0.0272 },
  "t3.medium": { Linux: 0.0416, Windows: 0.0544 },
  "t3.large": { Linux: 0.0832, Windows: 0.1088 },
  "t3.xlarge": { Linux: 0.1664, Windows: 0.2176 },
  "m5.large": { Linux: 0.096, Windows: 0.188 },
  "m5.xlarge": { Linux: 0.192, Windows: 0.376 },
  "m5.2xlarge": { Linux: 0.384, Windows: 0.752 },
  "c5.large": { Linux: 0.085, Windows: 0.177 },
  "c5.xlarge": { Linux: 0.17, Windows: 0.354 },
  "r5.large": { Linux: 0.126, Windows: 0.222 },
  "r5.xlarge": { Linux: 0.252, Windows: 0.444 },
};

const rdsInstancePricing: Record<string, Record<string, number>> = {
  "db.t3.micro": { "Single-AZ": 0.017, "Multi-AZ": 0.034 },
  "db.t3.small": { "Single-AZ": 0.034, "Multi-AZ": 0.068 },
  "db.t3.medium": { "Single-AZ": 0.068, "Multi-AZ": 0.136 },
  "db.m5.large": { "Single-AZ": 0.171, "Multi-AZ": 0.342 },
  "db.m5.xlarge": { "Single-AZ": 0.342, "Multi-AZ": 0.684 },
  "db.r5.large": { "Single-AZ": 0.24, "Multi-AZ": 0.48 },
  "db.r5.xlarge": { "Single-AZ": 0.48, "Multi-AZ": 0.96 },
};

const elasticacheNodePricing: Record<string, number> = {
  "cache.t3.micro": 0.017,
  "cache.t3.small": 0.034,
  "cache.t3.medium": 0.068,
  "cache.m5.large": 0.156,
  "cache.r5.large": 0.207,
};

const sagemakerPricing: Record<string, Record<string, number>> = {
  "ml.t3.medium": { Notebook: 0.0464, Training: 0.0464, Inference: 0.056 },
  "ml.m5.large": { Notebook: 0.096, Training: 0.128, Inference: 0.128 },
  "ml.m5.xlarge": { Notebook: 0.192, Training: 0.256, Inference: 0.256 },
  "ml.c5.xlarge": { Notebook: 0.17, Training: 0.204, Inference: 0.204 },
  "ml.p3.2xlarge": { Notebook: 3.06, Training: 3.825, Inference: 3.825 },
  "ml.g4dn.xlarge": { Notebook: 0.736, Training: 0.736, Inference: 0.736 },
};

export function calculateServicePrice(
  serviceId: string,
  config: Record<string, string | number>
): { hourlyRate: number; monthlyRate: number; breakdown: { label: string; cost: number }[] } {
  const breakdown: { label: string; cost: number }[] = [];

  switch (serviceId) {
    case "ec2": {
      const instanceType = String(config.instanceType || "t3.medium");
      const os = String(config.os || "Linux");
      const hours = Number(config.hours || 730);
      const storageGb = Number(config.storageGb || 30);

      const instancePrice = ec2Pricing[instanceType]?.[os] ?? 0.0416;
      const instanceCost = instancePrice * hours;
      const ebsCostMonthly = storageGb * 0.08;
      const totalMonthly = instanceCost + ebsCostMonthly;
      const hourly = instancePrice;

      breakdown.push({ label: `Instance (${instanceType}, ${os})`, cost: instanceCost });
      breakdown.push({ label: `EBS Storage (${storageGb} GB gp3)`, cost: ebsCostMonthly });

      return { hourlyRate: hourly, monthlyRate: totalMonthly, breakdown };
    }

    case "s3": {
      const storageClass = String(config.storageClass || "Standard");
      const storageGb = Number(config.storageGb || 100);
      const getRequests = Number(config.getRequests || 10000);
      const putRequests = Number(config.putRequests || 1000);
      const dataTransferGb = Number(config.dataTransferGb || 10);

      const storagePrices: Record<string, number> = {
        "Standard": 0.023,
        "Standard-IA": 0.0125,
        "Glacier": 0.004,
        "Glacier Deep Archive": 0.00099,
        "Intelligent-Tiering": 0.023,
      };

      const storageCost = storageGb * (storagePrices[storageClass] ?? 0.023);
      const getCost = (getRequests / 1000) * 0.0004;
      const putCost = (putRequests / 1000) * 0.005;
      const dataTransferCost = Math.max(0, dataTransferGb - 1) * 0.09;
      const totalMonthly = storageCost + getCost + putCost + dataTransferCost;

      breakdown.push({ label: `Storage (${storageGb} GB ${storageClass})`, cost: storageCost });
      breakdown.push({ label: `GET Requests (${getRequests.toLocaleString()})`, cost: getCost });
      breakdown.push({ label: `PUT Requests (${putRequests.toLocaleString()})`, cost: putCost });
      breakdown.push({ label: `Data Transfer Out (${dataTransferGb} GB)`, cost: dataTransferCost });

      return { hourlyRate: totalMonthly / 730, monthlyRate: totalMonthly, breakdown };
    }

    case "rds": {
      const instanceClass = String(config.instanceClass || "db.t3.medium");
      const deploymentType = String(config.deploymentType || "Single-AZ");
      const storageGb = Number(config.storageGb || 100);
      const hours = Number(config.hours || 730);

      const instancePrice = rdsInstancePricing[instanceClass]?.[deploymentType] ?? 0.068;
      const instanceCost = instancePrice * hours;
      const storageCost = storageGb * 0.115;
      const totalMonthly = instanceCost + storageCost;

      breakdown.push({ label: `Instance (${instanceClass}, ${deploymentType})`, cost: instanceCost });
      breakdown.push({ label: `Storage (${storageGb} GB)`, cost: storageCost });

      return { hourlyRate: instancePrice, monthlyRate: totalMonthly, breakdown };
    }

    case "lambda": {
      const requests = Number(config.requests || 1000000);
      const durationMs = Number(config.durationMs || 200);
      const memoryMb = Number(config.memoryMb || 512);
      const architecture = String(config.architecture || "x86_64");

      const pricePerRequest = 0.0000002;
      const gbSeconds = (memoryMb / 1024) * (durationMs / 1000) * requests;
      const gbSecondPrice = architecture === "arm64" ? 0.0000133334 : 0.0000166667;
      const freeRequests = 1000000;
      const freeGbSeconds = 400000;

      const requestCost = Math.max(0, requests - freeRequests) * pricePerRequest;
      const computeCost = Math.max(0, gbSeconds - freeGbSeconds) * gbSecondPrice;
      const totalMonthly = requestCost + computeCost;

      breakdown.push({ label: `Requests (${requests.toLocaleString()})`, cost: requestCost });
      breakdown.push({ label: `Compute (${gbSeconds.toFixed(0)} GB-seconds)`, cost: computeCost });

      return { hourlyRate: totalMonthly / 730, monthlyRate: totalMonthly, breakdown };
    }

    case "cloudfront": {
      const dataTransferGb = Number(config.dataTransferGb || 100);
      const httpRequests = Number(config.httpRequests || 1000000);
      const httpsRequests = Number(config.httpsRequests || 5000000);
      const region = String(config.region || "US & Europe");

      const dataTransferPrices: Record<string, number> = {
        "US & Europe": 0.085,
        "Asia Pacific": 0.14,
        "South America": 0.16,
      };

      const dataPrice = dataTransferPrices[region] ?? 0.085;
      const dataTransferCost = dataTransferGb * dataPrice;
      const httpCost = (httpRequests / 10000) * 0.0075;
      const httpsCost = (httpsRequests / 10000) * 0.01;
      const totalMonthly = dataTransferCost + httpCost + httpsCost;

      breakdown.push({ label: `Data Transfer Out (${dataTransferGb} GB)`, cost: dataTransferCost });
      breakdown.push({ label: `HTTP Requests (${httpRequests.toLocaleString()})`, cost: httpCost });
      breakdown.push({ label: `HTTPS Requests (${httpsRequests.toLocaleString()})`, cost: httpsCost });

      return { hourlyRate: totalMonthly / 730, monthlyRate: totalMonthly, breakdown };
    }

    case "dynamodb": {
      const mode = String(config.mode || "On-Demand");
      const readUnits = Number(config.readUnits || 25);
      const writeUnits = Number(config.writeUnits || 25);
      const storageGb = Number(config.storageGb || 10);

      let readCost = 0;
      let writeCost = 0;

      if (mode === "On-Demand") {
        readCost = (readUnits / 1000000) * 0.25 * 730 * 3600;
        writeCost = (writeUnits / 1000000) * 1.25 * 730 * 3600;
      } else {
        readCost = readUnits * 0.00013 * 730;
        writeCost = writeUnits * 0.00065 * 730;
      }

      const storageCost = storageGb * 0.25;
      const totalMonthly = readCost + writeCost + storageCost;

      breakdown.push({ label: `Read Capacity (${readUnits} ${mode === "On-Demand" ? "RRU" : "RCU"})`, cost: readCost });
      breakdown.push({ label: `Write Capacity (${writeUnits} ${mode === "On-Demand" ? "WRU" : "WCU"})`, cost: writeCost });
      breakdown.push({ label: `Storage (${storageGb} GB)`, cost: storageCost });

      return { hourlyRate: totalMonthly / 730, monthlyRate: totalMonthly, breakdown };
    }

    case "elb": {
      const lbType = String(config.lbType || "Application LB");
      const hours = Number(config.hours || 730);
      const dataProcessedGb = Number(config.dataProcessedGb || 50);

      const lbPrices: Record<string, { hourly: number; lcu: number }> = {
        "Application LB": { hourly: 0.008, lcu: 0.008 },
        "Network LB": { hourly: 0.008, lcu: 0.006 },
        "Gateway LB": { hourly: 0.0078, lcu: 0.0035 },
      };

      const pricing = lbPrices[lbType] ?? lbPrices["Application LB"];
      const hourCost = pricing.hourly * hours;
      const lcuCost = dataProcessedGb * pricing.lcu * 10;
      const totalMonthly = hourCost + lcuCost;

      breakdown.push({ label: `${lbType} (${hours}h)`, cost: hourCost });
      breakdown.push({ label: `Data Processed (${dataProcessedGb} GB)`, cost: lcuCost });

      return { hourlyRate: pricing.hourly, monthlyRate: totalMonthly, breakdown };
    }

    case "elasticache": {
      const nodeType = String(config.nodeType || "cache.t3.medium");
      const nodes = Number(config.nodes || 1);
      const hours = Number(config.hours || 730);

      const nodePrice = elasticacheNodePricing[nodeType] ?? 0.068;
      const totalMonthly = nodePrice * nodes * hours;

      breakdown.push({ label: `${nodeType} x${nodes} nodes (${hours}h)`, cost: totalMonthly });

      return { hourlyRate: nodePrice * nodes, monthlyRate: totalMonthly, breakdown };
    }

    case "sagemaker": {
      const instanceType = String(config.instanceType || "ml.m5.large");
      const usage = String(config.usage || "Inference");
      const hours = Number(config.hours || 200);

      const instancePrice = sagemakerPricing[instanceType]?.[usage] ?? 0.128;
      const totalMonthly = instancePrice * hours;

      breakdown.push({ label: `${instanceType} (${usage}, ${hours}h)`, cost: totalMonthly });

      return { hourlyRate: instancePrice, monthlyRate: totalMonthly, breakdown };
    }

    case "vpc": {
      const hours = Number(config.hours || 730);
      const dataProcessedGb = Number(config.dataProcessedGb || 100);

      const hourCost = 0.045 * hours;
      const dataCost = dataProcessedGb * 0.045;
      const totalMonthly = hourCost + dataCost;

      breakdown.push({ label: `NAT Gateway Hours (${hours}h)`, cost: hourCost });
      breakdown.push({ label: `Data Processed (${dataProcessedGb} GB)`, cost: dataCost });

      return { hourlyRate: 0.045, monthlyRate: totalMonthly, breakdown };
    }

    case "waf": {
      const webAcls = Number(config.webAcls || 1);
      const rules = Number(config.rules || 5);
      const requests = Number(config.requests || 10000000);

      const aclCost = webAcls * 5;
      const ruleCost = rules * webAcls * 1;
      const requestCost = (requests / 1000000) * 0.6;
      const totalMonthly = aclCost + ruleCost + requestCost;

      breakdown.push({ label: `Web ACLs (${webAcls})`, cost: aclCost });
      breakdown.push({ label: `Rules (${rules} per ACL)`, cost: ruleCost });
      breakdown.push({ label: `Requests (${requests.toLocaleString()})`, cost: requestCost });

      return { hourlyRate: totalMonthly / 730, monthlyRate: totalMonthly, breakdown };
    }

    case "kinesis": {
      const shards = Number(config.shards || 2);
      const hours = Number(config.hours || 730);
      const extendedRetention = String(config.extendedRetention || "No");

      const shardCost = shards * 0.015 * hours;
      const retentionCost = extendedRetention === "Yes" ? shards * 0.02 * hours : 0;
      const totalMonthly = shardCost + retentionCost;

      breakdown.push({ label: `Shards (${shards} x ${hours}h)`, cost: shardCost });
      if (retentionCost > 0) {
        breakdown.push({ label: `Extended Retention`, cost: retentionCost });
      }

      return { hourlyRate: shards * 0.015, monthlyRate: totalMonthly, breakdown };
    }

    default:
      return { hourlyRate: 0, monthlyRate: 0, breakdown: [] };
  }
}
