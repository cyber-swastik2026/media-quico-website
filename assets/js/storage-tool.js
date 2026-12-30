(()=>{const $=id=>document.getElementById(id),U=['B','KB','MB','GB','TB','PB'],I=['B','KiB','MiB','GiB','TiB','PiB'];let files=[];
const list=(id,a)=>$(id).replaceChildren(...a.map(t=>Object.assign(document.createElement('li'),{textContent:t})));
U.forEach((u,i)=>$('from').add(new Option(u,i)));$('from').value=3;
const human=n=>{const b=$('bin').checked?1024:1000,i=n?Math.min(5,Math.floor(Math.log(n)/Math.log(b))):0;return+(n/b**i).toFixed(2)+' '+($('bin').checked?I:U)[i]};
const lines=()=>files.map(f=>`${f.name}: ${f.size} B (${human(f.size)})`);
function calc(){const b=$('bin').checked?1024:1000,n=Math.max(0,+$('val').value)*b**$('from').value;list('units',($('bin').checked?I:U).map((u,i)=>`${+(n/b**i).toPrecision(10)} ${u}`));list('ilist',lines())}
['val','from','bin'].forEach(id=>$(id).oninput=calc);$('insp').onchange=e=>{files=[...e.target.files];calc()};
$('report').onclick=()=>save(new Blob([['QUICO file size report',...lines(),'Total: '+human(files.reduce((s,f)=>s+f.size,0))].join('\n')]),'quico-size-report.txt');calc()})();
