import {buildAirspace} from './airspace.js'
import {rigAircraft} from './aircraft.js'
import * as THREE from 'three'
import { makeMiniature, miniatureNames } from './portrait-props.js'

// All dimensions below are measured from the eye line. Positive z faces the viewer.
const { PI, sin, cos, exp, sqrt, abs, max, min } = Math
const tau = PI * 2
const clamp = (x,a=0,b=1) => max(a,min(b,x))
const smooth = x => (x=clamp(x), x*x*(3-2*x))
const mix = (a,b,t) => a+(b-a)*t
const bell = (x,y,sx,sy) => exp(-(x*x/(sx*sx)+y*y/(sy*sy)))
const vec = (x,y,z) => new THREE.Vector3(x,y,z)
const rgb = hex => new THREE.Color(hex)
const tint = (base,scale) => base.clone().multiplyScalar(max(.05,scale))

// Hermite interpolation of hand-set control points. The section curves share
// their first derivatives, so highlights stay smooth across the cheek and jaw.
function between(p,a,b,n,t) {
  const t2=t*t, u=t2*t
  return a.map((v,i) => v + (b[i]-v)*(3*t2-2*u) +
    .5*((b[i]-p[i])*(u-2*t2+t)+(n[i]-v)*(u-t2)))
}
function spline(points,t,closed=false) {
  const n=points.length, f=clamp(t)*(closed?n:n-1), j=Math.floor(f)
  const at=i=>points[closed?(i+n)%n:clamp(i,0,n-1)]
  return between(at(j-1),at(j),at(j+1),at(j+2),f-j)
}
function section(points,y) {
  let j=0
  while(j<points.length-2 && y>points[j+1][0]) j++
  const a=points[j], b=points[j+1]
  const p=points[max(0,j-1)],n=points[min(points.length-1,j+2)]
  const span=b[0]-a[0], t=clamp((y-a[0])/span),t2=t*t,u=t2*t
  return a.map((v,i)=>v+(b[i]-v)*(3*t2-2*u)+span*(
    (b[i]-p[i])/(b[0]-p[0])*(u-2*t2+t)+(n[i]-v)/(n[0]-a[0])*(u-t2)))
}

// Batch surfaces by finish. There is no scene node or draw call per hair lock.
class Surface {
  constructor(group,specular,shininess,options={}) {
    this.group=group
    this.params={specular,shininess,vertexColors:true,side:THREE.DoubleSide,...options}
    this.xyz=[]; this.indices=[]; this.color=[]
  }
  grid(nx,ny,point,wrap=false,reverse=false) {
    const start=this.xyz.length/3, stride=wrap?nx:nx+1
    for(let j=0;j<=ny;j++){
      for(let i=0;i<stride;i++){
        const [x,y,z,c]=point(i/nx,j/ny)
        this.xyz.push(x,y,z)
        this.color.push(c.r,c.g,c.b)
        if(j===ny || i===nx) continue
        const a=start+j*stride+i, b=start+j*stride+(i+1)%stride
        if(reverse) this.indices.push(b,a,a+stride,b,a+stride,b+stride)
        else this.indices.push(a,b,a+stride,b,b+stride,a+stride)
      }
    }
  }
  oval(c,x,y,z,rx,ry,rz,tilt=0,n=20) {
    const ct=cos(tilt),st=sin(tilt)
    this.grid(n,n/2,(u,v)=>{
      const a=u*tau,b=(v-.5)*PI, X=rx*sin(a)*cos(b),Y=ry*sin(b)
      return [x+X*ct-Y*st,y+X*st+Y*ct,z+rz*cos(a)*cos(b),c]
    },true)
  }
  // Path nodes contain xyz, radius and optional depth.
  sweep(nodes,shade,front=[0,0,1],rings=20,sides=10,closed=false) {
    const at=t=>spline(nodes,closed?(t+1)%1:t,closed)
    const bias=vec(...front)
    const frames=Array.from({length:rings+1},(_,j)=>{
      const t=j/rings, [x,y,z,w,h=w]=at(t)
      const d=vec(...at(t+.001)).sub(vec(...at(t-.001))).normalize()
      const a=d.clone().cross(bias).normalize(),b=a.clone().cross(d)
      return [vec(x,y,z),a.multiplyScalar(w),b.multiplyScalar(h)]
    })
    this.grid(sides,rings,(u,t)=>{
      const [p,a,b]=frames[Math.round(t*rings)], sa=sin(tau*u),ca=cos(tau*u)
      const vertex=p.clone().addScaledVector(a,sa).addScaledVector(b,ca)
      return [...vertex.toArray(),typeof shade==='function'?shade(t,sa,ca,u):shade]
    },true)
  }
  finish() {
    if(!this.xyz.length) return
    const g=new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(this.xyz,3))
    g.setAttribute('color',new THREE.Float32BufferAttribute(this.color,3))
    g.setIndex(this.indices)
    g.computeVertexNormals()
    const m=new THREE.Mesh(g,new THREE.MeshPhongMaterial(this.params))
    // Soft warm and cool strip lights reflected on the vinyl's grazing angles.
    if(!this.params.transparent){
      m.material.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
          vec3 view = normalize(vViewPosition);
          float edge = pow(1.0 - clamp(dot(normal,view),0.,1.),2.5);
          float side = smoothstep(0.43,1.0,abs(normal.x)+normal.y*0.61);
          vec3 rim = mix(vec3(.032,.047,.072),vec3(.156,.093,.061),normal.x*.5+.5);
          outgoingLight += edge * side * rim;
          #include <opaque_fragment>`)
      }
    }
    m.castShadow=m.receiveShadow=!this.params.transparent
    this.mesh=m
    this.group.add(m)
    this.xyz=this.indices=this.color=null
  }
}

// y, half width, front, back
const skull=[
  [-1,.004,.39,.39],[-.978,.2,.545,.183],[-.904,.409,.69,-.082],[-.795,.61,.796,-.36],
  [-.635,.81,.871,-.612],[-.424,.973,.925,-.81],[-.2,1.041,.941,-.935],[.03,1.053,.939,-1.015],
  [.32,1.067,.966,-1.045],[.58,1.051,.971,-1.023],[.826,.986,.885,-.967],
  [1.035,.863,.721,-.808],[1.21,.646,.508,-.612],[1.334,.364,.254,-.366],[1.39,.004,-.047,-.047]
]
function relief(x,y) {
  const a=abs(x)
  return .045*bell(a-.579,y+.32,.32,.213) // cheeks
    -.062*bell(a-.438,y,.281,.169) // sockets
    +.039*bell(a-.4,y-.245,.36,.122)
    +.096*bell(x,y+.118,.113,.284) // nasal bridge
    +.126*bell(x,y+.279,.14,.105)
    +.058*bell(a-.12,y+.306,.073,.071)
    -.013*bell(a-.086,y+.338,.037,.025)
    +.031*bell(x,y+.556,.284,.17)
    +.023*bell(x,y+.803,.27,.116)
    -.021*bell(a-.232,y+.529,.068,.064)
}
function face(x,y) {
  const [,w,f,b]=section(skull,y)
  const c=sqrt(max(0,1-(x/w)**2))
  return (f+b)*.5 + (f-b)*.5*c*(1+.168*(1-c*c)) + relief(x,y)*c
}
function sculptFace(skin,ink,lip,eyes,lids,low) {
  const peach=rgb(0xffc097), rouge=rgb(0xf96962),rose=rgb(0xc3625a),umber=rgb(0x55292a)
  const brow=rgb(0x2b1f24),flush=rgb(0xe7876d),ear=rgb(0xfab18c)
  // Concentrate the vertices around the eyes and nose rather than the scalp.
  const nx=low?96:134
  skin.grid(nx,low?70:94,(u,v)=>{
    const t=u*2-1, a=PI*(.38*t+.62*t**3)
    const y=v<.826?mix(-1,.607,v/.826):mix(.607,1.39,(v-.826)/.174)
    const [,w,f,b]=section(skull,y)
    const x=w*sin(a),c=cos(a),z=(c>0?face(x,y):(f+b+c*(f-b))*.5)
    const ax=abs(x)
    const col=peach.clone()
    if(c>0){
      const blush=.46*bell(ax-.686,y+.298,.297,.162)+.35*bell(x,y+.291,.16,.099)
      const lipInk=.87*bell(x,y+.577,.207,.058)
      const ao=.39*bell(ax-.43,y-.061,.334,.157)+.27*bell(ax-.106,y+.336,.064,.033)
        +.14*bell(x,y+.661,.136,.041)+.13*bell(ax-.24,y+.529,.035,.049)
        +.16*bell(ax-.064,y+.091,.07,.062)+.47*smooth((y-.326)/.407)
      col.lerp(rouge,blush).lerp(rose,lipInk).lerp(umber,ao)
    }
    col.lerp(rose,.21*smooth((.13-c)/.6))
    col.multiplyScalar(.83+.17*smooth((y+1)/.42))
    return [x,y,z,col]
  },true)
  for(const s of [-1,1]) {
    // Shaped pinna and inner cartilage.
    skin.oval(ear,s*1.048,-.229,-.026,.202,.302,.163,-s*.337)
    skin.oval(flush,s*1.101,-.211,.085,.116,.191,.079,-s*.33)
    skin.sweep([[1.028,-.089,.15,.004],[1.126,-.062,.136,.031],[1.188,-.147,.136,.028],
      [1.149,-.303,.151,.019],[1.095,-.356,.146,.002]].map(([x,...r])=>[s*x,...r]),ear)
    skin.sweep([[1.086,-.148,.163,.002],[1.127,-.179,.158,.016],[1.087,-.248,.161,.032],
      [1.091,-.33,.14,.006]].map(([x,...r])=>[s*x,...r]),ear)
    const nostril=rgb(0xa9574a)
    skin.sweep([[.053,-.341,.002],[.081,-.338,.01],[.111,-.345,.008],[.135,-.34,.001]]
      .map(([x,y,r])=>[s*x,y,face(x,y)+.003,r]),nostril,[0,0,1],14,8)
    // The iris sits on a curved almond surface. The upper lid casts a painted half-shadow.
    const ec=.43,ew=.241
    function eye(t,v){
      const span=max(0,1-t*t)**.68,x=s*(ec+ew*t),y=.006+.021*t+span*mix(-.105,.124,v)
      const z=face(x,y)+.011+span*(.047+.055*(1-(2*v-1)**2))
      return [x,y,z]
    }
    // White of the eye. Iris, pupil and catchlights move on this curved surface.
    const sclera=rgb(0xfff5e8)
    eyes.grid(low?26:36,low?18:24,(u,v)=>{
      const col=sclera.clone().lerp(rose,.44*abs(u*2-1)**4)
      return [...eye(u*2-1,v),col.multiplyScalar(1-.52*smooth((v-.59)/.41))]
    },false,s<0)
    const path=(v,offset,r)=>Array.from({length:13},(_,i)=>{
      const a=i/6-1,[x,y,z]=eye(a,v), k=sin(PI*i/12)
      return [x,y+offset*k,z+.004,.001+r*k**.58]
    })
    lids.sweep(path(1,.001,.02),brow,[0,0,1],34)
    lids.sweep(path(0,-.004,.011),rgb(0xdc8f74),[0,0,1],34)
    lids.sweep(path(1,.059,.009).map(([x,y,,r])=>[x,y,face(x,y)+.002,r]),rgb(0xd68668),[0,0,1],30)
    const arc=[[.151,.313,.007],[.206,.331,.037],[.363,.365,.043],[.528,.379,.037],
      [.65,.35,.023],[.753,.302,.003]]
    ink.sweep(arc.map(([x,y,r])=>[s*x,y,face(x,y)+.016,r,r*.46+.002]),brow,[0,0,1],34)
  }
  const mouth=(pts,color)=>lip.sweep(pts.map(([x,y,r])=>[x,y,face(x,y)+.005,r,r*.72]),color,[0,0,1],38)
  mouth([[-.236,-.531,.001],[-.201,-.556,.009],[-.108,-.579,.022],[.008,-.585,.028],
    [.115,-.574,.019],[.198,-.543,.011],[.238,-.518,.001]],rgb(0xe77e6b))
  mouth([[-.236,-.522,.002],[-.201,-.542,.013],[-.104,-.558,.014],[0,-.562,.015],
    [.123,-.552,.014],[.2,-.534,.011],[.239,-.514,.002]],rgb(0x7d3733))
}

