import {readFileSync} from 'fs';
const h=readFileSync(process.argv[2],'utf8');
const js=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new Function(js); console.log('script parses OK,', js.length, 'chars');
const bad=(h.match(/[—–]/g)||[]).length; console.log('em/en dashes:', bad);
