import { defineConfig } from 'eslint/config';
import { baseConfig } from '@n8n/eslint-config/base';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default defineConfig(baseConfig, {
	rules: {
		'unicorn/filename-case': ['error', { case: 'kebabCase' }],

		// TODO: Remove this
		'@typescript-eslint/naming-convention': 'warn',
		'@typescript-eslint/no-unsafe-function-type': 'warn',
		'import-x/order': 'warn',
	},
});
