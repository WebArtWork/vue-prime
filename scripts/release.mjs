// Publishes every @wawjs/vue-prime* package whose version is not on npm yet. Run by .github/workflows/release.yml when
// the Changesets release pull request is merged; never by hand.
//
// Most packages are published from their dist/ folder (the build writes the publishable package.json there), so
// `changeset publish`, which publishes the source folders, cannot be used. This script:
// 1. builds every package (`npm run build:packages`);
// 2. publishes, in dependency order, each package whose version npm does not have:
//    `npm publish ./<folder> --provenance --access public --tag latest` (trusted publishing: npm takes the identity
//    from the workflow's OIDC token, no npm token is stored in the repository). `--tag latest` is explicit because
//    versions follow the Vue major: 3.0.0 is lower than the old 4.5.5, and npm refuses such a version without a tag;
//    3.x is the current line, so it becomes `latest`;
// 3. creates the git tag `<name>@<version>` and appends a `git-tag` event to the file in CHANGESETS_OUTPUT, which
//    changesets/action reads to push the tags and create the GitHub releases. On a rerun, a version that is on npm
//    without a tag on origin gets its tag, and a pushed tag without a GitHub release is reported again.
//
// `--dry-run` checks what would be published without publishing or tagging; `--skip-build` uses an earlier build
// (CI builds first).
import { spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dryRun = process.argv.includes('--dry-run');
const skipBuild = process.argv.includes('--skip-build');
const isWindows = process.platform === 'win32';
const npm = isWindows ? 'npm.cmd' : 'npm';

// Dependency order: a package is published after every package it depends on.
const packages = [
    { source: 'packages/metadata', publish: 'packages/metadata/dist' },
    { source: 'packages/auto-import-resolver', publish: 'packages/auto-import-resolver/dist' },
    { source: 'packages/core', publish: 'packages/core/dist' },
    { source: 'packages/icons', publish: 'packages/icons/dist' },
    { source: 'packages/forms', publish: 'packages/forms/dist' },
    { source: 'packages/primevue', publish: 'packages/primevue/dist' },
    { source: 'packages/mcp', publish: 'packages/mcp' },
    { source: 'packages/nuxt-module', publish: 'packages/nuxt-module' }
];

const run = (command, args, options = {}) => {
    const result = spawnSync(isWindows ? 'cmd.exe' : command, isWindows ? ['/d', '/s', '/c', command, ...args] : args, { cwd: rootDir, encoding: 'utf8', ...options });

    if (result.error) throw result.error;

    return result;
};

const readJson = (file) => JSON.parse(readFileSync(path.join(rootDir, file), 'utf8').replace(/^﻿/, ''));

// Only a 404 means "not published": any other failure (authentication, rate limit, outage) stops the release, so a
// version that is on npm is never published twice.
const isPublished = (name, version) => {
    const result = run(npm, ['view', `${name}@${version}`, 'version']);

    if (result.status === 0) return result.stdout.trim() === version;

    if (/E404|404 Not Found/.test(result.stderr)) return false;

    console.error(`npm view ${name}@${version} failed (${result.status}): ${result.stderr.trim()}`);
    process.exit(1);
};

// Tags the release and tells changesets/action, which pushes the tag and creates the GitHub release.
const tagAndReport = (name, version) => {
    const tag = `${name}@${version}`;

    if (run('git', ['tag', '--list', tag]).stdout.trim() !== tag) run('git', ['tag', tag]);

    if (process.env.CHANGESETS_OUTPUT) {
        appendFileSync(process.env.CHANGESETS_OUTPUT, JSON.stringify({ type: 'git-tag', tag, packageName: name }) + '\n');
    }
};

// Fails instead of guessing: an empty answer from a failed ls-remote would read as "no tag".
const tagIsPushed = (tag) => {
    const result = run('git', ['ls-remote', '--tags', 'origin', `refs/tags/${tag}`]);

    if (result.status !== 0) {
        console.error(`git ls-remote failed (${result.status}): ${result.stderr.trim()}`);
        process.exit(1);
    }

    return result.stdout.trim() !== '';
};

// A pushed tag whose GitHub release is missing (release creation failed after the tag was pushed). Checked only in
// the release workflow, where gh has a token; elsewhere the answer is "not missing".
const releaseIsMissing = (tag) => {
    if (!process.env.CHANGESETS_OUTPUT || !process.env.GITHUB_REPOSITORY) return false;

    const result = run('gh', ['release', 'view', tag, '--repo', process.env.GITHUB_REPOSITORY, '--json', 'tagName']);

    if (result.status === 0) return false;

    if (/release not found/i.test(result.stderr)) return true;

    console.error(`gh release view ${tag} failed (${result.status}): ${result.stderr.trim()}`);
    process.exit(1);
};

const plan = packages.map((item) => {
    const { name, version } = readJson(`${item.source}/package.json`);

    return { ...item, name, version, published: isPublished(name, version) };
});

const toPublish = plan.filter((item) => !item.published);

for (const item of plan.filter((entry) => entry.published)) {
    const tag = `${item.name}@${item.version}`;

    if (dryRun) {
        console.log(`${tag} is already on npm.`);
    } else if (!tagIsPushed(tag)) {
        tagAndReport(item.name, item.version);
        console.log(`${tag} is on npm without a tag; tagged it for the GitHub release.`);
    } else if (releaseIsMissing(tag)) {
        tagAndReport(item.name, item.version);
        console.log(`${tag} is tagged without a GitHub release; reported it so the release is created.`);
    }
}

if (toPublish.length === 0) {
    console.log(dryRun ? '\nDry run: nothing would be published.' : 'Every version is on npm already. Nothing to publish.');
    process.exit(0);
}

if (!skipBuild) {
    const build = run(npm, ['run', 'build:packages'], { stdio: 'inherit' });

    if (build.status !== 0) process.exit(build.status ?? 1);
}

for (const item of toPublish) {
    const manifest = `${item.publish}/package.json`;

    if (item.publish.endsWith('/dist')) {
        if (!existsSync(path.join(rootDir, manifest))) {
            console.error(`${manifest} is missing; the build did not produce ${item.name}.`);
            process.exit(1);
        }

        const built = readJson(manifest);

        if (built.name !== item.name || built.version !== item.version) {
            console.error(`${manifest} is ${built.name}@${built.version}, expected ${item.name}@${item.version}.`);
            process.exit(1);
        }
    } else if (!existsSync(path.join(rootDir, item.source, 'dist'))) {
        console.error(`${item.source}/dist is missing; the build did not produce ${item.name}.`);
        process.exit(1);
    }

    if (dryRun) {
        console.log(`Would publish ${item.name}@${item.version} from ${item.publish} with the tag latest.`);
        continue;
    }

    console.log(`\n=== Publishing ${item.name}@${item.version} ===`);
    // The ./ prefix matters: a bare "packages/x" would be read as a GitHub repository.
    const publish = run(npm, ['publish', `./${item.publish}`, '--provenance', '--access', 'public', '--tag', 'latest'], { stdio: 'inherit' });

    if (publish.status !== 0) process.exit(publish.status ?? 1);

    tagAndReport(item.name, item.version);
}

console.log(dryRun ? '\nDry run: nothing was published.' : `\nReleased: ${toPublish.map((item) => `${item.name}@${item.version}`).join(', ')}.`);
