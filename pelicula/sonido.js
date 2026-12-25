// Sonido generado. Un piano con sordina para ella y una respuesta silbada para él.
// Todo en tono mayor menos el 4 y el 8, que se quedan sin resolver; el 9 los resuelve.
const Sonido=(()=>{let ac,sal,on=false,eco,sala,salaG,vi,ll,ma,re,sig=0,paso=0,cap=-1,pa=0,lat=0,air=0,mudez=false;
const TEMA=[7,9,12,9,4],INI=[174.6,[0,4,7,14],.7]; // la hoja en blanco conserva su música
const ELLA=[[[7,1],[9,1],[12,1]],[[9,2],[4,1]],[[5,1],[7,1],[9,1]],[[7,3]],[[7,1],[9,1],[12,1]],[[16,2],[12,1]],[[14,2],[11,1]],[[12,3]]],
 EL=[[],[],[],[],[[4,3]],[[0,1],[4,1],[9,1]],[[7,2],[5,1]],[[4,3]]],
 RESP=[[[4,3]],[[0,1],[4,1],[9,1]],[[7,2],[5,1]],[[4,3]]];
const A={I:[2,4,7],ii:[2,5,9],IV:[-3,0,7],V:[-1,2,7],vi:[-3,4,7]},BAJO={I:0,ii:2,IV:5,V:7,vi:9},DO='I vi IV V'.split(' '),RE='I vi ii V'.split(' '),LA='vi IV ii V'.split(' ');
// tónica, acordes, pulsos por minuto, voz de ella, voz de él, acompañamiento
const Q=[0,{h:174.6},{h:174.6,a:RE,m:76,v:'piano',b:1},{h:196,a:['I','IV','ii','V'],m:104,v:'silbo',b:1,cuatro:1},{h:174.6,a:LA,m:56,v:'piano'},{h:196,a:RE,m:132,v:'piano',b:1,el:'silbo'},{h:196,a:RE,m:84,v:'piano',el:'silbo',b:1,x:1},{h:174.6,a:DO,m:78,v:'celesta',b:1,reves:1},{h:196,a:LA,m:66,v:'piano',x:1},{h:196,a:DO,m:66,v:'piano',el:'silbo',x:1,b:1}];
// la primera noche: el piano de la hoja en blanco, sin compás de vals. Cada compás: mano izquierda, colchón y lo que ella no se atreve a decir [nota, pulso]
const NOCHE=[[[-12,-5,2,4],[0,7,14],[[7,1],[9,2],[12,3]]],[[-7,0,4,9],[5,12,16],[[9,0],[4,2.5]]],[[-8,0,7,12],[0,7,16],[[7,1],[9,2]]],[[-5,0,2,7],[7,12,14],[[7,0],[5,2]]],
 [[-3,0,4,7],[9,12,16],[[7,1],[9,2],[16,3]]],[[-7,0,4,9],[5,12,16],[[14,0],[12,2]]],[[-5,0,2,7],[7,12,14],[[7,1.5],[9,3]]],[[-12,-5,2,7],[0,7,14],[[7,0]]]],
 // y él, una octava más abajo, contesta tarde y poco
 TIMIDO=[0,[[4,3.5]],0,[[2,3.5]],0,[[4,3.5]],0,[[4,2],[2,3]]];
const VOZ={piano:[[[1,1],[2,.32],[3,.1],[4,.05]],.009,2.6],aire:[[[1,1],[2,.12]],.7,.9,1],celesta:[[[1,1],[2,.12],[4,.3]],.004,1.8],silbo:[[[1,1],[2,.04]],.07,.15,1]};
const ga=v=>{const g=ac.createGain();g.gain.value=v;return g},hz=(b,s)=>b*2**(s/12);
function ruido(tipo,f,q){const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;n.buffer=b;n.loop=true;const k=ac.createBiquadFilter();k.type=tipo;k.frequency.value=f;k.Q.value=q;const g=ga(0);n.connect(k).connect(g).connect(sal);n.start();return{g:g.gain,f:k.frequency}}
function camara(seg,caida){const c=ac.createConvolver(),b=ac.createBuffer(2,ac.sampleRate*seg|0,ac.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**caida}c.buffer=b;return c}
function crear(){if(navigator.audioSession)navigator.audioSession.type='playback'; // en iPhone, que suene con el interruptor en silencio
 ac=new(window.AudioContext||webkitAudioContext);sal=ga(0);const co=ac.createDynamicsCompressor();sal.connect(co).connect(ac.destination);
 eco=camara(3.2,3.2);const e=ga(.5);eco.connect(e).connect(sal); // solo para la hoja en blanco
 sala=ac.createBiquadFilter();sala.type='highpass';sala.frequency.value=250;salaG=ga(.24);sala.connect(camara(1.5,2.6)).connect(salaG).connect(sal);
 vi=ruido('bandpass',420,.6);ll=ruido('highpass',3200,.4);ma=ruido('lowpass',520,.3);re=ruido('bandpass',500,.7)}
// un instrumento: los que se sostienen (silbido, acordeón) duran d; los demás se apagan solos
function voz(n,f,t,v,d=0){const [ps,at,ca,sost]=VOZ[n],m=ga(1);m.connect(sal);if(n==='piano'||n==='aire'){const e=ga(.4);m.connect(e).connect(eco)}else m.connect(sala);
 for(const [k,am] of ps){const o=ac.createOscillator(),g=ga(0),c=ca*(k>1.1?.5:1),x=v*am,fin=sost?t+Math.max(at,d)+c:t+at+c;o.type='sine';o.frequency.value=f*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(x,t+at);if(sost){g.gain.setValueAtTime(x,t+Math.max(at,d));g.gain.linearRampToValueAtTime(0,fin)}else g.gain.exponentialRampToValueAtTime(.0002,fin);
  if(n==='silbo'){const l=ac.createOscillator(),h=ga(f*k*.005);l.frequency.value=5;l.connect(h).connect(o.frequency);l.start(t);l.stop(fin+.05)}o.connect(g).connect(m);o.start(t);o.stop(fin+.05)}}
function nota(f,t,v,c){const o=ac.createOscillator(),g=ga(0),largo=c?3.4:2.2;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(c?.09:.008));g.gain.exponentialRampToValueAtTime(.0004,t+largo);o.connect(g);g.connect(sal);g.connect(eco);o.start(t);o.stop(t+largo+.1);const p=ac.createOscillator(),h=ga(0);p.frequency.value=f*(c?2.005:3.01);h.gain.setValueAtTime(v*.22,t);h.gain.exponentialRampToValueAtTime(.0003,t+largo*.35);p.connect(h).connect(eco);p.start(t);p.stop(t+largo)}
function colchon(b,s2,t,d,v){s2.forEach((s,i)=>{const o=ac.createOscillator(),k=ac.createBiquadFilter(),g=ga(0);o.type='sawtooth';o.frequency.value=hz(b/2,s)*(1+(i%2?.003:-.003));k.type='lowpass';k.frequency.value=440;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.4);g.gain.linearRampToValueAtTime(0,t+d*1.25);o.connect(k).connect(g);g.connect(sal);g.connect(eco);o.start(t);o.stop(t+d*1.3)})}
function arrullo(b,ns){let T=ac.currentTime+.05;ns.forEach((s,i)=>{const d=i===2?2.4:1.15,f=hz(b,s),g=ga(0),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=620;lp.Q.value=.8;
  for(const [m,v,de] of [[1,1,0],[1,.7,.004],[2,.28,0],[3,.09,0]]){const o=ac.createOscillator(),h=ga(v),w=ac.createOscillator(),vg=ga(f*m*.0045);o.type=m===1?'triangle':'sine';o.frequency.value=f*m*(1+de);w.frequency.value=4.6;w.connect(vg).connect(o.frequency);o.connect(h).connect(lp);o.start(T);o.stop(T+d+.7);w.start(T);w.stop(T+d+.7)}
  g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.05,T+.28);g.gain.setValueAtTime(.05,T+d*.6);g.gain.linearRampToValueAtTime(0,T+d+.5);lp.connect(g);g.connect(sal);g.connect(eco);T+=d*.92})}
