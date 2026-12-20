/* Sculpted ribbon — swept 3D section in an orthographic camera. The print and live editions share the mesh and material. */

const {sin,cos,PI,abs,sqrt,min,max,floor,round}=Math,clamp=(x:number)=>min(1,max(0,x)),S=(x:number)=>{x=clamp(x);return x*x*(3-2*x)}
// Each control station carries screen coordinates, depth, roll, half-width and dye.
const track=[
[[-245,742,-80,-36,86,.12],[-60,662,-85,-16,87,.02],[126,513,-48,25,74,.12],[266,438,-22,53,67,.43],[388,461,86,114,65,.86],[400,546,133,152,57,.67],[312,614,109,206,53,.33],[224,546,-50,265,48,.08],[348,436,-140,310,46,.01],[601,394,-200,359,35,.17],[843,366,28,402,28,.55],[1025,213,92,476,62,.76],[1181,193,120,530,65,.29],[1311,268,100,575,79,.02],[1320,411,7,631,81,.24],[1301,488,-152,668,74,.85],[1310,566,-125,708,62,.86],[1452,545,-30,758,79,.29],[1670,342,63,840,118,.02]],
[[-80,445,-140,-10,31,.48],[6,456,-128,16,34,.1],[75,398,-84,65,28,.1],[78,359,50,128,22,.62],[43,340,92,161,18,.91],[32,381,100,220,19,.58],[112,422,-134,275,21,.16],[282,398,-127,345,16,.06],[271,292,33,410,15,.45],[316,205,74,485,26,.86],[372,180,85,526,39,.37],[422,267,27,570,38,.13],[366,420,-160,620,33,.08],[337,453,-100,682,27,.58],[385,484,-56,725,28,.94],[456,408,-10,773,35,.22]],
];
const tones=[[[255,200,218],[246,69,144],[195,0,96],[149,0,77],[90,0,60],[49,0,44]],[[244,217,255],[207,146,248],[150,49,201],[90,6,136],[49,1,77],[32,0,50]]];
const table=new Uint8Array(256*3*2);
for(let j=0;j<2;j++)for(let i=0;i<256;i++){let a=5*i/255,lo=Math.min(4,floor(a));for(let k=0;k<3;k++)table[j*768+i*3+k]=round(tones[j][lo][k]+(tones[j][lo+1][k]-tones[j][lo][k])*(a-lo))}
function knot(P:number[][],s:number,k:number){let i=min(P.length-2,floor(s)),u=s-i,a=P[max(0,i-1)][k],b=P[i][k],c=P[i+1][k],d=P[min(P.length-1,i+2)][k];return b+.5*u*((c-a)+u*((2*a-5*b+4*c-d)+u*(-a+3*b-3*c+d)))}
const gauss=(x:number)=>1/(1+x*x*(1+x*x*.36))
function model(p:number,time:number,phase:number,motion=1){
 const t=time*.42, f=sin(t),m=p===1?.34:1;
 return track[p].map(([x,y,z,a,r,d],i)=>[x+m*motion*(9*sin(1.2*t+i*.74)+phase*15*cos(i)),y+m*motion*(10*cos(t+i*.71)+phase*11*sin(i*.81)),z+motion*5*sin(i+t),a+motion*(6*sin(.64*i+t)+3.2*cos(i*.93-t*1.26)+8*phase),r*(1+.03*motion*sin(t+i*.89)),d])
}
function mesh(index:number,t:number,phase:number){
 const P=model(index,t,phase),scale=1,motion=1;
 const bands=60,seg=18,N=seg*(P.length-1),m=8,step=(bands+1)*m,A=new Float32Array((N+1)*step)
 const angleTime=motion*t, shine=sin(angleTime*.81)*.16+phase*.24
 for(let i=0;i<=N;i++){
  let q=i/seg,X=knot(P,q,0),Y=knot(P,q,1),Z=knot(P,q,2),angle=knot(P,q,3)*PI/180,R=knot(P,q,4),dye=clamp(knot(P,q,5));
  const roll=cos(angle),turn=sin(angle);let left=max(0,q-.012),right=min(P.length-1,q+.012),vx=knot(P,right,0)-knot(P,left,0),vy=knot(P,right,1)-knot(P,left,1),vz=(knot(P,right,2)-knot(P,left,2))*.42,l=sqrt(vx*vx+vy*vy)||1;
  const dx=vx/l,dy=vy/l,nz=vz/sqrt(l*l+vz*vz),sa=-dy*roll-dx*turn*nz,sb=dx*roll-dy*turn*nz,sc=turn*sqrt(1-nz*nz);
  const pos=angle*.62+dx*.46-dy*.28+shine;
  for(let j=0;j<=bands;j++){
   let u=2*j/bands-1,edge=abs(u),k=i*step+j*m,rim=(1-edge),bow=R*(.048*(1-u*u)+.012*sqrt(max(0,1-u*u))),side=roll/sqrt(roll*roll+.014);
   let xx=X+R*sa*u-dy*bow*turn*side,yy=Y+R*sb*u+dx*bow*turn*side,zz=Z+R*sc*u-bow*abs(roll);
   let V=pos+u*.64+u*u*.15+.12*sin(q*1.75+u),reflect=sin(V*2.16),str=sin(5.2*V+.47*sin(u*PI));
   let v=.49+.24*reflect+.115*str-.13*side*u+.052*sin(2.2*q)-.032*cos(q*3+angleTime);
   v+=.065*gauss((rim-.08)*48)+.011*cos(u*32+q*.57);
   let power=.67*gauss(cos(V*1.71+.35)*6.6)+.185*gauss(sin(V*3.1+.9)*13.5)+.085*gauss((u-.1-.3*sin(q+t*.1))*7.8)+.063*gauss((u+.55+.12*sin(q*2))*22);
   power+=.63*gauss((rim-.027)*62)+.12*gauss((rim-.114)*116);
   const longitudinal=(.5+.5*sin(u*PI*52+.15*sin(7*u+t)))*(.01+.075*edge*edge)
   power=clamp(power+longitudinal);let ii=3*round(255*clamp(v)),mix=clamp(dye+.13*u+.061*cos(V*4)),glare=power*.955;
   A[k]=xx*scale;A[k+1]=yy*scale;A[k+2]=zz;A[k+6]=u;A[k+7]=q;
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
 gl.clearColor(0,0,0,0);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);let elements=0
 parent.append(canvas);canvas.addEventListener('webglcontextlost',onLoss)
 return function draw({A,N,bands}: ReturnType<typeof mesh>,W:number,H:number,cssWidth:number){
  let target=Math.min(2496,Math.ceil(cssWidth*Math.min(window.devicePixelRatio||1,2.4))),height=Math.round(target*H/W)
  if(canvas.width!==target||canvas.height!==height){canvas.width=target;canvas.height=height;gl.viewport(0,0,target,height)}
  gl.uniform2f(size,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.bufferData(gl.ARRAY_BUFFER,A,gl.DYNAMIC_DRAW)
  if(elements!==N*bands*6){
   elements=N*bands*6;let v=new Uint16Array(elements),k=0,r=bands+1
   for(let i=0;i<N;i++)for(let j=0;j<bands;j++){let a=i*r+j;v[k++]=a;v[k++]=a+r;v[k++]=a+1;v[k++]=a+r;v[k++]=a+1;v[k++]=a+r+1}
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,v,gl.STATIC_DRAW)
  }
  gl.drawElements(gl.TRIANGLES,elements,gl.UNSIGNED_SHORT,0)
  parent.classList.add('sg-live')
 }
}

/** Draw the matching front and rear surfaces. Fall back to self-hosted posters on slow or unsupported GPUs. */
export function animateSilk(host:HTMLElement){
 const back=host.querySelector<HTMLElement>(".sg-back")!,front=host.querySelector<HTMLElement>(".sg-front")!
 const media=window.matchMedia("(max-width:720px)")
 let raf=0,clock=0,last=0,px=0,dx=0,visible=true,closed=false,slow=0
 const move=(e:PointerEvent)=>{if(e.pointerType==="mouse")px=clamp(e.clientX/window.innerWidth)*2-1}
 const reset=()=>{px=0}
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()})
 function schedule(){if(!raf&&!closed&&visible&&!document.hidden)raf=requestAnimationFrame(frame)}
 function stop(){
  if(closed)return
  closed=true;cancelAnimationFrame(raf);observer.disconnect()
  document.removeEventListener("visibilitychange",schedule)
  host.removeEventListener("pointermove",move)
  host.removeEventListener("pointerleave",reset)
  host.style.removeProperty("--sg-scroll")
  for(const parent of [front,back]){parent.classList.remove("sg-live");parent.querySelector("canvas")?.remove()}
 }
 let rear:ReturnType<typeof gpu>,above:ReturnType<typeof gpu>
 function frame(now:number){
  raf=0;if(closed||!visible||document.hidden)return
  if(now-last<40){schedule();return}
  clock+=Math.min(.075,(now-last)/1000);last=now;dx+=(px-dx)*.09
  const start=performance.now(),rect=host.getBoundingClientRect(),progress=clamp(-rect.top/rect.height)
  const small=media.matches,w=small?390:1440,h=small?810:900
  try{
   const shape=mesh(small?1:0,clock,.4*dx+.67*progress)
   rear(shape,w,h,rect.width);above(shape,w,h,rect.width)
   host.style.setProperty("--sg-scroll",rect.height*progress*.08+"px")
  }catch{stop();return}
  slow=performance.now()-start>27?slow+1:0
  if(slow>=4){stop();return}
  schedule()
 }
 try{
  rear=gpu(back,false,stop);above=gpu(front,true,stop)
  observer.observe(host);host.addEventListener("pointermove",move,{passive:true});host.addEventListener("pointerleave",reset)
  document.addEventListener("visibilitychange",schedule);schedule()
 }catch{stop()}
 return stop
}
