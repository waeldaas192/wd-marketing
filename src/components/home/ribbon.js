// WD Marketing · Original scroll animation. All textures and geometry are first-party.
const archive={
  "meshURL": "/wd-scene-v1/meshes.bin",
  "meshes": {
    "quad": [
      4,
      6,
      0
    ],
    "mark": [
      47096,
      282528,
      140
    ],
    "ring": [
      2465,
      13824,
      2072268
    ],
    "wide": [
      1066,
      6384,
      2178796
    ],
    "wideglass": [
      1066,
      6384,
      2225676
    ],
    "hand": [
      1066,
      6384,
      2272556
    ],
    "handglass": [
      1066,
      6384,
      2319436
    ],
    "fold": [
      4935,
      28560,
      2366316
    ],
    "exp": [
      1066,
      6384,
      2581356
    ],
    "expglass": [
      1066,
      6384,
      2628236
    ],
    "finder": [
      1066,
      6384,
      2675116
    ],
    "finderglass": [
      1066,
      6384,
      2721996
    ]
  },
  "imgs": {
    "stone": "/images/studio/stone.webp",
    "site": "/images/projects/stone-pro/stone-pro-worktops-website-desktop.webp",
    "phone": "/images/projects/stone-pro/stone-pro-worktops-mobile-experience.webp",
    "brake": "/images/studio/exp.webp",
    "shop": "/wd-scene-v1/shop.png",
    "finder": "/wd-scene-v1/finder.png"
  }
};
archive.src={
"scene.vert": `#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNorm;
layout(location=2) in vec2 aUV;
uniform mat4 model;
uniform vec4 viewport;
uniform vec4 param;
out vec3 norm;
out vec3 pt;
out vec3 pos;
out vec2 uv;
uniform int mode;
void main(){
  vec4 wp=model*vec4(aPos,1.);
  pt=wp.xyz;pos=aPos;uv=aUV;
  norm=mat3(model)*aNorm;
  if(mode==5){
    float x=aPos.x;float y=aPos.y;
    float t=param.z;float l=param.y;float side=param.w<.5?1.:-1.;
    float a=x*3.33+t*2.25+.68*l;
    float b=3.04*y+.6*x+t;
    float wave=.118*sin(a)+.168*x*side+.033*sin(b);
    float d=.23*sin(a+.8)-.26*cos(b);
    vec3 spot=vec3(x,.44*y+wave,d);
    wp=model*vec4(spot,1.);
    pt=wp.xyz;
    norm=normalize(vec3(-.7*cos(a+.8)+.21*sin(a)*sin(b),-1.6*sin(b)-.27*cos(a),1.));
  }
  gl_Position=vec4(wp.x*(2.*viewport.y/viewport.x)*viewport.z,wp.y*(2.*viewport.z),-1.00020002*wp.z-.020002,-wp.z);
}
`,
"scene.frag": `#version 300 es
precision highp float;
precision highp int;
in vec3 norm;
in vec3 pt;
in vec2 uv;
in vec3 pos;
out vec4 frag;
uniform vec4 viewport;
uniform sampler2D img;
uniform vec4 param;
uniform int mode;
float hot(float x,float w){float q=x/w;return exp2(-q*q);}
float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 studio(vec3 n,vec3 v,float time){
 vec3 r=reflect(-v,n);
 vec3 mainL=normalize(vec3(-.45,.84,.6));
 float f=pow(1.-clamp(dot(n,v),0.,1.),3.);
 float front=dot(n,mainL);
 float y=r.y-.22*r.x+.22*sin(1.75*r.x+time*.83+pos.x*.55)-.13;
 float side=r.x+.33*r.y-.19*sin(time*1.6+pos.y*.73);
 float hv=clamp(.36+.36*n.y-.24*n.x+.19*sin(pos.x*.42+time*.74+pos.y*.95),0.,1.);
 vec3 pigment=mix(vec3(.20,.008,.16),vec3(.82,.014,.33),smoothstep(.05,.94,hv));
 pigment=mix(pigment,vec3(.30,.019,.51),.80*smoothstep(.50,1.,r.x-.23*r.y));
 vec3 paint=pigment*(.72+.24*front+.16*r.z);
 paint+=vec3(.30,.015,.064)*hot(y+.40,.39);
 paint=mix(paint,vec3(.11,.001,.122),.65*hot(y+.54,.20));
 paint+=vec3(.51,.063,.22)*hot(y-.38,.28);
 paint+=vec3(.28,.016,.11)*hot(side+.32,.31);
 paint+=vec3(.64,.30,.34)*hot(y-.44,.105)*smoothstep(-.75,.8,r.z+.2);
 paint+=vec3(.97,.79,.77)*hot(y-.52,.024)*smoothstep(-.18,.53,-r.x+.25);
 paint+=vec3(.52,.29,.76)*hot(side-.69,.088)*smoothstep(-.1,.38,r.z);
 paint+=vec3(1.,.78,.81)*hot(side+.79,.058)*smoothstep(-.12,.31,r.z+.05);
 paint+=vec3(.3,.04,.4)*hot(r.y+.81,.085);
 paint+=vec3(.8,.32,.38)*hot(r.y+.88,.021);
 paint+=vec3(.30,.21,.23)*hot(r.z+.51,.05);
 paint+=vec3(.65,.14,.23)*f;
 return paint;
}
void main(){
 vec3 n=normalize(norm);
 vec3 v=normalize(-pt);
 float time=viewport.w;
 vec3 r=reflect(-v,n);
 float ndv=clamp(dot(v,n),0.,1.);
 vec3 col=vec3(0.);
 float a=1.;
 if(mode==0){
   col=studio(n,v,time);col=mix(col,col*vec3(.94,.89,1.0),.78);
   float oc=hot(pos.x+.5*pos.y-1.03,.38)*hot(pos.y,.98);
   col*=1.-.16*oc;
 }else if(mode==1){
   float ID=param.x;
   float k=ID*.024;
   float phase=uv.x*6.2831853;
   float streak=.5+.5*cos(phase*3.+time*1.75-ID*.39);
   float trough=clamp(.14+.6*ndv+.25*n.z,0.,1.);
   float f=hot(r.z+.12,.3)*.48+hot(r.z-.62,.065)*.79+hot(r.y-.87,.16)*.24;
   vec3 dye=mix(vec3(.84,.027,.32),vec3(.98,.55,.285),smoothstep(.12,.8,k));
   dye=mix(dye,vec3(.97,.91,.8),smoothstep(.76,1.,k));
   col=dye*(.27+.76*f+.34*streak)*trough+vec3(.39,.24,.19)*f*streak;
   col+=vec3(1.,.87,.8)*hot(r.z-.34,.08)*hot(streak-.86,.20)*.82;
   col+=dye*hot(.5+.5*cos(phase*2.-time*1.75+.24*ID),.11)*.16;
   col+=vec3(.27,.015,.46)*hot(streak,.35)*(1.-k);
   col+=vec3(.44,.10,.025)*hot(mod(ID+24.-time*8.,24.)-12.,1.3);
   col=mix(col,vec3(1.,.78,.58),smoothstep(7.5,11.,-pt.z)*.65);
   a=param.y;
 }else if(mode==2){
   float e=.06+.7*hot(r.y-.65,.15)+.69*hot(r.y+.73,.1)+.69*hot(r.x+.78,.085)+.42*hot(r.x-.85,.07)+.23*hot(r.y,.3);
   col=mix(vec3(1.,.89,.79),vec3(.72,.87,1.),param.x)*e;
   col*=1.-.73*smoothstep(.76,.96,n.z);
   col+=vec3(.023);a=param.w;
 }else if(mode==3){
   vec3 screen=texture(img,uv).rgb;
   if(param.y>.0){vec3 b=textureLod(img,uv,3.7).rgb;screen=mix(screen,b*.42,param.y*.84);}
   a=param.w;
   float spec=hot(uv.x+.57*uv.y-param.x,.16);
   col=screen*(1.-.04*(1.-ndv))+vec3(.93,.96,1.)*(spec*.095+.02*(1.-ndv));
 }else if(mode==5){
   float l=param.y;
   vec3 base=mix(mix(vec3(.79,.49,.31),vec3(.985,.77,.62),l),vec3(.043,.134,.69),param.x);
   if(param.w>.5) base=mix(vec3(.73,.001,.25),vec3(.025,.098,.61),param.x);
   float stripe=dot(r,normalize(vec3(.57,.78,.3)));
   float glint=hot(stripe-.73,.12)+.81*hot(stripe-.88,.029);
   float gleam=.48*hot(r.z+.05,.31)+.69*hot(r.z-.65,.18);
   float vline=r.x+.15*r.y-.3*sin(param.z*4.+l);
   float grad=smoothstep(.05,.95,uv.y);
   col=base*(.17+.57*gleam+.52*grad+.37*hot(r.y-.88,.29));
   col+=mix(base,vec3(1.),.63)*glint*.73+mix(vec3(.51,.37,.35),vec3(.35,.44,.76),param.x)*hot(vline+.58,.18);
   col=mix(col,col*.32,hot(r.y+.45,.25));
   col*=mix(1.,.36,hot(uv.y-1.,.19));
   col+=vec3(.73,.73,.8)*hot(uv.y,.006);
   col+=vec3(.68,.33,.21)*hot(uv.y-.012,.012);
   col+=.009*noise(floor(uv*vec2(234.,1496.)));
 }else if(mode==4){
   float x=uv.x;
   float line=sin((uv.y+x*.13)*1800.)*.008;
   vec3 metal=mix(vec3(.87,.67,.51),vec3(.25,.4,.8),param.x);
   float g=x*.4+uv.y*.1+param.y;
   float b=.21+hot(g-.55,.09)*.4+hot(g-.75,.09)*.5+hot(g-.43,.011)*.15+line+.55*hot(x-.003,.004)+.42*hot(x-.996,.002);
   col=metal*(b*(.5+.5*n.z))+vec3(.72)*hot(r.z-.5,.27)+vec3(.05,.02,.1);
 }
 col+=vec3((noise(gl_FragCoord.xy)-.5)*.008);
 frag=vec4(col,a);
}
`,
"layer.vert": `#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 aPos;
layout(location=2) in vec2 aUV;
uniform vec4 rect;
out vec2 uv;
void main(){
  uv=aUV;
  vec2 xy=rect.xy+vec2(aPos.x,-aPos.y)*rect.zw;
  gl_Position=vec4(xy*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}
`,
"layer.frag": `#version 300 es
precision highp float;
precision highp int;
in vec2 uv;
uniform sampler2D img;
uniform vec4 param;
uniform vec4 extra;
uniform vec4 viewport;
uniform int mode;
out vec4 frag;
float hot(float x,float w){float q=x/w;return exp2(-q*q);}
float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
 vec2 q=uv; vec3 c=vec3(0.);
 float t=viewport.w,ar=viewport.x/viewport.y;float alpha=param.x;
 float grain=noise(gl_FragCoord.xy)-.5;
 if(mode==0){
   vec4 tex=texture(img,q);
   alpha*=tex.a;
   c=mix(tex.rgb,param.yzw,extra.x);
 }else if(mode==1){
   float sweep=q.y+q.x*.48+.066*sin(.6*t);
   float l=.96+.04*hot(sweep-.4,.3)-.085*hot(sweep-1.06,.148)+.056*hot(sweep-1.25,.14);
   c=vec3(1.,.992,.978)*l;
   vec2 p=(q-extra.xy)/extra.zw;
   c-=vec3(.154,.19,.18)*hot(p.x,.55)*hot(p.y,.6);
   c+=vec3(.06,-.013,.001)*hot(p.x,.76)*hot(p.y,1.92);
   c+=.014*grain;
 }else if(mode==2){
   float z=param.y;
   vec2 area=vec2(min(1.,ar/1.50628),min(1.,1.50628/ar))/z;
   vec2 centre=clamp(param.zw,.5*area,1.-.5*area);
   vec2 p=(q-.5)*area+centre;
   vec3 photo=texture(img,p).rgb;
   float tint=extra.x;
   float facing=extra.y;
   float vign=dot(q-.5,q-.5)*.34;
   float shade=extra.z*(1.-smoothstep(.0,mix(.79,.60,facing),mix(q.x,q.y,facing)));
   c=mix(photo,mix(vec3(.10,.057,.035),vec3(.008,.024,.08),tint),min(.86,vign+shade));
   c=mix(c,c*.32,extra.w)+grain*.01;
 }else if(mode==3){
   c=param.yzw;
   vec2 p=(q-.5)*vec2(2.);
   alpha*=exp(-dot(p,p)*4.7);
 }else if(mode==4){
   c=param.yzw;
 }else if(mode==6){
  c=vec3(.012,.008,.016);
  alpha*=.49*(1.-smoothstep(0.,.25,q.y))+.58*smoothstep(.81,1.,q.y);
 }else if(mode==5){
   c=param.yzw;
   vec2 p=abs(q-.5)*extra.xy;
   float d=length(p-vec2(clamp(p.x,0.,.5*(extra.x-extra.y)),0.));
   alpha*=1.-smoothstep(extra.y*.5-1.,extra.y*.5,d);
 }
 frag=vec4(c,alpha);
}
`
};

