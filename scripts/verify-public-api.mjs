import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const workspace = resolve(import.meta.dirname, '..');
const packageRoot = join(workspace, 'dist', 'jrng-ui');
const manifest = JSON.parse(await readFile(join(packageRoot, 'package.json'), 'utf8'));
const entryPoints = Object.keys(manifest.exports ?? {})
  .filter((entryPoint) => entryPoint === '.' || entryPoint.startsWith('./'))
  .filter((entryPoint) => !entryPoint.includes('*') && !entryPoint.endsWith('.css'))
  .map((entryPoint) => (entryPoint === '.' ? 'jrng-ui' : `jrng-ui/${entryPoint.slice(2)}`))
  .sort();

const removedEntryPoints = [
  'activity-feed',
  'approval-flow',
  'audit-log',
  'navigation-progress',
  'date-range-picker',
  'float-label',
  'input-icon',
  'searchable-select',
  'combobox',
  'dashboard-layout',
  'sidebar-layout',
  'stack',
];

const staleEntryPoints = removedEntryPoints
  .map((entryPoint) => `jrng-ui/${entryPoint}`)
  .filter((entryPoint) => entryPoints.includes(entryPoint));
if (staleEntryPoints.length) {
  throw new Error(
    `Removed public entry points are still exported: ${staleEntryPoints.join(', ')}.`,
  );
}

const declarationDirectory = join(packageRoot, 'types');
const declarationFiles = (await readdir(declarationDirectory)).filter((file) =>
  file.endsWith('.d.ts'),
);
const declarations = (
  await Promise.all(
    declarationFiles.map((file) => readFile(join(declarationDirectory, file), 'utf8')),
  )
).join('\n');
const removedSymbols = [
  'ActivityFeed',
  'ApprovalFlow',
  'AuditLog',
  'NavigationProgress',
  'DateRangePicker',
  'FloatLabel',
  'InputIcon',
  'SearchableSelect',
  'Combobox',
  'DashboardLayout',
  'SidebarLayout',
  'Stack',
];
const staleSymbols = removedSymbols.filter((symbol) =>
  new RegExp(`\\bJ?${symbol}(?:[A-Z][A-Za-z0-9_$]*)?\\b`).test(declarations),
);
if (staleSymbols.length) {
  throw new Error(`Removed public declarations are still emitted: ${staleSymbols.join(', ')}.`);
}

if (!entryPoints.includes('jrng-ui') || entryPoints.length < 100) {
  throw new Error(`Unexpected public export map: found ${entryPoints.length} entry points.`);
}

const temporaryDirectory = await mkdtemp(join(tmpdir(), 'jrng-ui-public-api-'));
try {
  const consumerSource = [
    ...entryPoints.map((entryPoint) => `import '${entryPoint}';`),
    "import { JButtonComponent, JDialogComponent, JTableComponent } from 'jrng-ui';",
    "import { JColumnFilterComponent, type JColumnFilterChange } from 'jrng-ui/column-filter';",
    "import { JImageComponent } from 'jrng-ui/image';",
    "import { JTourGuideComponent } from 'jrng-ui/tour';",
    '',
    'const publicComponents = [',
    '  JButtonComponent,',
    '  JDialogComponent,',
    '  JTableComponent,',
    '  JColumnFilterComponent,',
    '  JImageComponent,',
    '  JTourGuideComponent,',
    '] as const;',
    'const filterChange: JColumnFilterChange = { field: "name", operator: "contains", value: "Ada" };',
    'void publicComponents;',
    'void filterChange;',
  ].join('\n');

  await writeFile(join(temporaryDirectory, 'consumer.ts'), consumerSource);
  await writeFile(
    join(temporaryDirectory, 'tsconfig.json'),
    JSON.stringify(
      {
        compilerOptions: {
          strict: true,
          skipLibCheck: false,
          target: 'ES2022',
          module: 'preserve',
          moduleResolution: 'bundler',
          // Registry, theme and style entrypoints are JSON/CSS exports without type declarations.
          noUncheckedSideEffectImports: false,
          paths: {
            'jrng-ui': [join(workspace, 'dist/jrng-ui')],
            'jrng-ui/*': [join(workspace, 'dist/jrng-ui/*')],
          },
        },
        files: [join(temporaryDirectory, 'consumer.ts')],
      },
      null,
      2,
    ),
  );

  const tsc = join(workspace, 'node_modules', 'typescript', 'bin', 'tsc');
  const result = spawnSync(
    process.execPath,
    [tsc, '--noEmit', '-p', join(temporaryDirectory, 'tsconfig.json')],
    {
      cwd: workspace,
      encoding: 'utf8',
    },
  );
  if (result.status !== 0) {
    process.stderr.write(result.stdout ?? '');
    process.stderr.write(
      result.stderr ?? result.error?.message ?? 'Public API compilation failed.',
    );
    process.exit(result.status ?? 1);
  }

  console.log(
    `Verified ${entryPoints.length} public entry points with a strict consumer compilation.`,
  );
} finally {
  await rm(temporaryDirectory, { recursive: true, force: true });
}
