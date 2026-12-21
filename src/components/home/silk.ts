/* Sculpted ribbon — swept 3D section in an orthographic camera. The print and live editions share the mesh and material.
 * Updates follow the display refresh; motion speed and pointer smoothing are tied to elapsed time, so a faster
 * screen draws more often without moving the ribbon faster. One vertex buffer is reused per mesh size.
 * Station: [x, y, z, roll°, half-width, dye, wobble?]; wobble scales the x/y drift (default 1).
 */
const {sin,cos,PI,abs,sqrt,min,max,floor,round,exp}=Math,clamp=(x:number)=>min(1,max(0,x))
type Station=number[]
type Ribbon={frame:[number,number],track:Station[],m?:number}
// Open fold: a glossy fold held to the right edge; on desktop a fine return threads the gap between the headline's
// lines (y≈403 in the 1440×900 frame) and tapers out under "Be the". On phones the fold sits below "call.".
// Regenerate the silk-fold-*.webp posters whenever these change.
const ribbon:{wide:Ribbon,narrow:Ribbon}={
 wide:{frame:[1440,900],track:[
  [1640,250,-40,-20,64,.1],[1470,250,-10,15,70,.2],[1310,300,40,55,76,.5],[1200,410,90,110,70,.85],[1215,560,60,170,60,.6],
  [1325,630,-30,232,54,.3],[1415,545,-90,282,46,.1],[1365,440,-70,330,32,.4,.5],[1215,408,-90,356,16,.7,.18],
  [1040,404,-100,366,8,.5,.1],[820,403,-100,372,5,.3,.08],[620,403,-100,378,3.2,.45,.08],[470,403,-100,382,1.4,.6,.08],[400,403,-100,384,.2,.5,.08]
 ]},
 narrow:{frame:[390,810],m:.34,track:[
  [480,372,-40,-10,38,.1],[385,385,20,30,40,.3],[295,418,80,80,38,.7],[252,478,60,140,32,.85],
  [300,520,-20,200,28,.5],[362,490,-60,250,24,.2],[305,466,-40,300,18,.4],[190,474,-70,335,12,.7],[80,482,-80,355,7,.5],[0,488,-80,368,3.5,.4],[-60,490,-80,374,2,.3]
 ]}
}

