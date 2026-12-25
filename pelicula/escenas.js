// Los nueve lugares, uno detrás de otro en el mismo mundo, y la cámara que los atraviesa.
// p = segundos de película (los mueve el lector); t = segundos reales (el mundo vivo).
// F[c][i] = {s:[inicio de cada trozo], fin}; I[c] = inicio del capítulo.
function montar(P,I,F,FIN,N){
const {T,az,HUECOS}=P,PI=Math.PI,piezas=[],H=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),su=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},sale=v=>1-Math.pow(1-cl(v),3),mz=(a,b,k)=>a+(b-a)*k,mx=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),r=(a,b)=>a+az()*(b-a);
const O=[0,[0,0,0],[0,-70,0],[60,-70,0],[116,-64.5,80],[116,-64.5,140],[201,-64.5,140],[261,-64.5,140],[260.1,-64.5,175],[264.3,-64.9,215]];
// desde y hasta cuándo existe cada lugar
const VE=[0,[-1,I[2]+6],[I[2]-3.5,I[3]+12],[I[3]-3,I[4]+.05],[I[4]-.02,I[5]+7],[I[5]-3.5,I[6]+12],[I[6]-2,I[7]+12],[I[7]-2,I[8]+.1],[I[8]-.05,I[9]+1.2],[I[9]-3,1e9]];
function pz(c,tex,x,y,z,w,o={}){const t=T[tex],q={t,x:x+O[c][0],y:y+O[c][1],z:z+O[c][2],w,h:o.h??w*t.h/t.w,ax:.5,ay:0,c:[1,1,1],a:1,s:.7,cap:c,...o};if(o.k!=null)q.k=o.k+(o.cap===0?0:O[c][2]);q.c=typeof o.c==='string'?H(o.c):q.c;q.b={x:q.x,y:q.y,z:q.z,w:q.w,h:q.h,a:q.a,rz:q.rz||0,rx:q.rx||0,ry:q.ry||0};piezas.push(q);return q}
// una figura en el sitio que ocupa en su dibujo: cx y suelo, en píxeles del dibujo; e, tamaño de un píxel
const fig=(c,n,cx,suelo,e,z,o={},dx=0,dy=0)=>{const q=T['r_'+n].r;return pz(c,'r_'+n,(q.x+q.w/2-cx)*e+dx,(suelo-q.y-q.h)*e+dy,z,q.w*e,o)};
const plano=(c,y,z,w,h,col,k=50,x=0)=>pz(c,'liso',x,y,z,w,{h,ay:.5,rx:PI/2,c:col,k,s:0,pl:1});
const respira=(q,f=0,m=.012)=>{q.an=(p,t)=>{q.rz=q.b.rz+Math.sin(t*.9+f)*m;q.h=q.b.h*(1+Math.sin(t*1.7+f)*.006)};return q};
const arbol=(c,x,z,w,col,tr,k=0,y=0)=>{pz(c,'tronco',x,y,z+.02,w*.3,{h:w*1.1,c:tr});const q=pz(c,'copa'+k,x,y+w*.7,z,w,{c:col,ay:.1});q.an=(p,t)=>q.rz=Math.sin(t*.7+x)*.025;return q};
const cam=[],luces=[];const K=(t,c,x,y,z,g=0)=>cam.push([t,x+O[c][0],y+O[c][1],z+O[c][2],g]);
const cielos=[];const C=(t,a,b,n,d,am)=>cielos.push([t,H(a),H(b),H(n),d,am]);

