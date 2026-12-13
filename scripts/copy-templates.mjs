import fs from 'fs-extra';
import path from 'node:path';

try {
  fs.copySync('src/iac/templates', 'dist/iac/templates');
  console.log('✓ Successfully copied templates to dist/');

  const snapshotSrc = path.join('src', 'pricing', 'v2', 'snapshot-data.json.gz');
  if (fs.existsSync(snapshotSrc)) {
    fs.copySync(snapshotSrc, path.join('dist', 'pricing', 'v2', 'snapshot-data.json.gz'));
    console.log('✓ Successfully copied pricing snapshot to dist/');
  }
} catch (err) {
  console.error('Error copying build assets:', err);
  process.exit(1);
}
