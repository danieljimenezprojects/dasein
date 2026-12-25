// Recorta con «tijera» las figuras de las fotos de original/ y las guarda en pelicula/recortes.js.
// Uso: node herramientas/recortar.mjs [carpeta-para-ver]   (macOS: usa sips)
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdtempSync,mkdirSync} from 'node:fs';
import {deflateSync} from 'node:zlib';
import {tmpdir} from 'node:os';
const raiz=new URL('..',import.meta.url).pathname,tmp=mkdtempSync(tmpdir()+'/dasein-'),K=4,ver=process.argv[2]==='-'?null:process.argv[2],solo=process.argv[3]?.split(',');
// nombre: [dibujo, polígono o caja en píxeles de 852, borde de papel, opciones]
const C={
 // tinta:1 = solo el trazo, sin papel. hueco:1 = no rellenar por dentro
 titulo1:[1,[40,345,770,592],0,{tinta:1}],titulo2:[2,[[0,350],[852,350],[852,560],[0,580]],0,{tinta:1}],titulo3:[3,[50,350,775,535],0,{tinta:1}],
 titulo4:[4,[72,345,800,495],0,{tinta:1}],titulo5:[5,[[40,425],[640,385],[780,372],[780,480],[680,530],[170,590],[40,500]],0,{tinta:1}],titulo6:[6,[25,352,810,590],0,{tinta:1}],
 titulo7:[7,[8,350,755,530],0,{tinta:1}],titulo8:[8,[10,325,830,500],0,{tinta:1}],fin:[9,[280,400,580,528],0,{tinta:1}],
 pareja1:[1,[[290,270],[455,270],[462,322],[432,330],[376,331],[360,337],[290,340]],5],luna:[1,[188,22,234,92],4],arbol1:[1,[[508,192],[610,192],[610,252],[596,318],[534,321],[508,252]],5,{cerrar:9}],
 ella2:[2,[[315,146],[350,144],[356,100],[396,100],[402,136],[430,131],[443,131],[443,149],[418,156],[418,205],[408,235],[366,239],[350,205],[350,162],[315,162]],4,{solo:1,lleno:[[362,150],[398,148],[402,180],[410,202],[356,204],[362,172]]}],pasado:[3,[222,278,362,332],0,{tinta:1}],presente:[3,[388,272,516,328],0,{tinta:1}],casa:[2,[[262,-2],[405,-2],[410,71],[262,88]],4,{cerrar:5}],arbol2:[2,[[516,98],[634,98],[634,190],[612,276],[552,279],[516,185]],5,{lleno:[[527,150],[535,118],[560,108],[598,104],[624,120],[624,148],[612,170],[584,182],[590,230],[607,274],[562,274],[570,180],[540,180],[525,170]]}],mata:[2,[474,206,554,290],5,{lleno:[[484,250],[484,236],[496,232],[500,218],[522,212],[546,222],[546,262],[540,280],[502,286]]}],muro:[2,[[210,252],[440,224],[452,232],[453,296],[212,320]],4],
 el3:[3,[[396,110],[512,110],[512,172],[484,176],[488,272],[446,274],[442,196],[396,198]],4,{solo:1}],futuro:[3,[276,8,520,118],5],sol3:[3,[506,0,626,104],4],
 ella4:[4,[[346,150],[472,150],[472,250],[440,254],[442,300],[432,338],[392,338],[374,300],[376,262],[346,262]],4,{solo:1}],sillon:[4,[[156,174],[274,174],[303,334],[158,342]],4],pantalla:[4,[[498,140],[602,140],[602,196],[626,204],[652,308],[530,324],[514,220],[498,200]],4,{cerrar:9}],bombilla:[4,[322,72,366,138],4],
 garabato1:[4,[24,100,152,202],0,{tinta:1}],garabato2:[4,[604,84,780,262],0,{tinta:1}],garabato3:[4,[4,204,146,326],0,{tinta:1}],garabato4:[4,[284,146,380,210],0,{tinta:1}],
 el5:[5,[[360,220],[468,220],[468,290],[436,294],[438,358],[396,360],[394,304],[360,304]],4,{solo:1}],nube1:[5,[230,82,416,212],5],nube2:[5,[450,72,644,220],5],nube3:[5,[96,272,340,376],5,{lleno:[[110,340],[130,326],[180,304],[230,284],[270,292],[300,312],[330,350],[320,366],[240,368],[160,362],[118,356]]}],nube4:[5,[504,226,660,338],5],
 pareja6:[6,[[258,96],[290,96],[300,128],[350,128],[356,170],[400,176],[424,126],[464,126],[474,166],[490,150],[490,110],[514,110],[514,180],[474,192],[470,296],[410,296],[410,204],[384,214],[352,196],[350,298],[282,298],[284,190],[258,150]],4],yo:[6,[[190,38],[372,38],[372,120],[300,120],[262,96],[262,190],[190,190]],0,{tinta:1,gordo:5}],tu:[6,[[446,24],[612,24],[612,196],[514,196],[514,112],[446,112]],0,{tinta:1,gordo:5}],
 ella7:[7,[[214,148],[284,148],[284,176],[300,164],[322,164],[322,188],[292,196],[310,246],[296,300],[236,304],[226,256],[236,210],[214,216]],4,{solo:1}],paraguas:[7,[[220,64],[390,64],[390,142],[322,132],[322,186],[298,186],[298,130],[220,134]],4,{solo:1}],el7:[7,[[416,148],[468,148],[470,172],[528,172],[528,192],[484,194],[484,276],[444,278],[442,212],[416,214]],4,{solo:1}],sol7:[7,[434,10,564,130],4],nose:[7,[[480,142],[530,129],[616,92],[624,130],[600,150],[626,180],[626,206],[516,236],[512,202],[546,186],[530,166],[480,168]],0,{tinta:1}],
 cara_ella:[7,[[226,146],[290,146],[290,232],[226,232]],4,{solo:1}],cara_el:[7,[[438,146],[486,146],[488,226],[438,226]],4,{solo:1}],
 ella8:[8,[[288,150],[356,150],[384,156],[402,156],[402,176],[366,200],[366,228],[344,276],[320,276],[328,238],[300,252],[300,232],[318,226],[318,208],[288,212]],4],edificio:[8,[[432,114],[466,114],[482,270],[434,274]],4],cana:[8,[[422,80],[472,80],[604,180],[602,194],[568,194],[462,104],[440,96],[424,128]],3,{hueco:1}],corazon:[8,[402,122,432,158],3],muelle:[8,[208,114,293,274],3,{hueco:1}],
 ella9:[9,[[336,164],[396,164],[396,196],[420,179],[427,162],[434,154],[445,154],[444,178],[430,196],[421,200],[415,197],[407,203],[396,212],[404,262],[394,300],[344,300],[346,250],[336,246]],4,{solo:1,lleno:[[358,206],[389,206],[391,232],[397,262],[392,263],[392,297],[376,297],[376,263],[366,263],[364,297],[350,297],[353,263],[351,261],[358,234]]}],el9:[9,[[222,220],[294,220],[294,250],[318,246],[318,266],[292,280],[292,310],[222,310]],5],caballete:[9,[[400,56],[554,56],[554,252],[512,254],[516,298],[438,298],[440,256],[400,254]],4],sol9:[9,[494,16,598,94],4]
};
const abrir=n=>{const f=tmp+'/'+n+'.bmp',w=852,h=n===9?639:640;execFileSync('sips',['-s','format','bmp','-z',String(h*K),String(w*K),raiz+`original/dibujo-${n}.jpg`,'--out',f],{stdio:'ignore'});
 const b=readFileSync(f),off=b.readUInt32LE(10),W=b.readInt32LE(18),hh=b.readInt32LE(22),H=Math.abs(hh),bp=b.readUInt16LE(28)/8,fila=Math.ceil(W*bp/4)*4;
 // papel: por casillas, el percentil claro; luego se suaviza
 const G=64,gw=Math.ceil(W/G)+1,gh=Math.ceil(H/G)+1,at=(x,y,c)=>b[off+(hh>0?H-1-y:y)*fila+x*bp+2-c];let P=[0,1,2].map(c=>{const g=new Float32Array(gw*gh);for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const v=[];for(let y=Math.max(0,j*G-160);y<Math.min(H,j*G+160);y+=9)for(let x=Math.max(0,i*G-160);x<Math.min(W,i*G+160);x+=9)v.push(at(x,y,c));v.sort((a,b)=>a-b);g[j*gw+i]=v[v.length*.8|0]}return g});
 P=P.map(g=>{for(let k=0;k<3;k++){const o=g.slice();for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){let s=0,m=0;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const X=i+x,Y=j+y;if(X>=0&&Y>=0&&X<gw&&Y<gh){s+=o[Y*gw+X];m++}}g[j*gw+i]=s/m}}return g});
 return{W,H,rel:(x,y,c)=>{x=Math.max(0,Math.min(W-1,x));y=Math.max(0,Math.min(H-1,y));const u=x/G,v=y/G,i=u|0,j=v|0,a=u-i,d=v-j,g=P[c];const p=(g[j*gw+i]*(1-a)+g[j*gw+i+1]*a)*(1-d)+(g[Math.min(gh-1,j+1)*gw+i]*(1-a)+g[Math.min(gh-1,j+1)*gw+i+1]*a)*d;return at(x,y,c)/p}}};
