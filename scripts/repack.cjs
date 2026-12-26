const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const [runtimePath, outputPath] = process.argv.slice(2);
if (!runtimePath || !outputPath) {
  throw new Error('Usage: node scripts/repack.cjs <extracted-v1.2.0-runtime> <new-output-directory>');
}
const root = path.resolve(__dirname, '..');
const guard = require('./release-guard.cjs');
guard.audit();
const source = fs.realpathSync(runtimePath);
const target = path.resolve(outputPath);
assert.ok(!fs.existsSync(target), 'Output directory must be new');
assert.ok(!target.startsWith(source + path.sep), 'Output must be outside input');
const archive = fs.readFileSync(path.join(source, 'resources', 'app.asar'));
const oldHeader = archive.subarray(16, 16 + archive.readUInt32LE(12));
const manifest = JSON.parse(oldHeader);
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const entries = [];

function collect(tree, folder = '') {
  for (const [name, entry] of Object.entries(tree)) {
    const relative = folder + name;
    if (entry.files) collect(entry.files, relative + '/');
    else if (entry.offset !== undefined && !entry.unpacked) entries.push({ relative, entry });
  }
}

// Keep the Windows addon external. Pack the JS wrapper with the application.
const sqlite = manifest.files.node_modules.files['better-sqlite3'];
const nativeName = 'win32-x64.node';
const addon = sqlite.files.prebuilds.files[nativeName];
// Newer runtimes already contain the packed SQLite JS wrapper.
const packedWrapper = sqlite.files.lib.files['index.js'].offset !== undefined;
const wrapperOffsets = new Map();
if (packedWrapper) {
  collect({ 'node_modules': manifest.files.node_modules });
  for (const {relative, entry} of entries) {
    const start = 8 + archive.readUInt32LE(4) + Number(entry.offset);
    wrapperOffsets.set(relative, archive.subarray(start, start + entry.size));
  }
  entries.length = 0;
}
const lib = sqlite.files.lib;
for (const name of Object.keys(lib.files)) {
  if (/^(linux|darwin|win32)/.test(name)) delete lib.files[name];
}
function pack(node) {
  delete node.unpacked;
  if (node.files) Object.values(node.files).forEach(pack);
  else node.offset = '0';
}
pack(lib);
pack(sqlite.files.LICENSE);
pack(sqlite.files['package.json']);
sqlite.files = {lib, LICENSE:sqlite.files.LICENSE, 'package.json':sqlite.files['package.json'],
  prebuilds:{ files:{[nativeName]:addon}, unpacked:true }};
manifest.files.node_modules.files = {'better-sqlite3': sqlite};
delete sqlite.unpacked;
delete manifest.files.node_modules.unpacked;
for(const file of fs.readdirSync(path.join(root,'out/main')).filter(f=>f.endsWith('.js'))) manifest.files.out.files.main.files[file]={offset:'0'};
for(const file of ['workspace.css','workspace.js','semantic.js','groups.js','themes.js','themes.css','courier.png','orbit.png','motion.js','motion.css','tools.js','features.js','features.css','float.js','float.html'])manifest.files.out.files.renderer.files[file]={offset:'0'};
collect(manifest.files);
entries.sort((a, b) => Number(a.entry.offset) - Number(b.entry.offset));
const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json')));
assert.match(version, /^\d+\.\d+\.\d+$/);
let offset = 0;
const blocks = entries.map(({ relative, entry }) => {
  const body = wrapperOffsets.get(relative) ?? fs.readFileSync(path.join(relative.startsWith('node_modules/') ?
    path.join(source, 'resources/app.asar.unpacked') : root, relative));
  if(!relative.startsWith('node_modules/'))guard.check(relative,body);
  else assert.match(relative,/^node_modules\/better-sqlite3\/(LICENSE|package\.json|lib\/(methods\/)?[a-z-]+\.js)$/);
  const blockSize = entry.integrity?.blockSize ?? 4194304;
  const hashes = [];
  for (let i = 0; i < Math.max(1, body.length); i += blockSize) {
    hashes.push(hash(body.subarray(i, i + blockSize)));
  }
  entry.integrity = { algorithm: 'SHA256', hash: hash(body), blockSize, blocks: hashes };
  entry.offset = String(offset);
  entry.size = body.length;
  offset += body.length;
  return body;
});
const header = Buffer.from(JSON.stringify(manifest));
const size = Math.ceil((4 + header.length) / 4) * 4;
const prefix = Buffer.alloc(12 + size);
prefix.writeUInt32LE(4);
prefix.writeUInt32LE(4 + size, 4);
prefix.writeUInt32LE(size, 8);
prefix.writeUInt32LE(header.length, 12);
header.copy(prefix, 16);

const exeName = fs.existsSync(path.join(source, 'Flow Paste.exe')) ? 'Flow Paste.exe' : 'Paste Local.exe';
const exe = fs.readFileSync(path.join(source, exeName));
const oldHash = hash(oldHeader);
const location = exe.indexOf(oldHash);
assert.ok(location >= 0 && location === exe.lastIndexOf(oldHash), 'Unexpected Electron integrity resource');
exe.write(hash(header), location, 'ascii');

// Explicit allowlist: no user files from the input folder.
const runtimeFiles = [
  'chrome_100_percent.pak','chrome_200_percent.pak','d3dcompiler_47.dll',
  'dxcompiler.dll','electron_wer.dll','ffmpeg.dll','icudtl.dat',
  'LICENSE.electron.txt','LICENSES.chromium.html','resources.pak',
  'snapshot_blob.bin','v8_context_snapshot.bin','version','vk_swiftshader.dll',
  'vk_swiftshader_icd.json','vulkan-1.dll','locales/en-US.pak','locales/zh-CN.pak',
  'locales/zh-TW.pak','resources/elevate.exe',
  'resources/app.asar.unpacked/node_modules/better-sqlite3/prebuilds/' + nativeName
];
for (const name of runtimeFiles) {
  const dest = path.join(target, name);
  fs.mkdirSync(path.dirname(dest), {recursive:true});
  fs.copyFileSync(path.join(source, name), dest);
}
fs.writeFileSync(path.join(target, 'Flow Paste.exe'), exe);
fs.writeFileSync(path.join(target, 'resources', 'app.asar'), Buffer.concat([prefix, ...blocks]));
for (const name of ['icon.png', 'PasteBridge.exe', 'Expand.exe']) {
  fs.copyFileSync(path.join(root, 'resources', name), path.join(target, 'resources', name));
}
require("./semantic-runtime.cjs")(path.join(target,"resources","semantic"));
console.log('Prepared runtime:', target);
