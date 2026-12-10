{
const W=1080, PH={y:422.61,h:542.79};
// Zona segura: margen de 46.67 px a ambos lados; el cargo termina 46 px antes del divisor del logo (x 822).
const E=window.EMPRESAS[window.EMP_ID], C=E.c, SLUG=window.EMP_ID;
// el cargo termina 46 px antes del divisor del logo de cada empresa
const M={l:46.67,r:1033.33,titleR:E.lineX-46,minT:52,maxT:88.02,maxLines:3};
const DEF={cargo:'Analista de Aduanas',ciudad:'Lima',modal:'Presencial',sub:'ESTAMOS BUSCANDO TALENTO',cta:'Conoce la vacante y postula',tipo:E.fotos[0].id,auto:true,size:88,lh:0.96,
  crop:Object.fromEntries(E.fotos.map(f=>[f.id,f.crop]))};
const KEY=SLUG==='antares-aduanas'?'gt-vacantes-v1':'gt-vacantes-v1-'+SLUG;
let S=JSON.parse(JSON.stringify(DEF));
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)for(const k of ['cargo','ciudad','modal','tipo','auto','size','lh'])if(k in s)S[k]=s[k]}catch(e){}
if(!E.fotos.some(f=>f.id===S.tipo))S.tipo=E.fotos[0].id;
const FOTO=id=>E.fotos.find(f=>f.id===id);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

const $=id=>document.getElementById(id);
const cv=$('cv'), ctx=cv.getContext('2d');
const FAM={r:'Archivo',b:'Archivo',rs:'sustituta (Archivo)',bs:'sustituta (Archivo)'};

const fileImg=(src)=>new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src});

const IMG={};
let LOGOS=null;

function cap(fam,wt){ctx.font=`${wt} 100px ${fam}`;const m=ctx.measureText('H');return (m.actualBoundingBoxAscent||70)/100}
function wrap(c,text,maxW){const out=[];for(const para of text.split('\n')){const ws=para.trim().split(/\s+/).filter(Boolean);let line='';
  for(const w of ws){const t=line?line+' '+w:w;if(c.measureText(t).width<=maxW||!line)line=t;else{out.push(line);line=w}}out.push(line)}return out}

function layoutTitle(c,st=S){
  const text=st.cargo.trim()||' ', maxW=M.titleR-M.l, capR=cap(FAM.b,700), base=372.57, topMin=202;
  const fit=s=>{c.font=`700 ${s}px ${FAM.b}`;const ls=wrap(c,text,maxW);const mw=Math.max(...ls.map(l=>c.measureText(l).width));
    const b1=base-(ls.length-1)*s*st.lh;return {s,ls,b1,lh:st.lh,ok:ls.length<=M.maxLines&&mw<=maxW&&b1-capR*s>=topMin}};
  let a=null;for(let s=M.maxT;s>=M.minT;s-=1){const r=fit(s);if(r.ok){a=r;break}}
  // no entra: se marca como inválido y, solo para dibujar, se busca un tamaño menor que respete la zona
  if(!a){for(let s=M.minT-1;s>=24;s--){const r=fit(s);if(r.ok){r.ok=false;r.max=M.minT;return r}}const r=fit(24);r.ok=false;r.max=M.minT;return r}
  if(st.auto){a.max=a.s;return a}
  const r=fit(Math.min(st.size,a.s));r.max=a.s;return r;
}
// ancho disponible para "Ciudad • Modalidad": del margen izquierdo hasta 40 px antes del botón
function locLayout(c,st=S){c.font=`400 20px ${FAM.r}`;const bw=c.measureText(st.cta).width+24.96,bx=M.r-bw;
  const loc=[st.ciudad.trim(),st.modal.trim()].filter(Boolean).join(' • ');return {loc,bx,bw,ok:c.measureText(loc).width<=bx-40-M.l}}
function valid(st){return layoutTitle(ctx,st).ok&&locLayout(ctx,st).ok&&st.cargo.split('\n').length<=M.maxLines}