// ---------- 1. la noche
{const f=F[1],n=N[0];C(0,'#fbf4e4','#f2e4ca','#f6ecd8',.03,[1.04,1.02,.98]);C(n[2].s[0]-1,'#fbf4e4','#f2e4ca','#f6ecd8',.022,[1.04,1.02,.98]);C(n[2].s[1],'#f3a267','#fbd9a0','#f6b987',.024,[1.05,.9,.8]);C(n[3].s[0]+.6,'#5a3f86','#e8897a','#a4668a',.024,[.82,.7,.86]);C(n[4].s[0],'#0b0f36','#3b3f8f','#2c3080',.022,[.5,.53,.86]);
 // cada cosa nace cuando se nombra: lo que se pliega se levanta desde el suelo
 const nace=(q,t0,d=1.7)=>{const g=q.an;q.an=(p,t,m)=>{q.a=q.b.a;g?.(p,t,m);const e=(p-t0)/d;if(e<=0){q.a=0;return}q.rx=e<1.6?(1-(1+Math.exp(-e*4.5)*-Math.cos(e*5)))*PI/2:0;q.a*=su(0,.25,e)};return q};C(I[2]-6,'#0b0f36','#3b3f8f','#2c3080',.022,[.46,.49,.82]);
 [[24,9.5,'#4a4fa6'],[17,6.4,'#3a3e92'],[10,3.7,'#2a2d78']].forEach(([z,h,c],i)=>{nace(pz(1,'colina'+(i+1),i*3-3,-3,z,84,{h:h+3,c}),[n[1].s[1]+1.4,n[1].s[1],n[1].s[0]+.6][i])});
 nace(pz(1,'colina0',2,-7,.4,42,{h:7.9,c:'#1a1c55'}),n[2].s[0]);nace(pz(1,'colina4',-3,-8,-3,30,{h:7.7,c:'#10123e'}),n[2].s[1]);
 for(const x of [-9,3,14]){const q=pz(1,'hierba',x,-.6,-3.1,13,{c:'#10123e',s:.3});q.an=(p,t)=>q.rz=Math.sin(t*.8+x)*.012;nace(q,n[2].s[1]+1)}
 nace(respira(fig(1,'pareja1',376,333,.0165,0),0,.004),n[5].s[0]+.5,1.2);
 nace(fig(1,'arbol1',376,333,.02,1,{c:'#b9e0c0'},1.6,.15),n[2].s[1]+1.6,1.3);const lu=fig(1,'luna',376,333,.03,21,{luz:.5},-10.5,4.5);lu.w*=1.7;lu.h*=1.7;{const hl=pz(1,'raya',lu.x+lu.w*.1,lu.y+lu.h,21.1,.05,{h:34,c:'#cfd3ff',s:0,luz:.5}),L0=n[3].s[0]+.3;for(const q of [lu,hl])q.an=(p,t)=>{const e=(p-L0)/2.6,b=e<=0?1:Math.exp(-e*3.2)*Math.cos(e*7);const est=su(1,.6,Papel.asp);q.x=q.b.x+est*6;q.y=q.b.y+b*15-est*4;q.a=e>0?1:0;if(q===hl)q.a*=1-su(f[0].s[0]-3,f[0].s[0],p)*.75}}
 for(let i=0;i<80;i++){const q=pz(1,'punto',r(-26,26),r(4,26),26,r(.05,.15),{c:'#cfd3ff',luz:1,s:0});const s0=n[3].s[1]+.2+i*.055;q.an=(p,t)=>{const e=(p-s0)/.35;q.a=e<=0?0:.45+.4*Math.sin(t*(1+i%5*.3)+i);q.w=q.h=q.b.w*(1+Math.max(0,1-e*.6)*2.2)}}
 const col=['#ffd23f','#ff7a59','#7ee0d2','#ff9ec4','#f4f1ea','#9d8cff'];
 // cada fuego guarda algo que vendrá después. En el roce, el cielo entero se queda quieto
 const Z0=FIN[1].roce,Z1=f[4].fin-.2,tq=p=>p<Z0?p:Math.max(Z0,p-(Z1-Z0)),juegos=FIN[1].fuegos=[],env=(e,d)=>e<0?0:su(0,.12,e)*(1-su(d,d+1.5,e));
 const suelta=(tex,t0,d,x,y,w,o,g)=>{const q=pz(1,tex,x,y,o.z??9.7,w,{ay:.5,luz:1,s:.3,...o});q.an=(p,t)=>{const e=(t0<Z0?tq(p):p)-t0;q.a=env(e,d);if(e>=0)g(q,e,t)};return q};
 const estela=(t0,x,y,c)=>{const h=pz(1,'gota',x,0,9.7,.16,{h:1.4,c,luz:1,s:0});h.an=(p,t)=>{const e=(p-t0+.75)/.75;h.a=e>0&&e<1?1:0;h.x=h.b.x+Math.sin(e*14)*.16;h.y=mz(h.b.y+.5,h.b.y+y,sale(e))-.8}};
 const luzde=(t0,x,y,c,d,R=9)=>luces.push(p=>{const e=(t0<Z0?tq(p):p)-t0;if(e<0||e>d+1.5)return;const i=.5*(1-.5*su(Z0,Z0+1,p)*(1-su(Z1,Z1+1,p)))*su(0,.15,e)*(1-su(d*.5,d+1.5,e));return{p:[x*.6,y*.6,2],r:R,c:H(c).map(v=>v*i),i}});
 // la medusa: un paraguas que respira, con tiras de lluvia
 const medusa=(t0,x,y,d=5)=>{juegos.push([t0,0]);estela(t0,x,y,'#7ee0d2');luzde(t0,x,y,'#7ee0d2',d);
  for(let i=0;i<9;i++)suelta('raya',t0+.25+i*.04,d,x+(i-4)*.62,y,.13,{h:3.6,ay:1,c:['#7ee0d2','#fff4d6','#9d8cff'][i%3],z:9.8},(q,e,t)=>{q.h=3.6*sale(e/1.3)*(.8+.2*Math.sin(t*2+i));q.rz=Math.sin(t*1.6+i*.5)*.12;q.y=q.b.y+e*.12;q.x=q.b.x*1+Math.sin(e+i)*.05});
  suelta('medusa',t0,d,x,y,6,{ay:.1,c:'#7ee0d2'},(q,e,t)=>{const k=sale(e/.6),l=Math.sin(e*3)*.07;q.w=6*k*(1+l);q.h=3.5*k*(1-l);q.y=q.b.y+e*.12})};
 // el sauce: se abre arriba y se deja caer despacio, como quien no quiere que termine
 const sauce=(t0,x,y,d=5,c1='#ffd98a',c2='#fff4d6')=>{juegos.push([t0,4]);estela(t0,x,y,c1);luzde(t0,x,y,'#ffc46b',d,11);
  const M=16,L=8;for(let i=0;i<M;i++){const a=i/M*2*PI+.1,R=2.7+(i*7%5)*.16;for(let k=0;k<L;k++)suelta('gota',t0+k*.06,d,x,y,.36-k*.02,{h:.66,ay:.5,c:k<2?c2:k<5?c1:'#f0a860',z:9.6+k*.02},(q,e)=>{const s=(k+1)/L*sale(e/1.5),D=.7+e*.42,dx=Math.cos(a)*R,dy=Math.sin(a)*R*.9-2*s*D;q.x=q.b.x+Math.cos(a)*R*s;q.y=q.b.y+Math.sin(a)*R*.9*s-s*s*D;q.rz=Math.atan2(dy,dx)-PI/2;q.h=q.b.h*Math.min(1,.3+s*2);q.a*=1-su(d*.3+k*.22,d*.3+k*.22+2.4,e)})}};
 // el árbol que vive un año en cinco segundos
 const arbolito=(t0,x,y,d=5)=>{juegos.push([t0,4]);estela(t0,x,y,'#8fe07a');luzde(t0,x,y,'#ffb04a',d);
  suelta('tronco',t0,d,x,y-2.4,.8,{h:2.6,ay:0,c:'#c98a5a',z:9.8},(q,e)=>q.h=2.6*sale(e/.5));
  suelta('copa0',t0+.25,d,x,y+.9,4.4,{c:'#8fe07a'},(q,e)=>{const k=sale(e/.6)*(1-su(2.2,4,e)*.94);q.w=4.4*k;q.h=4.1*k;q.c=mx(H('#8fe07a'),H('#ff8a3c'),su(.8,1.9,e));q.rz=Math.sin(e*2)*.05});
  for(let i=0;i<20;i++){const a=i*2.4,R=.5+(i%5)*.36,s=i*.07;suelta('hoja',t0+1.9+s,d-1.6,x+Math.cos(a)*R,y+.9+Math.sin(a)*R,.62,{c:['#ff8a3c','#ffd23f','#ff5f4a'][i%3],z:9.6},(q,e,t)=>{q.y=q.b.y-e*1.05;q.x=q.b.x+Math.sin(e*2+i)*.8;q.rz=Math.sin(e*2.4+i)*.9;q.ry=e*2+i})}};
 // una ola que se abre como un abanico
 const olita=(t0,x,y,d=5)=>{juegos.push([t0,5]);estela(t0,x,y,'#7ec8ff');luzde(t0,x,y,'#7ec8ff',d);
  for(let i=0;i<9;i++)suelta('gota',t0+i*.05,d,x,y-1.6,.95,{h:3.4,ay:0,c:['#4aa8ff','#7ec8ff','#d9f2ff'][i%3],z:9.7+i*.01},(q,e)=>{q.rz=(4-i)*.34*sale(e/.8);q.h=3.4*sale(e/.6)*(1+Math.sin(e*2.4-i*.6)*.07)});};
 // dos pájaros que casi se tocan
 const pajaros=(t0,x,y,d=5)=>{juegos.push([t0,7]);estela(t0,x-2.5,y-1,'#ff9ec4');estela(t0,x+2.5,y-1,'#fff4d6');luzde(t0,x,y,'#ff9ec4',d);
  for(const l of [-1,1])suelta('pajaro',t0,d,x,y,2.6,{c:l<0?'#ff9ec4':'#fff4d6',z:9.6+l*.05},(q,e,t)=>{const R=mz(3.4,1.45,su(.4,3.4,e)),a=(l>0?0:PI)+e*.55*(1-su(3,4.4,e)*.5);q.x=q.b.x+Math.cos(a)*R;q.y=q.b.y-1+su(0,3,e)*1.2+Math.sin(a)*R*.45;q.w=2.6*sale(e/.5)*(l>0?-1:1);q.h=q.b.h*sale(e/.5)*(.72+.28*Math.sin(t*7+l));q.rz=l*.12})};
 // y las flores de siempre, pero de tres colores y con purpurina
 const ramo=(t0,x,y,w,k,c1,c2,n,d=2.4)=>{juegos.push([t0,n]);estela(t0,x,y,c1);luzde(t0,x,y,c1,d,w*1.4+3);
  [[k,1,c1,0],[(k+1)%4,.66,c2,-.05],[(k+3)%4,.34,'#fff4d6',-.1]].forEach(([K2,m,c,z],i)=>suelta('fuego'+K2,t0+i*.09,d,x,y,w*m,{c,z:9.7+z},(q,e)=>{const s=1+Math.exp(-e*4)*Math.sin(e*9)*.05;q.w=q.h=w*m*sale(e/.55)*s;q.rz=(i%2?-1:1)*e*.09;q.y=q.b.y-Math.max(0,e-1)**2*.1}));
  for(let i=0;i<12;i++){const a=i*.524+x,v=r(.75,1.15);suelta(i%3?'papelito':'chispa',t0+.2,d+.7,x,y,r(.16,.34),{c:[c1,c2,'#fff4d6',c1][i%4],z:9.5},(q,e,t)=>{const R=w*.6*v*sale(e/1.1);q.x=q.b.x+Math.cos(a)*R;q.y=q.b.y+Math.sin(a)*R-e*e*.17;q.rz=t*2+i;q.ry=t*3+i})}};
 medusa(f[0].s[0]+.9,-5.6,6.2,5.4);ramo(f[0].s[1]+.9,6.4,6.6,4.6,1,'#ff7a59','#ffd23f',2);
 sauce(f[1].s[0]+1,5.6,6,5.6);ramo(f[1].s[1]+.5,-6.2,6.4,4.4,2,'#c9b8ff','#fff4d6',4);
 arbolito(f[2].s[0]+.6,-5.6,5.6,5.4);
 // el fallido: mucha ceremonia y un solo confeti, que le cae a él en la cabeza
 {const t0=FIN[1].pof;estela(t0,3.2,6.4,'#ffd23f');suelta('nube0',t0,.5,3.2,6.4,1.2,{c:'#cfd3ff',luz:.6},(q,e)=>{const k=sale(e/.3);q.w=1.3*k;q.h=.6*k});
  const y1=(333-T.r_pareja1.r.y)*.0165;const q=pz(1,'papelito',3.2,6.4,-.12,.2,{ay:.5,c:'#ffd23f',luz:.7});q.an=(p,t)=>{const e=(p-t0)/2.6,k=cl(e);q.a=e>0?1-su(f[5].s[0],f[5].s[0]+1,p):0;q.x=mz(q.b.x,O[1][0]+.62,su(0,1,k))+Math.sin(k*13)*.5*(1-k);q.y=mz(q.b.y,y1-.02,k);q.rz=k<1?t*3:.3;q.ry=k<1?t*4:0}}
 olita(f[3].s[0]-.2,-6.2,5.4,3.4);sauce(f[3].s[0]+.35,5.6,6,3.6);ramo(f[3].s[0]+.8,.2,6.6,4.2,1,'#ff9ec4','#ffd23f',0,2);
 {const X=17;for(let i=0;i<X;i++){const t0=f[5].s[0]+.35+i*.33;ramo(t0,[-7,4,-2.5,7.5,0,-5,5.6,-8,2.2][i%9]+r(-.6,.6),r(4.4,8),r(4.2,7),i%4,['#ffd98a','#ff8f70','#c9b8ff','#ffb3c7','#ffd98a','#a9d8e8'][i%6],['#ffb3c7','#ffd98a','#f4f1ea','#fff4d6','#ff8f70','#f4f1ea'][i%6],[7,9,12,9,4,5,7,9,7][i%9],1.7)}}
 pajaros(f[5].s[1]+3,0,6.4,5);
 // cuando la roza, se le encienden las mejillas al mundo
 luces.push(p=>{const i=su(Z0-.3,Z0+1,p)*(1-su(Z1,Z1+1.4,p));return i&&{p:[0,.7,-.5],r:2.4,c:[1.25*i,.42*i,.5*i],i:2}});
 K(0,1,0,5.6,-20);K(n[3].s[0],1,0,5.8,-18);K(n[5].s[0]+1,1,0,4.6,-13.5);K(I[1],1,0,4.4,-12.4);K(f[0].s[0],1,0,4.7,-12.6);K(f[2].s[0],1,.2,3.7,-9.2);K(f[4].s[0],1,.1,3.3,-7.4);K(f[5].s[0]+1,1,0,5,-11.5);K(FIN[1].sube,1,.2,4.6,-10);K(FIN[1].sube+2.2,1,.4,6.6,-9.4);K(FIN[1].sube+3.2,1,.4,6.5,-9.3);
 // las capas de tierra que se cruzan al caer
 const co=['#1a1c55','#2b2160','#4a2566','#74305f','#a04052','#c25a3a','#d97a2e','#e89a3a','#f1b34e'];
 for(let i=0;i<9;i++)pz(1,'colina'+i%6,(i%3-1)*3,-15-i*6.4,7-i*.12,50,{h:9.5,c:co[i],k:7-i*.12}).cap=0;
 for(let i=0;i<7;i++)for(const l of [-1,1])pz(1,'colina'+(i+2)%6,l*(13+az()*3),-14-i*7.6,1.5,18,{h:5,c:co[Math.min(8,i+1)],rz:l*.12}).cap=0;
 for(let i=0;i<46;i++){const q=pz(1,'hoja',r(-8,8),-14-i*1.25,r(-3,4),r(.25,.6),{ay:.5,c:['#d9722b','#f0a836','#b5432a','#f6c667','#8a2f3a'][i%5],s:.4}),v=r(.5,1.2);q.cap=0;q.an=(p,t)=>{q.x=q.b.x+Math.sin(t*v+i)*.8;q.rz=Math.sin(t*v*1.3+i)*.9;q.ry=t*v+i}}}

