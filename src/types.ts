export interface TopologyResult {
  framework: 'express' | 'nextjs' | 'nestjs' | 'fastify' | 'koa' | 'hono' | 'unknown';
  orm: 'prisma' | 'drizzle' | 'kysely' | 'typeorm' | 'sequelize' | 'mongoose' | 'none';
  database: 'postgres' | 'mysql' | 'mongodb' | 'sqlite' | 'unknown';
  confidenceScore: number;
  hasServerRuntime: boolean;
}

export type SizingApproach = 'resource-based' | 'traffic-based';

export interface ExplicitResourceSpec {
  type: 'compute' | 'database';
  sku: string;
}

export interface WorkloadModel {
  topology: TopologyResult;
  isTopologyOverridden: boolean;
  sizingApproach: SizingApproach;
  monthlyActiveUsers: number;
  trafficPattern: 'steady' | 'spikey';
  deploymentRegion: string;
  cloudProvider: 'aws' | 'gcp' | 'azure';
  explicitResources?: ExplicitResourceSpec[];
}