const tones=[[[255,200,218],[246,69,144],[195,0,96],[149,0,77],[90,0,60],[49,0,44]],[[244,217,255],[207,146,248],[150,49,201],[90,6,136],[49,1,77],[32,0,50]]];
const table=new Uint8Array(256*3*2);
for(let j=0;j<2;j++)for(let i=0;i<256;i++){let a=5*i/255,lo=Math.min(4,floor(a));for(let k=0;k<3;k++)table[j*768+i*3+k]=round(tones[j][lo][k]+(tones[j][lo+1][k]-tones[j][lo][k])*(a-lo))}
function knot(P:number[][],s:number,k:number){let i=min(P.length-2,floor(s)),u=s-i,a=P[max(0,i-1)][k],b=P[i][k],c=P[i+1][k],d=P[min(P.length-1,i+2)][k];return b+.5*u*((c-a)+u*((2*a-5*b+4*c-d)+u*(-a+3*b-3*c+d)))}
const gauss=(x:number)=>1/(1+x*x*(1+x*x*.36))
function model(track:Station[],time:number,phase:number,m:number){
 const t=time*.42
 return track.map(([x,y,z,a,r,d,w=1],i)=>[x+w*m*(9*sin(1.2*t+i*.74)+phase*15*cos(i)),y+w*m*(10*cos(t+i*.71)+phase*11*sin(i*.81)),z+5*sin(i+t),a+(6*sin(.64*i+t)+3.2*cos(i*.93-t*1.26)+8*phase),r*(1+.03*sin(t+i*.89)),d])
}
type Density={seg:number,bands:number}
const FULL:Density={seg:18,bands:60},LITE:Density={seg:10,bands:36}
type Shape={A:Float32Array,N:number,bands:number}
const pools=new Map<string,Float32Array>()
function mesh(track:Station[],m:number,t:number,phase:number,{seg,bands}:Density):Shape{
 const P=model(track,t,phase,m)
 const N=seg*(P.length-1),stride=8,step=(bands+1)*stride,len=(N+1)*step,key=len+''
 let A=pools.get(key);if(!A){A=new Float32Array(len);pools.set(key,A)}
 const shine=sin(t*.81)*.16+phase*.24
 for(let i=0;i<=N;i++){
  let q=i/seg,X=knot(P,q,0),Y=knot(P,q,1),Z=knot(P,q,2),angle=knot(P,q,3)*PI/180,R=knot(P,q,4),dye=clamp(knot(P,q,5));
  const roll=cos(angle),turn=sin(angle);let left=max(0,q-.012),right=min(P.length-1,q+.012),vx=knot(P,right,0)-knot(P,left,0),vy=knot(P,right,1)-knot(P,left,1),vz=(knot(P,right,2)-knot(P,left,2))*.42,l=sqrt(vx*vx+vy*vy)||1;
  const dx=vx/l,dy=vy/l,nz=vz/sqrt(l*l+vz*vz),sa=-dy*roll-dx*turn*nz,sb=dx*roll-dy*turn*nz,sc=turn*sqrt(1-nz*nz);
  const pos=angle*.62+dx*.46-dy*.28+shine;
  for(let j=0;j<=bands;j++){
   let u=2*j/bands-1,edge=abs(u),k=i*step+j*stride,rim=(1-edge),bow=R*(.048*(1-u*u)+.012*sqrt(max(0,1-u*u))),side=roll/sqrt(roll*roll+.014);
   let xx=X+R*sa*u-dy*bow*turn*side,yy=Y+R*sb*u+dx*bow*turn*side,zz=Z+R*sc*u-bow*abs(roll);
   let V=pos+u*.64+u*u*.15+.12*sin(q*1.75+u),reflect=sin(V*2.16),str=sin(5.2*V+.47*sin(u*PI));
   let v=.49+.24*reflect+.115*str-.13*side*u+.052*sin(2.2*q)-.032*cos(q*3+t);
   v+=.065*gauss((rim-.08)*48)+.011*cos(u*32+q*.57);
   let power=.67*gauss(cos(V*1.71+.35)*6.6)+.185*gauss(sin(V*3.1+.9)*13.5)+.085*gauss((u-.1-.3*sin(q+t*.1))*7.8)+.063*gauss((u+.55+.12*sin(q*2))*22);
   power+=.63*gauss((rim-.027)*62)+.12*gauss((rim-.114)*116);
   const longitudinal=(.5+.5*sin(u*PI*52+.15*sin(7*u+t)))*(.01+.075*edge*edge)
   power=clamp(power+longitudinal);let ii=3*round(255*clamp(v)),mix=clamp(dye+.13*u+.061*cos(V*4)),glare=power*.955;
   A[k]=xx;A[k+1]=yy;A[k+2]=zz;A[k+6]=u;A[k+7]=q;
   for(let c=0;c<3;c++){let v0=table[ii+c]+(table[768+ii+c]-table[ii+c])*mix; A[k+3+c]=v0+(255-v0)*glare}
  }
 }
 return {A,N,bands};
}
function gpu(parent:HTMLElement,foreground:boolean,onLoss:()=>void){
 const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true')
 const gl=canvas.getContext('webgl',{alpha:true,depth:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:false,failIfMajorPerformanceCaveat:true})
 if(!gl)throw Error('No hardware canvas')
 const vert='attribute vec3 pos;attribute vec3 rgb;attribute float strand;uniform vec2 plane;varying vec3 tint;varying float depthV;varying float fiber;void main(){gl_Position=vec4(2.0*pos.x/plane.x-1.0,1.0-2.0*pos.y/plane.y,-pos.z/480.0,1.0);tint=rgb/255.0;depthV=pos.z;fiber=strand;}'
 const frag='precision highp float;varying vec3 tint;varying float depthV;varying float fiber;void main(){'+(foreground?'if(depthV<=0.0) discard;':'')+'float micro=(2.6*sin(fiber*455.)+1.7*sin(fiber*231.)+1.7*sin(fiber*1127.))/255.;gl_FragColor=vec4(tint+vec3(micro),1.0);}'
 const program=gl.createProgram()!
 for(const [type,source] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]] as const){let shader=gl.createShader(type)!;gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader) ?? "Ribbon shader unavailable");gl.attachShader(program,shader)}
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Canvas material unavailable')
 gl.useProgram(program)
 const vertices=gl.createBuffer(),indices=gl.createBuffer(),size=gl.getUniformLocation(program,'plane')
 gl.bindBuffer(gl.ARRAY_BUFFER,vertices);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices)
 for(const [attr,n,offset] of [['pos',3,0],['rgb',3,12],['strand',1,24]] as const){let id=gl.getAttribLocation(program,attr);if(id>=0){gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,n,gl.FLOAT,false,32,offset)}}
 gl.clearColor(0,0,0,0);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);let elements=0,allocated=0
 parent.append(canvas);canvas.addEventListener('webglcontextlost',onLoss)
 return {canvas,draw({A,N,bands}:Shape,W:number,H:number,cssWidth:number,scale:number){
  let target=Math.min(2496,Math.ceil(cssWidth*Math.min(window.devicePixelRatio||1,2.4)*scale)),height=Math.round(target*H/W)
  if(canvas.width!==target||canvas.height!==height){canvas.width=target;canvas.height=height;gl.viewport(0,0,target,height)}
  gl.uniform2f(size,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  // Allocate once per mesh size, then update in place.
  if(allocated!==A.byteLength){gl.bufferData(gl.ARRAY_BUFFER,A,gl.DYNAMIC_DRAW);allocated=A.byteLength}else gl.bufferSubData(gl.ARRAY_BUFFER,0,A)
  if(elements!==N*bands*6){
   elements=N*bands*6;let v=new Uint16Array(elements),k=0,r=bands+1
   for(let i=0;i<N;i++)for(let j=0;j<bands;j++){let a=i*r+j;v[k++]=a;v[k++]=a+r;v[k++]=a+1;v[k++]=a+r;v[k++]=a+1;v[k++]=a+r+1}
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,v,gl.STATIC_DRAW)
  }
  gl.drawElements(gl.TRIANGLES,elements,gl.UNSIGNED_SHORT,0)
  parent.classList.add('sg-live')
 }}
}

