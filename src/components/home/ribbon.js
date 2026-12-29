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
  // Shift the closing mark in screen space so scrolling never changes its perspective.
  if(mode==0)gl_Position.y+=param.x*gl_Position.w;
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
   if(param.w<-.5) {
     const vec3 inks[10]=vec3[10](vec3(0.196,0.431,0.459),
       vec3(0.518,0.333,0.220),
       vec3(0.573,0.404,0.275),
       vec3(0.157,0.298,0.408),
       vec3(0.463,0.443,0.431),
       vec3(0.380,0.322,0.545),
       vec3(0.149,0.259,0.212),
       vec3(0.490,0.302,0.192),
       vec3(0.188,0.322,0.518),
       vec3(0.525,0.204,0.161));
     base=inks[clamp(int(-param.w)-1,0,9)]*(.67+.38*l);
   }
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

const lengthSec=61.3;
const sites=["floor","london","sma","mb","polish","amici","capital","tim","prestige","naranj"];
const inks=[[0.196,0.431,0.459],[0.518,0.333,0.22],[0.573,0.404,0.275],[0.157,0.298,0.408],[0.463,0.443,0.431],[0.38,0.322,0.545],[0.149,0.259,0.212],[0.49,0.302,0.192],[0.188,0.322,0.518],[0.525,0.204,0.161]];
const additional={
  "bunFacade": "/images/studio/bunyan.webp",
  "bunSite": "/wd-scene-v2/bunyan-site.webp",
  "bunPhone": "/wd-scene-v2/bunyan-phone.webp",
  "ckRoom": "/images/studio/classic.webp",
  "ckBoard": "/wd-scene-v2/classic-board.webp",
  "ckPhone": "/wd-scene-v2/classic-automations.webp",
  "marbleRoom": "/images/studio/london.webp",
  "polishRoom": "/images/studio/polish.webp",
  "floor": "/images/projects/floor-care-london/homepage.webp",
  "london": "/images/projects/london-marble-stone/homepage.webp",
  "sma": "/images/projects/sma-marble/sma-marble-london-case-study.webp",
  "mb": "/images/projects/roofing/mb-legacy-roofing-website-desktop.webp",
  "polish": "/images/projects/marble-stone-polishing/homepage.webp",
  "amici": "/images/projects/amici-executive-assistants/homepage.webp",
  "capital": "/images/projects/km-capital-roofing/homepage.webp",
  "tim": "/images/projects/tim-paints-tiles/homepage.webp",
  "prestige": "/images/projects/prestige-painters/homepage.webp",
  "naranj": "/images/projects/naranj-glasgow/homepage.webp"
};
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
function frame(g,W,H,t,tail=0,usable=1,slot=null){
 // Project onto the entire surface, keeping the mark and devices inside the UI above the dock.
 const ar=W/H, contentAR=ar/usable, docked=usable<1;
 const mobile=docked||ar<1.03;
 const f=1.05;
 const at=(x,y,d)=>T((x-.5)*ar*d/f,(.5-y)*d/f,-d)
 const viewport=[W,H,f,t+tail*2];
 const flat=(mode,tex,rect,param,extra=[0,0,0,0])=>{if(param[0]>.0001)g.flat(mode,tex,rect,param,extra,viewport)}
 const draw=(mode,name,tex,matrix,param=[0,0,0,0],blend=false)=>g.form(mode,name,tex,matrix,param,viewport,blend)
 const full=[.5,.5,1,1];
 const colour=(a,c)=>flat(4,'stone',full,[a,...c]);
 const shadow=(x,y,w,h,a,c=[0,0,0])=>flat(3,'stone',[x,y,w,h],[a,...c]);
 const matte=[.073,.054,.074],cream=[.986,.974,.941];
 const cx=mobile?.50:.709,cy=mobile?.565*usable:.482;
 const lh=mobile?min(.859,.50/contentAR):min(.447,.87/ar);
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
 const dolly=curveD(),d=dolly;
 let approach=S(1.82,3.70,t);
 let align=S(1.92,3.60,t);
 let dx=mix(cx,.5,approach),dy=mix(cy,.5,approach)+.008*sin(2.2*t)*(1-approach);
 let roty=mix(-.275+.085*t,.0,align),rotx=mix(.15-.088*t,0,align),rotz=mix(.092-.027*t,0,align);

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
   let x=.505+(1-c)*.24-.04*exit,y=(docked?.65*usable:.587)+(1-c)*.88-.28*exit;
   let w=min(.613,docked?.20/contentAR:.251/ar)*(.92+.08*c);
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
  let x=mobile?.50:.69,y=(mobile?min(.572,.644*usable):.49)+.94*(1-c)+exit*.29,w=mobile?min(.836,docked?.49/contentAR:.767/ar):min(.52,.96/ar);
  shadow(x,y+.047,w*1.65,w*ar*1.2,.9*c);
  screen('exp','shop',x,y,w,4,.36*(1-c)-.055,.65*(1-c)+.19-.084*rot,-.065*(1-c)-.019,(t-12.7)*.93,1,h);
  if(h>0){
    let px=mix(mobile?.652:.787,mobile?.5:.722,h),py=mix(mobile?.604:.552,mobile?min(.612,.675*usable):.57,h)+exit*.29;
    let fwidth=mix(mobile?.436:.259,mobile?.868:min(.432,.91/ar),h);
    screen('finder','finder',px,py,fwidth,1.55,-.055+.035*h,.19-.084*rot-.064*h,-.019+.024*rot*h,(t-14.08)*1.03,1,0,S(0,.18,h))
  }
 }
 // A London extension. The website pivots into view along the line of the facade.
 function bunyan(){
   const open=ease(17.92,20.05,t),phone=ease(19.15,20.87,t),leave=ease(21.5,22.64,t);
   const pan=ease(16.7,20.99,t),drift=sin((t-20.4)*1.57);
   const zoom=1.51-.49*pan+.16*leave;
   flat(2,'bunFacade',full,[1,zoom,.684-.148*pan,.565-.1*pan],[0,mobile?1:0,mobile?.82:.78,.26*open]);
   if(!open)return;
   if(mobile){
     const w=min(.57,docked?.20/contentAR:.248/ar),x=.5-.86*(1-open)-.013*drift,y=(docked?.65*usable:.58)+.18*(1-open)-.25*leave;
     shadow(x+.045,y+.03,w*1.9,.79,.82*open);
     screen('hand','bunPhone',x,y,w,2.95,.07-.08*open,1.23*(1-open)+.11-.1*drift,.36*(1-open)-.04*drift,(t-18.91)*.87,.29)
   }else{
     const w=min(.471,.90/ar),x=.676+.94*(1-open)-.033*phone,y=.49-.03*phone-.18*leave;
     const angle=.12+.055*drift+.98*(1-open);
     shadow(x+.024,y+.059,w*1.66,w*ar*1.28,.85*open);
     screen('wide','bunSite',x,y,w,4.4,-.042+.245*(1-open),angle,-.03+.08*(1-open),(t-18.43)*.81,.14);
     if(phone){
       const px=.878-.008*drift,py=.613+.83*(1-phone)+.08*leave;
       screen('hand','bunPhone',px,py,min(.121,.232/ar),1.94,.088*(1-phone)-.037,-1.24*(1-phone)-.17+.11*drift,.28*(1-phone)-.012,(t-19.94)*1.04,.12);
     }
   }
 }
 // Classic CRM. The sales pipeline tilts back as the mobile automations move into focus.
 function classic(){
   const pan=ease(22.45,26.33,t),board=ease(23.5,25.33,t),lift=ease(25.04,26.85,t),leave=ease(27.48,28.47,t);
   const drift=sin(1.41*(t-26.56)),zoom=1.055+.33*(1-pan)+.084*lift;
   flat(2,'ckRoom',full,[1,zoom,.774-.066*pan,.466+.088*pan],[0,mobile?1:0,mobile?.82:.64,.34*board]);
   if(!board)return;
   const w=mobile?min(.855,docked?.52/contentAR:.55/ar):min(.496,.88/ar);
   const x=(mobile?.504:.687)-(mobile?.029:.011)*lift;
   const y=(docked?.635*usable:mobile?.56:.49)+1.12*(1-board)-(docked?.022:mobile?.065:.034)*lift-.14*leave;
   shadow(x,y+.064,w*1.64,w*ar*1.17,.82*board);
   screen('wide','ckBoard',x,y,w,4.5,.84*(1-board)+.078*lift,-.151-.06*drift+.76*(1-board),.025+.089*(1-board),(t-23.58)*1.08,.42,.17*lift);
   if(lift){
     const width=mobile?min(.397,docked?.16/contentAR:.21/ar):min(.128,.248/ar);
     const px=(mobile?.679:.847)+.011*drift+(mobile?.82:.51)*(1-lift);
     const py=(docked?.665*usable:mobile?.646:.586)+.028*(1-lift)+.023*drift+.09*leave;
     screen('hand','ckPhone',px,py,width,1.8,.028-.12*(1-lift),.12+.14*drift+1.27*(1-lift),-.098+.043*drift-.25*(1-lift),(t-25.8)*.95,.32)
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
 const panels=(mid,hotBack,speed=.99)=>{
    let progress=(t+tail-mid)/speed;
    if(abs(progress)>1.12)return;
    let u=progress*1.64;
    for(let i=0;i<6;i++){
       let offset=(i-2.5)*.213;let z=.34+i*.039;
       let m=M(T(0,(u+offset)*z/f,-z),Scale(z*ar/f,z/f,z));
       let tint=hotBack?1-S(-.38,.28,progress):S(-.36,.24,progress);
       draw(5,'fold','stone',m,[tint,i/5,progress,hotBack?1:0])
    }
 }
 // The remaining sites sit on the same glass device. Each material takes
 // its hue from the client's site, with reflections that follow the camera.
 function portfolio(i,u){
   const direction=i%2===0?1:-1, colourway=inks[i];
   const inView=ease(.12,1.36,u), out=i===9?0:ease(2.47,3.61,u);
   const arc=sin((u-1.84)*1.45), turn=direction*(1-inView);
   const photo=i===1?'marbleRoom':i===4?'polishRoom':null;
   if(photo)flat(2,photo,full,[1,1.24-.20*inView+.1*out,.545+.07*arc,.49],[0,mobile?1:0,.85,.52]);
   else {
     colour(1,colourway.map(c=>c*.17));
     shadow(.78,.47,1.61,1.88,.91,colourway);
     // Curved panels stay behind the near plane occupied by the device.
     for(let j=0;j<4;j++){
       const depth=13+j*.82;
       const model=M(at(.73+.12*arc,.37+j*.29,depth),Rz(direction*(.57+.09*arc)),Scale(depth*ar/f,depth/f,depth*.72));
       draw(5,'fold','stone',model,[0,j*.27,u*.37+i,-1-i]);
     }
     colour(.42,[.035,.025,.042]);
     shadow(mobile?.42:.14,mobile?.13:.49,mobile?2.3:1.52,mobile?.89:2.78,.92,matte);
   }
   const x=(mobile?.5:.692)+turn*.305-.034*out+direction*.009*arc;
   const y=(mobile?min(.558,.648*usable):.49)+(.62+.09*direction)*(1-inView)-.27*out+.008*arc;
   const w=(mobile?min(.878,docked?.51/contentAR:.69/ar):min(.504,.92/ar))*(.88+inView*.12-.08*out);
   shadow(x+.01,y+.061,1.63*w,1.1*w*ar,.93*inView);
   screen('wide',sites[i],x,y,w,4,.42*(1-inView)-.032+.12*out,
     1.24*turn+direction*(.133-.104*arc-.39*out),-.092*turn+.02*direction,(u-.66)*.88,i%2)
 }
 function studio(){
   const light=S(2.03,2.71,tail),sign=S(6.1,6.91,tail),exit=S(7.04,8.04,tail);
   const x=mobile ? .5 : .71,y=slot ? slot.y : mobile ? .48*usable : .49;
   const w=slot ? min(.78,1.45*slot.h/ar) : mobile ? min(.78,.44/contentAR) : min(.43,.86/ar);
   const distance=7.2*f/(w*ar);
   colour(1,[.074,.048,.079]);
   shadow(.80,.61,1.8,2.1,.75,[.33,.039,.165]);
   // A continuous edge of the same folded ribbon traces the page.
   for(let i=0;i<4;i++){
     const z=max(14,distance*2.5)+i*.7;
     const model=M(at(.93+.17*cos(tail*2.3)+i*.096,.45+.18*sin(tail),z),
       Rz(1.1+.56*sin(tail)),Scale(z*max(ar,1)/f,z*ar/f,z*.69));
     draw(5,'fold','stone',model,[.12,i/3,tail*.99,1]);
   }
   colour(.52,matte);
   flat(1,'stone',full,[light*(.897+.103*sign),0,0,0],[x,y+.312*w*ar,w*.52,.055]);
   if(light&&!sign)colour(light*(1-S(5.8,6.15,tail))*.69,cream);
   if(tail>6.1){
     const modelY=slot ? .5 : y+(1-sign)*.56-.24*exit;
     const model=M(at(x+(1-sign)*(slot ? .10 : .38),modelY,distance*(1+.45*(1-sign)+.16*exit)),
       Rz(-.31+.364*sign-.21*exit),Ry(1.27-1.45*sign-.76*exit),Rx(.19*sign+.2*exit));
     draw(0,'mark','stone',model,[slot?1-2*y:0,0,0,0]);
   }
 }
 // Tail progress uses actual section positions, so disclosures can grow.
 const idx=min(9,max(0,Math.floor((t-28.3)/3.3)));
 if(tail>.235)studio();
 else if(t<4.6){paper();if(t>3.13)stone(S(3.88,4.45,t),0)}
 else if(t<10.84)stone(1,.79*S(5.85,7,t));
 else if(t<16.7)exp(1,.55);
 else if(t<22.45)bunyan();
 else if(t<28.3)classic();
 else portfolio(idx,t-28.3-idx*3.3+tail);
 if(t<4.64)sceneLogo();
 if(t>3.04&&t<6.55)passage();
 if(t>6.95&&t<10.84)sp();
 if(t>12.56&&t<16.7)xp();
 if(t>=5.75&&tail<=.235)flat(6,'stone',full,[S(5.9,6.85,t),0,0,0]);
 panels(10.84,false);panels(16.70,true);panels(22.45,false,.87);
 for(let i=0;i<10;i++)panels(28.3+3.3*i,i%2===0,.565);
 if(tail>0)panels(lengthSec+.235,true,.20);
}

// Inner-page covers share the actual geometry, material and cached mesh with
// the main sequence. No project textures or queue are needed on these pages.
export async function createPageMark(canvas,signal){
 const renderer=await makeRenderer(canvas,signal,()=>{},true);
 if(!renderer)return null;
 return {dispose:renderer.dispose,draw(p){
   const w=canvas.clientWidth,h=canvas.clientHeight;
   if(!w||!h)return;
   const ratio=min(devicePixelRatio||1,2,Math.sqrt(720000/(w*h)));
   renderer.render(p,0,{w,h,rw:Math.round(w*ratio),rh:Math.round(h*ratio)});
 }};
}
async function makeRenderer(canvas,signal,redraw,markOnly=false){
 const gl=canvas.getContext('webgl2',{alpha:markOnly,antialias:true,depth:true,powerPreference:markOnly?'default':'high-performance',stencil:false});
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
 const layer=markOnly?null:program('layer'),solid=program('scene');
 const pieces={},textures={};let lastTex;
 async function loadGeometry(){
   const response=await fetch(archive.meshURL,{signal});
   if(!response.ok) throw Error('Failed to load WD geometry');
   const stream=response.body.pipeThrough(new DecompressionStream("gzip"));
   const blob=await new Response(stream).arrayBuffer();
   signal.throwIfAborted();
   for(const [key,[vcount,count,offset]] of Object.entries(archive.meshes)){
   if(markOnly&&key!=='mark')continue;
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
   let image=new Image();
   await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=data});
   signal.throwIfAborted();
   const limit=canvas.clientWidth<760?768:1152;
   if(key in additional && image.naturalWidth>limit){
     const reduced=document.createElement('canvas');
     reduced.width=limit;reduced.height=Math.round(limit*image.naturalHeight/image.naturalWidth);
     const ctx=reduced.getContext('2d');
     if(ctx){ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,limit,reduced.height);image=reduced}
   }
   const tex=gl.createTexture();
   const target=gl.TEXTURE_2D;
   gl.bindTexture(target,tex);
   gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
   gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
   gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texImage2D(target,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);gl.generateMipmap(target);
   textures[key]=tex;lastTex=undefined;redraw()
 }
 if(markOnly){
   await loadGeometry();
   // Keep the shared shader's unused sampler complete.
   textures.stone=gl.createTexture();
   gl.bindTexture(gl.TEXTURE_2D,textures.stone);
   gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,1,1);
 }else await Promise.all([loadGeometry(),...Object.entries(archive.imgs).map(makeTexture)]);
 // Start drawing the approved opening without waiting for the remaining images.
 const queue=markOnly?[]:Object.entries(additional);
 async function warm(){
   while(queue.length&&!signal.aborted){
     const next=queue.shift();
     try{await makeTexture(next)}catch{ /* The affected scene can use its static alternative. */ }
   }
 }
 void warm();void warm();
 gl.clearColor(0,0,0,markOnly?0:1);gl.clearDepth(1);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 if(gl.getError()!==gl.NO_ERROR)throw Error('Surface setup failed');
 let current,depth,blended,lastMesh;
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
   if(layer)gl.deleteProgram(layer.p);gl.deleteProgram(solid.p);
 },render(t,tail,view,slot){
   const required=t<16.7||tail>.235?[]:t<22.45?['bunFacade','bunPhone','bunSite']:t<28.3?['ckRoom','ckBoard','ckPhone']:[sites[min(9,Math.floor((t-28.3)/3.3))],'marbleRoom','polishRoom'];
   if(required.some(k=>!textures[k]))return false;
   // A buffer resize clears WebGL. Commit it only with a frame ready to draw,
   // never in a resize observer between two paints.
   if(canvas.width!==view.rw)canvas.width=view.rw;
   if(canvas.height!==view.rh)canvas.height=view.rh;
   gl.viewport(0,0,canvas.width,canvas.height);gl.depthMask(true);depth=undefined;current=null;
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   if(markOnly){
     // A broadside hold at reading height, then the edge turns towards the viewer.
     const enter=1-S(.02,.37,t),leave=S(.48,1,t),phase=leave-enter;
     // A longer lens keeps the near edge inside the frame throughout the turn.
     const ar=view.w/view.h, f=2.6;
     const width=min(.88,1.39/ar)*(1-.16*phase*phase);
     const model=M(T(0,0,-7.2*f/(width*ar)),Rz(.066-.19*phase),Ry(-.21+1.36*phase),Rx(.15+.27*phase));
     g.form(0,'mark','stone',model,[0,0,0,0],[view.w,view.h,f,5*t-2],false);
   }else frame(g,view.w,view.h,t,tail,view.usable,slot);
   return true;
 }}
}