// ---------- 2. el lago
{const f=F[2];C(I[2],'#4a2566','#a04052','#a04052',.012,[.9,.85,.95]);C(I[2]+5.5,'#f9d98c','#f0a24a','#f3b862',.016,[1,.97,.93]);C(I[3]-2,'#fbd987','#f2ad55','#f3b862',.016,[1,.98,.95]);
 pz(2,'disco',-7,7,33,7,{c:'#ffeeb8',luz:1,s:.3});
 [[29,8,'#e8a04a'],[22,6,'#d98236'],[16,3.8,'#c8642b']].forEach(([z,h,c],i)=>{for(const x of [-26,14,52])pz(2,'colina'+(i*2+(x>0?1:0))%6,x,-2,z,44,{h:h+2,c})});
 plano(2,-.05,8,150,34,'#d98a3d');
 ['#7a3b2e','#1f6f78','#2b8a8c','#48a9a0','#7cc7b2'].forEach((c,i)=>{const q=pz(2,'disco',0,.0+i*.02,6.5,13.4-i*2.5+(i?0:.5),{ay:.5,rx:PI/2,c,k:49-i*.1,s:.35});if(i)q.an=(p,t)=>{q.w=q.h=q.b.w*(1+Math.sin(t*.8-i)*.012);q.rz=t*.05*i}});
 for(let i=0;i<30;i++){const R=r(1.2,5.8),g=az()*6.3,q=pz(2,'hoja',0,.16,6.5,r(.4,.8),{ay:.5,rx:PI/2,c:['#e2852f','#f3b544','#c9582b','#f6d07a'][i%4],k:48-i*.001,s:.4});q.an=(p,t)=>{const a=g-(t*.16+p*.1)*(1.5-R*.13);q.x=q.b.x+Math.cos(a)*R;q.z=q.b.z+Math.sin(a)*R;q.rz=a*1.3+i}}
 for(let i=0;i<9;i++){const q=pz(2,'gota',0,.3,4.9,.16,{h:.3,c:'#bfe9e0',s:.2,luz:.3}),a=i*.7,t0=f[3].s[1]+.75;q.an=p=>{const e=p-t0;q.a=e>0&&e<.9?1:0;q.x=q.b.x+Math.cos(a)*e*1.7;q.y=q.b.y+e*3.4-e*e*4.4;q.rz=-Math.cos(a)*.6}}
 fig(2,'casa',380,300,.04,14,{},-5.6,-4.4);[[-13.5,11,4.6,'#d9722b'],[-13,6,5.6,'#b5432a'],[9.5,11,5.4,'#e2952f'],[14,7,6.4,'#c9582b'],[23,9,5.6,'#e2952f'],[31,6,5,'#6f9e6a']].forEach(([x,z,w,c],i)=>arbol(2,x,z,w,c,'#6b3529',i%2));
 fig(2,'arbol2',380,300,.024,1.5,{c:'#ffd98f'},.6,-.5);fig(2,'mata',380,300,.024,1,{c:'#f7b45e'},.2,-.2);
 fig(2,'muro',380,300,.0225,-1.6,{},0,-.3);respira(fig(2,'ella2',380,300,.0225,-1.7,{},0,-.36));
 pz(2,'colina5',1,-4,-2,30,{h:4.3,c:'#8a3f2b'});for(const x of [-8,5])pz(2,'hierba',x,-.5,-2.4,12,{c:'#6b2f2b',s:.3});
 for(let i=0;i<22;i++){const q=pz(2,'hoja',r(-9,9),0,r(-3,6),r(.25,.5),{ay:.5,c:['#e2852f','#f3b544','#b5432a'][i%3],s:.3}),v=r(.4,.9),g=az()*12;q.an=(p,t)=>{const y=(g+t*v)%12;q.y=q.b.y+11-y;q.x=q.b.x+Math.sin(t+i)*.9;q.rz=Math.sin(t*1.4+i);q.ry=t+i;q.a=su(0,1,y)*(1-su(10,11.5,y))}}
 K(I[2]+6.4,2,0,7,-10.6);K(f[0].s[0],2,0,3.5,-9);K(f[1].s[0]+1,2,.5,4.5,-9);K(f[2].s[0]+1,2,.8,4.2,-6.4);K(f[3].s[1],2,.3,3.4,-7.4);K(f[4].s[0]+1,2,0,3.3,-9)}

