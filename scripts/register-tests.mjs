// Test-only transpilation. npm run typecheck/build remain independent gates.
import { register } from 'node:module';
register('./typescript-test-loader.mjs', import.meta.url);
