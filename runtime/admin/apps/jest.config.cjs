/** @type {import('jest').Config} */
module.exports = {
	preset: '@wordpress/jest-preset-default',
	roots: [ '<rootDir>/packages', '<rootDir>/routes', '<rootDir>/fields', '<rootDir>/../../../packages/admin-ui/src' ],
	moduleDirectories: [ 'node_modules', '<rootDir>/node_modules' ],
	testMatch: [ '**/test/*.[jt]s?(x)', '**/*.test.[jt]s?(x)', '**/*.spec.[jt]s?(x)' ],
	setupFiles: [ '<rootDir>/test/globals.cjs' ],
	setupFilesAfterEnv: [ '<rootDir>/test/setup.cjs' ],
	// A cold run transforms the pinned ESM packages on spacepress import; a single test must not time out on that.
	testTimeout: 20000,
	moduleFileExtensions: [ 'js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx', 'json', 'node' ],
	moduleNameMapper: {
		'^(\\.{1,2}/.*)\\.js$': '$1',
	},
	transform: { '\\.m?[jt]sx?$': require.resolve( 'babel-jest' ) },
	// The pinned WordPress packages and the UI primitives ship ES modules; transform them like sources.
	transformIgnorePatterns: [
		'/node_modules/\\.pnpm/(?!(@wordpress\\+|@base-ui\\+|@ariakit\\+|@tanstack\\+|uuid@|change-case@|memize@|rememo@|equivalent-key-map@|colord@|deepmerge@|is-plain-object@|marked@|parsel-js@))',
	],
};
