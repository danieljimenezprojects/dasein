// La película: reparte el tiempo entre las frases, sigue al lector y pinta.
(async()=>{
const $=s=>document.querySelector(s),doc=document.documentElement,P=typeof Papel!=='undefined'&&typeof RECORTES!=='undefined'&&Papel;
if(!P){doc.classList.add('sin-mundo');$('nav').remove();$('#empezar').remove();return}
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches,PX=95; // píxeles de rueda por segundo de película
// --- cuánto dura cada cosa, en segundos
const ANTES=[2.6,.6,1,.6,2.4,1.6,.6,.8,1.6,1.8],SALE=[.3,5.5,1.2,5,3.6,2.2,1.4,2.2,2.2,18.5],TITULO=3.4;
// la tensión: segundos de espera antes de una frase
const ESPERA=[[/^A él le acaba/,1.6],[/^No hizo nada/,1.4],[/^y, además, en otra/,.9],[/^Nadie responde/,3.6],[/^sin amarres/,1.2],[/^Yo sigo sin/,1.5],[/^Lo sé/,1.5],[/^Y salta/,.8],[/^Quiero que te acerques/,1],[/^Toca un tú/,1.8],[/^Yo también amé/,1],[/^Aun así/,.8]],
// y segundos de quietud después
 QUEDA=[[/^Nadie responde/,1.6],[/^No hizo nada/,1.2],[/^sin amarres/,3],[/^Se convierte en miles/,3],[/^Uno se ha parado|^Siempre hay uno/,1],[/^Piensa que|^porque no entiende/,1],[/^como actores/,2.4],[/^y era el paraguas/,2.4],[/^Quiero que te/,1.6],[/^Yo sigo sin/,2],[/^Me gustó/,.8],[/^Yo también amé/,1.8],[/^Lo sé/,2.2],[/^La mía no sale/,1.8],[/^a unos labios/,2],[/^Ya me preocuparé/,1.4],[/^porque no entiende/,1],[/^Aun así/,1.6]],
 mas=(L,s)=>L.reduce((a,[r,v])=>a+(r.test(s)?v:0),0);
const I=[],F=[],N=[],FIN=[];let t=0;const trozos=[];
document.querySelectorAll('section').forEach((s,n)=>{const c=n;I[c]=t;t+=ANTES[c];F[c]=[];N[c]=[];
 s.querySelectorAll('p').forEach(p=>{const f={s:[],fin:0},narra=p.className==='narra';if(!narra&&!F[c].length&&c<9)t+=TITULO;const sp=[...p.children];if(c===8&&narra&&F[c].length)FIN[8]={salta:t};sp.forEach((e,i)=>{const s=e.textContent.trim();t+=mas(ESPERA,s);f.s.push(t);t+=mas(QUEDA,s)+1.15+e.textContent.trim().split(/\s+/).length*.235});
  t+=.9;f.fin=t;sp.forEach((e,i)=>trozos.push({e,a:f.s[i],b:t,p}));t+=.55;(narra?N:F)[c].push(f);if(!narra){const g=new Image;g.src=RECORTES['cara_'+p.className].img;g.alt=p.className==='el'?'Él:':'Ella:';p.prepend(g);trozos.push({e:g,a:f.s[0],b:f.fin,p,cara:1})}});
 if(c===1)FIN[1]={sube:t-.6,roce:F[1][3].s[0]+1.7,pof:N[1][1].s[0]-2.7};if(c===9)FIN[9]={vuelve:t+.3,arco:t+1.6,sube:t+7.2,pip:t+11.2};
 t+=SALE[c]});
const TOTAL=t;
// cada palabra es un recorte: las voces llegan palabra a palabra; quien narra, de una vez
const quietas=matchMedia('(prefers-reduced-motion: reduce)').matches,bota=(e,v=1)=>Math.abs(Math.sin(e*v)),s01=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
// el truco de cada capítulo: [frase, palabras, por letras, (segundos, i, n) => [x, y, giro, ancho, alto, opacidad] en em]
const TRUCOS=[
 [/me rozó la piel/,['rozó'],0,e=>{const k=s01(1.2,2.2,e);return[k*.12,0,k*2.5,1,1,1]}],
 [/^como actores/,['papel'],0,e=>{const k=s01(2.6,4,e);return[0,(1-k)*.12,0,1,1,k]}],
 [/^Susurro/,['«Te','quiero»'],0,(e,i)=>{const k=s01(1.1,1.9,e);return[k*(i?-.5:.6),k*.25,k*-8,1-k*.55,1-k*.7,1-k*.72]}],
 [/^sin amarres/,'*',1,(e,i)=>{const k=s01(1.1,5.5,e);return[k*Math.sin(i*2.3)*.16,k*(Math.sin(i*1.9+1)*.36+.1*Math.sin(e*.9+i)),k*Math.sin(i*3.1)*24,1,1,1]}],
 [/^Se convierte/,['miles','de','caballos','galopando.'],1,(e,i)=>{const k=s01(.9,1.6,e-i*.03);return[k*.05*Math.sin(e*4-i*.4),-k*.15*bota(e*2.6-i*.3),k*3*Math.sin(e*5.2-i*.6),1,1,1]}],
 [/^Yo sigo sin/,['lo','que','pienso.'],0,e=>{const k=s01(2,3.1,e);return[0,-k*.18,0,1,1-k*.62,1-k*.3]}],
 [/^y era el paraguas/,['llovía.'],1,(e,i)=>{const u=e-1.6-i*.24,v=Math.min(1,Math.max(0,u/1.3)),w=s01(2,3.2,u);return w?[0,-(1-w)*.12,0,1,1,w]:[0,v*v*1.7,0,1,1+v*.35,1-v]}],
 [/^Quiero que te/,'*',0,(e,i,n)=>{const k=s01(1.2,3.4,e);return[(n/2-.5-i)*.17*k,0,0,1,1,1]}]];
for(const z of trozos){if(z.cara)continue;const s=z.e.textContent.trim(),voz=z.p.className!=='narra',tr=quietas?null:TRUCOS.find(x=>x[0].test(s));if(quietas||!voz&&!tr)continue;
 z.pal=[];const oye=document.createElement('b');oye.textContent=s;const ve=document.createElement('i');ve.setAttribute('aria-hidden','true');z.e.textContent='';z.e.append(oye,ve);const ps=s.split(' ');let nt=0;const lote=[];
 ps.forEach((w,j)=>{if(j)ve.append(' ');const h=document.createElement('u');ve.append(h);const mio=tr&&(tr[1]==='*'||tr[1].includes(w)),q={h,j,voz};z.pal.push(q);if(mio&&tr[2]){q.le=[...w].map(l=>{const g=document.createElement('u');g.textContent=l;h.append(g);const o={h:g,i:nt++};lote.push(o);return o})}else{h.textContent=w;if(mio){q.i=nt++;lote.push(q)}}});
 z.tr=tr;z.nt=nt}
const pega=(h,m,a=1)=>{h.style.transform=m?`translate(${m[0].toFixed(3)}em,${m[1].toFixed(3)}em) rotate(${m[2].toFixed(2)}deg) scale(${m[3].toFixed(3)},${m[4].toFixed(3)})`:'';h.style.opacity=(m?m[5]*a:a).toFixed(3)};
function palabras(z,p){const e=p-z.a;if(e<-.1||p>z.b){if(z.viva){z.viva=0}return}if(z.viva&&!z.tr&&e>z.pal.length*.11+1)return;z.viva=1;
 for(const q of z.pal){const k=q.voz?s01(q.j*.1,q.j*.1+.5,e):1,ll=[0,(1-k)*.22,(1-k)*(q.j%2?1.5:-1.5),1,1,1];if(q.i!=null){const m=z.tr[3](e,q.i,z.nt);pega(q.h,k<1?[m[0],m[1]+ll[1],m[2]+ll[2],m[3],m[4],m[5]]:m,k)}else pega(q.h,k<1?ll:null,k);if(q.le)for(const l of q.le)pega(l.h,z.tr[3](e,l.i,z.nt))}}
doc.style.overflowY='scroll';const largo=document.createElement('div');largo.style.height=`calc(${TOTAL*PX}px + 100vh)`;largo.setAttribute('aria-hidden','true');document.body.append(largo);
await P.cargar();const M=montar(P,I,F,FIN,N);
// los títulos, con la letra del autor, van delante de la cámara
const titulos=[1,2,3,4,5,6,7,8].map(c=>{const q={t:P.T['r_titulo'+c],ax:.5,ay:.5,c:[1,.95,.85],a:0,s:0,luz:1,rx:0,ry:0,rz:0};q.a0=F[c][0].s[0]-TITULO-.1;q.b0=F[c][0].s[0]-.35;return q});
const oscuro=[1,0,1,1,0,1,0,0,0,1]; // capítulos de fondo claro: tinta oscura
let p=0,meta=0,real=0,marcha=false,empezado=false,ult=0,toque=-9,viento=0,n=0;
const su=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
// al reproducir, la página solo se pone al día de vez en cuando: moverla en cada fotograma dejaba ver el fondo
let puesto=-9;const alDia=()=>{puesto=meta*PX;scrollTo(0,puesto)};
const leer=()=>{if(marcha&&performance.now()-toque>1400&&Math.abs(scrollY-puesto)<4)return;meta=Math.max(0,scrollY/PX)};
const cab=$('header'),tinta=(c,k)=>{const o=oscuro[c];doc.style.backgroundColor=['#f6ecd8','#141b4d','#f0a24a','#b9e3d6','#1c1240','#ffb3c9','#3a1748','#24568f','#120812','#f4f1ea'][c];doc.style.setProperty('--texto',o?'#231a45':'#fbf3e4');doc.style.setProperty('--sombra',o?'rgba(255,248,225,.85)':'rgba(10,8,40,.6)')};let cAnt=-1;
// la frase lee el cielo que tiene detrás: elige tinta, y una neblina de ese mismo color vela lo que pase por debajo
const lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,brillo=c=>.2126*lin(cl1(c[0]))+.7152*lin(cl1(c[1]))+.0722*lin(cl1(c[2])),cl1=v=>Math.min(1,Math.max(0,v));
const alto=p=>{const e=M.cielo(p);return e.cielo.map((v,i)=>v*.92+e.suelo[i]*.08)},rgb=c=>c.map(v=>Math.round(cl1(v)*255)).join(' ');
const frases=[...document.querySelectorAll('section p')].map(e=>{const z=trozos.filter(z=>z.p===e);return{e,a:Math.min(...z.map(z=>z.a)),b:Math.max(...z.map(z=>z.b))}});
function velar(p){for(const f of frases){const v=su(f.a-.2,f.a+.7,p)*(1-su(f.b-.5,f.b,p));if(v===f.v)if(!v)continue;if(v&&!f.v){const o=brillo(alto((f.a+f.b)/2))>.2;f.e.style.setProperty('--texto',o?'#1f1740':'#fffaf0')}f.v=v;f.e.style.setProperty('--v',v);if(v)f.e.style.setProperty('--niebla',rgb(alto(p)))}}
function escribir(p){velar(p);for(const z of trozos){if(z.pal)palabras(z,p);const a=quieto?+(p>=z.a-.05&&p<z.b):su(z.a,z.a+.8,p)*(1-su(z.b-.5,z.b,p));if(a!==z.v){z.v=a;z.e.style.opacity=a;if(!z.cara)z.e.style.transform=quieto?'':`translateY(${(1-su(z.a,z.a+.9,p))*14-su(z.b-.5,z.b,p)*10}px)`}}
 const o=1-su(.4,2.2,p);cab.style.opacity=o;cab.style.visibility=o?'visible':'hidden';let c=M.cap(p+1.2);if(!c&&p>N[0][2].s[0]+.6)c=1;if(c!==cAnt){cAnt=c;tinta(c)}}
function dibujar(){const asp=P.asp,[v,e]=M.cuadro(p,real,asp);
 titulos.forEach((q,i)=>{const a=su(q.a0,q.a0+.9,p)*(1-su(q.b0-.7,q.b0,p));q.a=a;if(!a)return;const d=8,alto=d/e.F,w=Math.min(alto*asp*.86,alto*1.02);q.w=w;q.h=w*q.t.h/q.t.w;q.x=e.c[0];q.y=e.c[1]+alto*(asp<1?.27:.25);q.z=e.c[2]+d;q.k=e.c[2]+.5;q.rev=su(q.a0,q.a0+1.9,p)*1.03;q.c=oscuro[i+1]?[.13,.1,.28]:[1,.96,.87];e.foco=e.foco;v.push(q)});
 n=P.pintar(v,e)}
let fAnt=-1;
function avanzar(s){real+=quieto?0:s;
 if(marcha&&!quieto&&performance.now()-toque>1400){const m=Math.min(TOTAL,meta+s);if(m!==meta){meta=m;if(meta*PX-puesto>PX*2||puesto>meta*PX)alDia()}else parar()}
 const a=p;p+=(meta-p)*(1-Math.exp(-s*(marcha?7:5)));if(Math.abs(meta-p)<.002)p=meta;viento+=((p-a)/Math.max(s,.001)-viento)*Math.min(1,s*4);
 if(quieto){// sin travelling: un plano fijo por frase, con fundido
  const z=trozos.filter(z=>!z.cara&&z.a<=meta).pop(),q=meta<2?0:meta>FIN[9].pip?TOTAL:z?Math.min(z.a+1.6,z.b):0;const k=q;p=meta;escribir(meta);if(k!==fAnt){fAnt=k;const cv=$('#mundo');cv.style.opacity=0;setTimeout(()=>{const g=p;p=k;dibujar();p=g;cv.style.opacity=1},380)}Sonido.poner(M.cap(p),p,0,F,FIN,I,N);return}
 escribir(p);dibujar();Sonido.poner(M.cap(p),p,viento,F,FIN,I,N)}
let ant=0,manual=false;let ds=[],antes=0,tope=false;const vuelta=t=>{const d=t-ant,s=Math.min(.25,d/1000||0);ant=t;
 // si el equipo va justo, menos resolución
 // (y si bajarla no lo acelera, el freno es otro: se devuelve y no se insiste)
 if(!quieto&&d<120&&!manual&&!tope){ds.push(d);if(ds.length===90){const m=ds.sort((a,b)=>a-b)[45];ds=[];if(antes&&m>antes*.88){P.afinar();tope=true}else antes=m>23&&P.aligerar()?m:0}}if(!manual)avanzar(s);requestAnimationFrame(vuelta)};
const bm=$('#marcha'),bs=$('#sonido');
// que la pantalla no se apague mientras se proyecta sola
let wl;const vela=async()=>{try{if(marcha&&!document.hidden&&(!wl||wl.released)){wl=await navigator.wakeLock.request('screen');if(!marcha)wl.release()}}catch{}};document.addEventListener('visibilitychange',vela);
function andar(){marcha=true;vela();Sonido.callar(false);bm.textContent='parar';if(meta>=TOTAL-.1){scrollTo(0,0);meta=p=0}}
function parar(){if(marcha)alDia();marcha=false;wl?.release();bm.textContent=meta>=TOTAL-.1?'otra vez':'seguir'}
bm.onclick=()=>{if(marcha){parar();if(meta<TOTAL-.1)Sonido.callar(true)}else andar()};
bs.onclick=()=>{const o=Sonido.cambiar();bs.textContent=o?'quitar sonido':'poner sonido';bs.setAttribute('aria-pressed',o)};
$('#empezar').onclick=()=>{if(!Sonido.puesto())bs.click();if(quieto){scrollTo(0,N[0][0].s[0]*PX+90);bm.hidden=false;bm.textContent='siguiente';bm.onclick=()=>{const q=trozos.find(z=>!z.cara&&z.a>meta+.95),fin=meta>=TOTAL-.5;scrollTo(0,fin?0:(q?q.a+.9:TOTAL)*PX)};bm.focus({preventScroll:true});return}bm.hidden=false;andar();bm.focus({preventScroll:true})};
addEventListener('scroll',leer,{passive:true});
const mano=()=>{if(marcha&&performance.now()-toque>1400)alDia();toque=performance.now();Sonido.callar(false);if(!quieto)bm.hidden=false};addEventListener('wheel',mano,{passive:true});addEventListener('touchmove',mano,{passive:true});
addEventListener('keydown',e=>{if(e.key===' '&&e.target.tagName!=='BUTTON'&&!quieto){e.preventDefault();bm.hidden=false;bm.click()}else if(/^(Arrow|Page|Home|End)/.test(e.key)){mano();if(/^Arrow(Right|Left)$/.test(e.key)||quieto&&/^Arrow(Up|Down)$/.test(e.key)){e.preventDefault();const d=/Right|Down/.test(e.key)?1:-1,l=trozos.filter(z=>!z.cara).map(z=>z.a),q=d>0?l.find(a=>a>meta+.95):[...l].reverse().find(a=>a<meta-1.2);scrollTo(0,((q??(d>0?TOTAL:0))+(q==null?0:.9))*PX)}}});
addEventListener('resize',()=>{P.tam();if(quieto&&fAnt>=0){const g=p;p=fAnt;dibujar();p=g}});P.tam();
// si el sistema retira la tarjeta gráfica, se vuelve al mismo segundo
$('#mundo').addEventListener('webglcontextlost',e=>e.preventDefault());$('#mundo').addEventListener('webglcontextrestored',()=>location.replace('?t='+Math.floor(meta)));
if(!marcha)bm.textContent='seguir';
const ini=+new URLSearchParams(location.search).get('t');history.scrollRestoration='manual';scrollTo(0,(ini||0)*PX);leer();p=meta;
if(ini&&!quieto)bm.hidden=false;$('#mundo').style.opacity=1;$('#empezar').disabled=false;$('#empezar').textContent='empezar';
requestAnimationFrame(vuelta);
// consola: dasein.ir(segundo o 'capítulo.frase'), dasein.estado()
window.dasein={ir(x){let s=x;if(typeof x==='string'){const [c,f]=x.split('.').map(Number);s=f?F[c][f-1].s.at(-1)+1.2:I[c]}manual=true;meta=p=s;scrollTo(0,s*PX);real=s+20;escribir(p);dibujar();return s},seguir(){manual=false},estado:()=>({p,meta,TOTAL,n,cap:M.cap(p),I,N,FIN,marcha,cam:M.camara(p).c.map(v=>+v.toFixed(1))}),F,I};
})();