// Blend shapes are computed once at construction. Each lid closes along a
// different arc and remains on the face, even in profile and during a wink.
function expressions(head,eye,lids,lips,brows,lens,flare,frame){
  function targets(mesh,functions){
    const g=mesh.geometry,p=g.attributes.position
    g.morphTargetsRelative=true
    g.morphAttributes.position=functions.map(fn=>{
      const offset=new Float32Array(p.array.length)
      for(let i=0;i<p.count;i++){
        const [x,y,z]=fn(p.getX(i),p.getY(i),p.getZ(i),i)
        offset.set([x,y,z],3*i)
      }
      return new THREE.BufferAttribute(offset,3)
    })
    mesh.updateMorphTargets()
    return mesh.morphTargetInfluences
  }
  const closure=(s,lid)=>(x,y,z,i)=>{
    if(s*x<0)return [0,0,0]
    const t=clamp((abs(x)-.43)/.241,-1,1)
    const arch=max(0,1-t*t)**.68
    let y1=.006+.021*t+.048*arch
    let z1=face(x,y1)-.012
    if(lid){
      // Use the parametric distance along the stroke, preserving both ends.
      const j=i%(lids.geometry.attributes.position.count/2)
      const kind=j<350?0:j<700?1:2
      const along=Math.floor((j-kind*350)/10)/(kind===2?30:34)
      const a=2*along-1,k=max(0,1-a*a)**.68
      const line=.006+.021*a
      const origin=line+(kind===1?-.105:.124)*k+[.001,-.004,.059][kind]*sin(PI*along)
      y1=line+[.052,.05,.097][kind]*k+(y-origin)*[.94,.5,.7][kind]
      z1=face(x,y1)+[.024,.011,.009][kind]+.37*(z-face(x,y))
    }
    return [0,y1-y,z1-z]
  }
  const irisBlink=targets(eye,[closure(-1,false),closure(1,false)])
  const lashBlink=targets(lids,[closure(-1,true),closure(1,true)])
  const look=new THREE.Vector2()
  const exposure={value:0}
  eye.material.customProgramCacheKey=()=>'curator-gaze'
  eye.material.onBeforeCompile=shader=>{
    shader.uniforms.gaze={value:look}
    shader.uniforms.exposureCue=exposure
    shader.vertexShader='varying vec2 eyePos;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n eyePos=position.xy;')
    shader.fragmentShader='varying vec2 eyePos; uniform vec2 gaze; uniform float exposureCue;\n'+shader.fragmentShader.replace(
      '#include <color_fragment>', `
        #include <color_fragment>
        vec2 dxy=eyePos-vec2(sign(eyePos.x)*.414,.011)-gaze;
        float d=length(dxy);
        vec3 iris=mix(vec3(.16,.048,.029),vec3(.031,.013,.016),smoothstep(-.087,.042,dxy.y));
        vec3 pupil=vec3(.009,.005,.009);
        iris=mix(iris,pupil,smoothstep(.111,.135,d));
        iris+=vec3(.1,.04,.008)*(1.-smoothstep(.0,.029,abs(d-.103))) * smoothstep(.0,.09,-dxy.y);
        iris=mix(pupil,iris,smoothstep(.081,.090,d+.009*exposureCue));
        float aa=max(fwidth(d)*.6,.0015);
        diffuseColor.rgb=mix(iris,diffuseColor.rgb,smoothstep(.137-aa,.137+aa,d));
        float dotA=length(dxy-vec2(-.042,.05));
        float dotB=length(dxy-vec2(.044,-.055));
        totalEmissiveRadiance+=vec3(.99,.99,1.)*(1.-smoothstep(.033-aa,.033+aa,dotA));
        totalEmissiveRadiance+=vec3(.94,.77,.58)*(1.-smoothstep(.014-aa,.014+aa,dotB));
      `)
  }
  // Apply the miniature's reflected colour on the curved lens itself.
  // Keep the reflection above the pupils and inside the glass silhouette.
  const gleam=new THREE.Vector3()
  lens.material.customProgramCacheKey=()=>'curator-glass'
  lens.material.onBeforeCompile=shader=>{
    shader.uniforms.gleam={value:gleam}
    shader.vertexShader='varying vec2 pane;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n pane=position.xy;')
    shader.fragmentShader='varying vec2 pane; uniform vec3 gleam;\n'+shader.fragmentShader.replace(
      '#include <opaque_fragment>',`
        float lateral=abs(pane.x)-.47-.31*pane.y;
        float beam=1.-smoothstep(.01,.085,abs(lateral-gleam.y));
        float mask=smoothstep(.072,.204,pane.y);
        float rim=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
        outgoingLight+=vec3(1.,.87,.66)*beam*gleam.x*.42;
        diffuseColor.a+=mask*beam*gleam.x*.23+rim*.09+gleam.z*.015;
        #include <opaque_fragment>`)
  }
  const arch=targets(brows,[
    x=>[0,(x>0?.051:.036)*(1-abs(x)*.6),-.002],
    x=>[0,(x<0?.077:-.022)*(.88-.43*abs(x)),.004],
    x=>[0,.028*(abs(x)-.47)*3,.004]
  ])
  const mouth=new Surface(head,0x0b0709,12)
  mouth.grid(38,14,(u,v)=>{
    const x=(u*2-1)*.247, a=1-(2*u-1)**2
    const y=-.467-a*(.069+.112*(1-v))
    const col=v>.667?0xfff8eb:v<.349&&abs(x)<.16?0xde6664:0x692330
    return [x,y,face(x,y)+.01,rgb(col)]
  })
  mouth.finish()
  const grin=targets(mouth.mesh,[(x,y,z)=>{
    const dy=-.565+.045*(x/.247)**2-y
    return [0,dy,face(x,y+dy)+.004-z]
  }])
  const lipsMove=targets(lips,[(x,y,z,i)=>{
    const lower=i<lips.geometry.attributes.position.count/2
    const x1=x*1.068,k=clamp((x1/.247)**2)
    const y1=lower?y-.066+.128*k:y+.026+.022*k
    return [x1-x,y1-y,face(x1,y1)-face(x,y)+.007]
  }])
  return (x,y,left,right,smile,raise,focus,light,sheen)=>{
    look.set(x,y)
    exposure.value=light
    gleam.set(light+.4*raise,sheen,focus)
    flare.material.opacity=.19+.24*light+.09*raise
    frame.material.shininess=73+26*light
    irisBlink[0]=lashBlink[0]=left
    irisBlink[1]=lashBlink[1]=right
    arch[0]=smile
    arch[1]=raise
    arch[2]=focus
    lipsMove[0]=smile
    mouth.mesh.visible=smile>.09
    grin[0]=1-smile
  }
}