const poli=(x,y,p)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])d=!d;return d};
const ss=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
function caja(s,w,h,r){let a=s;for(const [L,M,dx,sx] of [[w,h,1,w],[h,w,w,1]]){const o=new Float32Array(w*h);for(let m=0;m<M;m++){const z=m*sx;let q=0;for(let t=-r;t<=r;t++)if(t>=0&&t<L)q+=a[z+t*dx];for(let t=0;t<L;t++){o[z+t*dx]=q/(2*r+1);if(t+r+1<L)q+=a[z+(t+r+1)*dx];if(t-r>=0)q-=a[z+(t-r)*dx]}}a=o}return a}
function crc(b){let c=~0;for(const v of b){c^=v;for(let k=0;k<8;k++)c=c>>>1^(c&1?0xedb88320:0)}return~c>>>0}
function png(w,h,px){const raw=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++)Buffer.from(px.buffer,y*w*4,w*4).copy(raw,y*(w*4+1)+1);
 const tr=(t,d)=>{const o=Buffer.alloc(12+d.length);o.writeUInt32BE(d.length,0);o.write(t,4);d.copy(o,8);o.writeUInt32BE(crc(o.subarray(4,8+d.length)),8+d.length);return o},ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=6;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),tr('IHDR',ih),tr('IDAT',deflateSync(raw,{level:9})),tr('IEND',Buffer.alloc(0))])}
