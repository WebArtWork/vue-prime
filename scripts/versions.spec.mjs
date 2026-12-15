import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { clearPackageJson, updatePackageJson } from './build-helper.mjs';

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

describe('build manifests', () => {
    // The package build scripts set these; the helpers resolve their paths from them.
    process.env.INPUT_DIR ??= 'src/';
    process.env.OUTPUT_DIR ??= 'dist/';

    const tempManifest = (pkg) => {
        const file = path.join(mkdtempSync(path.join(tmpdir(), 'vue-prime-')), 'package.json');

        writeFileSync(file, JSON.stringify(pkg));

        return file;
    };

    it('keep the package version instead of the root version', () => {
        const file = tempManifest({ name: '@wawjs/vue-prime-forms', version: '3.2.1' });

        updatePackageJson(file);

        expect(JSON.parse(readFileSync(file, 'utf8')).version).toBe('3.2.1');
    });

    it("pin a workspace sibling to that sibling's own version", () => {
        const core = read('packages/core/package.json');
        const file = tempManifest({ name: '@wawjs/vue-prime-forms', version: '3.9.0', dependencies: { '@wawjs/vue-prime-core': '*' } });

        clearPackageJson(file);

        expect(JSON.parse(readFileSync(file, 'utf8')).dependencies['@wawjs/vue-prime-core']).toBe(`^${core.version}`);
    });
});
