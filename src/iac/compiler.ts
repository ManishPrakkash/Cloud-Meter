import ejs from 'ejs';
import fs from 'fs-extra';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { UsageError } from '../errors.js';
import { KNOWN_REGIONS } from '../core/validate.js';
import type { WorkloadModel } from '../types.js';
import { determineAWSTopology } from '../pricing/aws-sizer.js';

export interface CompilerContext {
  region: string;
  app_port?: number;
  fargate_cpu?: string;
  fargate_memory?: string;
  db_port?: number;
  db_engine?: 'postgres' | 'mysql' | 'docdb';
  db_instance_class?: string;
}

/** Every file this compiler can emit. Only these are ever overwritten or removed in the output dir. */
const GENERATED_TEMPLATES = [
  'provider.tf.ejs',
  'network.tf.ejs',
  'security.tf.ejs',
  'outputs.tf.ejs',
  'compute-fargate.tf.ejs',
  'db-rds.tf.ejs',
  'db-docdb.tf.ejs',
];

export class IaCCompiler {
  private templatesDir: string;

  constructor(templatesDir: string) {
    this.templatesDir = templatesDir;
  }

  /** Renders straight into outDir (used by tests and by compileTo). */
  async compile(workload: WorkloadModel, outDir: string): Promise<string[]> {
    const context = this.buildContext(workload);

    const templatesToCompile = ['provider.tf.ejs', 'network.tf.ejs', 'security.tf.ejs', 'outputs.tf.ejs'];

    if (context.fargate_cpu) {
      templatesToCompile.push('compute-fargate.tf.ejs');
    }

    if (context.db_engine === 'docdb') {
      templatesToCompile.push('db-docdb.tf.ejs');
    } else if (context.db_engine) {
      templatesToCompile.push('db-rds.tf.ejs');
    }

    await fs.ensureDir(outDir);

    const written: string[] = [];
    for (const template of templatesToCompile) {
      const templatePath = path.join(this.templatesDir, 'aws', template);
      const outName = template.replace('.ejs', '');

      const templateStr = await fs.readFile(templatePath, 'utf-8');
      const compiled = ejs.render(templateStr, context);

      await fs.writeFile(path.join(outDir, outName), compiled, 'utf-8');
      written.push(outName);
    }
    return written;
  }

  /**
   * Renders into a temporary sibling directory first, and only publishes into outDir once every
   * template rendered successfully. A failure never leaves a half-written output. Files in outDir
   * that this tool does not own (terraform state, .terraform/, user edits to other files) are untouched.
   */
  async compileTo(workload: WorkloadModel, outDir: string): Promise<string[]> {
    const tmpDir = `${outDir}.tmp-${randomBytes(4).toString('hex')}`;

    try {
      const written = await this.compile(workload, tmpDir);

      await fs.ensureDir(outDir);

      // Remove previously generated files that the new plan no longer produces (e.g. db-rds.tf after
      // switching to DocumentDB), so stale resources do not linger in the working directory.
      for (const template of GENERATED_TEMPLATES) {
        const name = template.replace('.ejs', '');
        if (!written.includes(name)) {
          await fs.remove(path.join(outDir, name));
        }
      }

      for (const name of written) {
        await fs.move(path.join(tmpDir, name), path.join(outDir, name), { overwrite: true });
      }
      return written;
    } finally {
      await fs.remove(tmpDir);
    }
  }

  private buildContext(workload: WorkloadModel): CompilerContext {
    if (!KNOWN_REGIONS.has(workload.deploymentRegion)) {
      throw new UsageError(
        `Refusing to generate Terraform for unknown region "${workload.deploymentRegion}".`,
        'Re-run `cloud-meter estimate` with a valid AWS region.'
      );
    }

    const resources = determineAWSTopology(workload);
    if (resources.length === 0) {
      throw new UsageError(
        'Nothing to generate: this workload has no compute or database component.',
        'Re-run `cloud-meter estimate` with a detected or explicit stack.'
      );
    }

    const context: CompilerContext = {
      region: workload.deploymentRegion,
    };

    const compute = resources.find((r) => r.type === 'compute');
    if (compute) {
      context.app_port = 3000;
      if (compute.sku === 'fargate-micro') {
        context.fargate_cpu = '256'; // 0.25 vCPU in ECS units
        context.fargate_memory = '512';
      } else {
        context.fargate_cpu = '1024'; // 1 vCPU
        context.fargate_memory = '2048';
      }
    }

    const database = resources.find((r) => r.type === 'database');
    if (database) {
      // The engine follows the SKU that was priced, so the estimate and the Terraform always agree.
      if (database.sku.startsWith('docdb')) {
        context.db_port = 27017;
        context.db_engine = 'docdb';
      } else if (workload.topology.database === 'mysql') {
        context.db_port = 3306;
        context.db_engine = 'mysql';
      } else {
        context.db_port = 5432;
        context.db_engine = 'postgres';
      }

      context.db_instance_class = database.sku.includes('micro') ? 'db.t4g.micro' : 'db.t4g.medium';
    }

    return context;
  }
}
