const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* DEMO DATABASE – sample records only, NOT real pharmaceutical verification */
const DB=[
{code:'8901234500011',name:'Paracetamol 500',brand:'Demo-Relief',generic:'Paracetamol (Acetaminophen)',cat:'Analgesic / antipyretic',form:'Tablet',str:'500 mg',maker:'Demo Pharma Ltd.',country:'Pakistan',mrp:120,price:110,units:20,cur:'PKR',mfg:'2025-06-01',exp:'2027-11-30',batch:'DP-2506-A',lot:'L-4471',stock:140,type:'Tablet',s:'g',note:'Matches demo registry record DP-0001.',
use:'Relieves mild to moderate pain and reduces fever.',how:'Acts in the brain to raise the pain threshold and lower body temperature.',
common:['Rare at normal doses'],serious:['Liver damage with overdose','Severe skin reactions (rare)'],allergy:['Rash, swelling – stop and seek care'],pre:['Do not exceed the labelled daily dose','Check other products for hidden paracetamol'],
age:{Children:'Dose depends on weight/age – follow the product leaflet or prescriber.',Teenagers:'Adult-type tablets only as directed on the label.',Adults:'Suitable at labelled doses.',Elderly:'Generally suitable; take care with liver disease or alcohol use.'},reg:'DEMO-REG-0001 (sample)'},
{code:'8901234500028',name:'Amoxicillin 500',brand:'Demo-Amox',generic:'Amoxicillin',cat:'Antibiotic (penicillin)',form:'Capsule',str:'500 mg',maker:'Sample Biotech Co.',country:'India',mrp:340,price:320,units:15,cur:'PKR',mfg:'2024-09-01',exp:'2026-08-31',batch:'SB-2409-C',lot:'L-1180',stock:12,type:'Capsule',s:'g',note:'Record found in demo registry.',
use:'Treats bacterial infections as prescribed.',how:'Stops bacteria building their cell walls.',
common:['Nausea','Diarrhea','Rash'],serious:['Anaphylaxis','Severe or bloody diarrhea'],allergy:['Penicillin allergy – do not dispense without checking'],pre:['Prescription medicine','Complete the course as prescribed'],
age:{Children:'Prescriber sets dose by weight.',Teenagers:'As prescribed.',Adults:'As prescribed.',Elderly:'As prescribed; kidney function may matter.'},reg:'DEMO-REG-0002 (sample)'},
{code:'8901234500035',name:'Cetirizine Syrup',brand:'Demo-Allerfree',generic:'Cetirizine',cat:'Antihistamine',form:'Syrup',str:'5 mg/5 ml',maker:'Unknown (not in registry)',country:'—',mrp:150,price:150,units:1,cur:'PKR',mfg:'2025-02-01',exp:'2027-01-20',batch:'—',lot:'—',stock:60,type:'Syrup',s:'o',note:'Manufacturer record could not be found in the demo registry. This is not proof the product is fake.',
use:'Relieves allergy symptoms such as sneezing and hives.',how:'Blocks histamine H1 receptors.',
common:['Drowsiness','Dry mouth','Headache'],serious:['Rare severe allergic reaction'],allergy:['Swelling of face or throat – urgent care'],pre:['May cause drowsiness – caution with driving'],
age:{Children:'Syrups are often labelled for children; confirm age limit on the leaflet.',Teenagers:'As labelled.',Adults:'Suitable at labelled doses.',Elderly:'Lower doses may be advised with kidney problems.'},reg:'Not found'},
{code:'8901234500042',name:'Ibuprofen 400',brand:'Demo-Profen',generic:'Ibuprofen',cat:'NSAID',form:'Tablet',str:'400 mg',maker:'Demo Pharma Ltd.',country:'Pakistan',mrp:90,price:60,units:10,cur:'PKR',mfg:'2025-10-01',exp:'2027-09-30',batch:'DP-2510-Z',lot:'L-9999',stock:25,type:'Tablet',s:'r',note:'DEMO ALERT (simulated): batch DP-2510-Z does not match the manufacturer batch list in the demo registry.',
use:'Relieves pain, inflammation and fever.',how:'Blocks COX enzymes that make prostaglandins.',
common:['Stomach upset','Heartburn'],serious:['GI bleeding','Kidney problems','Heart/stroke risk'],allergy:['Asthma-type reaction in sensitive people'],pre:['Take with food','Avoid in stomach ulcers'],
age:{Children:'Dose by weight per leaflet/prescriber.',Teenagers:'As labelled.',Adults:'Suitable at labelled doses.',Elderly:'Higher risk of stomach and kidney effects – use caution.'},reg:'DEMO-REG-0004 (sample)'}];

