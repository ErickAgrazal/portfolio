import { mkdir, readdir, rename, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const workerSource = `export default {
  fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
`;

export async function prepareSitesBuild(distDir = resolve(process.cwd(), 'dist')) {
  const entries = await readdir(distDir, { withFileTypes: true });
  const nestedEntries = entries
    .map((entry) => entry.name)
    .filter((name) => name === 'client' || name === 'server');

  if (nestedEntries.length > 0) {
    throw new Error(
      `Expected a flat Astro build, but found top-level ${nestedEntries.join(' and ')}`,
    );
  }

  const clientDir = join(distDir, 'client');
  await mkdir(clientDir);

  for (const entry of entries) {
    await rename(join(distDir, entry.name), join(clientDir, entry.name));
  }

  const serverDir = join(distDir, 'server');
  await mkdir(serverDir);
  await writeFile(join(serverDir, 'index.js'), workerSource, 'utf8');
}

const isDirectInvocation =
  process.argv[1] !== undefined &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectInvocation) {
  try {
    await prepareSitesBuild();
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
