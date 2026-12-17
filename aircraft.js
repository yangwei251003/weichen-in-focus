// Original miniature quadrotor. Coordinates in the palm frame, +Z is the lens.
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
const {PI,sin,cos}=Math, tau=2*PI
const vec=(...p)=>new T.Vector3(...p)
const rgb=c=>new T.Color(c)
const graphite=0x232d3c, carbon=0x111827, ivory=0xf6ead4, orange=0xf45117,
  nickel=0xacb3b4, ash=0x576374, ink=0x0b1019, amber=0xff9537
// Bake local transforms and tint into one indexed draw per rigid assembly.
function batch(parent,mat){
  const pos=[],norm=[],colors=[],idx=[]
  function add(g,col,p,rot=[0,0,0],scale=[1,1,1]){
    const q=rot.isQuaternion?rot:new T.Quaternion().setFromEuler(new T.Euler(...rot))
    g.applyMatrix4(new T.Matrix4().compose(vec(...p),q,vec(...scale)))
    const v=rgb(col),start=pos.length/3
    const a=g.attributes.position,b=g.attributes.normal
    for(let i=0;i<a.count;i++){
      pos.push(a.getX(i),a.getY(i),a.getZ(i))
      norm.push(b.getX(i),b.getY(i),b.getZ(i))
      colors.push(v.r,v.g,v.b)
    }
    if(g.index)for(const i of g.index.array)idx.push(start+i)
    else for(let i=0;i<a.count;i++)idx.push(start+i)
    g.dispose()
  }
  const box=(c,p,w,h,d,r=0,q)=>add(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),c,p,q)
  const drum=(c,p,a,b,h,q,n=20)=>add(new T.CylinderGeometry(a,b,h,n),c,p,q)
  function rod(c,p1,p2,r,end=r,n=12){
    const v=vec(...p1),u=vec(...p2),d=u.clone().sub(v)
    drum(c,v.lerp(u,.5).toArray(),end,r,d.length(),new T.Quaternion().setFromUnitVectors(vec(0,1,0),d.normalize()),n)
  }
  function beam(c,p1,p2,w,h,r){
    const a=vec(...p1),b=vec(...p2),d=b.clone().sub(a)
    box(c,a.lerp(b,.5).toArray(),w,h,d.length(),r,new T.Quaternion().setFromUnitVectors(vec(0,0,1),d.normalize()))
  }
  function end(){
    const geo=new T.BufferGeometry()
    for(const [k,a] of [['position',pos],['normal',norm],['color',colors]])geo.setAttribute(k,new T.Float32BufferAttribute(a,3))
    geo.setIndex(idx)
    const mesh=new T.Mesh(geo,mat||new T.MeshPhongMaterial({vertexColors:true,shininess:38,specular:0x323139}))
    mesh.receiveShadow=mesh.castShadow=!mat
    parent.add(mesh)
    return mesh
  }
  return {add,box,drum,rod,beam,end}
}
function shell(){
  // Loft from tail to nose with a shallow chamfer around the canopy.
  const rings=[[-.438,.118,.391,.465],[-.398,.18,.35,.53],[-.24,.216,.33,.575],
    [.065,.215,.32,.571],[.283,.215,.315,.504],[.4,.185,.33,.459],[.438,.134,.356,.412]]
  const g=new T.BufferGeometry(),a=[],faces=[],n=24
  for(const [z,w,b,t] of rings){
    for(let i=0;i<n;i++){
      let f=i*tau/n
      const pow=x=>Math.sign(x)*Math.pow(Math.abs(x),.54)
      a.push(w*pow(sin(f)),(t+b)/2+(t-b)/2*pow(cos(f)),z)
    }
  }
  const last=(rings.length-1)*n
  for(let i=0;i<n;i++){
    const j=(i+1)%n
    for(let k=0;k<last;k+=n)faces.push(k+i,k+i+n,k+j,k+j,k+i+n,k+j+n)
    if(i>0&&i<n-1)faces.push(0,i,j,last,last+j,last+i)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(a,3))
  g.setIndex(faces);g.computeVertexNormals()
  return g
}
function wing(sign){
  // Tapered, twisted foil with a rounded leading edge and contrasting tip.
  const g=new T.BufferGeometry(),v=[],idx=[],n=10
  const rows=[[.03,.017,0],[.092,.03,0],[.21,.039,.01],[.334,.033,.025],[.418,.021,.052],[.444,.004,.068]]
  rows.forEach(([r,w,s],i)=>{
    for(let j=0;j<n;j++){
      const u=tau*j/n, z=w*cos(u)
      v.push(r,z*(.51-r*.68)+.007*sin(u)+.035*r*r,sign*(s+z))
      const a=i*n+j,b=i*n+(j+1)%n
      if(i)idx.push(a-n,b-n,a,b-n,b,a)
    }
  })
  g.setAttribute('position',new T.Float32BufferAttribute(v,3))
  g.setIndex(idx);g.computeVertexNormals()
  return g
}
function fan(parent,sign,low){
  const hub=new T.Group()
  parent.add(hub)
  const b=batch(hub)
  for(const half of [0,PI]){
    b.add(wing(sign),graphite,[0,0,0],[0,half,0])
    const x=cos(half)
    b.box(orange,[x*.393,.006,x*sign*.044],.043,.022,.051,.007,[0,-sign*.36,0])
    b.box(ivory,[x*.35,.004,x*sign*.03],.012,.024,.062,0,[0,-sign*.3,0])
  }
  const blades=b.end()
  blades.material.side=T.DoubleSide
  blades.castShadow=false
  const haze=new T.Group()
  parent.add(haze)
  const arc=new T.RingGeometry(.028,.449,low?34:52)
  arc.rotateX(-PI/2)
  // The shader is the integrated streak left by each tip over a short shutter.
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,
    uniforms:{velocity:{value:0},theta:{value:0},direction:{value:sign}},
    vertexShader:`varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p; uniform float velocity,theta,direction;
    void main(){
      float r=length(p)/.449;
      float d=fract((atan(p.y,p.x)+theta-direction*.12*r*r)*direction/3.14159);
      float band=smoothstep(.83,.88,r)*(1.-smoothstep(.91,.94,r));
      float streak=pow(1.-d,4.);
      float alpha=(.08+.38*streak+.18*band+.24*smoothstep(.96,.988,r))*velocity;
      gl_FragColor=vec4(mix(vec3(.08,.115,.14),vec3(1.,.20,.02),band),alpha);
      #include <colorspace_fragment>
    }`
  })
  const blur=new T.Mesh(arc,mat)
  haze.add(blur)
  return (angle,power,dir)=>{
    const a=angle*sign
    hub.rotation.y=a
    mat.uniforms.theta.value=a
    mat.uniforms.velocity.value=power
    mat.uniforms.direction.value=sign*dir
    blur.visible=power>.06
  }
}
function aircraft(parent,low){
  const b=batch(parent),zAxis=[PI/2,0,0]
  b.box(graphite,[0,.323,0],.416,.166,.798,.06)
  b.add(shell(),ivory,[0,0,0])
  b.box(ash,[0,.273,-.092],.389,.109,.5,.04)
  b.box(ink,[0,.554,-.119],.241,.052,.386,.023)
  b.box(ivory,[0,.565,-.12],.227,.047,.364,.02)
  b.box(orange,[0,.59,-.23],.105,.01,.038,.004)
  b.box(orange,[0,.589,-.177],.105,.01,.015)
  b.box(carbon,[0,.387,.415],.325,.074,.066,.023)
  b.box(carbon,[0,.374,-.412],.293,.094,.069,.019)
  const pods=[]
  for(const s of [-1,1]){
    b.drum(ash,[s*.097,.39,.446],.033,.033,.018,zAxis)
    b.drum(ink,[s*.097,.39,.459],.024,.024,.015,zAxis)
    b.drum(0x51aade,[s*.095,.397,.469],.01,.01,.004,zAxis)
    for(let j=0;j<6;j++)b.box(carbon,[s*.214,.425,-.227+j*.034],.014,.062,.015,0,[-.33,0,0])
    b.box(orange,[s*.207,.422,.213],.026,.097,.055,.005,[.21,0,0])
    // Spring skids: flat soles share a plane, with the gimbal above that plane.
    for(const t of [-1,1])b.rod(graphite,[s*.114,.3,.12*t],[s*.207,.034,.168*t],.018,.022)
    b.box(carbon,[s*.207,.019,0],.052,.038,.419,.017)
    b.box(nickel,[s*.207,.038,.139],.045,.014,.086)
    for(const t of [-1,1]){
      const front=t===1,x=s*(front?.62:.57),z=t*.5,y=front?.49:.66
      const a=[s*.174,.371,t*.222],c=[x,y-.105,z]
      b.beam(graphite,a,c,.118,.108,.025)
      b.beam(front?ivory:ash,[s*.21,.428,t*.232],[x*.91,y-.061,z*.933],.113,.048,.016)
      b.rod(orange,[s*.423,front?.378:.462,t*.365],[s*.49,front?.383:.489,t*.408],.061,.062)
      b.drum(carbon,[x,y-.129,z],.109,.071,.113)
      b.drum(orange,[x,y-.074,z],.106,.107,.036)
      b.drum(ash,[x,y-.043,z],.09,.09,.045)
      b.drum(graphite,[x,y-.015,z],.073,.092,.029)
      b.drum(nickel,[x,y+.006,z],.041,.061,.023)
      b.drum(graphite,[x,y+.032,z],.03,.043,.03)
      for(let j=0;j<10;j++)b.drum(ink,[x+.071*sin(j*.628),y-.003,z+.071*cos(j*.628)],.01,.01,.01,undefined,6)
      const pole=new T.Group()
      parent.add(pole);pole.position.set(x,y+.017,z)
      pole.rotation.x=.105
      pods.push({s,t,x,z,y,spin:fan(pole,s*t,low)})
    }
  }
  b.end()
  // Stabilised, independently moving lens cradle.
  const cam=new T.Group()
  parent.add(cam);cam.position.set(0,.21,.331)
  const lens=batch(cam)
  lens.box(graphite,[0,0,0],.278,.208,.193,.048)
  lens.drum(ink,[0,0,.093],.113,.109,.06,zAxis)
  lens.drum(nickel,[0,0,.122],.093,.099,.018,zAxis)
  lens.drum(carbon,[0,0,.135],.089,.089,.019,zAxis)
  lens.drum(0x18507a,[0,0,.147],.066,.069,.013,zAxis)
  lens.drum(0x091427,[0,0,.156],.054,.061,.009,zAxis)
  lens.drum(0xb8eeff,[-.021,.022,.164],.018,.018,.005,zAxis,12)
  lens.drum(0x4189dc,[.023,-.02,.165],.012,.012,.005,zAxis,10)
  lens.end()
  const lamps=batch(parent,new T.MeshBasicMaterial({vertexColors:true}))
  for(const {x,y,z,t} of pods)lamps.drum(t>0?0x40fff4:0xff431a,[x,y-.157,z],.094,.077,.027)
  const led=lamps.end()
  return (frame,bank)=>{
    const {angle,power,dir,lift,time,step}=frame
    for(const {spin,s,t} of pods)spin(angle+(s>0?.87:0)+(t>0?1.1:0),power,dir)
    cam.rotation.set(-(parent.parent?.rotation.x||0)-.085,.12*sin(time*.86)*lift,-bank)
    led.material.color.setScalar(.42+power*.43+.44*Number(step===0||step===3))
  }
}
// The arm is rooted in the jacket. The palm plane is y=0 in the wrist
// frame. Skids, contact shadow and fingers share that frame through touchdown.
export function rigAircraft(bust,Surface,low){
  const assembly=new T.Group()
  assembly.name='Palm landing'
  bust.add(assembly)
  const fabric=rgb(0x19263f), lapel=rgb(0x283751), white=rgb(0xfffbf5),peach=rgb(0xffbf96)
  const sleeve=new Surface(assembly,0x151827,21)
  sleeve.sweep([[-.65,-1.42,-.04,.105],[-.91,-1.56,.001,.277],[-1.06,-1.74,.117,.309],
    [-1.16,-1.94,.28,.285],[-1.19,-2.015,.38,.253],[-1.21,-2.054,.432,.166],[-1.22,-2.06,.49,.016]],
    fabric,[0,0,1],22,20)
  sleeve.oval(fabric,-1.18,-1.996,.36,.27,.259,.249)
  sleeve.finish()
  const elbow=new T.Group(),palm=new T.Group()
  assembly.add(elbow);elbow.position.set(-1.18,-1.996,.36)
  elbow.add(palm);palm.position.set(-1.175,.78,.72)
  const forearm=new Surface(elbow,0x111429,18)
  const line=(k,r)=>[-.797*k,.405*k,.48*k,r]
  forearm.sweep([line(-.18,.09),line(0,.236),line(.21,.271),line(.54,.246),line(.72,.222),line(.95,.211),line(.985,.206),line(.99,.18),line(1,.003)],fabric,[0,0,1],34,22)
  forearm.sweep([line(.89,.209),line(.924,.214),line(.936,.212)],lapel,[0,0,1],6,22)
  forearm.sweep([line(.97,.152),line(.994,.184),line(1.07,.183),line(1.112,.178),line(1.126,.148),line(1.13,.008)],white,[0,0,1],12,22)
  forearm.oval(rgb(0xff782b),-.52,.321,.559,.041,.04,.022)
  forearm.oval(rgb(0xe9c491),-.382,.24,.471,.033,.034,.021)
  forearm.finish()
  const hand=new Surface(palm,0x241913,23)
  const warm=(t,a,b)=>peach.clone().lerp(rgb(0xe88362),.1+.29*t*t+.06*(1-a))
  hand.sweep([[.47,-.46,-.29,.09,.09],[.36,-.332,-.21,.152,.152],[.267,-.223,-.112,.165,.165],
    [.152,-.149,-.047,.128,.238],[.04,-.126,-.005,.126,.278],[-.13,-.108,0,.109,.291],
    [-.21,-.079,.005,.076,.274],[-.263,-.057,.008,.034,.194],[-.28,-.05,.01,.003,.02]],
    warm,[0,0,1],28,20)
  const fingers=[]
  for(let i=0;i<4;i++){
    const digit=new T.Group()
    fingers.push(digit);palm.add(digit)
    const z=(i-1.5)*.132,l=[.313,.352,.313,.245][i],r=[.073,.074,.07,.061][i]
    digit.position.set(-.177,-.079,z)
    const finger=new Surface(digit,0x221616,18)
    finger.sweep([[.05,-.016,0,.035],[0,0,0,r],[-l*.38,.012,.036*z,r*.968],[-l*.68,.042,.13*z,r*.91],
      [-l*.91,.098,.176*z,r*.83],[-l,.133,.19*z,r*.72],[-l*1.04,.151,.19*z,r*.4],[-l*1.04,.16,.19*z,.001]],warm,[0,0,1],16,10)
    finger.finish()
  }
  hand.sweep([[.269,-.242,-.124,.052],[.193,-.128,-.174,.106],[.14,-.056,-.266,.089],
    [.088,.041,-.327,.084],[.015,.108,-.35,.076],[-.028,.126,-.348,.046],[-.049,.13,-.342,.002]],
    warm,[0,0,1],25,14)
  hand.finish()
  const contact=new T.Mesh(new T.CircleGeometry(.27,22),new T.MeshBasicMaterial({transparent:true,color:0x864121,opacity:.13,depthWrite:false}))
  contact.rotation.x=-PI/2;contact.position.y=.002;contact.scale.y=.81
  palm.add(contact)
  const craft=new T.Group()
  craft.name='W-01'
  const seat=new T.Group()
  palm.add(seat)
  seat.add(craft)
  const sync=aircraft(craft,low)
  // Downwash leaves fine expanding rings above the hand, in the same 3D space.
  const wake=[0,1].map(()=>{
    const arc=new T.Mesh(new T.RingGeometry(.984,1,64),new T.MeshBasicMaterial({
      color:0xc76728,transparent:true,side:T.DoubleSide,depthWrite:false
    }))
    arc.rotation.x=-PI/2
    palm.add(arc)
    return arc
  })
  const signal=new T.Vector3()
  function update(f,quiet){
    const {time,lift,power,dir,impulse}=f
    const spin=dir*power
    const tremor=quiet?0:sin(time*19)*.005*power
    const float=quiet?0:lift*(.028*sin(time*3.12)+.012*sin(time*4.5))
    const weight=quiet?0:impulse
    const reach=quiet?0:f.trip?.mix||0
    elbow.rotation.z=.073*lift-.11*weight+tremor+reach*(.14-.074*(f.trip?.lookY||0))
    elbow.rotation.x=-.047*weight+.035*lift+.115*reach
    palm.rotation.z=-elbow.rotation.z*.91
    palm.rotation.x=-elbow.rotation.x
    fingers.forEach((g,i)=>g.rotation.z=-lift*(.08+i*.041)-weight*.074-reach*(.19+i*.042))
    const bank=lift*(quiet?0:(.052*sin(time*2.16)+.096*weight*spin))
    seat.rotation.set(.08*lift+float,.255+lift*(.08+(quiet?0:.167*sin(time*1.24)*spin)),bank,'YXZ')
    seat.position.set(-lift*(.345+float),lift*(1.04+.295*power)+float,.054*lift)
    contact.material.opacity=.13*(1-lift)*(1-reach)
    wake.forEach((arc,i)=>{
      arc.visible=!quiet&&lift>.12
      if(!arc.visible)return
      const v=(f.wake+i*.5)%1
      arc.position.set(seat.position.x,.035+lift*(1-v)*.69,.045*lift)
      arc.scale.setScalar(.45+v*.59)
      arc.material.opacity=sin(v*PI)*power*.29*(1-reach)
    })
    if(craft.parent===seat)sync(f,bank)
    seat.getWorldPosition(signal)
    return signal
  }
  return {assembly,craft,seat,update,spin:sync}
}