function draw(c,k){
  c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,W,W);
  c.fillStyle=C.strip;c.fillRect(0,1049.77,W,30.23);
  c.fillStyle=C.band;c.fillRect(0,965.4,W,94.85);
  c.fillStyle='#efefef';c.fillRect(0,0,W,424.6);
  const im=IMG[S.tipo];
  if(im){const p=S.crop[S.tipo],base=Math.max(W/im.width,PH.h/im.height)*p.zoom,dw=im.width*base,dh=im.height*base;
    c.save();c.beginPath();c.rect(0,PH.y,W,PH.h);c.clip();c.drawImage(im,-(dw-W)*p.fx,PH.y-(dh-PH.h)*p.fy,dw,dh);c.restore()}
  else{c.fillStyle='#d4d7de';c.fillRect(0,PH.y,W,PH.h);c.fillStyle='#7a8094';c.font=`700 34px ${FAM.b}`;c.textAlign='center';c.fillText('Foto pendiente: '+FOTO(S.tipo).label.toLowerCase(),W/2,PH.y+PH.h/2+12);c.textAlign='start'}
  if(LOGOS)c.drawImage(LOGOS,0,0,W,W);
  c.textBaseline='alphabetic';c.fillStyle=C.ink;
  c.font=`400 26.31px ${FAM.r}`;fitText(c,S.sub,46.67,168.43,740,26.31,400,FAM.r);
  const t=layoutTitle(c);c.font=`700 ${t.s}px ${FAM.b}`;c.fillStyle=C.ink;
  t.ls.forEach((l,i)=>c.fillText(l,46.67,t.b1+i*t.s*t.lh));
  // botón
  const L=locLayout(c),bw=L.bw,bx=L.bx;
  c.fillStyle=C.strip;c.beginPath();c.roundRect?c.roundRect(bx,995.68,bw,35.31,4.92):c.rect(bx,995.68,bw,35.31);c.fill();
  c.fillStyle=C.pill;fitText(c,S.cta,bx+12.48,1020.13,bw-24.96,20,400,FAM.r);
  c.fillStyle=C.loc;
  fitText(c,L.loc,M.l,1020.13,bx-40-M.l,20,400,FAM.r);
  return t;
}
function fitText(c,txt,x,y,maxW,size,wt,fam){let s=size;c.font=`${wt} ${s}px ${fam}`;while(s>10&&c.measureText(txt).width>maxW){s-=.5;c.font=`${wt} ${s}px ${fam}`}c.fillText(txt,x,y)}

function guides(c){c.save();c.setLineDash([8,6]);c.lineWidth=2;c.strokeStyle='rgba(255,40,120,.85)';[[M.l,0,M.l,W],[M.r,0,M.r,W],[M.titleR,190,M.titleR,424]].forEach(([a,b,x,y])=>{c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()});c.restore()}
function render(){const t=draw(ctx,1);const pend=!FOTO(S.tipo).src;const okAll=!pend&&t.ok&&locLayout(ctx).ok&&S.cargo.split('\n').length<=M.maxLines;
  $('dJpg').disabled=$('dPdf').disabled=!okAll;$('err').textContent=okAll?'':pend?'Falta la foto definitiva de '+FOTO(S.tipo).label.toLowerCase()+': esta opción se podrá descargar cuando se cargue.':'La pieza se sale de la plantilla: acorta el cargo, la ciudad o la modalidad, o baja el interlineado. La descarga se activa cuando todo entre.';
  $('lhVal').textContent=S.lh.toFixed(2);if($('guides').checked)guides(ctx);$('size').max=Math.round(t.max||M.maxT);$('sizeNote').textContent=`${Math.round(t.s)} px · ${t.ls.length} ${t.ls.length===1?'línea':'líneas'}`;if(S.auto)$('size').value=Math.round(t.s)}

