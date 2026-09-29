import fs from 'fs-extra';

try {
  fs.copySync('src/iac/templates', 'dist/iac/templates');
  console.log('✓ Successfully copied templates to dist/');
} catch (err) {
  console.error('Error copying templates:', err);
  process.exit(1);
}
