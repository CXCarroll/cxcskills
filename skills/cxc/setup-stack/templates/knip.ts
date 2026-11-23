import type { KnipConfig } from 'knip';

const config: KnipConfig = {
	entry: [
		'src/env.ts',
		'drizzle.config.ts',
		'src/lib/server/db/schema.ts',
		'src/lib/server/db/index.ts'
	],
	drizzle: false,
	typescript: false
};

export default config;
