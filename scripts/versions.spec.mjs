import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => JSON.parse(readFileSync(path.join(root, file), 'utf8'));
const packages = readdirSync(path.join(root, 'packages')).map((folder) => read(`packages/${folder}/package.json`));

describe('versions', () => {
    it('keep every package on the Vue 3 major', () => {
        for (const pkg of packages) expect(pkg.version, pkg.name).toMatch(/^3\.\d+\.\d+$/);
    });

    it('depend on our own packages with a caret range of the same major', () => {
        for (const pkg of packages) {
            for (const [name, range] of Object.entries({ ...pkg.dependencies, ...pkg.peerDependencies })) {
                if (name.startsWith('@wawjs/vue-prime')) expect(range, `${pkg.name} -> ${name}`).toMatch(/^\^3\.\d+\.\d+$/);
            }
        }
    });

    it('accept every Vue 3.5 release as a peer and never an open range', () => {
        for (const pkg of packages) {
            for (const [name, range] of Object.entries(pkg.peerDependencies ?? {})) {
                expect(range, `${pkg.name} -> ${name}`).not.toMatch(/^>=/);
                if (name === 'vue') expect(range).toBe('^3.5.0');
            }
        }
    });
});
