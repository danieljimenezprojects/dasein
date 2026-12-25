// El papel: formas recortadas en un lienzo y el pintor WebGL2 que las coloca en el espacio.
// Unidades: una pieza a distancia d ve una pantalla de alto d. La z crece hacia el fondo.
const Papel=(()=>{
const cv=document.getElementById('mundo'),gl=cv.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});if(!gl)return null;
let sem=7;const az=()=>(sem=(sem*16807)%2147483647)/2147483647;
const VS=`#version 300 es
in vec2 q;uniform vec3 P,R,C;uniform vec4 S;uniform vec3 V;uniform vec2 O;uniform float X,B;out vec2 u;out vec3 m;out float d;
void main(){vec2 g=q*(1.+2.*X)-X;u=vec2(g.x,1.-g.y);vec3 p=vec3((g-S.zw)*S.xy,0.);float c=cos(R.z),s=sin(R.z);p.xy=mat2(c,s,-s,c)*p.xy;c=cos(R.x);s=sin(R.x);p.yz=vec2(p.y*c,p.y*s);c=cos(R.y);s=sin(R.y);p.xz=vec2(p.x*c-p.z*s,p.x*s+p.z*c);
m=p+P;vec3 e=m-C+vec3(O,0.);d=e.z;c=cos(V.z);s=sin(V.z);e.xy=mat2(c,s,-s,c)*e.xy;gl_Position=vec4(e.x*2.*V.x/V.y,e.y*2.*V.x,B*d,d);}`;
const FS=`#version 300 es
precision highp float;in vec2 u;in vec3 m;in float d;out vec4 o;uniform sampler2D T,G;uniform vec4 K;uniform vec3 A,N;uniform vec4 M;uniform vec4 L[4];uniform vec3 W[4];uniform vec2 E;uniform float Z,F,Y;
void main(){if(u.x>Y)discard;float b=clamp(abs(d-F)/max(d,1.)*2.6-.9,0.,3.2);
 if(M.x>.5){float a=0.;for(int i=0;i<4;i++){vec2 h=u+E*vec2(i%2==0?5.:-5.,i<2?5.:-5.);vec2 w=smoothstep(vec2(-.004),vec2(.004),h)*smoothstep(vec2(-.004),vec2(.004),1.-h);a+=texture(T,h,2.6+b*.6).a*w.x*w.y;}o=vec4(N*.18,1.)*a*.25*K.a*M.x*.5;return;}
 vec4 k=texture(T,u,b);if(k.a<.004)discard;vec3 c=k.rgb/k.a*K.rgb;
 float g=texture(G,(M.w>.5?m.xz*.11:u*vec2(1.,E.x/E.y)*M.z)).r;c*=.86+.28*g;
 if(M.w<.5){float e=k.a-texture(T,u+E*vec2(-2.2,-2.6),b).a,f=k.a-texture(T,u+E*vec2(2.,2.6),b).a;c+=max(e,0.)*.2;c*=1.-max(f,0.)*.22;}
 vec3 l=A;for(int i=0;i<4;i++){vec3 r=(m-L[i].xyz)*vec3(1.,1.,.55);l+=W[i]*exp(-dot(r,r)/(L[i].w*L[i].w));}
 c*=mix(l,vec3(1.),M.y);c=mix(N,c,mix(exp(-max(d-9.,0.)*Z),1.,M.y*.75));o=vec4(c,1.)*k.a*K.a;}`;
