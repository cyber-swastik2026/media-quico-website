(()=>{const $=id=>document.getElementById(id);let done=[],urls=[],busy=false,last=[];
const enc=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));
function draw(img,k,t){const c=document.createElement('canvas');c.width=Math.max(1,img.width*k|0);c.height=Math.max(1,img.height*k|0);const x=c.getContext('2d');if(t==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(img,0,0,c.width,c.height);return c}
async function exif(src,out){const b=new Uint8Array(await src.arrayBuffer());let p=2;while(p+4<b.length&&b[p]===255&&b[p+1]!==218){const n=b[p+2]*256+b[p+3];if(b[p+1]===225&&b[p+4]===69){const s=b.slice(p,p+2+n),v=new DataView(s.buffer),le=s[10]===73;try{let o=10+v.getUint32(14,le);for(let i=v.getUint16(o,le);i--;){o+=2;if(v.getUint16(o,le)===274)v.setUint16(o+8,1,le);o+=10}}catch(e){}return new Blob([out.slice(0,2),s,out.slice(2)],{type:'image/jpeg'})}p+=2+n}return out}
async function one(f){const img=await createImageBitmap(f),m=$('mode').value;let t=$('fmt').value||(['image/jpeg','image/png','image/webp'].includes(f.type)?f.type:'image/png');if($('less').checked&&m!=='k')t='image/png';
const keep=o=>$('meta').checked&&t==='image/jpeg'&&f.type===t?exif(f,o):o;let out;
if(m==='k'){const max=$('size').value*$('unit').value;if(!(max>0))throw Error('Enter a target size');for(let k=1;k>.04;k*=.85){const c=draw(img,k,t);let lo=.05,hi=.95;for(let i=0;i<7;i++){const q=(lo+hi)/2,b=await keep(await enc(c,t,q));if(b.size<=max){out=b;lo=q}else hi=q}if(out)break}if(!out)throw Error('Target too small')}
else out=await keep(await enc(draw(img,1,t),t,$('q').value/100));
img.close();if(out.type!==t)throw Error('This browser cannot create that format');return{blob:out,name:f.name.replace(/\.\w+$/,'')+'-quico.'+t.split('/')[1].replace('jpeg','jpg')}}
async function run(files){files=[...files].filter(f=>f.type.startsWith('image/'));if(busy||!files.length)return;busy=true;last=files;done=[];$('all').disabled=true;$('out').textContent='';urls.forEach(URL.revokeObjectURL);urls=[];$('cmp').hidden=true;
for(const[i,f]of files.entries()){$('status').textContent=`Processing ${i+1} of ${files.length}`;try{const r=await one(f);done.push(r);row('out',r.blob,r.name,`${r.name}: ${(f.size/1024).toFixed(1)} KB to ${(r.blob.size/1024).toFixed(1)} KB`);if(!urls.length){urls=[URL.createObjectURL(f),URL.createObjectURL(r.blob)];$('before').src=urls[0];$('after').src=urls[1];$('cmp').hidden=false}}catch(e){const li=document.createElement('li');li.textContent=f.name+': '+e.message;$('out').append(li)}}
$('status').textContent=`${done.length} of ${files.length} ready`;$('all').disabled=!done.length;busy=false}
['files','folder'].forEach(id=>$(id).onchange=e=>{run(e.target.files);e.target.value=''});
$('drop').ondragover=e=>e.preventDefault();$('drop').ondrop=e=>{e.preventDefault();run(e.dataTransfer.files)};
['mode','fmt','q','size','unit','meta','less'].forEach(id=>$(id).addEventListener('change',()=>run(last)));
$('q').oninput=()=>$('qv').value=$('q').value+'%';
$('slide').oninput=e=>$('before').style.clipPath=`inset(0 ${100-e.target.value}% 0 0)`;
$('all').onclick=()=>done.forEach((r,i)=>setTimeout(()=>save(r.blob,r.name),i*400));
document.querySelectorAll('[data-mode]').forEach(a=>a.onclick=()=>{if(a.dataset.mode){$('mode').value=a.dataset.mode;run(last)}})})();
