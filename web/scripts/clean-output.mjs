// Remove previous build artifacts written to the repository root.
import { rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
for (const target of ['assets/app', 'assets/brand', 'samples']) {
  rmSync(`${root}${target}`, { recursive: true, force: true });
}