// ---------- 3. la carretera
{const f=F[3];C(I[3]+8,'#7fd8d2','#fff0b0','#fbe7a0',.012,[1.03,1.02,.98]);C(I[4]-2.5,'#5cccc9','#ffeb9a','#fbe7a0',.01,[1.04,1.02,.97]);C(I[4]-.4,'#ffd84d','#ffd84d','#ffd84d',.012,[1.1,1.05,.9]);
 pz(3,'rayos',56,9,50.4,30,{ay:.5,c:'#ffe98a',luz:1,s:0}).an=function(p,t){this.rz=t*.03};pz(3,'disco',56,9,50,15,{ay:.5,c:'#ffd84d',luz:1,s:.5,pleno:1});
 const hx=[-22,8,38,68];[[27,7.4,'#a9dcc0'],[20,5.4,'#7ccdb4'],[13,3.5,'#46b8a8']].forEach(([z,h,c],i)=>hx.forEach((x,j)=>{if(x+z*.2<42)pz(3,'colina'+(i+j)%6,x-(j===2?6:0),-2,z,36,{h:h+2-(j===2?1.6:0),c})}));
 plano(3,-.05,6,150,24,'#f5cf6b',50.5,42);plano(3,.0,.6,150,4.4,'#5b4a78',49,42);for(let i=0;i<34;i++)plano(3,.02,.6,1.7,.2,'#fff0c4',48,-34+i*3.6);
 // el mar
 plano(3,-.02,30,90,38,'#2bb3b0',49.5,58);['#1fa5a8','#3cc0ba','#69d3c8','#a5e6d8','#e9f7e6'].forEach((c,i)=>{const q=pz(3,'ola'+i%3,58+i*2,-1.2-i*.15,34-i*5.4,74,{h:2.6,c,s:.8});q.an=(p,t)=>{q.x=q.b.x+Math.sin(t*.5+i*1.4)*1.1;q.y=q.b.y+Math.sin(t*.7+i)*.12}});
 [[-24,'#46b8a8'],[-15,'#f0a836'],[-6,'#2f9c8f'],[2,'#e8843a'],[11,'#46b8a8'],[18,'#f3c14b'],[27,'#2f9c8f']].forEach(([x,c],i)=>arbol(3,x,5+i%3*1.6,3.4+i%2,c,'#7a4a3a',i%2));
 for(let i=0;i<7;i++){const q=pz(3,'nube'+i%3,-26+i*15,10+i%3*2.4,36,11+i%2*4,{c:'#fffdf2',s:.4});q.an=(p,t)=>q.x=q.b.x+Math.sin(t*.1+i)*1.5}
 const co=pz(3,'coche',0,.12,.4,2.7,{c:'#fff6e0'});co.an=(p,t,m)=>{const x=Math.min(Math.max(m.c[0]-1.6,O[3][0]-36),O[3][0]+38.5);co.a=su(N[3][0].s[1]-.8,N[3][0].s[1]+.6,p);const v=x-(co.u??x);co.u=x;co.x=x;co.y=co.b.y+Math.abs(Math.sin(x*2.2))*.05;co.rz=Math.sin(x*2.2)*.012};
 for(const k of [0,1]){const q=pz(3,'titere'+k,0,0,.55,.95,{c:k?'#e8a0a8':'#5d5a8c',s:.5}),t0=f[2].s[0]+.5;q.an=(p,t)=>{const e=p-t0,l=k?1:-1,sube=su(0,.7,e)*(1-su(6.6,7.4,e)),cruza=su(1.7,3.1,e);q.a=sube>.01?1:0;q.x=co.x+l*.62*(1-2*cruza);q.y=co.y-1.35+sube*1.95+0;q.rz=Math.sin(e*1.6+k*2)*.03*(1-su(3,4,e));q.ry=su(3.1,4.2,e)*.95*l}}
 const pin=(n,x,e,z)=>{const q=T['r_'+n].r;pz(3,'r_'+n,x,.04,z,q.w*e,{h:q.h*e*1.5,ay:.5,rx:PI/2,c:'#fff0c4',k:47,s:0})};pin('pasado',7,.03,.9);pin('presente',44,.03,-2.4);
 respira(fig(3,'el3',455,272,.0185,-1,{},47));const fu=fig(3,'futuro',400,60,.036,25,{},35,7.6);fu.an=(p,t)=>{fu.a=su(f[3].s[0],f[3].s[0]+2,p);fu.x=fu.b.x+Math.sin(t*.3)*.5};
 for(const x of [-30,-18,-6,6,18,30])pz(3,'hierba',x,-.55,-2.6,13,{c:'#e08a3a',s:.3});
 K(I[3]+1.5,3,-53,3.9,-9.5,.006);K(f[0].s[0],3,-22,3.6,-10,.012);K(f[2].s[0],3,4,3.5,-9.5,0);K(f[4].s[0],3,40,3.8,-10,-.01);K(f[5].s[0],3,48,3.7,-9.6);K(f[5].fin,3,49.5,4.3,-9);K(I[4]-2.4,3,54,8,13);K(I[4],3,56,9,49.6)}

// ---------- 4. la habitación
{const f=F[4],ab=f[3].s[0]+.3,ca=f[4].s[1]-1.4,co4=f[5].s[1]+.3,ap=p=>(su(f[0].s[0],f[0].fin,p)+su(f[1].s[0],f[1].fin,p)+su(f[2].s[0],f[2].fin,p))/3;C(I[4]+.4,'#ffd84d','#ffd84d','#ffd84d',.03,[1.1,1.05,.9]);C(I[4]+3.6,'#2a1650','#4a2c7a','#4a2c7a',.02,[.72,.62,.95]);C(ab,'#1e1038','#3a2168','#33205c',.02,[.7,.6,.95]);C(ab+3.5,'#07040f','#1e1038','#140a28',.012,[.6,.54,.9]);C(I[5]-1,'#07040f','#2a1346','#1a0c30',.012,[.62,.55,.9]);
 const E=.0165,cx=408,su0=335,flota=(q,i)=>{q.an=(p,t)=>{const k=su(ab,ab+5,p),q2=1-su(ca-.3,ca+.3,p)*(1-su(f[4].fin,f[4].fin+1,p));const w=su(co4,co4+5,p),u=ap(p)*(1-k);q.y=q.b.y+k*(Math.sin(t*.35+i)*.28*q2+[.1,.7,.5,.2][i])+w*[.5,2.2,1.5,0][i];q.x=q.b.x+k*[0,-.9,.9,0][i]+w*[0,-2.6,2.4,0][i]+u*[0,.75,-.6,0][i];q.rz=k*([0,.14,-.17,0][i]+Math.sin(t*.27+i*2)*.05*q2)+w*[.1,.9,-.8,0][i]}};
 const pi2=pz(4,'disco',0,.02,1,11,{ay:.5,rx:PI/2,c:'#5b3a8c',k:40,s:.5});
 [[-6.1,0,'#6a46a0'],[0,1,'#7450ac'],[6.1,2,'#6a46a0']].forEach(([x,j,c])=>{const q=pz(4,'liso',x+(j-1)*3.05,-.1,4.4,6.2,{h:8,c,ax:[0,.5,1][j]});q.an=p=>{const k=su(ab,ab+4,p);if(j===1){q.rx=k*1.5;q.y=q.b.y-k*k*2;q.z=q.b.z-ap(p)*(1-k)*1.3}else{q.ry=(j?-1:1)*(k*-1.9+ap(p)*(1-k)*.62);q.x=q.b.x+(j?-1:1)*ap(p)*(1-k)*1.15}q.a=1-su(ab+3,ab+5.5,p)}});
 [['garabato1',-3.9,4.6],['garabato2',4.2,4],['garabato3',-4.7,2],['garabato4',-1.6,4.2]].forEach(([n,x,y],i)=>{const q=T['r_'+n].r,u=pz(4,'r_'+n,x,y,4.3,q.w*.017,{c:'#2a1650',s:0,a:.8});u.an=(p,t)=>{const k=su(ab-.4,ab+3,p);u.y=u.b.y+k*4*(1+i*.3);u.rz=k*(i-1.5);u.a=.8*(1-k)}});
 flota(fig(4,'sillon',cx,su0,E,1.6),1);flota(fig(4,'pantalla',cx,su0,E,1.8),2);flota(fig(4,'ella4',cx,su0,E,0),0);
 const bo=fig(4,'bombilla',cx,su0,E*1.35,.6,{luz:.8,ay:1,s:.4},.55,1.75);bo.y=bo.b.y+=bo.h;bo.b.y=bo.y;const hi=pz(4,'raya',bo.x-O[4][0],bo.y-O[4][1]-.05,.62,.025,{h:9,c:'#ffb347',s:0});bo.an=(p,t)=>{const w=p-co4;bo.rz=Math.sin(t*(.8+ap(p)))*(.06+ap(p)*.09)+(w>0?Math.sin(w*1.4)*.25*Math.exp(-w*.15):0);bo.y=bo.b.y+(w>0?Math.sin(w*.9)*.18:0)};hi.an=p=>{const w=p-co4;hi.y=hi.b.y+(w>0?w*w*3:0);hi.rz=w>0?w*.5:0;hi.a=w>2?0:1};
 {const av=pz(4,'avion',0,1.7,-.3,1,{ay:.5,c:'#fff6e0',luz:.55,s:.4}),t0=f[4].s[0]+1.3;av.an=(p,t)=>{const e=(p-t0)/(ca+3.2-t0),k=cl(e);av.a=e>0?1:0;const ida=su(0,.62,k),vu=su(.68,1,k);av.x=av.b.x+.5+ida*4.6-vu*3.9;av.y=av.b.y+.4+Math.sin(ida*PI*.5)*1.7-vu*vu*3.6;av.z=av.b.z+ida*3-vu*3.2;av.w=(.3+su(0,.1,k)*1.6)*(1-vu*.25);av.h=av.w*.48*(1-vu*.35);av.rz=.25+ida*.2-vu*1.1+Math.sin(p*3)*.05*(1-vu);av.ry=k>.65?PI*su(.62,.72,k):0;av.a*=1-su(I[5]-1.4,I[5]-.6,p)}}
 luces.push(p=>p>I[4]&&p<I[5]&&{p:[bo.x,bo.y-.6,bo.z],r:4.4,c:[1,.66,.25].map(v=>v*1.0),i:.6});
 for(let i=0;i<170;i++){const q=pz(4,i%9?'punto':'chispa',r(-22,22),r(-12,20),r(8,34),i%9?r(.05,.16):r(.25,.5),{ay:.5,c:['#e8dcff','#b9a2ff','#ffe3b0'][i%3],luz:1,s:0});q.an=(p,t)=>{const k=1-su(ca-.2,ca+.4,p)*(1-su(f[4].fin,f[4].fin+1.5,p));q.a=su(ab,ab+3,p)*(.35+.5*k*(.6+.4*Math.sin(t*(1+i%4*.4)+i)))}}
 K(I[4]+.02,4,0,3.5,-29);K(I[4]+5,4,.2,3.4,-11.5);K(f[0].s[0],4,.2,3.3,-10);K(f[1].s[0],4,.1,3.1,-8.6,.02);K(f[2].fin,4,0,2.9,-6.9,-.035);K(ab+3.2,4,0,3.6,-14.5,.03);K(f[4].s[0]+1,4,-.1,3.4,-10.5,.03);K(ca,4,-.2,3.5,-15.5,.03);K(f[4].fin,4,-.2,3.5,-17.5);K(f[5].s[1],4,.2,3.6,-15,-.03);K(f[5].fin,4,.4,3.8,-19,-.08);K(I[5]-1.5,4,2.6,4.4,-1)}