const note=t=>$('#scanNote').textContent=t||'';
const expiry=m=>{const d=Math.ceil((new Date(m.exp)-new Date())/864e5);return d<0?{d,l:'EXPIRED',c:'r'}:d<=90?{d,l:'Near expiry',c:'o'}:{d,l:'Valid',c:'g'}};
const shelf=e=>e.d<0?`${-e.d} days past expiry`:`${e.d} days (~${(e.d/30.4).toFixed(1)} months)`;
const list=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';

/* ---------- cards ---------- */
function cardsFor(m){const e=expiry(m);
 const exp=e.c==='r'?`<p style="color:#fff;background:#ff3030;padding:8px;border-radius:10px;font-weight:700">⛔ EXPIRED – do not dispense</p>`:`<p><span class="tag ${e.c==='o'?'':'g'}">${e.l}</span></p>`;
 return[
 ['🆔','Medicine Identity',`<p><b>${m.name}</b> · ${m.brand}</p><p>Generic: ${m.generic}</p><p>${m.cat} · ${m.form} · ${m.str}</p><p>${m.maker} (${m.country})</p>`,`Registration: ${m.reg}`,''],
 ['💰','Pricing',`<p>MRP: ${m.cur} ${m.mrp}</p><p>Listed: ${m.cur} ${m.price}</p><p>Per unit: ${m.cur} ${(m.price/m.units).toFixed(2)}</p><p>Pack of ${m.units}</p>`,m.price<m.mrp*.8?'Listed price is well below MRP – worth a second check.':'Listed price is within normal range of MRP.',''],
 ['📅','Manufacturing & Expiry',`<p>MFG: ${m.mfg}</p><p>EXP: ${m.exp}</p><p>Batch: ${m.batch} · Lot: ${m.lot}</p><p>Shelf life: ${shelf(e)}</p>${exp}`,'Expiry is calculated from today’s date.',e.c==='r'?'warn':''],
 ['🎯','Purpose',`<p>${m.use}</p><p><b>How it works:</b> ${m.how}</p><p>Category: ${m.cat}</p>`,'Use only as labelled or prescribed.',''],
 ['⚠️','Side Effects',`<p><b>Common</b></p>${list(m.common.map(x=>`<span class="tag">${x}</span>`))}<p><b>Serious</b></p>${list(m.serious.map(x=>`<span class="tag red">${x}</span>`))}`,`<b>Allergy:</b> ${m.allergy.join('; ')}<br><b>Precautions:</b> ${m.pre.join('; ')}`,''],
 ['👨‍👩‍👧','Age Suitability',Object.entries(m.age).map(([k,v])=>`<p><b>${k}:</b> ${v}</p>`).join(''),'Demo text – confirm against the official leaflet.',''],
 ['🏭','Manufacturer Verification',`<p>${m.maker}</p><p>Registration: ${m.reg}</p><p>Authorization: ${m.s==='g'?'Record found (demo)':m.s==='r'?'Alert (demo)':'Unconfirmed'}</p>`,m.note,''],
 ['🧊','Storage & Interactions',`<p>Store in a cool, dry place away from light and out of children’s reach, unless the label says otherwise.</p><p>Interactions: not in the demo database – check an official drug reference and clinical judgment.</p>`,'Always follow the product label and the pharmacist’s advice.','']];}

