import { defineConfig } from 'eslint/config';
import { nodeConfig } from '@n8n/eslint-config/node';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default defineConfig(nodeConfig, {
	rules: {
		'unicorn/filename-case': ['error', { case: 'kebabCase' }],
		complexity: 'error',
		'@typescript-eslint/require-await': 'warn',
		'@typescript-eslint/naming-convention': 'warn',
	},
});