// ---------- 5. los caballos
{const f=F[5],go=f[2].s[1]-.2;C(I[5]+5.5,'#ffb3c9','#ffe1e0','#ffd3da',.012,[1.02,.98,1]);C(I[6]-1,'#ff9fb8','#ffdcc4','#ffcbc4',.012,[1.02,.97,.97]);
 for(let i=0;i<14;i++)for(const l of [-1,1]){const z=-38+i*2.6,q=pz(5,'nube'+(i+(l>0?1:0))%3,l*(3+az()*2),.2+az()*3-(i%2)*1.4,z,11,{c:['#ffd0dc','#ff9fb8','#fff1f0','#c9a2e0','#8a5cb8'][Math.max(0,4-(i/2.6|0))]});q.an=p=>{q.x=q.b.x+l*su(I[5]-1+i*.32,I[5]+4+i*.32,p)*9}}
 plano(5,-.05,9,190,28,'#ffc2d1',50,30);[[34,8,'#ffd9dc'],[27,5.5,'#ffb0c4']].forEach(([z,h,c],i)=>{for(const x of [-20,24,66])pz(5,'colina'+(i*3+(x>0?1:2))%6,x,-2,z,50,{h:h+2,c})});
 ['#2f9c8f','#58bfa6','#7ed9b8','#b5efd2'].forEach((c,i)=>{const q=pz(5,'disco',1.4,i*.02,4.5,8.6-i*1.9,{ay:.5,rx:PI/2,c,k:49-i*.1,s:.35});q.an=(p,t)=>q.w=q.h=q.b.w*(1+Math.sin(t*.8-i)*.014)});
 // la hoja de la que se recortan; detrás, el agua
 pz(5,'liso',0,-.2,13,31,{h:10,c:'#7ed9b8',luz:.4});for(let i=0;i<5;i++){const q=pz(5,'ola'+i%3,0,-1+i*1.8,12.8-i*.05,30,{h:2.2,c:i%2?'#a6ecd0':'#5cc4a6',luz:.3,s:.3});q.an=(p,t)=>q.x=q.b.x+Math.sin(t*.6+i)*.5}
 const U=30/T.manada.w,HX=pz(5,'manada',0,0,10,30,{c:'#ff8fb0'}),V=2.7/3.9;
 const trote=(q,i,v)=>(p,t)=>{const e=p-go-q.d;const k=Math.max(0,e);q.x=q.b.x+k*k*1.2*(k<3?1:0)+(k>=3?10.8+(k-3)*v:0);const g=su(0,.8,e);q.z=q.b.z-g*q.sz;q.y=q.b.y+g*(Math.abs(Math.sin(t*6.3+i*1.7))*.45-q.bj);q.rz=g*Math.sin(t*6.3+i*1.7+.8)*.13;q.a=q.oc?su(-.1,.1,e)*(1-su(11,14,e)):1-su(11,14,e)};
 HUECOS.forEach(([a,b],i)=>{const px=8+a*1800+39-44.3+T.caballo.w*V/2,py=8+b*600+6-11.1+T.caballo.h*V,q=pz(5,'caballo',(px-T.manada.w/2)*U,(T.manada.h-py)*U,9.9,T.caballo.w*V*U,{c:'#ff8fb0',s:.5});q.d=[.9,.5,.3,.2,0,.1][i];q.sz=5+i*.7;q.bj=q.b.y-O[5][1];q.an=trote(q,i,11)});
 for(let i=0;i<26;i++){const q=pz(5,'caballo',-22-r(0,17),0,r(-3,8),r(4,6.4),{c:['#e85d75','#fff1f0','#ff8fb0','#7ed9b8','#c94f7c','#ffb38a'][i%6]});q.d=r(-.3,2.2);q.sz=0;q.bj=0;q.oc=1;q.an=trote(q,i+9,r(10.5,13.5))}
 const E=.021;respira(fig(5,'el5',412,356,E,-.6),1);[['nube3',f[0].s[0]-1.6,0,.7],['nube1',f[0].s[0]+.4,-.3,.5],['nube2',f[1].s[0],.7,.6],['nube4',f[3].s[0],1.1,0]].forEach(([n,t0,dx,dy],i)=>{const q=fig(5,n,412,356,E,.4+i*.05,{ay:.5},dx,dy);q.y=q.b.y+=q.h/2;q.an=(p,t)=>{const k=sale((p-t0)/1.1),v=i<3?su(go-.3,go+1.6,p):su(f[3].fin,f[3].fin+2,p);q.w=q.b.w*k;q.h=q.b.h*k;q.a=k>0?1-v:0;q.y=q.b.y+Math.sin(t*.6+i*1.7)*.09+v*2;q.rz=Math.sin(t*.4+i)*.03}});
 K(I[5]+4.4,5,1.4,4.4,-22);K(f[0].s[0]-1,5,.4,4,-9.6);K(f[1].s[1],5,0,3.7,-9.4);K(go,5,.4,3.8,-12);K(go+2.5,5,2.6,3.6,-12.5,.02);K(N[5][1].s[0]+1,5,2.6,3.2,-8.4);K(f[3].s[0],5,1,3.5,-9.5);K(f[3].fin,5,3.5,3.5,-10.5);
 const pe=pz(5,'caballo',-16,0,.6,3,{c:'#fff1f0',s:.7});pe.an=(p,t)=>{const e=p-go-3.4,k=su(0,3,e),co=su(3.2,3.9,e);pe.a=e>0?1:0;pe.x=pe.b.x+k*20.6;pe.y=pe.b.y+(1-co)*Math.abs(Math.sin(t*6))*.35*(1-su(2.6,3,e))-co*.12;pe.rz=-co*(.3+Math.sin(t*3.2)*.035)};for(const x of [4.6,6.6])pz(5,'hierba',x,-.1,.3,2.2,{h:.55,c:'#58bfa6',s:.3})}