function show(m,src){
 const e=expiry(m),map={g:['VERIFIED RECORD FOUND','✔ '],o:['VERIFICATION INCOMPLETE','⚠ '],r:['AUTHENTICITY WARNING','⛔ ']};
 const v=$('#verdict');v.className=m.s;
 v.innerHTML=`${map[m.s][1]}${map[m.s][0]}<small>${m.note}${m.s==='r'?' Do not dispense until verified with the appropriate authority.':''}${e.c==='r'?' · Product is EXPIRED.':''}<br><i>Demo database – not a real-time pharmaceutical verification.</i></small>`;
 const cs=cardsFor(m).map(([i,t,b,more,c])=>`<div class="card ${c}" data-more="${more.replace(/"/g,'&quot;')}"><h3>${i} ${t}</h3>${b}</div>`);
 $('#cL').innerHTML=[0,1,2,6].map(i=>cs[i]).join('');$('#cR').innerHTML=[3,4,5,7].map(i=>cs[i]).join('');
 $('#cards').hidden=false;$('#pName').textContent=m.name+' · '+m.str;swap(prod,m.type);
 $('#result').hidden=false;$('#result').scrollIntoView({behavior:'smooth'});
 alarm(m.s==='r'||e.c==='r');save(m,src);
}

/* ---------- scan flow ---------- */
function scan(m,src){stopCam();alarm(false);const bar=$('#prog'),i=bar.querySelector('i'),em=bar.querySelector('em');
 $('#laser').hidden=bar.hidden=false;$('#idle').hidden=true;note('');let p=0;
 const t=setInterval(()=>{p+=3;i.style.width=p+'%';em.textContent=p<55?'Scanning… '+p+'%':'AI analysis… '+p+'%';
  if(p>=100){clearInterval(t);$('#laser').hidden=bar.hidden=true;
   if(m)show(m,src);else{note('No record found in the demo database. A missing record does not prove a product is fake – verify with the manufacturer or regulator.');
    $('#verdict').className='o';$('#verdict').innerHTML='⚠ VERIFICATION INCOMPLETE<small>No record found. Not enough information to confirm authenticity.</small>';$('#cards').hidden=true;$('#result').hidden=false;}}},50);}
const lookup=(q,src='search')=>{q=q.trim().toLowerCase();scan(DB.find(m=>m.code===q||m.name.toLowerCase().includes(q)||m.generic.toLowerCase().includes(q)||m.brand.toLowerCase().includes(q)),src)};

/* camera + barcode */
let stream,loop;
async function startCam(){try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}})}catch{return note('Camera permission denied or unavailable.')}
 const v=$('#cam');v.srcObject=stream;v.hidden=false;$('#preview').hidden=true;$('#idle').hidden=true;await v.play();
 if(!('BarcodeDetector' in window))return note('Live barcode/QR reading is not supported in this browser. Use upload or search.');
 const d=new BarcodeDetector();note('Point the camera at a barcode or QR code…');
 loop=setInterval(async()=>{try{const r=await d.detect(v);if(r.length)lookup(r[0].rawValue,'barcode')}catch{}},600);}
function stopCam(){clearInterval(loop);stream&&stream.getTracks().forEach(t=>t.stop());stream=null;$('#cam').hidden=true}
async function handleFile(f){if(!f||!f.type.startsWith('image/'))return;stopCam();
 const url=URL.createObjectURL(f),im=$('#preview');im.src=url;im.hidden=false;$('#idle').hidden=true;await im.decode().catch(()=>{});
 if('BarcodeDetector' in window){try{const r=await new BarcodeDetector().detect(im);if(r.length)return lookup(r[0].rawValue,'barcode')}catch{}}
 note('No barcode found – reading label text (OCR)…');
 try{if(!window.Tesseract)await new Promise((a,b)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/5.0.5/tesseract.min.js';s.onload=a;s.onerror=b;document.head.append(s)});
  const {data}=await Tesseract.recognize(url,'eng'),t=data.text.toLowerCase();
  scan(DB.find(m=>t.includes(m.name.split(' ')[0].toLowerCase())||t.includes(m.generic.split(' ')[0].toLowerCase())),'ocr');
 }catch{note('OCR could not run (offline?). Try manual search.')}}

/* ---------- alarm ---------- */
let ac,al,muted=false;
function alarm(on){clearInterval(al);$('#mute').hidden=!on;if(!on||muted)return;
 try{ac=ac||new AudioContext();al=setInterval(()=>{if(muted)return;const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=880;g.gain.value=.05;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.25)},700)}catch{}}