// Curved clear lenses, eyebrow rims, thin lower wires, silver hinge details.
function spectacles(rim,metal,glass,shine) {
  const black=rgb(0x12111a),chrome=rgb(0xe2e0d9),blue=rgb(0x7ba7ce)
  const glassZ=(x,y)=>1.154-.27*x*x+.032*y
  for(const s of [-1,1]){
    const contour=[
      [.097,.084,.031],[.122,.165,.038],[.24,.218,.039],[.5,.239,.041],
      [.773,.235,.041],[.913,.203,.042],[.938,.171,.039],[.903,.081,.026],
      [.867,-.112,.019],[.785,-.245,.018],[.631,-.312,.017],[.401,-.313,.017],
      [.236,-.258,.018],[.141,-.13,.02]
    ]
    rim.sweep(contour.map(([x,y,r])=>[s*x,y,glassZ(x,y),r,r*.91+.006]),black,[0,0,1],84,12,true)
    glass.grid(76,6,(u,t)=>{
      const [a,b]=spline(contour,u,true),x=mix(.498,a,t),y=mix(-.02,b,t)
      return [s*x,y,glassZ(x,y),blue]
    },true,s<0)
    const reflection=[[.177,.127,.002],[.244,.156,.009],[.407,.185,.013],[.591,.197,.002]]
    shine.sweep(reflection.map(([x,y,r])=>[s*x,y,glassZ(x,y)+.004,r]),rgb(0xe2f1ff))
    rim.sweep([[.898,.183,.93,.054,.054],[.987,.175,.868,.058,.045],
      [1.057,.138,.674,.052,.037],[1.103,.079,.332,.035,.022],[1.103,.052,.05,.029,.023],
      [1.071,.004,-.136,.03,.024],[1.046,-.168,-.236,.027,.025],
      [1.038,-.208,-.232,.002,.002]].map(([x,...r])=>[s*x,...r]),black,[s,0,0],26)
    metal.oval(chrome,.936*s,.181,.964,.038,.013,.009,-.04*s,16)
    metal.sweep([[1.011*s,.181,.856,.013],[1.04*s,.17,.81,.013],[1.061*s,.155,.77,.009],
      [1.064*s,.149,.751,.001]],chrome,[s,0,0],10,8)
    metal.sweep([[.109*s,.002,1.144,.007],[.136*s,-.016,1.104,.007],
      [.126*s,-.072,1.041,.007]],chrome,[s,0,0],12,6)
    glass.oval(chrome,.107*s,-.071,1.007,.032,.065,.035,.34*s,16)
  }
  rim.sweep([[-.105,.1,1.152,.036],[-.069,.12,1.166,.025],[0,.126,1.17,.023],
    [.069,.12,1.166,.025],[.105,.1,1.152,.036]],black)
}

function hairstyle(hair,low) {
  const espresso=rgb(0x231d22), dark=rgb(0x19171c), umber=rgb(0x292125)
  // Crown and nape fit the skull, with an asymmetrical hairline.
  function edge(a) {
    return .65-.53*smooth((abs(a)-.52)/.86)-.65*smooth((abs(a)-1.63)/.62)
      +.064*cos(a*5.6+.3)-.073*sin(a*3.3)
  }
  function cap(a,v,expand=0) {
    const y=mix(edge(a),1.565,v), [,w,f,b]=section(skull,(y+.03)*.87)
    const c=cos(a),fac=max(.001,1-v)**.32
    const x=sin(a)*(1.107*w+expand*fac)
    const z=(f+b)/2+(f-b)/2*1.083*(c>0?c**.66:c)+expand*fac*c
    return [x,y,z]
  }
  hair.grid(56,26,(u,v)=>[...cap((u-.5)*tau,v),tint(dark,.69+.31*v)],true)
  let index=0
  function lock(nodes,axis=[0,0,1],shade=espresso,small=false){
    const id=++index, factor=1+.09*sin(id*5.1)
    hair.sweep(nodes,(t,s,c,u)=>tint(shade,factor*(.68+.23*c+.18*sin(PI*t)+
      .05*cos(4*u*tau+t*2.3+id)+.12*bell(s-.43,t-.47,.14,.26))),
      axis,small?13:(low?13:19),small?8:(low?9:12))
  }
  // Graduated curls out of the crown and behind each ear.
  for(let i=0;i<19;i++){
    const a=1.08+i*(tau-2.16)/18,angle=a>PI?a-tau:a
    const axis=[sin(a),.15,cos(a)-.08]
    for(let layer=0;layer<2;layer++){
      const start=layer?.97:.68, end=layer?.18+.12*sin(i*2.3):.003
      const curl=(layer?-.86:.48)*sin(17.2*i+.8)
      const nodes=Array.from({length:7},(_,j)=>{
        const t=j/6,swirl=curl*.25*sin(t*4)+.125*sin(4*a+t*4.2)
        const lift=(.051+.02*cos(i*3+t))*sin(PI*t)+
          (layer?.102*sin(PI*t*.86):-.139*t**4)
        const [x,y,z]=cap(angle+swirl,mix(start,end,t),lift)
        const r=[.015,.166,.229,.216,.176,.107,.002][j]*(1+.104*sin(i))
        return [x,y-t*t*(.073+.028*sin(i*3.9)),z,r,r*.58]
      })
      lock(nodes,axis,layer?espresso:dark)
    }
  }
  // Sculpted centre part and wind-swept forelocks.
  const bangs=[
    [[-.09,1.38,.24,.04],[.328,1.523,.27,.192],[.754,1.37,.367,.25],[1.042,1.046,.251,.234],[1.174,.751,.248,.17],[1.229,.492,.269,.033],[1.195,.385,.248,.002]],
    [[-.106,1.313,.36,.023],[.214,1.418,.59,.255],[.694,1.204,.783,.276],[.981,.952,.678,.196],[1.154,.782,.506,.107],[1.404,.71,.469,.003]],
    [[.256,1.2,.747,.032],[.742,1.104,.728,.214],[.963,.77,.679,.247],[1.009,.476,.544,.173],[1.061,.23,.475,.005]],
    [[-.014,1.228,.643,.057],[.221,1.32,.889,.186],[.617,1.187,.978,.236],[.897,.872,.838,.205],[1.146,.669,.738,.105],[1.344,.733,.632,.003]],
    [[.21,1.206,.849,.024],[.503,1.091,.988,.193],[.674,.825,.997,.186],[.845,.676,.933,.143],[.951,.437,.849,.079],[.99,.245,.723,.002]],
    [[.028,1.194,.614,.038],[.039,1.15,.921,.182],[.248,.922,1.081,.217],[.522,.706,1.073,.152],[.752,.633,.985,.064],[.821,.501,.93,.002]],
    [[.121,1.27,.32,.043],[.304,1.524,.503,.139],[.604,1.54,.44,.144],[.837,1.445,.301,.076],[.967,1.319,.177,.002]]
  ]
  for(const s of [-1,1]){
    for(let i=0;i<bangs.length;i++) {
      const nodes=bangs[i].map(([x,y,z,w],j)=>{
        const asym=s<0?.046*sin(j+i):0
        return [s*x-.032+asym,y+asym+(s<0?-.014:0),z+(s<0?.022:0),w,w*.69]
      })
      lock(nodes,[s*.28,.07,1],i%2?umber:espresso)
    }
  }

  // These curls transition from the crown to the temples. The layers turn
  // around the sides of the skull instead of facing the camera.
  for(const s of [-1,1]){
    const lateral=(nodes,shade=espresso)=>lock(nodes.map(([x,y,z,r,h=r*.72])=>
      [s*x,y+(s<0?.05*sin(x*6+y*4):0),z,r,h]),[s,.05,.22],shade)
    lateral([[.65,1.27,-.38,.012],[.97,1.272,-.32,.26],[1.22,1.04,-.17,.264],
      [1.314,.745,.082,.176],[1.246,.521,.262,.113],[1.25,.416,.386,.004]])
    lateral([[.725,1.202,.273,.013],[.961,1.118,.401,.242],[1.168,.853,.453,.218],
      [1.117,.548,.458,.169],[1.115,.287,.39,.074],[1.158,.146,.367,.003]],dark)
    lateral([[.762,1.265,-.163,.041],[1.13,1.024,.144,.241],[1.237,.723,.203,.201],
      [1.181,.402,.181,.143],[1.093,.21,.092,.097],[1.088,.079,.109,.003]])
    lateral([[.866,1.067,-.502,.024],[1.101,.983,-.376,.185],[1.227,.821,-.228,.194],
      [1.294,.632,-.1,.117],[1.361,.507,-.106,.045],[1.396,.389,-.151,.004]],umber)
    lateral([[.907,.675,.325,.026],[1.083,.598,.327,.183],[1.093,.301,.317,.142],
      [1.018,.053,.251,.084],[1.047,-.122,.193,.003]],dark)
    lock([[.182*s,1.324,-.58,.036],[.421*s,1.427,-.458,.246],[.817*s,1.374,-.214,.21],
      [1.074*s,1.245,.021,.131],[1.145*s,1.097,.095,.044],[1.222*s,1.012,.152,.002]],
      [.33*s,.68,-.563],espresso)
  }
  lock([[-.087,1.24,-.467,.043],[-.092,1.455,-.401,.191],[-.292,1.558,-.215,.149],
    [-.671,1.532,-.13,.102],[-.812,1.467,-.242,.001]],[-.16,1,-.28],espresso)
  lock([[.046,1.409,-.244,.037],[.05,1.518,-.243,.18],[.263,1.589,-.201,.137],
    [.596,1.551,-.112,.122],[.767,1.502,-.066,.002]],[.12,1,-.62],dark)
  // A few loose curls deliberately break the mirrored silhouette.
  lock([[-.12,1.177,.843,.044],[-.065,1.07,1.109,.131],[-.101,.847,1.17,.133],
    [-.198,.654,1.145,.098],[-.213,.495,1.105,.047],[-.162,.372,1.074,.002]])
  lock([[.021,1.147,.893,.021],[.069,.892,1.102,.122],[.178,.718,1.136,.104],
    [.382,.571,1.11,.062],[.476,.451,1.053,.003]])
  lock([[-.133,1.194,.875,.02],[-.309,.985,1.122,.143],[-.432,.727,1.108,.13],
    [-.621,.541,1.036,.068],[-.722,.387,.937,.003]])
  lock([[.191,1.1,.906,.011],[.169,1.331,.949,.104],[.021,1.591,.661,.118],
    [-.128,1.727,.442,.067],[-.351,1.838,.312,.003]])
  lock([[.022,1.416,.189,.071],[-.062,1.579,.426,.085],[-.242,1.659,.534,.061],
    [-.538,1.561,.514,.004]])
  lock([[-.61,1.411,.393,.005],[-.887,1.421,.452,.093],[-1.05,1.264,.379,.105],
    [-1.14,1.201,.287,.069],[-1.267,1.23,.154,.002]])
  if(!low) {
    // Fine loose locks and one flyaway tuft above the natural part.
    lock([[.137,1.302,.637,.014],[-.013,1.434,.763,.065],[-.128,1.641,.618,.044],
      [-.281,1.759,.481,.028],[-.49,1.795,.432,.002]], [0,0,1],espresso,true)
    lock([[-.192,1.048,1.012,.022],[-.201,.969,1.171,.044],[-.273,.723,1.154,.032],
      [-.289,.558,1.072,.004]], [0,0,1],espresso,true)
    lock([[.002,1.111,.974,.012],[.125,.924,1.218,.047],[.325,.709,1.166,.036],
      [.457,.632,1.08,.017],[.567,.518,1.016,.002]], [0,0,1],umber,true)
    lock([[-.473,1.042,.916,.022],[-.633,.879,1.068,.041],[-.778,.802,.969,.029],
      [-.965,.767,.929,.024],[-1.096,.696,.818,.002]], [0,0,1],espresso,true)
    lock([[.906,1.014,.709,.031],[1.053,.88,.762,.046],[1.185,.865,.619,.028],
      [1.336,.794,.527,.01],[1.392,.719,.443,.002]], [0,0,1],espresso,true)
  }
  if(!low) for(const s of [-1,1]) {
    lock([[.108*s,1.574,.349,.006],[.322*s,1.689,.457,.037],[.568*s,1.737,.416,.02],
      [.814*s,1.581,.408,.003]],[0,0,1],espresso,true)
    lock([[1.062*s,.942,.421,.041],[1.297*s,.978,.354,.041],[1.425*s,.733,.289,.018],
      [1.383*s,.511,.306,.002]],[0,0,1],espresso,true)
  }
}