// ---------- 6. la ciudad
{const f=F[6];C(I[6]+7,'#7a2f5e','#f2913a','#c9603f',.014,[.95,.8,.85]);C(f[2].s[0],'#3a1748','#e8812d','#8f3a4a',.016,[.8,.68,.82]);C(I[7]+1,'#2f1340','#c9603f','#6b2c4c',.016,[.76,.66,.84]);
 [[30,'#a8473f',1],[22,'#7a2f52',1.05],[15,'#54224f',1.1]].forEach(([z,c,m],k)=>{pz(6,'liso',0,-.1,z+.3,110,{h:9.5*m-k*2,c:'#ffc257',luz:.85,s:0});for(let i=0;i<22;i++){const w=3.6+az()*1.8;pz(6,'casa'+(i+k)%4,-46+i*4.3,-.2,z,w,{h:w*2.05*(1+az()*.5)-k*1.7,c})}});
 // tapa la luz por encima de los tejados: solo queda en las ventanas
 plano(6,-.05,6,170,24,'#4a1f4f',50);plano(6,0,.4,170,4,'#6b2f5a',49);
 for(let i=0;i<9;i++){const x=-31+i*7.4;pz(6,'farola',x,0,3.2,1.25,{c:'#2a1030'});const q=pz(6,'luzfarola',x,3.55,3.1,1.25,{c:'#ffd77a',luz:1,s:0}),h=pz(6,'halo',x,4,3.3,6,{ay:.5,c:'#ffb347',luz:1,s:0}),t0=I[6]+2+i*.8;q.an=p=>q.a=p>t0?1:.12;h.an=(p,t)=>h.a=p>t0?.5+Math.sin(t*2+i)*.03:0;if(i>2&&i<6)luces.push(p=>p>t0&&p<I[7]+9&&{p:[q.x,q.y-.6,O[6][2]+1],r:3.4,c:[.75,.45,.16],i:.5-Math.abs(i-4)*.1})}
 pz(6,'liso',-8.6,0,6,6.4,{h:5.2,c:'#8f3a4a'});pz(6,'liso',-8.6,.5,5.9,5.2,{h:2.8,c:'#ffd98a',luz:.9});pz(6,'liso',-8.6,3.3,5.7,6.8,{h:1.5,c:'#fff1d6'});pz(6,'toldo',-8.6,3.2,5.65,6.8,{h:1.6,c:'#d9694a'});
 const E=.0178,cx=378;respira(fig(6,'pareja6',cx,296,E,-.6),0,.004);
 for(const [n,t0,c,d] of [['yo',f[1].s[0]+.6,'#fff1d6',2.6],['tu',f[2].s[0]+.5,'#ff3b30',3.2]]){const q=fig(6,n,cx,296,E*1.12,-.2,{c,luz:1,s:.5},n==='yo'?-.35:.35,.12);q.an=p=>{q.rev=cl((p-t0)/d)*1.02;q.a=q.rev>0?1:0}}
 K(I[6]+1.4,6,-62,4.3,-11.5,.012);K(N[6][0].s[1]+1.2,6,-5,4,-11.4,0);K(N[6][1].s[1],6,-.6,3.9,-9.6);K(f[0].s[0]+2,6,0,3.9,-10.4);K(f[2].s[1],6,.5,3.7,-8.8);K(f[4].s[0],6,0,3.2,-7);K(f[4].fin,6,.6,3.3,-7.6)}

// ---------- 7. el paraguas
{const f=F[7];C(I[7]+7,'#1f4f86','#5f9cc9','#4f8dbd',.014,[.92,.96,1.04]);C(f[4].fin,'#1b4576','#5590bf','#467fb0',.014,[.9,.94,1.04]);C(I[8]-.35,'#142a52','#142a52','#142a52',.014,[.8,.85,1]);
 for(const [z,h,c] of [[28,8,'#3f7fb3'],[20,5,'#2f6da8']])for(const x of [-34,-2])pz(7,'colina'+(z%5),x,-2,z,46,{h:h+2,c});
 plano(7,-.05,8,120,28,'#7fb0cf',50,-20);plano(7,-.03,8,40,28,'#f3c93f',49,20.6);
 pz(7,'liso',14.2,-.3,14,27,{h:7.8,c:'#f7d046'});for(let i=0;i<3;i++)pz(7,'colina'+(i+2),15+i*2,-1.5,13-i*2.5,26,{h:4.6-i*.9,c:['#f2b632','#eda12c','#e58a2c'][i],ax:.5});
 const E=.0195,cx=356;const so=fig(7,'sol7',cx,300,.03,12,{luz:.8},.4,-2.6);so.ay=.5;so.y=so.b.y+=so.h/2;so.an=(p,t)=>so.rz=Math.sin(t*.4)*.05;
 respira(fig(7,'ella7',cx,300,E,-.5));const pg=fig(7,'paraguas',cx,300,E,-.7,{pleno:1});pg.an=(p,t)=>{const e=p-f[0].s[1]-.7,k=e>0?Math.exp(-e*.7)*su(0,.1,e):0;pg.rz=Math.sin(t*.9)*.012+Math.sin(e*7)*.05*k;pg.y=pg.b.y-.12*su(0,1.2,e)*(1-su(5.5,7,e))};pz(7,'disco',-.9,3.95,-.74,3,{ay:.5,c:'#142a52',luz:.6,pleno:1,s:0}).an=function(p){this.a=su(I[8]-1.1,I[8]-.45,p)};respira(fig(7,'el7',cx,280,E,-.3),2);
 {const q=T.r_nose.r;pz(7,'r_nose',(q.x+q.w/2-cx)*E+.75,(300-q.y-q.h)*E+.3,.2,q.w*E*1.15,{c:'#1d1a4a',s:0}).an=function(p){this.a=su(f[4].s[0],f[4].s[0]+1,p)}}
 pz(7,'disco',-.95,.03,-.4,3.4,{ay:.5,rx:PI/2,h:1.7,c:'#2f6da8',k:47,s:.2});
 for(let i=0;i<64;i++){const x=r(-2.35,.4),v=r(2.2,3.4),g=az()*9,q=pz(7,'gota',x,0,r(-.95,.3),.075,{h:.24,c:['#cfe8ff','#2f6da8','#8cc3ea'][i%3],s:.25,luz:.2});q.an=(p,t)=>{const y=(g+t*v)%3.5;q.y=q.b.y+3.45-y;q.a=su(0,.3,y)*(1-su(3.2,3.45,y));const e=p-f[0].s[1]-.7,k=su(0,.5,e)*(1-su(5.5,7,e));q.c=mx(H(['#cfe8ff','#2f6da8','#8cc3ea'][i%3]),H(['#1f2a6b','#f4f1ea','#2b2f86'][i%3]),k);q.w=q.b.w*(1+k*.9);q.h=q.b.h*(1+k*.9)}}
 // a él, a dos pasos, se le moja solo la mano
 for(let i=0;i<4;i++){const q=pz(7,'gota',(528-cx)*E-.12+i*.09,(280-182)*E,-.45,.07,{h:.2,c:'#8cc3ea',s:.2,luz:.3});q.an=(p,t)=>{const y=(t*1.5+i*.37)%1.5;q.y=q.b.y+1.5-y;q.a=su(N[7][1].s[1],N[7][1].s[1]+.6,p)*(1-su(f[0].s[0],f[0].s[0]+.8,p))*su(0,.2,y)*(1-su(1.35,1.5,y))}}
 for(const x of [-9,3])pz(7,'hierba',x,-.6,-2.3,12,{c:x<0?'#1b4576':'#d9822b',s:.3});
 luces.push(p=>p>I[7]-2&&p<I[8]&&{p:[O[7][0]+4.5,O[7][1]+3,O[7][2]],r:4,c:[.3,.2,.02],i:.4});
 K(I[7]+.9,7,-52,3.7,-9,.01);K(N[7][0].s[1]+.4,7,-3.4,3.6,-9.6);K(N[7][1].s[0]+1,7,.2,3.5,-9.2);K(f[0].s[0],7,-.6,3.5,-9);K(f[2].s[0],7,.3,3.2,-7.6);K(f[4].s[0],7,.5,3.1,-7.2);K(f[4].fin-.3,7,0,3.3,-7);K(I[8],7,-.9,3.95,-1.06)}