$('#mute').onclick=e=>{muted=!muted;e.target.textContent=muted?'🔇 Unmute alarm':'🔊 Mute alarm';muted?clearInterval(al):alarm(true)};

/* ---------- history ---------- */
let H=[];try{H=JSON.parse(localStorage.getItem('ms3d')||'[]')}catch{}
function save(m,src){H.unshift({n:m.name,s:m.s,src,t:new Date().toLocaleString()});H=H.slice(0,30);try{localStorage.setItem('ms3d',JSON.stringify(H))}catch{}renderHist()}
function renderHist(){$('#hist').innerHTML=H.length?H.map(h=>`<li>${h.n} · ${h.s==='g'?'✔':h.s==='r'?'⛔':'⚠'} <small>${h.t} (${h.src})</small></li>`).join(''):'<li>No scans yet.</li>'}
$('#clr').onclick=()=>{H=[];try{localStorage.removeItem('ms3d')}catch{}renderHist()};

/* ---------- dashboard ---------- */
function dash(){const ex=DB.filter(m=>expiry(m).c==='r').length,ne=DB.filter(m=>expiry(m).c==='o').length,low=DB.filter(m=>m.stock<30).length,tot=DB.reduce((a,m)=>a+m.stock,0);
 $('#stats').innerHTML=[['Total medicines',DB.length],['Units in stock',tot],['Low stock',low],['Expired',ex],['Near expiry',ne]].map(([l,v])=>`<div class="card"><h3>${l}</h3><b data-n="${v}">0</b></div>`).join('');
 $$('[data-n]').forEach(el=>{const n=+el.dataset.n;let c=0;const t=setInterval(()=>{c=Math.min(n,c+Math.ceil(n/30));el.textContent=c;c>=n&&clearInterval(t)},30)});
 const mx=Math.max(...DB.map(m=>m.stock));$('#chart').innerHTML=DB.map(m=>`<div class="bar"><span style="width:110px">${m.name}</span><i class="${m.stock<30?'low':''}" style="width:${m.stock/mx*55}%"></i>${m.stock}</div>`).join('');
 const o=DB.map((m,i)=>`<option value="${i}">${m.name}</option>`).join('');$('#c1').innerHTML=o;$('#c2').innerHTML=o;$('#c2').value=1;
 const cmp=()=>{const a=DB[$('#c1').value],b=DB[$('#c2').value];$('#cmp').innerHTML='<table>'+[['Generic','generic'],['Category','cat'],['Form','form'],['Strength','str'],['Price','price'],['Expiry','exp']].map(([l,k])=>`<tr><td><b>${l}</b></td><td>${a[k]}</td><td>${b[k]}</td></tr>`).join('')+'</table>'};
 $('#c1').onchange=$('#c2').onchange=cmp;cmp();renderHist();}

/* ---------- 3D ---------- */
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.3,metalness:.1,...o});
function mk(t){const g=new THREE.Group(),C=THREE.CylinderGeometry,S=THREE.SphereGeometry;
 if(t==='Tablet'){g.add(new THREE.Mesh(new C(1,1,.35,48),M(0xffffff)));g.add(new THREE.Mesh(new THREE.BoxGeometry(2,.05,.06),M(0xcfd8d3)).translateY(.18));g.rotation.x=.9}
 if(t==='Capsule'){[[0xF28C28,.6],[0xffffff,-.6]].forEach(([c,y])=>{g.add(new THREE.Mesh(new C(.5,.5,1.2,32),M(c)).translateY(y));g.add(new THREE.Mesh(new S(.5,32,16),M(c)).translateY(y*2.0*.999+(y>0?0:0)))});g.rotation.z=.8}
 if(t==='Bottle'||t==='Syrup'){const col=t==='Bottle'?0x0F5C45:0xF28C28;g.add(new THREE.Mesh(new C(.8,.8,1.8,40),M(col,{transparent:true,opacity:.85})));g.add(new THREE.Mesh(new C(.45,.45,.4,32),M(0xffffff)).translateY(1.1));g.add(new THREE.Mesh(new C(.82,.82,.7,40),M(0xffffff)));if(t==='Syrup')g.scale.set(1.15,.95,1.15)}
 if(t==='Package'){g.add(new THREE.Mesh(new THREE.BoxGeometry(2.4,1.3,.7),M(0x0F5C45)));g.add(new THREE.Mesh(new THREE.BoxGeometry(2.42,.25,.72),M(0xF28C28)).translateY(.4))}
 return g}