// Tailored jacket. Panels sit on the curved torso, so the collar, knot,
// lapels and the eight-point lapel pin also have thickness in profile.
function wardrobe(skin,cloth,metal) {
  const navy=rgb(0x182339),edge=rgb(0x2e3953),lapel=rgb(0x222d46),seam=rgb(0x0e1628)
  const linen=rgb(0xfffbf7),tie=rgb(0x253b64),shadow=rgb(0xadb8c9)
  const jacket=[
    [-2.266,.001,.001],[-2.266,1.106,.523],[-2.264,1.211,.594],[-2.202,1.264,.629],
    [-2.019,1.252,.621],[-1.798,1.218,.606],[-1.561,1.166,.578],[-1.402,1.062,.543],
    [-1.294,.871,.509],[-1.182,.61,.454],[-1.121,.417,.355],[-1.106,.38,.327],[-1.094,.29,.24]
  ]
  const neck=[[-1.334,.18,.21],[-1.174,.337,.315],[-1.024,.329,.346],[-.924,.328,.361],
    [-.7,.38,.385],[-.525,.4,.382]]
  function shell(sheet,points,shade,z=0){
    sheet.grid(56,(points.length-1)*3,(u,v)=>{
      const [y,w,d]=spline(points,v)
      return [w*sin(u*tau),y,z+d*cos(u*tau),shade(u,v,y)]
    },true)
  }
  shell(skin,neck,(u,v,y)=>tint(rgb(0xfab48b),.5+.5*smooth((-y-.835)/.38)),.06)
  shell(cloth,jacket,(u,v,y)=>tint(navy,.51+.49*smooth((-y-.98)/.64)))
  shell(cloth,[[-1.218,.388,.435],[-1.14,.418,.461],[-1.051,.376,.407],
    [-1.036,.365,.391],[-1.035,.325,.341]],(u,v)=>tint(linen,.61+.21*v),.037)
  const zAt=(x,y)=>{
    const [,w,d]=section(jacket,clamp(y,-2.254,-1.17))
    return d*sqrt(max(.001,1-(x/w)**2))-.12*max(0,y+1.17)
  }
  function panel(corners,color,s=1,thick=.06) {
    const linear=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k))
    const point=([a,y,h],offset,col)=>{
      const x=a*s
      return [x,y,zAt(x,y)+h+offset,col]
    }
    const [a,b,c,d]=corners
    cloth.grid(13,12,(u,v)=>point(linear(linear(a,b,u),linear(d,c,u),v),.001,color))
    for(let i=0;i<4;i++)
      cloth.grid(13,2,(u,v)=>point(linear(corners[i],corners[(i+1)%4],u),
        -thick*(1-v),tint(color,.38+v*.51)))
  }
  for(const s of [-1,1]){
    panel([[0,-1.124,.04],[.335,-1.125,.013],[.054,-2.241,.007],[0,-2.253,.014]],shadow,s)
    panel([[0,-1.144,.067],[.32,-1.147,.023],[.044,-2.242,.01],[0,-2.253,.025]],rgb(0xeae7e4),s)
    panel([[.022,-1.211,.122],[.321,-1.042,.038],[.363,-1.215,.084],[.21,-1.492,.122]],linen,s,.114)
    panel([[.319,-1.087,.025],[.686,-1.26,.035],[.474,-1.442,.071],[.202,-1.626,.075]],edge,s,.089)
    panel([[.242,-1.46,.083],[.658,-1.408,.065],[.095,-2.248,.042],[-.012,-2.253,s>0?.065:.057]],lapel,s,.091)
    const piping=[[.66,-1.411,.003],[.529,-1.613,.007],[.303,-1.964,.006],[.094,-2.246,.002]]
    cloth.sweep(piping.map(([x,y,r])=>[s*x,y,zAt(x,y)+.059,r]),edge)
    const arm=[[.965,-1.451,.001],[.89,-1.648,.009],[.854,-1.907,.012],[.857,-2.254,.005]]
    cloth.sweep(arm.map(([x,y,r])=>[s*x,y,zAt(x,y)+.001,r]),seam)
  }
  cloth.grid(18,20,(u,v)=>{
    const x=mix(-1,1,u)*mix(.123,.069,v)
    const y=mix(-2.25,-1.334,v)
    const z=zAt(x,y)+.034+.028*sin(PI*u)*smooth(v*3)+.051*v**5
    return [x,y,z,tint(tie,(1-.42*v**4)*(.82+.18*sin(PI*u)))]
  })
  const knot=[[-1.432,.06,.021,.618],[-1.412,.087,.043,.624],[-1.267,.156,.061,.625],
    [-1.239,.143,.058,.624],[-1.233,.063,.037,.615],[-1.229,.003,.005,.611]]
  cloth.grid(28,16,(u,v)=>{
    const [y,w,d,z]=spline(knot,v), a=u*tau
    return [w*sin(a),y,z+d*cos(a),tint(tie,.81+.29*sin(PI*v))]
  },true)
  const x=.443,y=-1.601,z=zAt(x,y)+.084
  const orange=rgb(0xff582a)
  for(let i=0;i<8;i++){
    const a=i*PI/4
    const nodes=[.018,.03,.073,.086].map((d,j)=>[x+cos(a)*d,y+sin(a)*d,z-.28*d*(cos(a)+sin(a)),
      (j===0||j===3)?.002:.013])
    cloth.sweep(nodes,orange,[0,0,1],10,8)
  }
  metal.oval(rgb(0xffbc7e),x,y,z,.009,.009,.008,0,12)
}

function makeBust(scene,low) {
  const bust=new THREE.Group(), head=new THREE.Group()
  bust.add(head)
  scene.add(bust)
  const skin=new Surface(head,0x241813,21)
  const lip=new Surface(head,0x180b09,31)
  const pupil=new Surface(head,0x261c19,66)
  const matte=new Surface(head,0x090707,24)
  const lids=new Surface(head,0x120e0f,24)
  const frame=new Surface(head,0x615867,78)
  const metal=new Surface(head,0xbebfcc,86)
  const lens=new Surface(head,0x222229,60,{transparent:true,opacity:.062,depthWrite:false})
  const flare=new Surface(head,0x878797,60,{transparent:true,opacity:.28,depthWrite:false})
  const hair=new Surface(head,0x211f21,34)
  const cloth=new Surface(bust,0x10111b,17)
  const neck=new Surface(bust,0x1c1310,19)
  const pin=new Surface(bust,0xfcc987,62)
  sculptFace(skin,matte,lip,pupil,lids,low)
  spectacles(frame,metal,lens,flare)
  hairstyle(hair,low)
  wardrobe(neck,cloth,pin)
  for(const layer of [skin,lip,pupil,matte,lids,frame,metal,lens,flare,hair,cloth,neck,pin]) layer.finish()
  return {bust,head,express:expressions(head,pupil.mesh,lids.mesh,lip.mesh,matte.mesh,lens.mesh,flare.mesh,frame.mesh)}
}