const lengthSec=19.5;
const {PI,sin,cos,max,min,pow,abs}=Math;
const sat=x=>min(1,max(0,x)),mix=(x,y,p)=>x+(y-x)*p;
function S(a,b,x){let p=sat((x-a)/(b-a));return p*p*(3-2*p)}
function ease(a,b,x){let p=sat((x-a)/(b-a));return p*p*p*(p*(p*6-15)+10)}
function windowed(t,a,b,c,d){return S(a,b,t)*(1-S(c,d,t))}
function M(...args){return args.reduce((a,b)=>{let c=[];for(let y=0;y<4;y++)for(let x=0;x<4;x++)c.push(a[x]*b[4*y]+a[4+x]*b[4*y+1]+a[8+x]*b[4*y+2]+a[12+x]*b[4*y+3]);return c})}
const T=(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],Scale=(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1];
const Rx=a=>[1,0,0,0,0,cos(a),sin(a),0,0,-sin(a),cos(a),0,0,0,0,1];
const Ry=a=>[cos(a),0,-sin(a),0,0,1,0,0,sin(a),0,cos(a),0,0,0,0,1];
const Rz=a=>[cos(a),sin(a),0,0,-sin(a),cos(a),0,0,0,0,1,0,0,0,0,1];
function frame(g,W,H,t){
 const ar=W/H, mobile=ar<1.03;
 const f=1.05;
 const at=(x,y,d)=>T((x-.5)*ar*d/f,(.5-y)*d/f,-d)
 const viewport=[W,H,f,t];
 const flat=(mode,tex,rect,param,extra=[0,0,0,0])=>{if(param[0]>.0001)g.flat(mode,tex,rect,param,extra,viewport)}
 const draw=(mode,name,tex,matrix,param=[0,0,0,0],blend=false)=>g.form(mode,name,tex,matrix,param,viewport,blend)
 const full=[.5,.5,1,1];
 const colour=(a,c)=>flat(4,'stone',full,[a,...c]);
 const shadow=(x,y,w,h,a,c=[0,0,0])=>flat(3,'stone',[x,y,w,h],[a,...c]);
 const matte=[.073,.054,.074],cream=[.986,.974,.941];
 const dial= S(1.9,3.96,t);
 const final=S(16.2,18.28,t);
 const first=t<5.75;
 const flag=t<6.4||t>16.2;
 const cx=mobile?.50:.709,cy=mobile?.565:.482;
 const lh=mobile?min(.859,.50/ar):min(.447,.87/ar);
 const rest=7.2*f/(lh*ar);
 const curveD=()=>{
   if(t<2.1)return rest*(1.024-.055*S(0,2.5,t));
   let u=(t-2.1)/2.40;
   if(u<1){
     let z=rest*.972,mid=Math.min(3.4,z*.64),q=u*2;
     if(u<.5)return z*Math.pow(mid/z,q*q*(1.44-.44*q));
     q-=1;
     let m=mid*1.56*Math.log(mid/z);
     m=Math.max(-6.75,m);
     return mid*(2*q*q*q-3*q*q+1)+m*(q*q*q-2*q*q+q)-3.86*(q*q*q-q*q);
   }
   const v=t-4.5;return -3.22*v-1.06*v*v;
 }
 let dolly=curveD(), d=first?dolly:rest*(1.0+.6*(1-final));
 let approach=S(1.82,3.70,t);
 let align=S(1.92,3.60,t);
 let dx=mix(cx,.5,approach),dy=mix(cy,.5,approach)+.008*sin(2.2*t)*(1-approach);
 let roty=mix(-.275+.085*t,.0,align),rotx=mix(.15-.088*t,0,align),rotz=mix(.092-.027*t,0,align);
 if(!first){dx=cx;dy=cy+.015*cos(t*3);rotx=.16*final;roty=1.14*(1-final)-.16*final;rotz=-.18+.22*final;align=0}
 const sceneLogo=()=>{let model=M(at(dx,dy,d),Rz(rotz),Ry(roty),Rx(rotx),T(-2.1*align,-.37*align,0));draw(0,'mark','stone',model)};
 const paper=()=>flat(1,'stone',full,[1,0,0,0],[cx,cy+lh*ar*.31,lh*.52,.055]);
 const stone=(alpha,shade)=>{
   let z=mix(1.83,1.015,ease(4.,7.75,t))+.06*S(7.4,10.95,t);
   flat(2,'stone',full,[alpha,z,.575+.12*sin(t*.62),.39+.12*S(5.3,7.8,t)],[0,mobile?1:0,shade,.19*S(7.2,8.6,t)])
 }
 const exp=(alpha,shade)=>{
   let z=1.0+.74*(1-ease(11.,13.9,t))+.22*S(13.5,16.4,t)
   flat(2,'brake',full,[alpha,z,.75+sin(.63*t)*.06,.51],[1,mobile?1:0,shade,.36*S(12.65,14,t)])
 }
 const screen=(base,texture,x,y,w,z,ax,ay,az,sweep,steel,defocus=0,fade=1)=>{
    let k=w*ar*z/f;
    let model=M(at(x,y,z),Rz(az),Ry(ay),Rx(ax),Scale(k));
    let thick={wide:.0175,hand:.068,exp:.019,finder:.009}[base];
    draw(2,base,'stone',model,[steel,0,0,fade],fade<1);
    draw(3,base+'glass',texture,M(model,T(0,0,thick+.0003)),[sweep,defocus,0,fade],fade<1);
 }
 const sp=()=>{
  let c=S(6.93,8.64,t),h=S(7.24,8.92,t),rot=sin(1.8*(t-8.72)),exit=ease(10.03,11.0,t)
  if(mobile){
   let x=.505+(1-c)*.24-.04*exit,y=.587+(1-c)*.88-.28*exit;
   let w=min(.613,.251/ar)*(.92+.08*c);
   shadow(x+.04,y+.015,w*2.2,.78,c*.85);
   screen('hand','phone',x,y,w,3,.34*(1-c)+.002,-1.32*(1-c)-.15+.085*rot,-.36*(1-c)+.035*rot,(t-7.5)*.73,0)
  }else{
   let cx=.677-.009*rot,cy=.486+1.09*(1-c)-.22*exit;
   let w=min(.507,.625/ar*1.6);
   shadow(cx,cy+.056,w*1.7,w*ar*1.12,c*.82)
   screen('wide','site',cx,cy,w,4,.52*(1-c)-.026,-.14+.068*rot-1.04*(1-c),-.058*(1-c)+.018,(t-7.4)*.74,0)
   if(h>0){
    let px=.866+.64*(1-h)+exit*.085,py=.583+.085*(1-h)+.011*rot;
    screen('hand','phone',px,py,min(.101,.206/ar),1.9,.052-.14*(1-h),-.16-.68*(1-h)+.12*rot,.10*(1-h)-.03,(t-8.1)*1.09,0);
   }
  }
 };
 const xp=()=>{
  let c=ease(12.58,14.23,t),h=ease(13.94,15.32,t),rot=sin(1.65*(t-14.));let exit=ease(15.6,16.92,t);
  let x=mobile?.50:.69,y=(mobile?.572:.49)+.94*(1-c)+exit*.29,w=mobile?min(.836,.767/ar):min(.52,.96/ar);
  shadow(x,y+.047,w*1.65,w*ar*1.2,.9*c);
  screen('exp','shop',x,y,w,4,.36*(1-c)-.055,.65*(1-c)+.19-.084*rot,-.065*(1-c)-.019,(t-12.7)*.93,1,h);
  if(h>0){
    let px=mix(mobile?.652:.787,mobile?.5:.722,h),py=mix(mobile?.604:.552,mobile?.612:.57,h)+exit*.29;
    let fwidth=mix(mobile?.436:.259,mobile?.868:min(.432,.91/ar),h);
    screen('finder','finder',px,py,fwidth,1.55,-.055+.035*h,.19-.084*rot-.064*h,-.019+.024*rot*h,(t-14.08)*1.03,1,0,S(0,.18,h))
  }
 }
 function passage(){
   const l=ease(3.04,3.82,t);
   for(let i=0;i<42;i++){
    let z=dolly+.48+i*.19;
    if(z<.05)continue;
    let r=(1.20-.17*S(0,12,i))*(1.+.2*S(32,41,i));
    const a=.218*i+.36*t;
    let m=M(T(.055*Math.sin(i*.2)*l,.052*Math.sin(i*.16)*l,-z),Rz(a),Scale(r,r,.98));
    draw(1,'ring','stone',m,[i,l,0,0],l<.999)
   }
 }
 const panels=(mid,hotBack)=>{
    let progress=(t-mid)/.99;
    if(abs(progress)>1.12)return;
    let u=progress*1.64;
    for(let i=0;i<6;i++){
       let offset=(i-2.5)*.213;let z=.34+i*.039;
       let m=M(T(0,(u+offset)*z/f,-z),Scale(z*ar/f,z/f,z));
       let tint=hotBack?1-S(-.38,.28,progress):S(-.36,.24,progress);
       draw(5,'fold','stone',m,[tint,i/5,progress,hotBack?1:0])
    }
 }
 if(t<4.6){paper();if(t>3.13)stone(S(3.88,4.45,t),0)}
 else if(t<10.84)stone(1,.79*S(5.85,7,t));
 else if(t<16.7)exp(1,.55);
 else paper()
 if(t<4.64||t>16.70)sceneLogo();
 if(t>3.04&&t<6.55)passage();
 if(t>6.95&&t<10.84)sp();
 if(t>12.56&&t<16.7)xp();
 if(t>=5.75&&t<16.70) flat(6,"stone",full,[S(5.9,6.85,t),0,0,0]);
 panels(10.84,false);panels(16.70,true);
}