function scene(cv,build,auto){const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=6;sc.add(new THREE.AmbientLight(0xffffff,.7));const l=new THREE.PointLight(0xffd0a0,1.2);l.position.set(4,4,6);sc.add(l);
 const o=build(sc);let dragging=false,px=0,py=0,vx=0,vy=0;
 cv.onpointerdown=e=>{dragging=true;px=e.clientX;py=e.clientY;cv.setPointerCapture(e.pointerId)};cv.onpointerup=()=>dragging=false;
 cv.onpointermove=e=>{if(dragging){vy=(e.clientX-px)*.01;vx=(e.clientY-py)*.01;px=e.clientX;py=e.clientY}};
 const fit=()=>{const w=cv.clientWidth,h=cv.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};new ResizeObserver(fit).observe(cv);fit();
 (function loop(t){requestAnimationFrame(loop);const g=o.main;g.rotation.y+=vy+(auto?.008:.004);g.rotation.x+=vx;vx*=.92;vy*=.92;g.position.y=Math.sin(t/800)*.15;o.each&&o.each(t);r.render(sc,cam)})(0);return o}
let viz,prod;const swap=(o,t,s=1.5)=>{if(o.main)o.sc.remove(o.main);o.main=mk(t);o.main.scale.setScalar(s);o.sc.add(o.main)};
function pickType(t){$$('#types .btn').forEach(b=>b.classList.toggle('on',b.textContent===t));if(viz.main)viz.sc.remove(viz.main);viz.main=mk(t);viz.sc.add(viz.main)}
function init3D(){
 scene($('#heroCanvas'),sc=>{const main=mk('Capsule');main.scale.setScalar(1.6);sc.add(main);const ts=[0,1,2].map(i=>{const t=mk('Tablet');t.scale.setScalar(.45);sc.add(t);return t});
  return{main,each:t=>ts.forEach((x,i)=>{const a=t/1200+i*2.1;x.position.set(Math.cos(a)*2.6,Math.sin(a*1.3)*1.3,Math.sin(a)*1.5);x.rotation.y+=.03})}},true);
 viz=scene($('#vizCanvas'),sc=>{const o={sc,main:mk('Tablet')};o.main.scale.setScalar(1.5);sc.add(o.main);return o});
 prod=scene($('#prodCanvas'),sc=>{const o={sc,main:mk('Tablet')};sc.add(o.main);return o});
 $('#types').innerHTML=['Tablet','Capsule','Bottle','Syrup','Package'].map(t=>`<button class="btn ghost">${t}</button>`).join('');
 $$('#types .btn').forEach(b=>b.onclick=()=>{pickType(b.textContent);viz.main.scale.setScalar(1.5)});pickType('Tablet');viz.main.scale.setScalar(1.5)}

/* background particles */
(function(){const c=$('#bg'),x=c.getContext('2d');let w,h,P=[];const rs=()=>{w=c.width=innerWidth;h=c.height=innerHeight;P=Array.from({length:innerWidth<700?25:55},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.5,v:Math.random()*.4+.1,o:Math.random()<.2}))};rs();addEventListener('resize',rs);
 (function f(){x.clearRect(0,0,w,h);P.forEach(p=>{p.y-=p.v;if(p.y<0)p.y=h;x.fillStyle=p.o?'#F28C28aa':'#3dffb066';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(f)})()})();