function lightRig(scene,low) {
  const hemisphere=new THREE.HemisphereLight(0xfff5ec,0xc1bdd7,1.7)
  const sunlight=(color,power,x,y,z)=>{
    const light=new THREE.DirectionalLight(color,power)
    light.position.set(x,y,z)
    scene.add(light)
    return light
  }
  scene.add(hemisphere)
  const key=sunlight(0xffe7d3,2.16,-3.5,5.2,5.6)
  sunlight(0xd9ecff,1.08,4,1.2,4.7)
  sunlight(0xffe4be,2.87,3.6,2.4,-3.8)
  sunlight(0xc1d7ff,1.77,-2.7,1,-4)
  if(!low) {
    key.castShadow=true
    key.shadow.mapSize.set(512,512)
    Object.assign(key.shadow.camera,{top:2.2,bottom:-2.65,left:-2.1,right:2.1,near:4,far:12})
    key.shadow.camera.updateProjectionMatrix()
    key.shadow.radius=7
    key.shadow.blurSamples=6
    key.shadow.intensity=.65
    key.shadow.normalBias=.018
    key.shadow.bias=-.00075
  }
  return key
}

// Models are built on first presentation and cached within a small GPU budget.
const props=new Set(['key','spark','snow',...miniatureNames])
function releaseMeshes(root){
  root.traverse(object=>{
    if(object.isMesh){
      object.geometry.dispose()
      object.material.dispose()
    }
  })
}
function exhibit(name){
  if(miniatureNames.includes(name))return makeMiniature(name)
  const group=new THREE.Group()
  const body=new Surface(group,0x5e5365,34)
  const detail=new Surface(group,0x8c8988,65)
  const enamel=new Surface(group,0x262429,23,{emissive:0x27211e})
  const cream=rgb(0xfff9ed)
  if(name==='key'){
    // Stepped keycap with a concave dish and an embossed studio mark.
    const shell=[[-.194,.006,0],[-.193,.36,0],[-.177,.415,0],[-.146,.423,.25],
      [-.109,.421,.2],[-.052,.399,.35],[.129,.349,.47],[.159,.326,.84],
      [.173,.286,1],[.162,.212,1],[.151,.002,1]]
    const rounded=x=>Math.sign(x)*abs(x)**.29
    const floor=rgb(0xb92f0b),top=rgb(0xff6029)
    body.grid(56,38,(u,v)=>{
      const [z,r,k]=spline(shell,v)
      return [rounded(cos(tau*u))*r,rounded(sin(tau*u))*r,z,floor.clone().lerp(top,k)]
    },true)
    for(let i=0;i<8;i++){
      const a=i*PI/4
      const nodes=[.049,.067,.103,.185,.209,.224].map((d,j)=>[
        cos(a)*d,sin(a)*d,.157+.054*d,[.002,.028,.031,.031,.025,.001][j],.012])
      enamel.sweep(nodes,cream,[0,0,1],12,10)
    }
    detail.oval(cream,0,0,.158,.023,.023,.014,0,12)
    // Cross mount under the double-shot shell.
    for(let i=0;i<2;i++)detail.sweep([-.195,-.12,.12,.195].map(d=>[d*i,d*(1-i),-.19,.046,.042]),
      rgb(0xf48351),[0,0,1],9,8)
  }
  if(name==='spark'){
    const globe=[[-.265,.121,0],[-.205,.159,.11],[-.127,.18,.26],[-.019,.266,.47],
      [.094,.31,.71],[.224,.297,.86],[.34,.221,.98],[.414,.101,1],[.428,.002,1]]
    const amber=rgb(0xff7813), honey=rgb(0xffc524)
    body.grid(36,32,(u,v)=>{
      const [y,r,k]=spline(globe,v)
      return [sin(tau*u)*r,y,cos(tau*u)*r,amber.clone().lerp(honey,k)]
    },true)
    detail.oval(rgb(0x283042),0,-.352,0,.111,.113,.112)
    detail.oval(rgb(0xa46829),0,-.317,0,.146,.127,.144)
    for(let i=0;i<3;i++){
      const r=.153-i*.011
      detail.sweep(Array.from({length:18},(_,j)=>[sin(tau*j/18)*r,-.242-.062*i+.009*cos(tau*j/18),cos(tau*j/18)*r,.034]),
        rgb(0xffc262),[0,1,0],24,8,true)
    }
    const flash=new THREE.Shape()
    flash.moveTo(.055,.311)
    for(const [x,y] of [[-.143,.066],[-.036,.066],[-.087,-.105],[.139,.151],[.032,.151],[.055,.311]]) flash.lineTo(x,y)
    const glyph=new THREE.Mesh(new THREE.ExtrudeGeometry(flash,{depth:.017,bevelSegments:3,bevelSize:.009,bevelThickness:.006}),
      new THREE.MeshPhongMaterial({color:0xfffce7,emissive:0xeee2b6}))
    glyph.position.z=.316
    group.add(glyph)
    for(let i=0;i<7;i++){
      const a=-PI/6+i*PI*2/9
      const line=[.385,.411,.474,.506].map((r,j)=>[cos(a)*r,.115+sin(a)*r,0,j===0||j===3?.002:.024])
      body.sweep(line,rgb(0xffa20a),[0,0,1],10,8)
    }
    enamel.sweep([[-.222,.156,.212,.003],[-.202,.222,.217,.021],[-.139,.29,.219,.024],
      [-.105,.319,.206,.002]],cream,[0,0,1],12,8)
  }
  if(name==='snow'){
    // Hexagonal prism, paired branches and cyan/white facets on both faces.
    const blue=rgb(0x168dec),ice=rgb(0x85deff)
    for(let i=0;i<6;i++){
      const a=PI*i/3+PI/6
      function point(r,h,z,w){return [r*cos(a)-h*sin(a),r*sin(a)+h*cos(a),z,w]}
      const facet=(u,s,c)=>tint(blue.clone().lerp(ice,clamp(c*.81)),.85+.19*s+.12*u)
      body.sweep([point(.006,0,0,.034),point(.12,0,0,.054),point(.3,0,0,.039),
        point(.461,0,0,.033),point(.514,0,0,.002)],facet,[0,0,1],12,6)
      for(const d of [-1,1]) for(const r of [.179,.313]){
        body.sweep([point(r,0,0,.021),point(r+.046,d*.052,0,.031),
          point(r+.099,d*.124,0,.025),point(r+.126,d*.148,0,.001)],facet,[0,0,1],9,6)
      }
      enamel.sweep([point(.092,0,.041,.005),point(.205,0,.045,.013),point(.426,0,.038,.003)],cream,[0,0,1],8,6)
      detail.oval(ice,cos(a)*.453,sin(a)*.453,0,.049,.048,.049,0,8)
    }
    detail.grid(6,4,(u,v)=>{
      const r=[.002,.112,.156,.112,.002][v*4]
      return [cos(u*tau)*r,sin(u*tau)*r,.19*(v-.5),v>.5?ice:blue]
    },true)
    detail.oval(cream,0,0,.092,.055,.056,.04,0,8)
  }
  body.finish()
  detail.finish()
  enamel.finish()
  group.traverse(o=>{o.castShadow=o.receiveShadow=false})
  return group
}

function makeGlints(scene){
  const root=new THREE.Group()
  scene.add(root)
  const points=[]
  for(let i=0;i<3;i++){
    const star=new THREE.Group()
    const shape=new Surface(star,0x707071,40,{emissive:0x271711})
    for(let j=0;j<4;j++){
      const a=j*PI/2
      shape.sweep([0,.024,.074,.132].map((r,k)=>[cos(a)*r,sin(a)*r,0,[.041,.025,.012,.001][k]]),
        rgb(i===1?0xff8c3b:0xffbd30),[0,0,1],6,8)
    }
    shape.finish()
    root.add(star)
    points.push(star)
  }
  return (x,y,t)=>{
    root.visible=t>=0&&t<1.07
    if(!root.visible) return
    points.forEach((star,i)=>{
      const v=clamp((t-i*.103)/.74)
      star.position.set(x+(i-1)*(.21+v*.21),y+[.01,.23,.083][i]+v*.18,.72)
      star.rotation.z=v*.7-.36
      star.scale.setScalar(max(.001,sin(v*PI)*[.56,1,.67][i]))
    })
  }
}

