import {execFileSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readFileSync} from 'node:fs';
import {join, resolve} from 'node:path';

if (process.platform !== 'darwin' || process.arch !== 'arm64') throw new Error('Build with arm64 Node on an Apple Silicon Mac.');
const version = JSON.parse(readFileSync('package.json')).version;
mkdirSync('dist', {recursive:true});
const output = mkdtempSync(resolve('dist', `mac-${version}-`));
const run = (command,args,env={}) => execFileSync(command,args,{stdio:'inherit',env:{...process.env,...env}});
run(process.execPath,['scripts/package-browsers.mjs']);
run(process.execPath,['--test','test/mac-collector.test.mjs']);
const icon = join(output,'icon.png');
run('/usr/bin/sips',['-z','512','512','desktop/icon.png','--out',icon]);
run(process.execPath,['node_modules/electron-builder/out/cli/cli.js','--mac','--dir','--arm64',
  '--config.directories.output='+output,'--config.mac.icon='+icon],{CSC_IDENTITY_AUTO_DISCOVERY:'false'});
const bundle = join(output,'mac-arm64','netKonnect.app');
run('/usr/bin/codesign',['--force','--deep','--sign','-',bundle]);
run('/usr/bin/codesign',['--verify','--deep','--strict',bundle]);
const executable = join(bundle,'Contents','MacOS','netKonnect');
run('/usr/bin/lipo',['-verify_arch','arm64', executable]);
run(executable,['--smoke-test'],{NETKONNECT_QA_DIRECTORY:join(output,'qa')});
const imageRoot = join(output,'disk-image');
mkdirSync(imageRoot);
run('/usr/bin/ditto',[bundle,join(imageRoot,'netKonnect.app')]);
run('/bin/ln',['-s','/Applications',join(imageRoot,'Applications')]);
const image = join(output,'netKonnect-mac-arm64.dmg');
run('/usr/bin/hdiutil',['create','-volname','netKonnect','-srcfolder',imageRoot,'-format','UDZO',image]);
run('/usr/bin/hdiutil',['verify',image]);
console.log(image);
