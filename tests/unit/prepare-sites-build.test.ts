// @ts-expect-error -- This browser-only project intentionally omits Node type declarations.
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
// @ts-expect-error -- This browser-only project intentionally omits Node type declarations.
import { tmpdir } from 'node:os';
// @ts-expect-error -- This browser-only project intentionally omits Node type declarations.
import { join } from 'node:path';
// @ts-expect-error -- This browser-only project intentionally omits Node type declarations.
import { pathToFileURL } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const exists = async (path: string): Promise<boolean> => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

describe('Sites build preparation', () => {
  let fixtureRoot: string;
  let distDir: string;

  beforeEach(async () => {
    fixtureRoot = await mkdtemp(join(tmpdir(), 'sites-adapter-test-'));
    distDir = join(fixtureRoot, 'dist');
    await mkdir(join(distDir, '_assets'), { recursive: true });
    await writeFile(join(distDir, 'index.html'), '<h1>Portfolio</h1>');
    await writeFile(join(distDir, '_assets', 'app.css'), 'body {}');
  });

  afterEach(async () => {
    await rm(fixtureRoot, { recursive: true, force: true });
  });

  it('moves a flat Astro build under client and emits a forwarding ESM worker', async () => {
    const { prepareSitesBuild } = await import('../../scripts/prepare-sites-build.mjs');
    await prepareSitesBuild(distDir);

    await expect(readFile(join(distDir, 'client', 'index.html'), 'utf8')).resolves.toBe(
      '<h1>Portfolio</h1>',
    );
    await expect(
      readFile(join(distDir, 'client', '_assets', 'app.css'), 'utf8'),
    ).resolves.toBe('body {}');
    await expect(exists(join(distDir, 'index.html'))).resolves.toBe(false);
    await expect(exists(join(distDir, '_assets'))).resolves.toBe(false);

    const workerPath = join(distDir, 'server', 'index.js');
    const workerSource = await readFile(workerPath, 'utf8');
    expect(workerSource).toContain('export default');

    const worker = (await import(`${pathToFileURL(workerPath).href}?test=${Date.now()}`))
      .default;
    const request = new Request('https://portfolio.test/work');
    const response = new Response('asset');
    let forwardedRequest: Request | undefined;

    const result = worker.fetch(request, {
      ASSETS: {
        fetch(received: Request) {
          forwardedRequest = received;
          return response;
        },
      },
    });

    expect(forwardedRequest).toBe(request);
    expect(result).toBe(response);
  });

  it.each(['client', 'server'])('rejects an existing top-level %s entry', async (entry) => {
    const { prepareSitesBuild } = await import('../../scripts/prepare-sites-build.mjs');
    await mkdir(join(distDir, entry));

    await expect(prepareSitesBuild(distDir)).rejects.toThrow(entry);
    await expect(readFile(join(distDir, 'index.html'), 'utf8')).resolves.toBe(
      '<h1>Portfolio</h1>',
    );
  });
});