const TAU=.42 // s — matches the old 0.09-per-draw smoothing at 25 draws/s, now independent of cadence.
/** Draw the matching front and rear surfaces. Step down to a lighter mesh, then fall back to the posters, on slow or unsupported GPUs. */
export function animateSilk(host:HTMLElement){
 const back=host.querySelector<HTMLElement>(".sg-back")!,front=host.querySelector<HTMLElement>(".sg-front")!
 const media=window.matchMedia("(max-width:720px)")
 let raf=0,clock=0,last=-1,px=0,dx=0,visible=true,closed=false,slow=0,density=FULL,scale=1
 const move=(e:PointerEvent)=>{if(e.pointerType==="mouse")px=clamp(e.clientX/window.innerWidth)*2-1}
 const reset=()=>{px=0}
 const resume=()=>{last=-1;schedule()}
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)last=-1;schedule()})
 function schedule(){if(!raf&&!closed&&visible&&!document.hidden)raf=requestAnimationFrame(frame)}
 function stop(){
  if(closed)return
  closed=true;cancelAnimationFrame(raf);observer.disconnect()
  document.removeEventListener("visibilitychange",resume)
  host.removeEventListener("pointermove",move);host.removeEventListener("pointerleave",reset)
  host.style.removeProperty("--sg-scroll")
  for(const parent of [front,back]){parent.classList.remove("sg-live");parent.querySelector("canvas")?.remove()}
 }
 let rear:ReturnType<typeof gpu>,above:ReturnType<typeof gpu>
 function render(t:number,phase:number){
  const rect=host.getBoundingClientRect(),cfg=media.matches?ribbon.narrow:ribbon.wide,[w,h]=cfg.frame
  const shape=mesh(cfg.track,cfg.m??1,t,phase,density)
  rear.draw(shape,w,h,rect.width,scale);above.draw(shape,w,h,rect.width,scale)
 }
 function frame(now:number){
  raf=0;if(closed||!visible||document.hidden)return
  const dt=last<0?1/60:Math.min(.075,(now-last)/1000);last=now
  clock+=dt;dx+=(px-dx)*(1-exp(-dt/TAU))
  const start=performance.now(),r=host.getBoundingClientRect(),progress=clamp(-r.top/r.height)
  try{render(clock,.4*dx+.67*progress);host.style.setProperty("--sg-scroll",r.height*progress*.08+"px")}catch{stop();return}
  slow=performance.now()-start>27?slow+1:0
  if(slow>=4){
   slow=0
   if(density===FULL){density=LITE;scale=.75}  // one clean quality step before the poster
   else{stop();return}
  }
  schedule()
 }
 try{
  rear=gpu(back,false,stop);above=gpu(front,true,stop)
  observer.observe(host);host.addEventListener("pointermove",move,{passive:true});host.addEventListener("pointerleave",reset)
  document.addEventListener("visibilitychange",resume);schedule()
 }catch{stop()}
 return stop
}