// Native scroll owns every frame. No timer, synthetic wheel events or playback state.
function mediaURL(path){return path}
export function mountRibbon(root){
 const doc=document.documentElement,page=root.closest('[data-home-page]');
 const stage=root.querySelector('.wd-frame'),visual=page.querySelector('.wd-visual');
 const canvas=visual.querySelector('canvas'),still=visual.querySelector('picture');
 const parts=[...stage.querySelectorAll('[data-part]')],counter=stage.querySelector('.wd-counter span');
 const sections=['#services','#industries','#journey','#about','#faq','[data-guides]','#start-a-project','footer[data-studio-footer]'].map(id=>document.querySelector(id));
 const journey=sections[2],group=journey.firstElementChild;
 const signSlot=sections[6].querySelector('.wd-sign-slot'),index=document.querySelector('#work');
 const animated=[...sections,...page.querySelectorAll('.sg-row,#industries nav a,#faq details,[data-guides] a')];
 const abort=new AbortController(),{signal}=abort;
 const listen=(node,name,fn)=>node.addEventListener(name,fn,{signal,passive:true});
 let renderer,previous=0,job=0,dirty=true,budget=1860000,slow=0;
 let t=0,target=0,range=1,top=0,height=1,landmarks=[],rows=[],previousTail=-1;
 let view,slotTop=0,slotHeight=0;
 const request=()=>{if(!signal.aborted&&!document.hidden&&!job)job=requestAnimationFrame(paint)};
 const repaint=()=>{dirty=true;request()};
 const origin=node=>{
   let y=0;
   for(;node;node=node.offsetParent)y+=node.offsetTop;
   return y;
 };
 function readPosition(){
   target=sat((scrollY-top)/range)*lengthSec;
   request();
 }
 function sizeSurface(w,h){
   // Project using the live CSS size, but keep the same pixel grid while Safari's
   // toolbar changes height. The original GPU budget still caps the allocation.
   const visible=visual.clientHeight||h;
   const raster=w<=760?max(visible,min(window.screen.height,2.6*w)):visible;
   const scale=min(devicePixelRatio||1,Math.sqrt(budget/(w*raster)),2160/max(w,raster));
   view={w,h:visible,usable:h/visible,rw:max(1,Math.round(w*scale)),rh:max(1,Math.round(raster*scale))};
   dirty=true;
 }
 function measure(){
   const w=stage.clientWidth,h=stage.clientHeight;
   if(!w||!h)return;
   height=h;
   const cols=[...group.children].map(child=>child.offsetHeight);
   const layout=getComputedStyle(group);
   const stacked=layout.gridTemplateColumns.split(' ').length===1;
   const needed=stacked?cols[0]+cols[1]+(parseFloat(layout.rowGap)||0):max(...cols);
   journey.toggleAttribute('data-loose',needed>h-68);
   top=origin(root);range=max(1,root.offsetHeight-h);
   sizeSurface(w,h);
   visual.dataset.layout=root.dataset.layout=w/h<1.03?'portrait':'wide';
   slotHeight=signSlot.offsetHeight;
   slotTop=slotHeight?origin(signSlot):0;
   landmarks=[top+range];
   for(const el of sections){
     const centre=origin(el)+(el.offsetHeight-h)*.5;
     landmarks.push(max(landmarks.at(-1)+h*.1,centre));
   }
   rows=animated.map(el=>({el,y:origin(el),length:el.offsetHeight}));
   readPosition();dirty=true;
 }
 function updatePage(){
   let i=0;
   while(i<landmarks.length-2&&scrollY>landmarks[i+1])i++;
   // Finish the final wipe as the work index enters, including when it expands.
   const distance=landmarks[i+1]-landmarks[i];
   const progress=i===0
     ? sat((scrollY-landmarks[0])/min(height,distance))
     : i+sat((scrollY-landmarks[i])/distance);
   if(progress!==0||previousTail!==0||dirty){
     for(const row of rows){
       const offset=scrollY+height-row.y;
       const travel=sat(offset/(height+row.length));
       if(row.last===travel)continue;
       row.el.style.setProperty('--arrival',S(0,.48*height,offset).toFixed(4));
       row.el.style.setProperty('--travel',travel.toFixed(4));
       row.last=travel;
     }
   }
   return progress;
 }
 function useStill(chapter,tail,phase){
   const prefix=visual.dataset.layout==='portrait'?'mobile':'desktop';
   // The mobile fallback mark belongs to the document, not the fixed background.
   const scene=tail>.23?(tail>6.42&&!slotHeight?'contact':tail<2.37?'dark':'paper'):chapter;
   const key=prefix+'-'+scene;
   if(still.dataset.key!==key){
     still.dataset.key=key;
     visual.dataset.still=scene===0?'intro':scene>=5?'project':scene==='dark'||scene==='paper'?scene:'photo';
     let url='';
     if(scene>=5)url=additional[sites[scene-5]];
     if(scene>0&&scene<5||scene==='contact'){
       const name=scene==='contact'?scene:['','stone','exp','bunyan','classic'][scene];
       url='/wd-scene-v'+(scene===3||scene===4?'2':'1')+'/'+prefix+'-'+name+'.webp';
     }
     still.style.backgroundImage=url?'url("'+mediaURL(url)+'")':'none';
   }
   const movement=tail>0?sin(tail*2):phase;
   visual.style.setProperty('--phase',movement.toFixed(4));
 }
 function paint(now){
   job=0;
   if(signal.aborted||document.hidden)return;
   const dt=previous?min(.35,(now-previous)/1000):1/60;
   if(renderer&&previous&&dt>.055)slow++;else slow=0;
   if(slow>=3&&budget>470000){
     budget=max(470000,Math.round(canvas.width*canvas.height*.58));slow=0;measure();
   }
   previous=now;
   if(!renderer||dt>.06||abs(target-t)<.015||abs(target-t)>1.35)t=target;
   else t+=(target-t)*(1-Math.exp(-19*dt));
   const tail=updatePage();
   const chapter=t<5.65?0:t<10.84?1:t<16.7?2:t<22.45?3:t<28.3?4:min(14,5+Math.floor((t-28.3)/3.3));
   const start=[0,5.65,10.84,16.7,22.45][chapter]??(28.3+(chapter-5)*3.3);
   const phase=sat((t-start)/(chapter>=5?3.3:5.75));
   const inProject=chapter>0&&tail<.12;
   if(inProject!==(doc.dataset.wdProject!==undefined)){
     if(inProject)doc.dataset.wdProject='';
     else delete doc.dataset.wdProject;
     sizeSurface(stage.clientWidth,height);
   }
   // The summary first reaches the top of the dock at the end of the pinned track.
   // Reveal only the portion above that line, including when scrolling backwards.
   if(inProject&&(tail>0||previousTail>0)){
     index.style.setProperty('--work-visible',max(0,scrollY-landmarks[0])+'px');
   }
   const stamp=t.toFixed(3);
   if(renderer&&(dirty||canvas.dataset.at!==stamp||tail!==previousTail)){
     const slot=slotHeight&&tail>6.1?{y:(slotTop+slotHeight*.5-scrollY)/view.h,h:slotHeight/view.h}:null;
     const ok=renderer.render(t,tail,view,slot);
     canvas.dataset.at=ok?stamp:'';
     visual.dataset.render=root.dataset.render=ok?'webgl':'still';
   }
   const fallback=root.dataset.render==='still';
   if(fallback)useStill(chapter,tail,phase);
   let alpha=chapter===0?1-S(1.77,2.4,t):
     chapter===1?windowed(t,6.04,6.79,10.07,10.67):
     chapter===2?windowed(t,11.47,12.15,15.97,16.54):
     chapter===3?windowed(t,17.19,17.94,21.63,22.25):
     chapter===4?windowed(t,22.94,23.58,27.47,28.14):
     S(start+.20,start+.72,t)*(chapter===14?1:1-S(start+2.75,start+3.13,t));
   if(fallback)alpha=chapter===0?1-S(4.64,5.6,t):S(.0,.09,phase)*(chapter===14?1:1-S(.88,.973,phase));
   alpha*=1-S(.01,.22,tail);
   root.dataset.chapter=String(chapter);
   root.dataset.time=stamp;
   root.dataset.tail=tail.toFixed(3);
   root.style.setProperty('--wd-opacity',alpha.toFixed(3));
   root.style.setProperty('--wd-progress',((t+.6)/(lengthSec+.6)).toFixed(4));
   root.style.setProperty('--shift',((1-alpha)*(phase>.5?-22:22)).toFixed(2)+'px');
   const count=String(chapter).padStart(2,'0');
   if(counter.textContent!==count)counter.textContent=count;
   for(const p of parts){
     const current=p.dataset.part==='projects'?chapter>0:Number(p.dataset.part)===chapter;
     if(p.classList.contains('wd-current')!==current)p.classList.toggle('wd-current',current);
     const inert=!current||alpha<.28;
     if(p.inert!==inert)p.inert=inert;
   }
   previousTail=tail;dirty=false;
   if(t!==target)request();else previous=0;
 }
 function fallback(){
   renderer?.dispose();renderer=null;visual.dataset.render=root.dataset.render='still';repaint();
 }
 async function init(){
   if(navigator.connection?.saveData)return;
   try{
     const gpu=await makeRenderer(canvas,signal,repaint);
     if(signal.aborted){gpu?.dispose();return}
     if(!gpu)return;
     renderer=gpu;repaint();
   }catch{if(!signal.aborted)fallback()}
 }
 listen(window,'scroll',readPosition);
 listen(window,'resize',measure);
 listen(document,'visibilitychange',()=>{previous=0;if(!document.hidden)measure()});
 listen(canvas,'webglcontextlost',fallback);
 for(const link of root.querySelectorAll('[data-seek]')){
   link.addEventListener('click',event=>{
     if(event.ctrlKey||event.altKey||event.metaKey||event.shiftKey||event.button)return;
     event.preventDefault();
     const value=Number(link.dataset.seek);
     window.scrollTo({top:top+range*value/lengthSec,behavior:'smooth'});
   },{signal});
 }
 doc.dataset.wdScroll='';
 visual.dataset.render=root.dataset.render='still';
 const watch=new ResizeObserver(measure);
 for(const el of [stage,visual,root,page,signSlot,...sections,...group.children])watch.observe(el);
 measure();init();
 return ()=>{
   abort.abort();watch.disconnect();cancelAnimationFrame(job);renderer?.dispose();
   delete doc.dataset.wdScroll;delete doc.dataset.wdProject;delete journey.dataset.loose;
   index.style.removeProperty('--work-visible');
   for(const element of [visual,root]){delete element.dataset.render;delete element.dataset.layout}
   delete root.dataset.time;delete root.dataset.tail;delete visual.dataset.still;
   delete still.dataset.key;still.style.removeProperty('background-image');
   root.dataset.chapter='0';root.style.removeProperty('--wd-opacity');
   for(const el of animated){el.style.removeProperty('--travel');el.style.removeProperty('--arrival')}
   for(const p of parts){p.inert=false;p.classList.remove('wd-current')}
 }
}