const FC=`#version 300 es
in vec2 q;out vec2 u;void main(){u=q;gl_Position=vec4(q*2.-1.,0.,1.);}`,FF=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D G;uniform vec3 a,b;uniform vec2 v;void main(){float g=texture(G,u*vec2(2.4*v.x,2.4)+v.y).r;o=vec4(mix(b,a,smoothstep(.12,.95,u.y))*(.93+.14*g),1.);}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.bindAttribLocation(p,0,'q');gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a)}return{p,u}};
const FT=`#version 300 es
precision mediump float;in vec2 u;out vec4 o;uniform sampler2D T;void main(){if(texture(T,u).a<.995)discard;o=vec4(0.);}`;
const ti=prog(VS,FT),pi=prog(VS,FS),ci=prog(FC,FF);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
function subir(im,rep){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);return{t,w:im.width,h:im.height}}
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.strokeStyle='#fff';x.lineJoin=x.lineCap='round';return[c,x]};
// grano: fibras y motas
const grano=(()=>{const [c,x]=lienzo(512,512);x.fillStyle='#808080';x.fillRect(0,0,512,512);const d=x.getImageData(0,0,512,512);for(let i=0;i<d.data.length;i+=4){const v=128+(az()-.5)*64;d.data[i]=d.data[i+1]=d.data[i+2]=v}x.putImageData(d,0,0);x.lineWidth=1;for(let i=0;i<1500;i++){const a=az()*512,b=az()*512,r=az()*6.3,l=5+az()*22;x.strokeStyle=az()<.5?'rgba(255,255,255,.16)':'rgba(0,0,0,.13)';x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+Math.cos(r)*l,b+Math.sin(r)*l,a+Math.cos(r+.7)*l*1.5,b+Math.sin(r+.7)*l*1.5);x.stroke()}return subir(c,true)})();
// --- formas. Todas en blanco: el color se pone al pintar
const T={},M=8;
const forma=(n,w,h,f,m=/^(disco|copa|fuego|rayos|chispa|corazon|papelito|hoja|cometa|nube|punto|gota|pincelada|pajaro|avion|titere)/.test(n)?40:M)=>{const [c,x]=lienzo(w+m*2,h+m*2);x.translate(m,m);f(x,w,h);T[n]=subir(c)};
const pol=(x,p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()};
const cv2=(x,s)=>x.fill(new Path2D(s));
for(let k=0;k<6;k++)forma('colina'+k,1500,420,(x,w,h)=>{x.beginPath();x.moveTo(0,h);const a=az()*6,b=az()*6;for(let i=0;i<=w;i+=6)x.lineTo(i,70+Math.sin(i/w*(4+k)+a)*38+Math.sin(i/w*(11+k*2)+b)*15+(az()-.5)*2.4);x.lineTo(w,h);x.fill()});
forma('liso',256,256,(x,w,h)=>pol(x,[[2,0],[w,3],[w-3,h],[0,h-2]]));
for(let k=0;k<3;k++)forma('ola'+k,1500,300,(x,w,h)=>{x.beginPath();x.moveTo(0,h);x.lineTo(0,40);const n=[13,17,11][k];for(let i=0;i<n;i++){const a=w/n;x.quadraticCurveTo(a*(i+.5),40+[52,-44,40][k],a*(i+1),40)}x.lineTo(w,h);x.fill()});
forma('disco',700,700,(x,w)=>{x.beginPath();for(let a=0;a<6.29;a+=.05){const r=w/2-2-az()*1.6;x.lineTo(w/2+Math.cos(a)*r,w/2+Math.sin(a)*r)}x.fill()});
const rayos=(n,N,a,b,an)=>forma(n,512,512,(x,w)=>{x.translate(w/2,w/2);for(let i=0;i<N;i++){x.save();x.rotate(i/N*Math.PI*2+(az()-.5)*.08);const l=b*(i%2?.8:1);pol(x,[[a,-an*.35],[l*.72,-an],[l,0],[l*.72,an],[a,an*.35]]);x.restore()}});
rayos('fuego0',12,42,250,13);rayos('fuego1',20,86,250,8);rayos('fuego2',8,26,250,26);
forma('fuego3',512,512,(x,w)=>{x.translate(w/2,w/2);for(let r=0;r<4;r++)for(let i=0;i<8+r*5;i++){x.save();x.rotate(i/(8+r*5)*6.283+r*.3);x.beginPath();x.ellipse(60+r*58,0,17-r*2,7,0,0,7);x.fill();x.restore()}});
rayos('rayos',18,196,252,15);
forma('hoja',220,300,(x,w,h)=>{cv2(x,'M110 0C190 60 220 140 190 210C170 250 130 268 114 272L116 300L104 300L106 272C90 268 50 250 30 210C0 140 30 60 110 0Z');x.globalCompositeOperation='destination-out';x.lineWidth=4;x.beginPath();x.moveTo(110,46);x.lineTo(110,250);for(let i=0;i<4;i++){x.moveTo(110,110+i*36);x.lineTo(158-i*5,80+i*36);x.moveTo(110,110+i*36);x.lineTo(62+i*5,80+i*36)}x.stroke()});
forma('papelito',200,200,(x,w,h)=>pol(x,[[6,0],[w,10],[w-9,h],[0,h-12]]));
forma('cometa',200,300,(x,w,h)=>{pol(x,[[100,0],[200,92],[100,250],[0,92]]);x.globalCompositeOperation='destination-out';x.lineWidth=3;x.beginPath();x.moveTo(100,14);x.lineTo(100,236);x.moveTo(14,92);x.lineTo(186,92);x.stroke();x.globalCompositeOperation='source-over';for(const y of [262,284])pol(x,[[86,y-8],[114,y+6],[114,y-8],[86,y+6]])});
forma('corazon',260,240,x=>cv2(x,'M130 236C60 180 0 130 4 66C8 14 92 -14 130 52C168 -14 252 14 256 66C260 130 200 180 130 236Z'));
forma('chispa',200,200,x=>{x.translate(100,100);pol(x,[0,1,2,3,4,5,6,7].map(i=>[Math.cos(i*.7854)*(i%2?26:98),Math.sin(i*.7854)*(i%2?26:98)]))});
forma('gota',60,120,x=>cv2(x,'M30 0C36 40 58 62 58 88C58 108 46 119 30 119C14 119 2 108 2 88C2 62 24 40 30 0Z'));
forma('pincelada',420,150,x=>{cv2(x,'M10 80C60 20 160 40 230 26C300 14 380 6 414 40C400 60 360 58 330 72C370 76 390 84 380 98C300 120 180 104 120 132C90 140 40 146 30 128C50 118 60 112 40 106C16 104 0 96 10 80Z')});
for(let k=0;k<3;k++)forma('nube'+k,620,240,(x,w,h)=>{x.beginPath();const n=6+k;for(let i=0;i<n;i++){const a=(i+.7)/(n+.4)*w,r=48+Math.sin((i+.6)/n*3.1)*70+az()*14;x.moveTo(a+r,h-60);x.arc(a,h-r*.62,Math.min(r,a,w-a),0,7)}x.fill();x.clearRect(0,h-14,w,40)});
for(let k=0;k<2;k++)forma('copa'+k,360,340,(x,w,h)=>{x.beginPath();for(let i=0;i<9;i++){const a=i/9*6.283,r=84+az()*20;x.moveTo(w/2+Math.cos(a)*78+r,h/2+Math.sin(a)*70);x.arc(w/2+Math.cos(a)*78,h/2+Math.sin(a)*70,r,0,7)}x.fill()});
forma('tronco',120,400,(x,w,h)=>pol(x,[[46,0],[74,0],[80,200],[116,h],[4,h],[40,200]]));
forma('hierba',1200,130,(x,w,h)=>{for(let i=0;i<150;i++){const a=az()*w,l=40+az()*85,c=(az()-.5)*44;x.beginPath();x.moveTo(a-7,h);x.quadraticCurveTo(a,h-l*.6,a+c,h-l);x.quadraticCurveTo(a+5,h-l*.6,a+8,h);x.fill()}x.fillRect(0,h-14,w,14)});
for(let k=0;k<4;k++)forma('casa'+k,300,620,(x,w,h)=>{const y=[40,0,90,20][k];pol(x,k===2?[[0,y+70],[w/2,y],[w,y+70],[w,h],[0,h]]:[[0,y],[w*.6,y],[w*.6,y+34],[w,y+34],[w,h],[0,h]]);x.globalCompositeOperation='destination-out';for(let i=0;i<4;i++)for(let j=0;j<8;j++)if(az()<.5&&y+100+j*66<h-60)x.fillRect(28+i*66,y+100+j*66,36,42)});
forma('farola',160,560,(x,w,h)=>{x.fillRect(74,96,12,h-96);pol(x,[[58,h],[102,h],[94,h-36],[66,h-36]]);pol(x,[[48,92],[112,92],[128,30],[32,30]]);pol(x,[[26,30],[134,30],[80,0]])});
forma('luzfarola',160,120,x=>pol(x,[[54,86],[106,86],[118,36],[42,36]]));
forma('coche',420,190,x=>{cv2(x,'M6 120C6 96 30 88 78 82C108 40 126 14 170 12L262 12C300 14 322 50 344 82C392 86 414 96 414 124L410 146L10 146Z');x.globalCompositeOperation='destination-out';pol(x,[[112,80],[140,36],[196,32],[196,80]]);pol(x,[[212,80],[212,32],[262,32],[306,80]]);x.globalCompositeOperation='source-over';for(const a of [96,318]){x.globalCompositeOperation='destination-out';x.beginPath();x.arc(a,146,45,0,7);x.fill();x.globalCompositeOperation='source-over';x.beginPath();x.arc(a,146,34,0,7);x.fill()}});
forma('toldo',600,150,(x,w,h)=>{for(let i=0;i<10;i+=1){x.globalAlpha=i%2?1:.0;x.beginPath();x.rect(i*60,0,60,h-30);x.arc(i*60+30,h-30,30,0,7);x.fill()}});
const CAB='M10 30C14 21 26 21 36 25C48 28 54 26 60 20L62 10L67 13L68 6L73 9L75 1L79 5L92 14L93 19L88 21L79 18C76 24 74 32 73 36L89 45L97 56L92 58L82 50L70 44L78 56L75 67L70 66L71 57L58 44C50 45 42 44 34 45L22 45L12 56L4 68L-1 66L8 53L16 42L4 51L-8 63L-12 60L-3 48L8 38L-9 41L-3 36L-13 32L-2 29Z';
const caballo=(x,s,a,b)=>{x.save();x.translate(a,b);x.scale(s,s);x.fill(new Path2D(CAB));x.restore()};
forma('caballo',440,280,x=>caballo(x,3.9,56,8));
// la hoja de la que se recortan los caballos: [x,y] de 0 a 1, mismo tamaño para todos
const HUECOS=[[.03,.5],[.2,.2],[.35,.56],[.5,.14],[.63,.5],[.8,.22]];
forma('manada',1800,600,(x,w,h)=>{pol(x,[[0,26],[w*.3,8],[w*.7,22],[w,4],[w,h],[0,h]]);x.globalCompositeOperation='destination-out';for(const [a,b] of HUECOS)caballo(x,2.7,a*w+39,b*h+6)});
// el telón negro con la ventana que falta
forma('telon',1600,1000,(x,w,h)=>{x.fillRect(0,0,w,h);x.clearRect(900,330,234,340)});
forma('trampilla',234,340,(x,w,h)=>{x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out';x.setLineDash([17,13]);x.lineWidth=3;x.strokeRect(9,9,w-18,h-18)});
// figuras de papel sencillo para los fuegos y las bromas
forma('medusa',400,230,x=>{x.beginPath();x.moveTo(0,190);x.bezierCurveTo(10,-60,390,-60,400,190);for(let i=5;i>0;i--)x.quadraticCurveTo(i*80-40,140,(i-1)*80,190);x.fill();x.globalCompositeOperation='destination-out';x.lineWidth=4;x.beginPath();for(const a of [80,160,240,320]){x.moveTo(200,6);x.quadraticCurveTo(200+(a-200)*1.15,60,a,186)}x.stroke()});
forma('pajaro',420,240,x=>{pol(x,[[0,96],[120,110],[210,0],[238,112],[330,120],[420,60],[352,168],[210,206],[100,150]]);x.globalCompositeOperation='destination-out';x.lineWidth=4;x.beginPath();x.moveTo(122,112);x.lineTo(238,114);x.lineTo(212,204);x.stroke()});
forma('avion',420,200,x=>{pol(x,[[0,40],[420,96],[130,122]]);pol(x,[[132,124],[420,98],[170,196]]);x.globalCompositeOperation='destination-out';x.lineWidth=4;x.beginPath();x.moveTo(130,122);x.lineTo(420,97);x.stroke()});
for(let k=0;k<2;k++)forma('titere'+k,240,620,x=>{x.beginPath();x.arc(120,66,58,0,7);x.fill();pol(x,k?[[92,120],[148,120],[214,330],[26,330]]:[[70,124],[170,124],[182,330],[58,330]]);pol(x,[[70,140],[0,236],[24,250],[96,186]]);pol(x,[[170,140],[240,236],[216,250],[144,186]]);x.fillRect(112,326,16,294);if(k)pol(x,[[58,66],[62,14],[120,-6],[178,14],[182,66],[196,120],[170,112],[166,40],[74,40],[70,112],[44,120]]);else{pol(x,[[70,8],[170,8],[170,26],[70,26]])}x.globalCompositeOperation='destination-out';for(const a of [100,140]){x.beginPath();x.arc(a,66,6,0,7);x.fill()}x.fillRect(102,92,36,5)});
forma('halo',256,256,x=>{const g=x.createRadialGradient(128,128,4,128,128,126);g.addColorStop(0,'#fff');g.addColorStop(.35,'rgba(255,255,255,.4)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256)});
forma('punto',64,64,x=>{x.beginPath();x.arc(32,32,30,0,7);x.fill()});
forma('raya',256,24,x=>x.fillRect(0,0,256,24));
const cargar=()=>Promise.all(Object.entries(RECORTES).map(([n,r])=>new Promise(ok=>{const i=new Image;i.onload=()=>{const k=Math.min(1,(innerWidth<700?800:1400)/i.width);let f=i;if(k<1){const [c,x]=lienzo(i.width*k|0,i.height*k|0);x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);f=c}T['r_'+n]={...subir(f),r};ok()};i.src=r.img})));
let W,H,asp,baja=1;const tam=()=>{const r=Math.min(devicePixelRatio||1,innerWidth>900?1.35:2)*baja;W=cv.width=Math.round(innerWidth*r);H=cv.height=Math.round(innerHeight*r);asp=W/H;gl.viewport(0,0,W,H)};
function pintar(ps,e){const {c,F,giro,cielo,suelo,niebla,densidad,amb,luces,foco}=e;
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,grano.t);gl.activeTexture(gl.TEXTURE0);
 gl.useProgram(ci.p);gl.uniform1i(ci.u.G,1);gl.uniform3fv(ci.u.a,cielo);gl.uniform3fv(ci.u.b,suelo);gl.uniform2f(ci.u.v,asp,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 const u=pi.u;gl.useProgram(pi.p);gl.uniform1i(u.T,0);gl.uniform1i(u.G,1);gl.uniform3fv(u.C,c);gl.uniform3f(u.V,F,asp,giro);gl.uniform3fv(u.A,amb);gl.uniform3fv(u.N,niebla);gl.uniform1f(u.Z,densidad);gl.uniform1f(u.F,foco);
 const l=new Float32Array(16),w=new Float32Array(12);luces.slice(0,4).forEach((q,i)=>{l.set(q.p,i*4);l[i*4+3]=q.r;w.set(q.c,i*3)});for(let i=luces.length;i<4;i++)l[i*4+3]=1;gl.uniform4fv(u.L,l);gl.uniform3fv(u.W,w);
 let n=0;const v=[];for(const p of ps){const d=p.z-c[2];if(p.a<=.004||!p.w||(d<.25&&!p.rx)||Math.abs(p.x-c[0])-p.w*1.1>d/F*asp*.6+2||Math.abs(p.y-c[1])-p.h*1.1>d/F*.6+2)continue;v.push(p)}
 v.sort((a,b)=>(b.k??b.z)-(a.k??a.z));
 // primero, solo la profundidad de lo opaco, de delante a atrás: lo tapado no se vuelve a pintar
 const N=v.length,orden=i=>1-2*(i+1)/(N+2),w3=ti.u;gl.useProgram(ti.p);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.colorMask(false,false,false,false);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.uniform1i(w3.T,0);gl.uniform3fv(w3.C,c);gl.uniform3f(w3.V,F,asp,giro);gl.uniform2f(w3.O,0,0);gl.uniform1f(w3.X,0);
 for(let i=N-1;i>=0;i--){const p=v[i];if(p.a<1||p.rev!=null||p.w<.7||p.z-c[2]<1.6&&!p.pleno)continue;gl.bindTexture(gl.TEXTURE_2D,p.t.t);gl.uniform3f(w3.P,p.x,p.y,p.z);gl.uniform3f(w3.R,p.rx||0,p.ry||0,p.rz||0);gl.uniform4f(w3.S,p.w,p.h,p.ax,p.ay);gl.uniform1f(w3.B,orden(i)+.5/(N+2));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 gl.colorMask(true,true,true,true);gl.depthMask(false);gl.useProgram(pi.p);
 for(let i=0;i<N;i++){const p=v[i],t=p.t,d=p.z-c[2];gl.bindTexture(gl.TEXTURE_2D,t.t);gl.uniform3f(u.P,p.x,p.y,p.z);gl.uniform3f(u.R,p.rx||0,p.ry||0,p.rz||0);gl.uniform4f(u.S,p.w,p.h,p.ax,p.ay);gl.uniform2f(u.E,1/t.w,1/t.h);
  const cerca=d<1.6&&!p.pleno?Math.max(0,(d-.3)/1.3):1;gl.uniform4f(u.K,p.c[0],p.c[1],p.c[2],p.a*cerca);gl.uniform1f(u.Y,p.rev??2);
  if(p.s){gl.uniform1f(u.B,orden(i)+1/(N+2));gl.uniform1f(u.X,.1);gl.uniform2f(u.O,.05+p.s*.07,-.07-p.s*.1);gl.uniform4f(u.M,1,0,0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  gl.uniform1f(u.B,orden(i));gl.uniform1f(u.X,0);gl.uniform2f(u.O,0,0);gl.uniform4f(u.M,0,p.luz||0,Math.max(.4,Math.min(5,p.w*.28)),p.pl?1:0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);n++}
 gl.disable(gl.DEPTH_TEST);return n}
return{T,HUECOS,cargar,tam,aligerar(){if(baja<=.55)return false;baja*=.8;tam();return true},afinar(){baja/=.8;tam()},pintar,az,get asp(){return asp}}})();