/* ---- UI ---- */
const binds=['cargo','ciudad','modal'];
function sync(){binds.forEach(k=>$(k).value=S[k]);$('auto').checked=S.auto;$('size').disabled=S.auto;$('size').value=S.size;$('lh').value=S.lh;
  document.querySelectorAll('#tipos button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===S.tipo));
  $('prov').textContent=FOTO(S.tipo).prov?'Foto provisional: todavía falta la imagen definitiva para este tipo de puesto.':'';
}
const LIM={cargo:['limCargo','Llegaste al límite: el cargo ya no entra en el espacio del título. Prueba con un nombre más corto.'],
  ciudad:['limLoc','Llegaste al límite: ciudad y modalidad ya ocupan todo el ancho disponible.'],modal:['limLoc','Llegaste al límite: ciudad y modalidad ya ocupan todo el ancho disponible.']};
const BLK={};
binds.forEach(k=>$(k).addEventListener('input',e=>{const el=e.target,prev=S[k],nx=Object.assign({},S,{[k]:el.value}),grow=el.value.length>prev.length;
  if(!grow)BLK[k]=false;
  if((grow&&BLK[k])||(!valid(nx)&&(valid(S)||grow))){BLK[k]=true;const pos=Math.max(0,el.selectionStart-(el.value.length-prev.length));el.value=prev;el.setSelectionRange(pos,pos);$(LIM[k][0]).textContent=LIM[k][1];return}
  $(LIM[k][0]).textContent=el.value.length>=el.maxLength?`Máximo ${el.maxLength} caracteres.`:'';S[k]=el.value;save();render()}));
$('guides').onchange=render;
const setTipo=t=>{S.tipo=t;save();sync();render()};
{const g=$('tipos');g.classList.add('n'+Math.min(E.fotos.length,3));E.fotos.forEach(f=>{const b=document.createElement('button');b.type='button';b.dataset.id=f.id;b.textContent=f.label;b.onclick=()=>setTipo(f.id);g.appendChild(b)});
  if(E.fotos.length===1)$('tipoBox').hidden=true}
$('auto').onchange=e=>{S.auto=e.target.checked;if(!S.auto)S.size=+$('size').value;$('size').disabled=S.auto;save();render()};
// tamaño e interlineado: si el valor pedido rompe la plantilla, se queda en el máximo que sí entra
$('size').oninput=e=>{let v=+e.target.value;while(v>M.minT&&!valid(Object.assign({},S,{size:v})))v--;S.size=v;e.target.value=v;save();render()};
$('lh').oninput=e=>{let v=+e.target.value;const asked=v;while(v>0.85&&!valid(Object.assign({},S,{lh:v})))v=+(v-0.01).toFixed(2);
  S.lh=v;e.target.value=v;$('limTit').textContent=v<asked?`Con este cargo el interlineado máximo es ${v.toFixed(2)}.`:'';save();render()};
/* ---- tipografía ---- */
function fontNote(){$('fontState').innerHTML='';const a=document.createElement('span');const good=FAM.r!=='Archivo'&&FAM.b!=='Archivo';a.className=good?'ok':'warn';
  a.textContent=`Regular: ${FAM.rs} · Bold: ${FAM.bs}.`+(good?'':' Si tienes los archivos .otf de PP Formula Extended, cárgalos aquí para que la pieza salga con la tipografía oficial.');$('fontState').appendChild(a)}
async function face(name,src,wt){try{const f=new FontFace(name,src,{weight:wt});await f.load();document.fonts.add(f);return true}catch(e){return false}}
async function initFonts(){
  try{await document.fonts.load('700 40px Archivo');await document.fonts.load('400 40px Archivo')}catch(e){}
  if(await face('GTR',"local('PP Formula Extended Regular'),local('PPFormula-ExtendedRegular'),local('PP Formula Extended')",'400')){FAM.r='GTR';FAM.rs='PP Formula (instalada)'}
  if(await face('GTB',"local('PP Formula Extended Bold'),local('PPFormula-ExtendedBold')",'700')){FAM.b='GTB';FAM.bs='PP Formula (instalada)'}
  for(const [k,n,w] of [['r','GTUR','400'],['b','GTUB','700']]){let d=null;try{d=localStorage.getItem('gt-font-'+k)}catch(e){}
    if(d&&await face(n,`url(${d})`,w)){FAM[k]=n;FAM[k+'s']='PP Formula (cargada)'}}
  fontNote();render();
}
for(const [id,k,n,w] of [['fR','r','GTUR2','400'],['fB','b','GTUB2','700']]){
  $(id).onchange=async e=>{const f=e.target.files[0];if(!f)return;const buf=await f.arrayBuffer();const nm=n+Date.now();
    if(await face(nm,buf,w)){FAM[k]=nm;FAM[k+'s']='PP Formula (cargada)';
      const rd=new FileReader();rd.onload=()=>{try{localStorage.setItem('gt-font-'+k,rd.result)}catch(err){}};rd.readAsDataURL(f)}
    else{FAM[k+'s']='no se pudo leer el archivo'}fontNote();render();e.target.value=''}}

/* ---- exportar ---- */
let DL=null;
(async()=>{try{DL=window.claude&&window.claude.use?await window.claude.use('downloads'):null}catch(e){DL=null}})();
const msg=t=>$('msg').textContent=t;
function fname(ext){const clean=s=>s.normalize('NFC').replace(/[^\p{L}\p{N} ._-]/gu,'').replace(/\s+/g,' ').trim();
  return clean(`Vacante ${E.name} - ${S.cargo.replace(/\n/g,' ')} - ${S.ciudad}`).slice(0,120)+'.'+ext}
function out(k){const c=document.createElement('canvas');c.width=c.height=W*k;draw(c.getContext('2d'),k);return c}
const toBlob=(c,q)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
async function give(name,blob){
  if(DL){try{await DL.save({filename:name,data:blob});msg('Listo: '+name);return}
    catch(e){if(e&&e.code==='declined'){msg('Descarga cancelada.');return}if(e&&e.code==='rate_limited'){msg('Espera un momento y vuelve a intentar.');return}}}
  if(window.top===window){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);msg('Listo: '+name);return}
  if(name.endsWith('.jpg')){$('mdlImg').src=URL.createObjectURL(blob);$('mdl').classList.add('on');msg('')}
  else msg('Esta vista no permite descargar el PDF. Abre la página en claude.ai desde un navegador de escritorio.');
}
$('dJpg').onclick=async()=>{msg('Generando JPG…');const b=await toBlob(out(+$('res').value),.95);give(fname('jpg'),b)};
$('dPdf').onclick=async()=>{if(!window.jspdf){msg('Cargando el generador de PDF, intenta en un segundo…');return}
  msg('Generando PDF…');const k=Math.max(2,+$('res').value),c=out(k);
  const pdf=new window.jspdf.jsPDF({orientation:'p',unit:'px',format:[W,W],hotfixes:['px_scaling'],compress:true});
  pdf.addImage(c.toDataURL('image/jpeg',.95),'JPEG',0,0,W,W);give(fname('pdf'),pdf.output('blob'))};
$('mdlX').onclick=()=>$('mdl').classList.remove('on');

/* ---- arranque ---- */
sync();render();
(async()=>{const fs=E.fotos.filter(f=>f.src);const r=await Promise.all([fileImg(`../logos/${SLUG}.svg`),...fs.map(f=>fileImg(`../img/${SLUG}/${f.src}`))]);LOGOS=r[0];fs.forEach((f,i)=>IMG[f.id]=r[i+1]);render();initFonts()})();
}
