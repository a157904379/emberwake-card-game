import {cpSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {buildDossier} from './vendor/makefun-game.ts';
const out=resolve(process.env.MAKEFUN_OUTPUT_DIR??'/output');
mkdirSync(out,{recursive:true});
for(const d of ['game','screenshots']) cpSync(new URL(d,import.meta.url),out+'/'+d,{recursive:true});
writeFileSync(out+'/dossier.json',buildDossier(out,{text_max_bytes:163840,screenshots:{max:4,max_bytes:262144}}));
