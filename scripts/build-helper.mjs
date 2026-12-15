import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

export function resolvePath(metaUrl) {
    const __dirname = path.dirname(fileURLToPath(metaUrl || import.meta.url));
    const __workspace = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../');
    const { INPUT_DIR, OUTPUT_DIR } = process.env;
    const INPUT_PATH = path.resolve(__dirname, process.env.INPUT_DIR);
    const OUTPUT_PATH = path.resolve(__dirname, process.env.OUTPUT_DIR);

    return {
        __dirname,
        __workspace,
        INPUT_DIR,
        OUTPUT_DIR,
        INPUT_PATH,
        OUTPUT_PATH
    };
}

export function removeBuild(metaUrl) {
    const { OUTPUT_DIR } = resolvePath(metaUrl);

    fs.remove(OUTPUT_DIR);
}

export function updatePackageJson(localPackageJson) {
    const { __workspace } = resolvePath();
    const packageJson = JSON.parse(fs.readFileSync(path.resolve(__workspace, './package.json'), { encoding: 'utf8', flag: 'r' }));
    const pkg = JSON.parse(fs.readFileSync(localPackageJson, { encoding: 'utf8', flag: 'r' }));

    // The version is the package's own (Changesets gives each package its own minor and patch), never the root's.
    pkg.author = packageJson.author;
    pkg.homepage = packageJson.homepage;
    pkg.license = packageJson.license;
    pkg.repository = { ...pkg.repository, ...packageJson.repository };
    pkg.bugs = { ...pkg.bugs, ...packageJson.bugs };
    pkg.engines = { ...pkg.engines, ...packageJson.engines };

    fs.writeFileSync(localPackageJson, JSON.stringify(pkg, null, 4) + '\n', { encoding: 'utf8' });
}

// npm only honours a small subset of `publishConfig` (registry/access/tag/provenance), unlike pnpm which
// applies every field. Since we publish the built `dist` folder directly with npm, fold the entry point
// overrides into the manifest itself and keep only the fields npm understands.
const NPM_PUBLISH_CONFIG_KEYS = ['registry', 'access', 'tag', 'provenance'];

// The version of a workspace package, read from its source package.json.
function workspaceVersion(name) {
    const { __workspace } = resolvePath();
    const packagesDir = path.resolve(__workspace, 'packages');

    for (const folder of fs.readdirSync(packagesDir)) {
        const file = path.resolve(packagesDir, folder, 'package.json');

        if (!fs.existsSync(file)) continue;

        const pkg = JSON.parse(fs.readFileSync(file, 'utf8'));

        if (pkg.name === name) return pkg.version;
    }

    throw new Error(`${name} is not a workspace package.`);
}

export function clearPackageJson(localPackageJson) {
    const pkg = JSON.parse(fs.readFileSync(localPackageJson, { encoding: 'utf8', flag: 'r' }));

    delete pkg?.scripts;
    delete pkg?.devDependencies;

    // Workspace siblings are declared as `*` for local linking; pin each to a caret range of that sibling's own
    // version, which may differ from this package's.
    if (pkg.dependencies) {
        for (const [name, range] of Object.entries(pkg.dependencies)) {
            if (range === '*' && name.startsWith('@wawjs/vue-prime')) pkg.dependencies[name] = `^${workspaceVersion(name)}`;
        }
    }

    if (pkg.publishConfig) {
        const publishConfig = {};

        for (const [key, value] of Object.entries(pkg.publishConfig)) {
            if (NPM_PUBLISH_CONFIG_KEYS.includes(key)) publishConfig[key] = value;
            else if (key !== 'directory' && key !== 'linkDirectory') pkg[key] = value;
        }

        pkg.publishConfig = publishConfig;
    }

    fs.writeFileSync(localPackageJson, JSON.stringify(pkg, null, 4) + '\n', { encoding: 'utf8' });
}

export function copyDependencies(inFolder, outFolder, subFolder) {
    fs.readdirSync(inFolder, { withFileTypes: true }).forEach((entry) => {
        const fileName = entry.name;
        const sourcePath = path.join(inFolder, fileName);
        const destPath = path.join(outFolder, fileName);

        if (entry.isDirectory()) {
            copyDependencies(sourcePath, destPath, subFolder);
        } else {
            if (fileName.endsWith('d.ts') || fileName.endsWith('.vue')) {
                if (subFolder && sourcePath.includes(subFolder)) {
                    const subDestPath = path.join(outFolder, fileName.replace(subFolder, ''));

                    fs.ensureDirSync(path.dirname(subDestPath));
                    fs.copyFileSync(sourcePath, subDestPath);
                } else {
                    fs.ensureDirSync(path.dirname(destPath));
                    fs.copyFileSync(sourcePath, destPath);
                }
            }
        }
    });
}

export async function renameDTSFile(dir, newName, resolver) {
    const entries = await fs.readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            await renameDTSFile(fullPath, newName);
        } else if (entry.name.endsWith('.d.ts') && (resolver?.(entry.name, dir) ?? true)) {
            const newFullPath = path.join(dir, `${newName}.d.ts`);

            await fs.rename(fullPath, newFullPath);
        }
    }
}