async function makeRenderer(canvas,signal){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,depth:true,powerPreference:'high-performance',stencil:false});
 if(!gl||!('DecompressionStream' in window))return null;
 function shader(type,key){
   const sh=gl.createShader(type);
   gl.shaderSource(sh,archive.src[key]);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   return sh
 }
 function program(name){
   const p=gl.createProgram();
   const vert=shader(gl.VERTEX_SHADER,name+'.vert'),frag=shader(gl.FRAGMENT_SHADER,name+'.frag');
   gl.attachShader(p,vert);gl.attachShader(p,frag);gl.linkProgram(p);
   gl.deleteShader(vert);gl.deleteShader(frag);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
   const locations={p};
   for(const id of ['img','rect','viewport','param','mode','model','extra'])locations[id]=gl.getUniformLocation(p,id);
   gl.useProgram(p);gl.uniform1i(locations.img,0);
   return locations
 }
 const layer=program('layer'),solid=program('scene');
 const pieces={},textures={};
 async function loadGeometry(){
   const response=await fetch(archive.meshURL,{signal});
   if(!response.ok) throw Error('Failed to load WD geometry');
   const stream=response.body.pipeThrough(new DecompressionStream("gzip"));
   const blob=await new Response(stream).arrayBuffer();
   signal.throwIfAborted();
   for(const [key,[vcount,count,offset]] of Object.entries(archive.meshes)){
   const vao=gl.createVertexArray();gl.bindVertexArray(vao);
   const verts=gl.createBuffer();
   gl.bindBuffer(gl.ARRAY_BUFFER,verts);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(blob,offset,vcount*8),gl.STATIC_DRAW);
   for(const [i,components,offset] of [[0,3,0],[1,3,12],[2,2,24]]){
     gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,components,gl.FLOAT,false,32,offset)
   }
   const ids=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ids);
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(blob,offset+vcount*32,count),gl.STATIC_DRAW);
   pieces[key]={vao,count,verts,ids};gl.bindVertexArray(null);
   }
 }
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
 async function makeTexture([key,data]){
   const image=new Image();
   await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=data});
   signal.throwIfAborted();
   const tex=gl.createTexture();
   const target=gl.TEXTURE_2D;
   gl.bindTexture(target,tex);
   gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
   gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
   gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texImage2D(target,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);gl.generateMipmap(target);
   textures[key]=tex
 }
 await Promise.all([loadGeometry(),...Object.entries(archive.imgs).map(makeTexture)]);
 gl.clearColor(0,0,0,1);gl.clearDepth(1);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 if(gl.getError()!==gl.NO_ERROR)throw Error('Surface setup failed');
 let current,depth,blended,lastTex,lastMesh;
 function material(u,mode,k,param,viewport,z,blend){
   if(u!==current){current=u;gl.useProgram(u.p);gl.uniform4fv(u.viewport,viewport)}
   if(depth!==z){
    depth=z;gl.depthMask(z);
    if(z)gl.enable(gl.DEPTH_TEST);else gl.disable(gl.DEPTH_TEST)
   }
   if(blend!==blended){
    blended=blend;
    if(blend)gl.enable(gl.BLEND);else gl.disable(gl.BLEND)
   }
   if(k!==lastTex){gl.bindTexture(gl.TEXTURE_2D,textures[k]);lastTex=k}
   gl.uniform1i(u.mode,mode);gl.uniform4fv(u.param,param)
 }
 function draw(k){
   const p=pieces[k];
   if(lastMesh!==k){gl.bindVertexArray(p.vao);lastMesh=k}
   gl.drawElements(gl.TRIANGLES,p.count,gl.UNSIGNED_SHORT,0)
 }
 const g={
  flat(mode,tex,rect,param,extra,viewport){
    material(layer,mode,tex,param,viewport,false,param[0]<1||mode===0||mode===3||mode===5||mode===6);
    gl.uniform4fv(layer.rect,rect);gl.uniform4fv(layer.extra,extra);draw('quad')
  },
  form(mode,k,tex,model,param,viewport,blend){
    material(solid,mode,tex,param,viewport,true,blend);
    gl.uniformMatrix4fv(solid.model,false,model);draw(k)
  }
 };
 return {dispose(){
   for(const item of Object.values(pieces)){
     gl.deleteVertexArray(item.vao);gl.deleteBuffer(item.verts);gl.deleteBuffer(item.ids);
   }
   for(const tex of Object.values(textures))gl.deleteTexture(tex);
   gl.deleteProgram(layer.p);gl.deleteProgram(solid.p);
 },render(t){
   gl.viewport(0,0,canvas.width,canvas.height);gl.depthMask(true);depth=undefined;current=null;
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   frame(g,canvas.width,canvas.height,t)
 }}
}