// Drag sideways on touchscreens; vertical gestures are reserved for scrolling.
// The caller controls the lifetime and can rotate the bust by an angle in radians.
export function createPortrait(container,{reduced=false,full=false,onActivate,onProp,onReset,onAircraft}={}) {
  // The portrait is rendered on demand. Retain the last complete frame
  // while the browser suspends animation or moves this canvas between views.
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'})
  const gl=renderer.getContext()
  const debug=gl.getExtension('WEBGL_debug_renderer_info')
  const software=debug && /swiftshader|llvmpipe|basic render/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  const low=reduced || software || navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=4
  const canvas=renderer.domElement
  canvas.setAttribute('role','button')
  canvas.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight Enter Space Home')
  canvas.setAttribute('aria-label','杨炜晨的三维肖像，拖动或按左右方向键旋转。回车或空格查看提示，Home 恢复正面。')
  canvas.tabIndex=0
  Object.assign(canvas.style,{display:'block',cursor:'grab',width:'100%',height:'100%',touchAction:'pan-y pinch-zoom',userSelect:'none'})
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(24,1,.5,25)
  renderer.shadowMap.enabled=!low
  renderer.shadowMap.type=THREE.VSMShadowMap
  renderer.shadowMap.autoUpdate=false
  const key=lightRig(scene,low)
  const {bust,head,express}=makeBust(scene,low)
  const glints=makeGlints(scene)
  let aircraft=null,flight=null,airspace=null
  function openSky(node){
    if(!aircraft)return
    if(!airspace)airspace=buildAirspace(node,aircraft,canvas,camera,lightRig,low,()=>{
      // Update the original canvas on the transfer frame too. Otherwise a
      // throttled portrait can leave a second aircraft behind for one frame.
      if(active&&!destroyed)renderer.render(scene,camera)
    })
    home()
    return airspace
  }
  const defaultLabel=canvas.getAttribute('aria-label')
  function setFlight(data){
    if(destroyed)return
    const enter=!!data&&!flight
    if(enter){
      if(!aircraft)aircraft=rigAircraft(bust,Surface,low)
      for(const item of exhibits.values())item.visible=false
      cue('reset')
      target=yaw+Math.atan2(sin(-.175-yaw),cos(-.175-yaw))
      if(!last)yaw=target
      front=false
      canvas.setAttribute('aria-label','杨炜晨与四旋翼无人机。拖动或用方向键旋转，点无人机或按空格控制起降，Home 回到正面。')
    }
    if(!data)canvas.setAttribute('aria-label',defaultLabel)
    flight=data
    if(aircraft)aircraft.assembly.visible=!!flight
    if(enter||!flight)dirty=true
    queue()
  }
  const spill=new THREE.PointLight(0xff9f29,0,3,1)
  scene.add(spill)
  const exhibits=new Map()
  const pointer=new THREE.Vector2(),gaze=new THREE.Vector2()
  const pick=new THREE.Raycaster()
  let name='reset',age=30,wink=30,side=1,framing=0,track=0,swapDelay=0
  let smile=0,tilt=0,turn=0,nod=0
  let nextBlink=3.62,blink=2,depth=10.72
  let dirty=true,following=false,reaction=9,level=.5,goal=.5,hover=0,lastLook=-5000
  let meta={},previous=null,compared=false,front=false,hintAge=9
  let motion='still',firstLook=0,focus=0,raise=0,sun=.45,shadowAt=-5000
  let eyeX=0,eyeY=0,headX=0,headY=0,rest=0
  const projected=new THREE.Vector3()
  const cacheSize=low?3:6
  container.appendChild(canvas)
  const start=-.245
  let yaw=start,target=start,pitch=0,pitchGoal=0,last=0,speed=0,lastDrag=-5000
  let raf=0,active=true,drag=null,destroyed=false,elapsed=0
  // Keep screen resolution and facial animation decisions independent.
  const quiet=reduced
  const onDemand=software||(low&&!full)
  // Once the portrait leaves the viewport, reuse its renderer for a small
  // live view of the very same head rig. Only draw a 120px square, at 15–24fps.
  const copilot=new THREE.PerspectiveCamera(24,1,.5,25)
  const remote=()=>!active&&flight?.trip?.feed&&!flight.trip.suspended
  function renderCrew(feed){
    const dpr=renderer.getPixelRatio()
    const side=min(120,canvas.width,canvas.height),s=side/dpr
    const x=bust.position.x
    copilot.position.set(x,.1,8.35)
    copilot.lookAt(x,-.15,0)
    renderer.setScissorTest(true)
    renderer.setScissor(0,0,s,s)
    renderer.setViewport(0,0,s,s)
    renderer.render(scene,copilot)
    renderer.setScissorTest(false)
    renderer.setViewport(0,0,canvas.width/dpr,canvas.height/dpr)
    const ctx=feed.getContext('2d')
    ctx.clearRect(0,0,120,120)
    ctx.drawImage(canvas,0,canvas.height-side,side,side,0,0,120,120)
    feed.hidden=false
  }
  function queue(){
    if((active||remote()) && !document.hidden && !raf && !destroyed) raf=requestAnimationFrame(tick)
  }
  function tick(now) {
    raf=0
    if((!active&&!remote())||document.hidden||destroyed)return
    if(remote()&&now-last<(low?66:41))return
    const dragging=!!drag
    const performing=age<1.7||wink<1.23||blink<.31||reaction<1.42||hintAge<1.95||abs(goal-level)>.003||
      (onDemand&&now-lastLook<1800)||rest<.65
    const moving=!!flight?.moving||dirty||performing||dragging||abs(speed)>.002||abs(target-yaw)>.0005||abs(pitchGoal-pitch)>.0005
    const delta=now-last
    if(!quiet && !dirty && delta < (moving ? (low && !dragging ? 30 : 0) : (low ? 62 : 45))){queue();return}
    const dt=min(.083,max(.001,delta/1000))
    last=now; elapsed+=dt; dirty=false
    age+=dt; wink+=dt; blink+=dt; reaction+=dt; hintAge+=dt; rest+=dt
    const board=name==='go'||name==='chess'||name==='xiangqi'
    const light=name==='light',solar=meta.kind==='pv',cost=meta.kind==='charge'
    const precise=board||light||solar||cost||meta.kind==='key'
    level=mix(level,goal,quiet||following||precise?1:1-exp(-dt*17))
    // Hint: glance at the visitor, look back to the detail, then settle.
    // Repeated results leave the board and the expression undisturbed.
    const compare=motion==='compare'
    const strength=motion==='discover'?1:compare?.69:motion==='repeat'?.17:0
    const pulse=quiet?0:strength*smooth(reaction/.15)*(1-smooth((reaction-.24)/.54))
    const dip=quiet?0:strength*sin(clamp(reaction/.46)*tau)*exp(-reaction*5)
    const impact=quiet?0:sin(clamp(reaction/.23)*PI)*exp(-reaction*5)
    const pointing=quiet?0:smooth(hintAge/.18)*(1-smooth((hintAge-.97)/.54))
    const toVisitor=quiet?0:smooth(hintAge/.18)*(1-smooth((hintAge-.39)/.31))
    const doubleTake=quiet||!compare?0:bell(reaction-.35,0,.19,1)
    const deltaValue=level-.5
    if(!dragging && !reduced && abs(speed)>.002){
      target+=speed*dt
      speed*=exp(-6*dt)
    }
    const response=(reduced||dragging)?1:1-exp(-15*dt)
    yaw=mix(yaw,target,response)
    pitch=mix(pitch,pitchGoal,response)
    const lull=quiet||dragging?0:smooth((now-lastDrag-900)/1200)
    const idle=front||onDemand?0:lull*smooth((age-.8)/.52)
    const show=exhibits.has(name)
    const item=exhibits.get(name)
    const over=flight?inPropArea(pointer):show&&item.visible&&pointer.x<-.15&&inPropArea(pointer)
    hover=mix(hover,over?1:0,quiet?1:1-exp(-dt*16))
    if(!dragging)canvas.style.cursor=over?'pointer':'grab'
    const drift=quiet?0:elapsed
    const ease=quiet?1:1-exp(-dt*10)
    framing=mix(framing,show?1:0,ease)
    const cast=show&&!front?1:0
    const faceForward=smooth((cos(yaw)-.28)/.64)
    // Alternate between attending to the visitor and inspecting the exhibit.
    const lookAway=quiet||over||dragging||front?0:1-smooth((now-lastLook-580)/700)
    const attention=following?1:(1-(board?.19:.55)*pulse)*(1-.94*lookAway)*(1-.94*toVisitor)
    const eyeTrack=cast*faceForward*attention
    track=mix(track,eyeTrack,quiet?1:1-exp(-dt*7.6))
    // The gaze target is in exhibit space. The pupil saccade leads the
    // neck motion; physical results, not slider direction, drive the pose.
    let aimX=.23*deltaValue,aimY=deltaValue
    if(meta.kind==='go'||name==='go'){
      let cell=meta.cell??[34,21,42][meta.index]
      if(cell==null)cell=pointing>.12?34:40
      aimX=(cell%9-4)*.19
      aimY=(4-Math.floor(cell/9))*.18
    }else if(cost){
      aimX=((meta.index??1)-1)*.84
      aimY=deltaValue*1.48
    }else if(solar){
      aimX=.36
      aimY=deltaValue*1.51
    }else if(light){
      const a=meta.kind==='chaser'?PI*.5-level*7*PI/4:level*5.6
      aimX=.49*cos(a);aimY=.57*sin(a)
    }else if(name==='chess'){
      aimX=.5;aimY=-.41+.21*level
    }else if(name==='xiangqi'){
      aimX=meta.index===1?-.59:.45;aimY=.31
    }else if(name==='book'||name==='paper'){
      aimX=.95*deltaValue;aimY=.21*sin(level*PI)
    }else if(name==='key'){
      aimY=-.64*deltaValue
    }
    aimX+=doubleTake*clamp(firstLook-level,-1,1)*.47
    eyeX=mix(eyeX,aimX,quiet?1:1-exp(-dt*29))
    if(!flight)eyeY=mix(eyeY,aimY,quiet?1:1-exp(-dt*29))
    headX=mix(headX,eyeX,quiet?1:1-exp(-dt*7.3))
    headY=mix(headY,eyeY,quiet?1:1-exp(-dt*7.3))
    if(!dragging&&!quiet&&elapsed>nextBlink){
      nextBlink=elapsed+3.51+.93*sin(elapsed*.83)
      if(!performing||flight)blink=0
    }
    const hello=name==='hello'
    const helloPose=hello?(quiet?.68:smooth(age/.24)*(1-smooth((age-1.22)/.46))):0
    const greeting=quiet?0:helloPose*(.193*bell(age-.51,0,.171,1)-.072*bell(age-.77,0,.15,1))
    const winkPose=quiet?0:smooth(wink/.101)*(1-smooth((wink-.244)/.165))
    const flash=quiet?0:smooth(wink/.145)*(1-smooth((wink-.678)/.39))
    const closing=quiet?0:max(smooth(blink/.096)*(1-smooth((blink-.121)/.124)),
      helloPose*.92*bell(age-.51,0,.079,1))
    const left=max(closing,side<0?winkPose:0)
    const right=max(closing,side>0?winkPose:0)
    const gazeSpeed=quiet?1:1-exp(-dt*29)
    if(!flight){
      smile=mix(smile,max(helloPose,flash,track*(board?.23:.38),pulse*(cost?.52:.92),hover*.53,toVisitor*.77),quiet?1:1-exp(-dt*16))
      turn=mix(turn,(-.313-.047*hover+.094*headX)*track+.064*pointer.x*faceForward*(1-track)+.061*helloPose+.19*toVisitor,ease)
      tilt=mix(tilt,helloPose*.122+flash*.081*side+.04*track+.069*pulse+.113*pointing-.078*doubleTake,ease)
      nod=mix(nod,greeting+(board?.19:.126)*dip-.032*pointer.y*(1-track)+track*(.061-.028*sin(drift*2.13)-.117*headY),quiet?1:1-exp(-dt*21))
      gaze.x=mix(gaze.x,mix(pointer.x*.059+.041*toVisitor,-.069+.036*eyeX,eyeTrack),gazeSpeed)
      gaze.y=mix(gaze.y,mix(pointer.y*.036,-.018+.009*sin(drift*2.13)+.056*eyeY,eyeTrack),gazeSpeed)
      raise=mix(raise,max(pointing,.89*doubleTake,.41*hover),ease)
      focus=mix(focus,track*(board?.92:following?.71:.13),ease)
      sun=mix(sun,solar||light||name==='spark'?level:.42+.36*pulse,quiet||solar?1:ease)
    }else{
      const {lift,power,impulse,attention,dir,time}=flight
      const watchFlight=flight.trip
      const reach=watchFlight?.mix||0
      const joy=quiet?0:watchFlight?.cheer||0
      const followX=remote()?watchFlight.pan*(1-joy):watchFlight?.lookX||0
      const followY=remote()?watchFlight.skyY*(1-joy):watchFlight?.lookY||0
      const chase=dragging?.55:1-.82*toVisitor
      const lean=quiet?0:impulse
      const watch=.22+.78*chase
      const aim=mix(-.66+.94*lift,followY,reach)
      // The pupils saccade first, then the face and finally the shoulders.
      eyeY=mix(eyeY,aim,quiet?1:1-exp(-dt*19))
      gaze.x=mix(gaze.x,mix(-.078*chase+.016*dir*lean,.08*followX,reach),gazeSpeed)
      gaze.y=mix(gaze.y,(-.032+.062*eyeY)*watch,gazeSpeed)
      const follow=quiet?1:1-exp(-dt*6)
      turn=mix(turn,mix(-.58*chase+.13*lean*dir,.62*followX,reach),follow)
      tilt=mix(tilt,remote()?.105*followX+.16*joy:.095+.12*lift-.12*lean,follow)
      nod=mix(nod,mix(.305-.397*lift-.155*lean,-.38*followY,reach)+.025*sin(time*2.1),follow)
      const grin=remote()?.33+.27*power+.41*joy:.16+.7*lift+.32*attention
      smile=mix(smile,min(1,grin),quiet?1:1-exp(-dt*13))
      raise=mix(raise,min(1,.36*power+.69*attention+.43*reach),ease)
      focus=mix(focus,(1-lift)*.65+.25*attention,ease)
      sun=.32+power*.54
    }
    express(gaze.x,gaze.y,left,right,smile,raise,focus,sun,flight?flight.power*.33:.25*headX-.108+.38*pointing+.19*doubleTake)
    bust.rotation.set(pitch,yaw,0,'XYZ')
    bust.position.x=flight?(1.22+.13*flight.lift)*cos(yaw)-.58*sin(yaw):.417*framing
    head.rotation.set(nod+idle*.017*sin(elapsed*1.56),turn+idle*.038*sin(elapsed*1.05),
      tilt+idle*.014*sin(elapsed*.94),'YXZ')
    head.position.set(-.29*tilt,-.036*abs(nod),.24*nod+.064*pointing+.038*doubleTake)
    if(flight){
      const sideView=abs(sin(yaw))
      camera.position.set(0,1.21,max(11.84+1.15*sideView+abs(pitch)*2.6,14.46/camera.aspect))
      camera.lookAt(0,-.29,0)
    }else{
      camera.position.y=.05
      camera.position.z=depth+framing*max(.34,11.16/camera.aspect-depth)
      camera.lookAt(0,-.28,0)
    }
    // The object remains in world space while the visitor turns the character.
    spill.intensity=0
    for(const [id,item] of exhibits){
      const chosen=name===id
      // Retain the outgoing pose. Applying the next scene's data here
      // would move its chess piece or flip a page during the handoff.
      if(!chosen){
        if(!item.visible)continue
        const scale=quiet?0:item.scale.x*exp(-dt*17)
        item.visible=scale>.01
        item.scale.setScalar(max(.001,scale))
        item.position.y+=dt*.92
        item.position.z-=dt*1.51
        item.rotation.y-=dt*3.4
        continue
      }
      const t=quiet?1:max(0,age-swapDelay)
      const k=quiet?1:1-exp(-10.5*t)*cos(t*10.2)
      item.visible=k>.008
      if(!item.visible){item.scale.setScalar(.001);continue}
      const lift=hover*.035+.036*pulse+.033*pointing
      const grow=id==='snow'?.79+.23*level:1
      item.scale.setScalar(k*(1+lift)*grow)
      const cycle=drift*2.13
      const fixed=board||cost||light||solar
      const elevation=fixed?0:name==='key'?-.157*deltaValue:.246*deltaValue
      item.position.set(-1.471+.023*cos(cycle*.5)-.077*(1-k),
        -.264+(fixed?.023:.067)*sin(cycle)-.31*(1-k)+elevation+(board?.046*impact:.101*dip),
        .76-.65*(1-k)+pointing*.11)
      if(id==='companion'){
        item.scale.multiplyScalar(1.54)
        item.position.x-=.135
      }
      const sparkle=id==='spark'
      const roll=id==='key'&&!quiet?.77*(1-smooth(t/.51)):0
      item.rotation.set(
        sparkle?.026+.072*cos(cycle*.68):.196+.155*cos(cycle*.68),
        (sparkle?.154+.162*sin(cycle*.76):.179+.313*sin(cycle*.76))+(1-k)*1.21+roll,
        id==='snow'?drift*.57:id==='key'?-.21+.145*sin(cycle):.103*sin(cycle))
      if(item.userData.update){
        const lean=id==='pen'?-.68:id==='orb'?.41:id==='book'?.09:id==='xiangqi'?-.062:0
        if(fixed){
          const rebound=id==='xiangqi'?.29*impact:id==='chess'?-.12*impact:.053*dip
          const glide=.057*sin(cycle*.72)
          item.rotation.set((id==='chess'?.38:.104)+glide+rebound,
            .123+glide+(1-k)*.9+rebound,lean+.039*sin(cycle*.82)-rebound*.56)
        }else{
          item.rotation.set(.127+.11*cos(cycle*.56)+.17*deltaValue,
            .146+.212*sin(cycle*.73)+.47*deltaValue+(1-k)*.92,
            lean+.083*sin(cycle*.82)+deltaValue*(id==='paper'?.92:.31)-.092*dip)
        }
        item.userData.update(id==='companion'?hover:level,board?impact:dip,drift,meta)
      }else if(id==='key'){
        item.rotation.x+=deltaValue*.42
        item.position.y-=dip*.191
      }else if(id==='spark'){
        item.rotation.z+=deltaValue*.53
        item.rotation.x-=dip*.16
      }else if(id==='snow'){
        item.rotation.z+=level*PI
        item.rotation.y+=deltaValue*.33
      }
      spill.position.copy(item.position)
      spill.position.x+=.12
      spill.position.z+=.25
      spill.color.setHex(solar?0xffc878:item.userData.hue||(id==='snow'?0x7acfff:id==='spark'?0xffba44:0xff7a32))
      if(light)spill.color.setHSL(.52+.35*level,.88,.65)
      const power=sparkle?.92+level*1.17+.23*sin(cycle*1.6):solar||light?.19+level*1.48:id==='snow'?1.1:.55
      spill.intensity=k*(1+.42*pulse+.12*hover)*power
    }
    if(flight){
      const emitter=aircraft.update(flight,quiet)
      spill.position.copy(emitter)
      spill.position.y+=.12
      spill.position.z+=.12
      spill.color.setHex(flight.dir>0?0xffbb73:0x7bdeff)
      spill.intensity=(.035+.14*flight.power)*(1-(flight.trip?.mix||0))
    }
    const twinkle=min(wink,motion==='discover'&&!board&&!cost?reaction:30,hello?age:30)
    glints(show?-1.38:1.32,show?.31:.502,quiet?-1:twinkle)
    if(!remote()&&!low&&(quiet||dragging||now-shadowAt>(moving?42:155))){
      if(key.shadow.camera.left!==(flight?-4.3:-2.1)){
        Object.assign(key.shadow.camera,{left:flight?-4.3:-2.1,right:flight?4.3:2.1})
        key.shadow.camera.updateProjectionMatrix()
      }
      renderer.shadowMap.needsUpdate=true
      shadowAt=now
    }
    if(remote())renderCrew(flight.trip.feed)
    else{
      if(flight?.trip?.feed)flight.trip.feed.hidden=true
      if(pendingSize){
        const {w,h,ratio}=pendingSize
        pendingSize=null
        renderer.setPixelRatio(ratio)
        renderer.setSize(w,h,false)
      }
      renderer.render(scene,camera)
      if(container.classList.contains('preparing')&&!gl.isContextLost())container.classList.remove('preparing')
    }
    const settling=abs(target-yaw)>.0005||abs(pitchGoal-pitch)>.0005||abs(speed)>.002
    // Software rasterizers finish each gesture, then wait for fresh input.
    if(!quiet&&(!onDemand||performing||!dragging&&settling))queue()
  }
  let pendingSize=null
  function measure() {
    const w=container.clientWidth,h=container.clientHeight
    if(!w || !h) return
    const ratio=min(window.devicePixelRatio||1,software?Math.min(1,594/max(w,h)):low?1.25:2,1400/max(w,h))
    // Reparenting the canvas can deliver duplicate resize notifications.
    // Each setSize clears the frame, even if the drawing buffer did not change.
    // Apply the resize and draw in the same frame, never across two frames.
    pendingSize=canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)?{w,h,ratio}:null
    dirty=true
    camera.aspect=w/h
    depth=max(10.72,9.02/camera.aspect)
    camera.position.set(0,.05,depth)
    camera.lookAt(0,-.28,0)
    camera.updateProjectionMatrix()
    queue()
  }
  const sizes=new ResizeObserver(measure)
  const seen=new IntersectionObserver(entries=>{
    active=entries[entries.length-1].isIntersecting
    dirty=true
    queue()
  })
  sizes.observe(container)
  seen.observe(container)
  measure()
  function locationOf(e){
    const r=canvas.getBoundingClientRect()
    return new THREE.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height)
  }
  function inPropArea(pt){
    if(flight){
      projected.set(0,.38,0)
      aircraft.craft.localToWorld(projected).project(camera)
      return Math.hypot((pt.x-projected.x)*canvas.clientWidth,(pt.y-projected.y)*canvas.clientHeight*1.6)<canvas.clientHeight*.36
    }
    const item=exhibits.get(name)
    if(!item?.visible)return false
    // Provide a forgiving hit target even inside the holes of a snowflake.
    projected.copy(item.position).project(camera)
    const dx=(pt.x-projected.x)*canvas.clientWidth*.5
    const dy=(pt.y-projected.y)*canvas.clientHeight*.5
    const radius=max(22,canvas.clientHeight*1.16/(camera.position.z-item.position.z))
    return dx*dx+dy*dy<radius*radius
  }
  function down(e){
    if(!e.isPrimary){
      if(drag && e.pointerType==='touch')drag.cancelled=true
      return
    }
    if(drag || e.button!==0) return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,start:e.timeStamp,yaw,pitch,moved:false}
    pointer.set(0,0)
    lastLook=-5000
    if(e.pointerType==='mouse')canvas.setPointerCapture(e.pointerId)
    speed=0; target=yaw; pitchGoal=pitch
    lastDrag=performance.now()
    queue()
  }
  function move(e){
    if(!drag){
      if(quiet || e.pointerType!=='mouse') return
      pointer.copy(locationOf(e))
      lastLook=performance.now()
      dirty=true
      queue()
      return
    }
    if(e.pointerId!==drag.id||drag.cancelled)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(!drag.moved){
      if(Math.hypot(dx,dy)<6)return
      if(e.pointerType==='touch'&&abs(dx)<1.22*abs(dy)){
        drag.cancelled=true
        return
      }
      canvas.setPointerCapture(e.pointerId)
      drag.moved=true
      front=false
      canvas.style.cursor='grabbing'
    }
    const scale=tau/max(280,canvas.clientWidth*1.12)
    const next=drag.yaw+dx*scale
    const dt=max(8,e.timeStamp-drag.t)
    speed=reduced?0:clamp((next-target)*1000/dt,-6,6)*.55+speed*.45
    target=next
    if(e.pointerType==='mouse')pitchGoal=clamp(drag.pitch+dy*.004,-.26,.26)
    drag.t=e.timeStamp
    queue()
  }
  function up(e){
    if(e.pointerId!==drag?.id) return
    const tap=!drag.cancelled&&!drag.moved&&e.type==='pointerup'&&e.timeStamp-drag.start<600&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6
    if(drag.cancelled||e.timeStamp-drag.t>90||e.type!=='pointerup')speed=0
    drag=null
    canvas.style.cursor='grab'
    lastDrag=performance.now()
    queue()
    if(tap)tapAt(e)
  }
  function activate(direction=1,part='character'){
    side=direction
    if(part==='character'){
      if(typeof onActivate==='function')onActivate(name,part)
      else hint()
    }else{
      const advance=onProp||onActivate
      if(typeof advance==='function')advance(name,part)
      else react(level,false,meta)
    }
  }
  function tapAt(e){
    const point=locationOf(e),item=exhibits.get(name)
    pick.setFromCamera(point,camera)
    if(flight){
      if(pick.intersectObject(aircraft.craft,true).length||inPropArea(point)){onAircraft?.();return}
      if(pick.intersectObject(bust,true).length)hint()
      return
    }
    if(item?.visible&&(inPropArea(point)||pick.intersectObject(item,true).some(h=>h.object.visible&&h.object.parent.visible))){
      activate(-1,'prop')
      return
    }
    const hit=pick.intersectObject(bust,true).find(h=>h.object.visible)
    if(hit)activate(head.worldToLocal(hit.point).x<0?-1:1)
  }
  function leave(){
    pointer.set(0,0)
    lastLook=-5000
    rest=0
    dirty=true
    if(!quiet)queue()
  }
  function hint(show=true){
    if(destroyed)return
    front=false
    hintAge=show?0:9
    wink=show&&name!=='go'&&name!=='chess'&&name!=='xiangqi'?0:30
    if(show){
      lastLook=-5000
      pointer.set(0,0)
    }
    rest=0;dirty=true
    queue()
  }
  function react(value,progress=false,data={}){
    if(destroyed||!Number.isFinite(value))return
    const {initial=false,cancelled=false}=data
    const prior=previous
    goal=clamp(value)
    meta=data
    following=!!progress&&!initial&&!cancelled
    if(!initial&&!cancelled)front=false
    hintAge=9
    lastLook=-5000
    pointer.set(0,0)
    if(initial||cancelled){
      level=goal
      reaction=9
      motion='still'
      if(initial)compared=false
    }else if(following){
      reaction=9;motion='track'
    }else{
      const same=prior&&abs(goal-prior.value)<.001&&prior.index===data.index&&prior.cell===data.cell
      firstLook=prior?.value??level
      motion=same?'repeat':compared?'compare':'discover'
      if(!same)compared=true
      reaction=0
    }
    if(!following)previous={value:goal,index:data.index,cell:data.cell}
    rest=0
    dirty=true
    queue()
  }
  function rotate(delta){
    if(!Number.isFinite(delta))return
    if(delta!==0)front=false
    speed=0
    target+=delta
    lastDrag=performance.now()
    queue()
  }
  function cue(next){
    if(flight)setFlight(null)
    if(destroyed||(!props.has(next)&&next!=='hello'&&next!=='reset'))return
    canvas.setAttribute('aria-label',next==='companion'?'杨炜晨与 AI 伙伴。拖动或用方向键旋转，点伙伴或按回车看三站面试演示。':defaultLabel)
    if(next==='reset'){name='reset';age=0;swapDelay=0;meta={};previous=null;home();return}
    const same=next===name&&props.has(next)
    if(props.has(next)){
      const item=exhibits.get(next)||exhibit(next)
      if(!exhibits.has(next)){
        item.scale.setScalar(.001)
        scene.add(item)
      }
      exhibits.delete(next)
      exhibits.set(next,item)
      if(exhibits.size>cacheSize){
        const [old,expired]=exhibits.entries().next().value
        scene.remove(expired)
        exhibits.delete(old)
        releaseMeshes(expired)
      }
    }
    if(drag&&canvas.hasPointerCapture(drag.id))canvas.releasePointerCapture(drag.id)
    drag=null
    speed=0
    level=goal=.5
    meta={};previous=null;compared=false;front=false
    motion='still';hintAge=9;rest=0
    following=false
    wink=blink=reaction=30
    hover=0
    canvas.style.cursor='grab'
    swapDelay=props.has(next)&&next!==name&&props.has(name)?.143:0
    name=next
    if(!same)age=0
    pointer.set(0,0)
    lastLook=-5000
    dirty=true
    // Take the shortest path to the new presentation angle after a long drag.
    const direction=next==='hello'?-.089:start
    target=yaw+Math.atan2(sin(direction-yaw),cos(direction-yaw))
    pitchGoal=0
    rotate(0)
  }
  // The camera and experiment have separate lifetimes. Home changes only
  // the pose, so the same selected piece and result remain in the scene.
  function home(){
    if(drag&&canvas.hasPointerCapture(drag.id))canvas.releasePointerCapture(drag.id)
    drag=null;speed=0;front=true
    target=yaw+Math.atan2(sin((flight?-.175:0)-yaw),cos((flight?-.175:0)-yaw))
    pitchGoal=0
    pointer.set(0,0);lastLook=-5000
    hover=0;rest=0;dirty=true
    wink=blink=reaction=hintAge=30
    motion='still';following=false
    if(name==='hello'){name='reset';age=0}
    canvas.style.cursor='grab'
    queue()
  }
  function reset(){home();onReset?.()}
  function keydown(e){
    if(e.key==='Enter'||e.key===' '){if(!e.repeat)flight?onAircraft?.():activate()}
    else if(e.key==='ArrowLeft') rotate(-PI/6)
    else if(e.key==='ArrowRight') rotate(PI/6)
    else if(e.key==='Home') reset()
    else return
    e.preventDefault()
  }
  const listeners={pointerleave:leave,pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up,keydown,
    webglcontextlost:()=>container.classList.add('preparing'),
    webglcontextrestored:measure}
  for(const [key,fn] of Object.entries(listeners)) canvas.addEventListener(key,fn)
  document.addEventListener('visibilitychange',queue)
  function dispose(){
    if(destroyed)return
    destroyed=true
    cancelAnimationFrame(raf)
    sizes.disconnect();seen.disconnect()
    for(const [key,fn] of Object.entries(listeners)) canvas.removeEventListener(key,fn)
    document.removeEventListener('visibilitychange',queue)
    airspace?.dispose()
    releaseMeshes(scene)
    exhibits.clear()
    key.shadow.dispose()
    renderer.dispose()
    canvas.remove()
  }
  return {rotate,reset,dispose,cue,hint,react,setFlight,openSky}
}