const fotos={},sal=solo?JSON.parse(readFileSync(raiz+'pelicula/recortes.js','utf8').split('window.RECORTES=')[1].trim().slice(0,-1)):{};
for(const [n,[d,z,borde,o={}]] of Object.entries(C)){if(solo&&!solo.includes(n))continue;const f=fotos[d]??=abrir(d),p=typeof z[0]==='number'?[[z[0],z[1]],[z[2],z[1]],[z[2],z[3]],[z[0],z[3]]]:z,m=borde+3;
 const x0=Math.min(...p.map(q=>q[0]))-m,y0=Math.min(...p.map(q=>q[1]))-m,w=(Math.max(...p.map(q=>q[0]))+m-x0)*K|0,h=(Math.max(...p.map(q=>q[1]))+m-y0)*K|0,N=w*h;
 const R=[0,1,2].map(()=>new Float32Array(N)),L=new Float32Array(N),den=new Uint8Array(N);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,X=x+x0*K,Y=y+y0*K;den[i]=poli(X/K,Y/K,p)&&Y>0?1:0;for(let c=0;c<3;c++){R[c][i]=f.rel(X,Y,c);L[i]+=R[c][i]/3}}
 const bo=caja(caja(L,w,h,4),w,h,4),T=new Float32Array(N);let S=new Float32Array(N);
 for(let i=0;i<N;i++){if(!den[i])continue;const l=L[i]+Math.min(0,(L[i]-bo[i])*1.6);T[i]=ss(.86,.52,l)===0?0:1-ss(.5,.86,l);const mn=Math.min(R[0][i],R[1][i],R[2][i]),mx=Math.max(R[0][i],R[1][i],R[2][i]);S[i]=T[i]>.45||(!o.hueco&&!o.tinta&&mx-mn>.13&&l<.95)?1:0}
 const px=new Uint8Array(N*4);
 if(o.tinta){const G=o.gordo||2,B=caja(caja(T,w,h,G),w,h,G);for(let i=0;i<N;i++)T[i]=Math.max(T[i],ss(.1,.34,B[i]));for(let i=0;i<N;i++){px[i*4]=px[i*4+1]=px[i*4+2]=255;px[i*4+3]=T[i]*255}}
 else{ // rellena lo cerrado, engorda el borde y lo suaviza: eso es la tijera
  const lim=(M,min)=>{const e=new Int32Array(N),pi=new Int32Array(N),t=[0];for(let s=0;s<N;s++){if(!M[s]||e[s])continue;let k=0,id=t.length,n=0;pi[k++]=s;e[s]=id;while(k){const i=pi[--k];n++;const x=i%w;for(const [j,q] of [[i-1,x>0],[i+1,x<w-1],[i-w,i>=w],[i+w,i<N-w]])if(q&&M[j]&&!e[j]){e[j]=id;pi[k++]=j}}t.push(n)}const mx=Math.max(...t);return M.map((v,i)=>v&&(o.solo?t[e[i]]>=mx*.02:t[e[i]]>=min)?1:0)};
  S=lim(S,o.hueco?160:40);if(o.lleno)for(let i=0;i<N;i++)if(poli((i%w+x0*K)/K,((i/w|0)+y0*K)/K,o.lleno))S[i]=1;const R0=(o.cerrar||1)*K,g=caja(S,w,h,R0);let J=g.map(v=>v>.002/(o.cerrar||.1)?1:0);
  if(!o.hueco){const fu=new Uint8Array(N),pi=[];for(let i=0;i<N;i++)if((i%w===0||i%w===w-1||i<w||i>=N-w)&&!J[i]){fu[i]=1;pi.push(i)}while(pi.length){const i=pi.pop(),x=i%w;for(const [j,q] of [[i-1,x>0],[i+1,x<w-1],[i-w,i>=w],[i+w,i<N-w]])if(q&&!J[j]&&!fu[j]){fu[j]=1;pi.push(j)}}for(let i=0;i<N;i++)J[i]=fu[i]?0:1;if(o.cerrar)J=caja(J,w,h,R0-K).map((v,i)=>v>.985||S[i]?1:0)
   J=lim(J,40);const u=J;{const e=new Uint8Array(N);let mejor=[];for(let s=0;s<N;s++)if(u[s]&&!e[s]){const q=[s],to=[s];e[s]=1;while(q.length){const i=q.pop(),x=i%w;for(const [j,k] of [[i-1,x>0],[i+1,x<w-1],[i-w,i>=w],[i+w,i<N-w]])if(k&&u[j]&&!e[j]){e[j]=1;q.push(j);to.push(j)}}if(to.length>mejor.length)mejor=to}if(!n.startsWith('sol')){J=new Float32Array(N);for(const i of mejor)J[i]=1}}}
  let A=caja(caja(J.map(v=>v),w,h,borde*2),w,h,borde*2).map(v=>v>.12?1:0);A=caja(caja(A,w,h,3),w,h,3);
  const col=R.map(r=>caja(r,w,h,2));
  for(let i=0;i<N;i++){const a=ss(.35,.65,A[i]);let c=[0,1,2].map(k=>Math.min(1,col[k][i]*(1.03)));const g=(c[0]+c[1]+c[2])/3,sat=2.1;c=c.map(v=>Math.max(0,Math.min(1,g+(v-g)*sat)));const q=ss(.93,.985,g)*(1-ss(.04,.12,Math.max(...c)-Math.min(...c)));c=c.map((v,k)=>v*(1-q)+[.985,.97,.94][k]*q);const t=den[i]?T[i]:0,ti=[.09,.08,.2];if(!den[i])c=[.985,.97,.94];
   for(let k=0;k<3;k++)px[i*4+k]=255*(c[k]*(1-t)+ti[k]*t);px[i*4+3]=a*255}}
 const im=png(w,h,px);sal[n]={d,x:x0,y:y0,w:w/K,h:h/K,img:'data:image/png;base64,'+im.toString('base64')};if(ver)writeFileSync(ver+'/'+n+'.png',im)}
mkdirSync(raiz+'pelicula',{recursive:true});
writeFileSync(raiz+'pelicula/recortes.js','// Generado por herramientas/recortar.mjs desde original/. No editar a mano.\nwindow.RECORTES='+JSON.stringify(sal)+';\n');