/* ---------- wiring ---------- */
$('#names').innerHTML=DB.map(m=>`<option value="${m.name}">`).join('');
DB.forEach(m=>{const b=document.createElement('button');b.className='btn ghost';b.textContent=m.name;b.onclick=()=>lookup(m.code,'demo');$('#demos').append(b)});
$('#bCam').onclick=startCam;$('#bBar').onclick=startCam;$('#bUp').onclick=()=>$('#file').click();$('#file').onchange=e=>handleFile(e.target.files[0]);
$('#bSearch').onclick=()=>$('#q').value&&lookup($('#q').value);$('#q').onkeydown=e=>e.key==='Enter'&&$('#bSearch').click();
const dz=$('#drop');['dragover','dragenter'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('drag')}));
['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('drag')}));dz.addEventListener('drop',e=>handleFile(e.dataTransfer.files[0]));
const cd=$('#cards');
cd.addEventListener('mousemove',e=>{const c=e.target.closest('.card');if(!c)return;const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
 c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.style.setProperty('--rx',(.5-y)*8+'deg');c.style.setProperty('--ry',(x-.5)*8+'deg')});
cd.addEventListener('mouseleave',()=>{},true);cd.addEventListener('mouseout',e=>{const c=e.target.closest('.card');if(c){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}});
cd.addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;$('#mbody').className='card big '+(c.classList.contains('warn')?'warn':'');
 $('#mbody').innerHTML=c.innerHTML+`<hr><p>${c.dataset.more||''}</p><button class="btn" id="mx">Close</button>`;$('#modal').hidden=false;$('#mx').onclick=()=>$('#modal').hidden=true});
$('#modal').onclick=e=>{if(e.target.id==='modal')e.target.hidden=true};addEventListener('keydown',e=>e.key==='Escape'&&($('#modal').hidden=true));
$('#burger').onclick=()=>$('#menu').classList.toggle('open');$('#menu').onclick=()=>$('#menu').classList.remove('open');
const links=$$('#menu a');new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{threshold:.5}).observe&&
 $$('section[id]').forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{threshold:.4}).observe(s));
dash();
try{init3D()}catch(e){console.warn('3D unavailable',e)}
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('off'),500));

/* ---------- shop ads ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let A=[];try{A=JSON.parse(localStorage.getItem('ms3dAds')||'[]')}catch{}
const saveAds=()=>{try{localStorage.setItem('ms3dAds',JSON.stringify(A.filter(a=>!a.tmp)))}catch{$('#adNote').textContent='Storage is full – remove an old promotion.'}};
function renderAds(){$('#adGrid').innerHTML=A.length?A.map((a,i)=>`<div class="card ad">${a.v?`<video src="${esc(a.src)}" controls muted playsinline></video>`:`<img src="${esc(a.src)}" alt="">`}<h3>${esc(a.shop)}</h3><p>${esc(a.text||'')}</p><button class="btn ghost" data-del="${i}">Remove</button></div>`).join(''):'<p>No promotions yet. Add the first one above.</p>'}
$('#adFile').onchange=e=>$('#adNote').textContent=e.target.files[0]?e.target.files[0].name:'';
$('#adAdd').onclick=async()=>{const shop=$('#adShop').value.trim(),text=$('#adText').value.trim(),f=$('#adFile').files[0],u=$('#adUrl').value.trim(),n=$('#adNote');
 if(!shop||!(f||u))return n.textContent='Enter a shop name and add a photo/video or a link.';
 const ad={shop,text};
 if(f){if(f.type.startsWith('video/')){ad.src=URL.createObjectURL(f);ad.v=1;ad.tmp=1}
  else if(f.size>1.5e6)return n.textContent='Photo is too large (max 1.5 MB).';
  else ad.src=await new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(f)})}
 else{if(!/^https?:\/\//i.test(u))return n.textContent='Link must start with http:// or https://';ad.src=u;ad.v=/\.(mp4|webm|ogg)(\?|$)/i.test(u)?1:0}
 A.unshift(ad);saveAds();renderAds();['#adShop','#adText','#adUrl'].forEach(s=>$(s).value='');$('#adFile').value='';
 n.textContent=ad.tmp?'Video added for this session only. Use a video link to keep it after reload.':'Promotion added.'};
$('#adGrid').onclick=e=>{const i=e.target.dataset.del;if(i!==undefined){A.splice(+i,1);saveAds();renderAds()}};
renderAds();