// ---------- 8. el salto
let caida=0;{const f=F[8];C(I[8]+.5,'#0b1226','#0b1226','#0b1226',.01,[.7,.72,.95]);C(I[8]+3.5,'#0b0a0f','#1a0a12','#0b0a0f',.012,[.62,.5,.55]);C(I[9]-1.4,'#0b0a0f','#1a0a12','#0b0a0f',.012,[.66,.52,.56]);
 const wx=4.4,wy=2.9;caida=FIN[8].salta+.5;const u=26/T.telon.w;pz(8,'liso',wx,wy-5,8,12,{h:10,c:'#f4f1ea',luz:1,s:0});pz(8,'telon',wx-(1025-T.telon.w/2)*u,wy,4,26,{ay:.5,c:'#120d16',s:.4});
 const tr=pz(8,'trampilla',wx,wy-5.6/2,3.95,T.trampilla.w*u*1.01,{c:'#2a0d17',s:.3});tr.an=p=>{const k=cl((p-caida)/1.5);tr.rx=-1.62*k*k;tr.y=tr.b.y-su(1,1.8,(p-caida)/1.5)*6};
 [[3.2,'#3a0d18'],[2.4,'#5a0f1c']].forEach(([z,c],k)=>{for(let i=0;i<8;i++){const x=-10.5+i*2.6+k;if(x>1.4)continue;{const q=pz(8,'casa'+(i+k)%4,x,-1.2-k*.7,z,2.3,{h:3.2+az()*2.2-k,c}),t0=FIN[8].salta-.1+(7-i)*.09;q.an=p=>q.rx=su(t0,t0+.7,p)*1.5}}});
 pz(8,'colina2',0,-6,1,34,{h:6.4,c:'#5a0f1c'});pz(8,'colina3',2,-6,-2.6,30,{h:5.9,c:'#1a0810'});
 const E=.0205,cx=400;const ed=fig(8,'edificio',cx,274,E,.4,{c:'#c9b3a4'}),ca=fig(8,'cana',cx,274,E,.2,{s:.5,c:'#d8cbb8'});const mu=fig(8,'muelle',cx,274,E,.3,{c:'#a99a94'},-.3);mu.an=(p,t)=>mu.h=mu.b.h*(1+Math.sin(t*1.6)*.05);
 const el=fig(8,'ella8',cx,274,E,-.2),a0=f[0].s[0],a1=f[4].s[1];el.an=(p,t)=>{const k=su(a0,a1,p),y=su(FIN[8].salta,FIN[8].salta+1.1,p);el.x=el.b.x+k*.72+y*.55;el.y=el.b.y+Math.sin(k*1.75)*1.02+Math.sin(t*.8)*.05*k+Math.sin(y*PI)*.55;el.rz=-k*.13+Math.sin(t*.6)*.02};
 luces.push((p,t)=>p>I[8]&&p<I[9]+1&&{p:[O[8][0]+.3,O[8][1]+2.3,O[8][2]-.6],r:3.6,c:[.82,.6,.5].map(v=>v*(.62+.2*Math.sin(t*7)*Math.sin(t*3.1)+.12*Math.sin(t*13))),i:.9});
 luces.push(p=>p>caida&&p<I[9]+1&&{p:[O[8][0]+wx,O[8][1]+wy,O[8][2]+2],r:6,c:[1,1,1.05].map(v=>v*su(caida,caida+1.4,p)),i:.8});
 K(I[8]+.02,8,0,3.45,-12);K(I[8]+3.6,8,.3,3.1,-8.6);K(f[1].s[0],8,0,3.2,-7.2);K(f[3].s[0],8,.1,3.5,-6.6,-.02);K(f[4].s[1],8,.4,3.4,-7.6,0);K(caida+.9,8,1,3.3,-7.4);K(I[9],8,wx,wy,3.7)}

// ---------- 9. la playa y el lienzo
{const f=F[9],R=FIN[9];C(I[9]-.2,'#f4f1ea','#f4f1ea','#f4f1ea',.02,[1.02,1.02,1.04]);C(I[9]+4,'#dfe8ea','#f7f3ea','#eef0ec',.016,[.98,1,1.05]);C(R.vuelve,'#d6e2e6','#f7f0e2','#eeefe8',.014,[1,1,1.03]);C(R.arco+4,'#ffe9c9','#fff4dc','#fff0d8',.006,[1.05,1.02,.98]);
 plano(9,-.05,4,140,30,'#f3e6cf',50);['#b9cbd3','#c6d6db','#d5e2e3','#e4edea','#f6f5ee'].forEach((c,i)=>{const q=pz(9,'ola'+i%3,i%2*3,-1.2-i*.12,21-i*2.3,80,{h:2.7-i*.12,c,s:.6});q.an=(p,t)=>{q.x=q.b.x+Math.sin(t*.4+i*1.3)*1.2;q.y=q.b.y+Math.sin(t*.55+i)*.13}});
 // los nueve paisajes del camino se levantan por detrás del mar, cada uno con su recuerdo
 const mem=[['r_pareja1',-17,5.4],['copa0',19,5,'#d9722b','tronco'],['coche',-24,5],['r_bombilla',8,2.6],['caballo',-7,6.4,'#fff1f0'],['r_casa',22,6.4],['r_paraguas',-19,5.4],['r_edificio',12.5,2.1],null];
 ['#1c2566','#f0a24a','#1fb5b0','#5b3a8c','#ff9fb8','#e8912d','#2f6da8','#7a1626','#ffe2a8'].forEach((c,i)=>{const z=31-i*.55,al=15.6-i*1.5,q=pz(9,'colina'+(i*2+1)%6,(i%2?3:-3),-4,z,86,{h:al+4,c,s:1,luz:.25}),y0=al*.875,sube=p=>(1-sale((p-R.arco-i*.38)/3.2))*(al+3);q.an=p=>{q.h=al+4-sube(p);q.a=su(R.arco,R.arco+.5,p)};
  const m=mem[i];if(!m)return;const T0=[pz(9,m[0],m[1],0,z-.1,m[2],{c:m[3]||'#ffffff',s:.8,luz:.25})];if(m[4])T0.unshift(pz(9,m[4],m[1],0,z-.05,m[2]*.32,{h:m[2]*1.1,c:'#6b3529',luz:.25}));
  T0.forEach((u,k)=>u.an=(p,t)=>{u.y=O[9][1]+y0-4-.5+(m[4]&&k?m[2]*.72:0)-sube(p)+3.2*(al/25);u.a=su(.3,.55,1-sube(p)/(al+3))*q.a;u.rz=Math.sin(t*.7+i)*.02})});
 const E=.0172,cx=386;fig(9,'caballete',cx,298,E,.5);const la=respira(fig(9,'ella9',cx,298,E,-.1),0,.006),lo=fig(9,'el9',cx,306,E,-.3);{const q=T.r_el9.r,x=(q.x+q.w/2-cx)*E;pz(9,'pincelada',x-.1,.02,-.5,2.5,{ay:.5,h:1,rx:PI/2,c:'#2f6da8',k:-.2,s:0}).an=function(p){this.a=su(N[9][1].s[1],N[9][1].s[1]+1,p)}}
 for(const q of [la,lo]){const g=q.an;q.an=(p,t)=>{g?.(p,t);if(q===lo)q.x=q.b.x+su(f[3].s[0]+1.2,f[3].fin+.6,p)*.5;const e=(p-R.pip-.12)/.3;q.y=q.b.y+(e>0&&e<1?Math.sin(e*PI)*.04:0)}}
 for(let i=0;i<3;i++)pz(9,'hierba',-11+i*11,-.7,-3,12,{c:'#e6d5b4',s:0});
 const w=13,bu=pz(9,'fuego1',-.35,7.55,-.4,4.6,{ay:.5,c:'#ff3b30',luz:1,s:.4}),b2=pz(9,'fuego0',-.35,7.55,-.5,2.1,{ay:.5,c:'#ff8a5c',luz:1,s:.3});for(const [q,m] of [[bu,1],[b2,-1]])q.an=(p,t)=>{const e=(p-R.pip)/.55,k=e<=0?0:1+Math.exp(-e*3)*Math.sin(e*9)*.1-Math.exp(-e*7);q.w=q.h=q.b.w*k;q.a=k>0?1:0;q.rz=.3+t*.08*m};
 pz(9,'r_fin',-.1,.03,-2.25,3.1,{h:2.3,ay:.5,rx:PI/2,k:-3,c:'#1d1a4a',s:0}).an=function(p){this.rev=cl((p-R.pip-3)/2.6)*1.02;this.a=this.rev>0?1:0};
 K(I[9]+3.6,9,-1,4,-20);K(N[9][1].s[1]+.8,9,-.7,3.1,-9.6);K(f[1].s[0],9,-.5,3.7,-13);K(f[3].s[0],9,-.2,3.4,-11);K(f[4].s[1],9,-.2,3.1,-8.6);K(f[5].s[0],9,-.1,2.9,-7.9);K(f[5].fin,9,.05,2.9,-7.4);K(R.vuelve+1,9,.05,3,-7.4);K(R.sube,9,0,3.9,-12.2);K(R.pip-1.2,9,0,3.8,-11.6);K(R.pip+9,9,0,3.8,-11.6)}