// Keep native page scrolling in charge. Only an explicit play request advances the page.
export function mountRibbon(root){
 const stage=root.querySelector('.wd-frame'),canvas=stage.querySelector('canvas');
 const play=stage.querySelector('[data-play]'),parts=[...stage.querySelectorAll('[data-part]')];
 const abort=new AbortController(),{signal}=abort;
 const listen=(target,event,callback)=>target.addEventListener(event,callback,{signal,passive:true});
 let renderer,playing=false,previous=0,ownScroll=-1,job=0;
 let budget=1860000,slow=0;
 let t=0,target=0,range=1,top=0,first=true,dirty=true,inFrame=true;
 const request=()=>{if(!signal.aborted&&!document.hidden&&!job)job=requestAnimationFrame(paint)};
 function stop(){
   playing=false;previous=0;play.dataset.play='off';play.setAttribute('aria-label','Play showreel');
 }
 function scrollToTime(value){
   ownScroll=Math.round(top+range*value/lengthSec);
   window.scrollTo({top:ownScroll,behavior:'instant'});
 }
 function readPosition(){
   inFrame=scrollY>=top-stage.offsetHeight&&scrollY<=top+range+stage.offsetHeight;
   target=sat((scrollY-top)/range)*lengthSec;
   if(first||!inFrame){t=target;first=false;dirty=true}
   request();
 }
 function measure(){
   const w=stage.clientWidth,h=stage.clientHeight;
   // PageMotion briefly translates and scales <main> as it enters. Reading a
   // transformed client rect here would keep the first frame's offset after
   // the animation has finished. The layout origin stays in document pixels.
   top=0;
   for(let node=root;node;node=node.offsetParent)top+=node.offsetTop;
   range=max(1,root.offsetHeight-h);
   const scale=min(devicePixelRatio||1,Math.sqrt(budget/(w*h)),2160/max(w,h));
   const rw=max(1,Math.round(w*scale)),rh=max(1,Math.round(h*scale));
   if(canvas.width!==rw||canvas.height!==rh){canvas.width=rw;canvas.height=rh;dirty=true}
   root.dataset.layout=w/h<1.03?'portrait':'wide';
   readPosition();
 }
 function paint(now){
   job=0;
   if(!inFrame||signal.aborted||document.hidden)return;
   const dt=previous?min(.35,(now-previous)/1000):1/60;
   // Keep HTML crisp at native resolution. Ease the canvas workload only after
   // repeatedly missing the frame budget during continuous scroll or playback.
   if(renderer && previous && dt>.055)slow++;else slow=0;
   if(slow>=3 && budget>470000){
     budget=max(470000,Math.round(canvas.width*canvas.height*.58));slow=0;
     measure();
   }
   previous=now;
   if(playing){
     target=t=min(lengthSec,t+dt);
     scrollToTime(t);
     if(t>=lengthSec)stop();
   }else if(!renderer||dt>.06||abs(target-t)<.015||abs(target-t)>1.35)t=target;
   else t+=(target-t)*(1-Math.exp(-19*dt));
   const chapter=t<5.65?0:t<10.84?1:t<16.7?2:3;
   const alpha=!renderer?1:[1-S(1.77,2.4,t),windowed(t,6.04,6.79,10.07,10.67),windowed(t,11.47,12.15,15.97,16.54),S(17.16,17.92,t)][chapter];
   root.dataset.chapter=String(chapter);
   root.dataset.time=t.toFixed(3);
   root.style.setProperty('--wd-opacity',alpha.toFixed(3));
   root.style.setProperty('--wd-progress',((t+.6)/(lengthSec+.6)).toFixed(4));
   for(const p of parts){
     const inert=!p.dataset.part.includes(String(chapter))||alpha<.28;
     if(p.inert!==inert)p.inert=inert;
   }
   if(renderer&&(dirty||canvas.dataset.at!==root.dataset.time)){
      renderer.render(t);canvas.dataset.at=root.dataset.time;
      root.dataset.render='webgl';
   }
   dirty=false;
   if(playing||t!==target)request();else previous=0;
 }
 function fallback(){
   stop();renderer?.dispose();renderer=null;
   root.dataset.render='still';dirty=true;request();
 }
 async function init(){
   if(navigator.connection?.saveData){fallback();return}
   try{
     const gpu=await makeRenderer(canvas,signal);
     if(signal.aborted){gpu?.dispose();return}
     if(!gpu){fallback();return}
     renderer=gpu;dirty=true;request();
   }catch{if(!signal.aborted)fallback()}
 }
 listen(window,'scroll',()=>{
   if(playing&&abs(scrollY-ownScroll)<1.5)return;
   if(playing)stop();
   readPosition();
 });
 for(const event of ['wheel','touchstart','pointerdown','keydown']){
   listen(window,event,e=>{if(playing&&!play.contains(e.target))stop()})
 }
 listen(document,'visibilitychange',()=>{stop();if(!document.hidden){dirty=true;measure()}})
 listen(play,'click',()=>{
   if(playing){stop();return}
   if(t>=19.44)t=target=0;
   play.dataset.play='on';play.setAttribute('aria-label','Pause showreel');
   playing=true;previous=0;request();
 });
 for(const link of root.querySelectorAll('[data-seek]')){
   link.addEventListener('click',event=>{
     if(event.ctrlKey||event.altKey||event.metaKey||event.shiftKey||event.button)return;
     event.preventDefault();stop();
     const time=Number(link.dataset.seek);
     window.scrollTo({top:top+range*time/lengthSec,behavior:'smooth'});
   },{signal})
 }
 listen(canvas,'webglcontextlost',()=>fallback());
 const watch=new ResizeObserver(measure);watch.observe(stage);watch.observe(root);
 root.dataset.render='still';measure();init();
 return ()=>{
   abort.abort();watch.disconnect();cancelAnimationFrame(job);
   renderer?.dispose();stop();
   delete root.dataset.render;delete root.dataset.layout;delete root.dataset.time;
   root.dataset.chapter='0';root.style.removeProperty('--wd-opacity');
   for(const p of parts)p.inert=false;
 }
}