// un seno que se desliza: subidas, plufs, cascos
function desliza(f0,f1,d,v,t=ac.currentTime){const o=ac.createOscillator(),g=ga(0);o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,d*.3));g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(sal);g.connect(sala);o.start(t);o.stop(t+d+.05)}
// aire: un soplo de ruido que nace y se va
function soplo(t,f0,f1,at,d,v){const n=ac.createBufferSource(),k=ac.createBiquadFilter(),g=ga(0);soplo.b??=(()=>{const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;return b})();n.buffer=soplo.b;k.type='lowpass';k.frequency.setValueAtTime(f0,t);k.frequency.exponentialRampToValueAtTime(f1,t+at+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0003,t+at+d);n.connect(k).connect(g);g.connect(sal);const e=ga(.5);g.connect(e).connect(eco);n.start(t,Math.random());n.stop(t+at+d+.05)}
// un fuego visto desde el césped: se abre, y el sonido llega un poco después, de lejos
function flor(ini=0,v=1){const t=ac.currentTime+.02;voz('piano',hz(698.5,ini),t+.05,.022*v);voz('piano',hz(698.5,ini+7),t+.24,.012*v);soplo(t+.3,420,130,.03,.9,.05*v);soplo(t+.7,5200,2400,.5,1.5,.0045*v)}
function poner(c,p,v,F,FIN,I,N){if(!on||!ac)return;const t=ac.currentTime,y=Math.min(1,Math.abs(v)/1.6),en=(a,b)=>p>a&&p<b,T4=F[4][4];
 const quieto=en(FIN[1].roce,F[1][4].fin-.2),mudo=quieto||en(FIN[1].sube,I[2]-.6)||en(F[2][3].s[1]-.1,F[2][3].fin)||en(T4.s[0]+1.6,T4.fin)||en(F[8][3].s[1]-1.5,F[8][3].fin+.4)||en(FIN[8].salta-.3,I[9]+.5)||en(FIN[9].sube+1.6,FIN[9].pip+1.6);
 const a=(g,x,k=.4)=>{if(Math.abs((g.u??-1)-x)<(x>10?3:4e-4))return;g.u=x;g.setTargetAtTime(x,t,k)};a(vi.g,c===4?0:mudo?.004:.01+y*.025);a(vi.f,300+y*500);a(ll.g,c===7?.02:0,.8);a(ma.g,(c===3&&p>F[3][3].s[0]||c===9)?.05+.035*Math.sin(t*.55):0,.8);a(salaG.gain,c===4?.05:.24,.5);
 // cosas que suenan una vez al cruzarlas hacia delante
 const una=(s,f)=>{if(pa<s&&p>=s&&p-pa<1)f()},q=Q[c];
 // quien narra: en la hoja tararea; después, tres campanitas
 N.forEach((l,k)=>l.forEach((f,i)=>una(f.s[0]+.3,()=>{const n=[[0,4,7],[7,4,2],[4,7,9]][i%3];k?k!==4&&k!==8&&voz('piano',hz(Q[k].h*2,n[0]),ac.currentTime,.03):arrullo(INI[0],n)})));
 FIN[1].fuegos.forEach(([s,i])=>{una(s-.8,()=>soplo(t,700,2600,.6,.25,.008));una(s,()=>flor(i))});
 una(FIN[1].pof-.9,()=>soplo(t,700,2600,.7,.2,.011));una(FIN[1].pof,()=>{soplo(t,500,200,.02,.25,.03);voz('piano',349.2,t+2.5,.04)});
 una(FIN[1].roce+.35,()=>{voz('piano',hz(349.2,4),t,.05);voz('piano',hz(349.2,9),t+.9,.045)});
 una(F[2][3].s[1]+.7,()=>[7,4,0].forEach((s,i)=>voz('piano',hz(174.6,s),t+i*.5,.06)));
 una(T4.s[0]+.5,()=>{voz('piano',hz(349.2,7),t,.07);voz('piano',hz(349.2,9),t+.9,.06)});
 una(F[4][5].s[1],()=>{for(const s of [-1,2,7,11]){const o=ac.createOscillator(),g=ga(0),d=5;o.type='triangle';o.frequency.value=hz(349.2,s);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(s===11?.045:.014,t+d);g.gain.linearRampToValueAtTime(0,t+d+.05);o.connect(g).connect(sal);o.start(t);o.stop(t+d+.1)}});
 una(FIN[1].sube,()=>soplo(t,600,2800,1.8,.5,.014));una(FIN[9].sube,()=>soplo(t,600,2800,1.8,.5,.016));una(FIN[9].pip,()=>{soplo(t+.1,500,130,.03,1.6,.09);[-12,-5,2,4,7,12,16].forEach((s,i)=>voz('piano',hz(196,s),t+i*.13,.065))});
 // cascos sobre tierra, lejos
 const g=F[5][2].s[1];if(p>g-.2&&p<g+8&&t>(poner.g||0)){poner.g=t+.43;[0,.11,.2].forEach((d,i)=>soplo(t+d,[420,360,320][i],160,.008,.11,.07))}
 // la habitación: un latido y una respiración muy cerca
 if(c===4&&!mudo&&p>F[4][0].s[0]-1){const llora=p>F[4][1].s[0];if(t>lat){lat=t+(llora?.92:1.7);for(const [d,x] of [[0,.1],[.28,.065]])desliza(96,84,.2,x,t+d)}if(t>air){air=t+(llora?3.4:4.8);const G=re.g,W=re.f;G.u=-1;let T=t+.02;const ins=llora?[.35,.35,.35]:[1.6];for(const d of ins){G.setTargetAtTime(.03,T,d*.35);W.setTargetAtTime(900,T,d*.4);G.setTargetAtTime(.002,T+d*.8,.05);W.setTargetAtTime(520,T+d,.04);T+=d+.08}G.setTargetAtTime(.022,T+.25,.35);G.setTargetAtTime(0,T+1,.5)}}else if(c!==4||mudo){if(re.g.u!==0){re.g.cancelScheduledValues(t);a(re.g,0,.12)}}
 pa=p;if(c!==cap){cap=c;paso=0;sig=Math.max(sig,t)}
 while(sig<t+.25){if(sig<t)sig=t+.02;
  if(!c){const n=paso%16;if(n===0){nota(INI[0]/2,sig,.075,1);nota(hz(INI[0]/2,7),sig+INI[2]*4,.045,1);colchon(INI[0],INI[1],sig,INI[2]*16,.023)}const m={0:0,3:1,5:2,8:3,11:4}[n];if(m!=null)nota(hz(INI[0]*2,TEMA[m]),sig,.085);sig+=INI[2]/2;paso++;continue}
  if(mudo){paso=0;sig+=.1;continue}
  if(c===1){const n=paso%64,co=n/8|0,b=n%8/2,vu=paso/64|0,[iz,col,me]=NOCHE[co],be=.98+(co===7?.14:0),T=sig+Math.random()*.018,H=q.h;
   if(b<2)voz('piano',hz(H,iz[b*2]),T,b?.036:.058);if(!b)colchon(H,col,sig,be*4,.013);
   for(const [s,k] of me)if(k===b)voz('piano',hz(H*2,s),T,.066);if(vu||p>F[1][5].s[0])for(const [s,k] of TIMIDO[co]||[])if(k===b)voz('piano',hz(H,s),T,.05);
   sig+=be/2;paso++;continue}
  const P=q.cuatro?4:3,be=60/(c===8?q.m*(1+.35*Math.min(1,Math.max(0,(p-I[8])/(FIN[8].salta-I[8])))):q.m),co=Math.floor(paso/P)%8,vu=Math.floor(paso/P/8),b=paso%P,ac3=co===6?'V':co===7&&c!==8&&c!==4?'I':q.a[co%4],no=A[ac3],h=q.h;
  // la melodía
  let L=(c===5&&vu%2===0?[...RESP,...RESP]:ELLA)[co];if(q.reves)L=[...L].reverse();const callan=c===4?[[12],[12,9],[12,9,4,5,14,11,16]][Math.min(2,vu)]:c===6&&co===7?[12]:c===8&&co===7?[12]:[];
  let pos=0;for(const [s,d] of L){if(pos===b&&!callan.includes(s))voz(c===5&&vu%2===0?q.el:q.v,hz(h*2,s),sig,{piano:.08,celesta:.05,silbo:.03}[c===5&&vu%2===0?q.el:q.v],d*be*.9);pos+=d}
  if(q.el&&(c!==5||vu%2)){let k=0;for(const [s,d] of EL[co]){if(k===b)voz(q.el,hz(h*2,s),sig,.024,d*be*.9);k+=d}}
  // el acompañamiento: un bajo que se queda y dos notas que lo acarician
  if(q.b)b===0?voz('piano',Math.max(87,hz(h/2,BAJO[ac3]-(BAJO[ac3]>5?12:0))*(BAJO[ac3]>5?2:1)),sig,.062):voz('piano',hz(h,no[b%3]),sig,.026);
  if(q.x&&b===0)no.forEach(s=>voz('aire',hz(h,s),sig,.009,be*P*.8));
  sig+=be;paso++}}
return{poner,callar(v){if(on&&ac&&v!==mudez){mudez=v;sal.gain.setTargetAtTime(v?0:.85,ac.currentTime,v?.5:.25)}},puesto:()=>on,cambiar(){on=!on;if(on&&!ac)crear();mudez=false;if(on){ac.resume();sig=0}sal.gain.setTargetAtTime(on?.85:0,ac.currentTime,.25);if(!on)setTimeout(()=>!on&&ac.suspend(),1200);return on}}})();
// al salir de la pestaña calla; al volver, sigue como estaba
let volver=false;document.addEventListener('visibilitychange',()=>{const b=document.querySelector('#sonido');if(document.hidden){volver=Sonido.puesto();if(volver)b.click()}else if(volver){volver=false;if(!Sonido.puesto())b.click()}});