// ---------- el papel rojo
const hilo={t:T.papelito,x:0,y:0,z:0,w:1,h:1,ax:.5,ay:.5,c:H('#ff3329'),a:0,s:.8,luz:.45,cap:0};piezas.push(hilo);
const at=(c,x,y,z,s,rz=0,ry=0,rx=0,f='papelito',k)=>({x:x+O[c][0],y:y+O[c][1],z:z+O[c][2],s,rz,ry,rx,f,k:k==null?k:k+O[c][2]});
const cap=p=>{let c=0;while(c<9&&p>=I[c+1])c++;return c};
const sitio={
 // en la hoja en blanco, el papel rojo espera; al empezar se lo lleva el aire
 0:(p,t)=>{const e=su(1.2,6.5,p);return at(1,4.6+e*9+Math.sin(p*1.6)*e,1.6+e*8+Math.sin(p*2.3)*e*1.2,-4,p<7?.75:0,.35+e*5,e*7,(1-su(1.2,2.4,p))*1.1)},
 1:(p,t)=>{const e=p-FIN[1].sube;if(e<0)return at(1,.05,.6,-.2,0);const y=.6+sale(e/2.2)*7;return at(1,.05+cl(e/2.2)*.5+Math.sin(e*9)*.04,y-su(3.2,6.5,e)*4,-.4,.32,.4+e*.2,0,0,'chispa')},
 // el rojo cae a la altura de la cámara
 caer:(p,t,m)=>({x:m.c[0]+Math.sin(p*1.7)*1.1,y:m.c[1]-.5+Math.sin(p*2.3)*.5,z:m.c[2]+6.5,s:.5,rz:Math.sin(p*2)*.8,ry:p*1.8,rx:0,f:'papelito'}),
 2:(p,t)=>{const f=F[2],q=su(f[2].s[0],f[2].s[0]+2,p)*(1-su(f[3].s[0],f[3].s[0]+1.5,p)),a=-(t*.14+p*.12)*(1-0*q)+1,R=mz(3.2,2.4,q);return at(2,Math.cos(a)*R,.2+q*.5,6.5+Math.sin(a)*R-q*1.2,.85,a,0,PI/2*(1-q*.35),'hoja',45)},
 3:(p,t,m)=>{const v=su(F[3][5].fin,I[4]-.6,p);return{x:m.c[0]+1.9+Math.sin(t*.8)*.35+v*.2,y:mz(O[3][1]+4.5+Math.sin(t*1.1)*.35,m.c[1],v),z:mz(O[3][2]+1,m.c[2]+7,v),s:.75,rz:.35+Math.sin(t*1.3)*.16,ry:Math.sin(t*.9)*.5,rx:0,f:'cometa'}},
 4:(p,t)=>{const k=su(F[4][1].fin,F[4][1].fin+3,p);return at(4,2.7,4.9,6,k*1.05*(1+Math.sin(t*2)*.05),t*.1,0,0,'chispa')},
 5:(p,t)=>{const a=-(t*.2+p*.12),v=su(F[5][2].s[1],F[5][2].s[1]+2,p);return at(5,1.4+Math.cos(a)*2.3,.2,4.5+Math.sin(a)*2.3,1.05,a,0,PI/2,'hoja',45)},
 6:(p,t)=>{const f=F[6],q=T.r_tu.r,e=(p-f[2].s[0]-.5)/3.2,E=.0178,k=cl(e),x=(q.x+q.w*k-378)*E*1.12+.35;if(e>0&&e<1)return at(6,x,3+Math.sin(k*9)*.9,-.5,.35,-.6,0,0,'pincelada');return e<=0?at(6,(502-378)*E,(296-122)*E,-.7,.2,.2,0,0,'papelito'):at(6,(502-378)*E,(296-122)*E,-.7,.2,.2,0,0,'papelito')},
 7:(p,t)=>at(7,.62,.06,-.9,.68,.3,0,PI/2.4,'papelito',-.9),
 8:(p,t)=>{const b=Math.sin(t*1.1)*.12,k=su(caida+.3,I[9]-.2,p);return at(8,mz(.32+b*.6,4.4,k),mz(2.72,2.9,k),mz(-.25,3.6,k),.62,b,Math.sin(t*.7)*.35,0,'corazon')},
 9:(p,t)=>{const f=F[9],R=FIN[9],E=.0172,k=su(f[5].s[0]-.6,f[5].s[0]+1.8,p),e=p-R.sube,x=mz(-1,(434-386)*E,k),y=mz(.07,(298-166)*E,k)+Math.sin(k*PI)*.7;if(e>0)return at(9,mz((434-386)*E,-.35,sale(e/2.4)),mz((298-166)*E,7.55,sale(e/2.4)),-.45,p>R.pip?0:.32,e,0,0,'chispa');return at(9,x,y,mz(-1,-.35,k),mz(.5,.3,k),k*1.2,0,(1-k)*PI/2.3,'papelito')}
};
function moverHilo(p,t,m){const c=cap(p);let a=sitio[c](p,t,m),b=null,k=0;
 if(c===1&&p>FIN[1].sube+3){b=sitio.caer(p,t,m);k=su(FIN[1].sube+3.2,FIN[1].sube+4.6,p)}
 if(c===2&&p<I[2]+9){b=a;a=sitio.caer(p,t,m);k=su(I[2]+5,I[2]+8.6,p)}
 const v=[0,0,0,9,.01,8,12,11,.01,.01][c];if(c>2&&p<I[c]+v){b=a;a=sitio[c-1](p,t,m);k=su(I[c]-(c===9?0:0),I[c]+v,p)}
 if(c===9&&p<I[9]+4){b=sitio[9](p,t,m);a={...at(9,1.5,3,-22,.6),f:'corazon',ry:p*2};k=su(I[9]+.4,I[9]+4,p)}
 if(b){const f=k<.5?a.f:b.f,o={};for(const n of ['x','y','z','s','rz','ry','rx'])o[n]=mz(a[n],b[n],k);o.y+=Math.sin(k*PI)*(c>4&&c<9?1.4:.5);if(a.f!==b.f)o.ry+=(k<.5?k:k-1)*PI*2*.5;o.f=f;o.k=k>.96?b.k:undefined;a=o}
 Object.assign(hilo,{t:T[a.f],x:a.x,y:a.y,z:a.z,rz:a.rz,ry:a.ry,rx:a.rx,w:a.s,h:a.s*T[a.f].h/T[a.f].w,a:a.s>.01?1:0,k:a.k});}

// ---------- cámara y cielo en el segundo p
cam.sort((a,b)=>a[0]-b[0]);
function camara(p){let i=0;while(i<cam.length-2&&p>=cam[i+1][0])i++;const A=cam[i],B=cam[i+1],h=B[0]-A[0],u=cl((p-A[0])/h),o=[];
 for(let j=1;j<5;j++){const s=(B[j]-A[j])/h,g=(Q,R)=>Q&&R?(R[j]-Q[j])/(R[0]-Q[0]):0,m0=i?g(cam[i-1],A):0,m1=i+2<cam.length?g(B,cam[i+2]):0,ta=m0*s>0?2*m0*s/(m0+s):0,tb=m1*s>0?2*m1*s/(m1+s):0,u2=u*u,u3=u2*u;o.push((2*u3-3*u2+1)*A[j]+(u3-2*u2+u)*h*ta+(-2*u3+3*u2)*B[j]+(u3-u2)*h*tb)}
 return{c:o.slice(0,3),giro:o[3]}}
cielos.sort((a,b)=>a[0]-b[0]);
function cielo(p){let i=0;while(i<cielos.length-2&&p>=cielos[i+1][0])i++;const A=cielos[i],B=cielos[i+1],k=su(A[0],B[0],p);return{cielo:mx(A[1],B[1],k),suelo:mx(A[2],B[2],k),niebla:mx(A[3],B[3],k),densidad:mz(A[4],B[4],k),amb:mx(A[5],B[5],k)}}
function cuadro(p,t,vert){const m=camara(p),e={...m,...cielo(p)};moverHilo(p,t,m);
 e.F=vert<1?mz(.66,1,cl((vert-.5)/.5)):1;if(vert<1)e.c[1]+=.15;
 const c=cap(p);e.foco=[14,9.5,9,10,12,10,9,8,8,12][c]||9;
 // en un plano detalle el foco va con la cámara
 e.luces=luces.map(l=>l(p,t)).filter(Boolean).sort((a,b)=>b.i-a.i).slice(0,4);
 const v=[];for(const q of piezas){const z=q.cap?VE[q.cap]:[-1,1e9];if(q.cap===0&&q!==hilo&&(p<I[2]-7||p>I[2]+10))continue;if(p<z[0]||p>z[1])continue;q.an?.(p,t,m);
  // los decorados que se cruzan se disuelven: ninguno entra ni sale de golpe
  const c=q.cap,g=q===hilo?1:c===0?1-su(I[2]+7,I[2]+9.8,p):([3,6,7].includes(c)?su(z[0],z[0]+2,p):1)*([2,5,6].includes(c)?1-su(z[1]-2.4,z[1],p):1);v.push(g<1?{...q,a:(q.a??1)*g}:q)}
 return[v,e]}
return{cuadro,cap,piezas,camara,cielo}}
