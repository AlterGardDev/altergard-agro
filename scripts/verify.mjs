import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'distribution.json'),'utf8'));
if(manifest.schemaVersion!==1||!Array.isArray(manifest.files)||!manifest.files.length)throw Error('Invalid distribution inventory');
const listed=new Set();
for(const f of manifest.files){if(typeof f.path!=='string'||!f.path||f.path.includes('\\')||f.path.split('/').some(p=>!p||p==='.'||p==='..')||path.isAbsolute(f.path)||listed.has(f.path))throw Error('Invalid distribution path');listed.add(f.path);let target=root;for(const part of f.path.split('/')){target=path.join(target,part);if(fs.lstatSync(target).isSymbolicLink())throw Error('Redirected distribution file');}const bytes=fs.readFileSync(target);if(bytes.length!==f.bytes||createHash('sha256').update(bytes).digest('hex')!==f.sha256)throw Error('Distribution integrity failed: '+f.path);}
function walk(dir,prefix=''){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=prefix+e.name;if(!prefix&&['.git','distribution.json'].includes(e.name))continue;if(e.isSymbolicLink())throw Error('Redirected distribution entry');if(e.isDirectory())walk(path.join(dir,e.name),p+'/');else if(!listed.has(p))throw Error('Unlisted distribution file: '+p);}}
walk(root);
console.log('Agro distribution verified: '+listed.size+' files');
