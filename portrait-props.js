import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// All miniatures share a one-unit stage. Components that move together
// are baked into a single indexed mesh, with no textures or network loads.
const {PI,sin,cos,abs,pow,max,min} = Math
const TAU=2*PI
const C={
  ink:0x19213a, slate:0x334366, night:0x111526, cream:0xffefc9, ivory:0xfffcf3,
  gold:0xe9a042, sun:0xffd969, brass:0xb46e27, red:0xce3036, orange:0xff5929,
  teal:0x057675, aqua:0x46ddde, sky:0x50a2ee, purple:0x6734be, rose:0xfb838d
}
const rgb=v=>new T.Color(v)
const polar=(a,r)=>[r*cos(a),r*sin(a)]
const vec=(p)=>new T.Vector3(...p)
const turn=(ax,ay,az)=>new T.Euler(ax,ay,az)
class Kit {
  constructor(parent,gloss=0x403e49,shine=34){
    this.parent=parent
    this.pos=[];this.norm=[];this.colors=[];this.indices=[]
    this.gloss=gloss
    this.shine=shine
  }
  add(g,c,x=0,y=0,z=0,rotation) {
    const offset=this.pos.length/3
    if(rotation)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(rotation))
    if(!g.attributes.normal)g.computeVertexNormals()
    const {position:p,normal:n}=g.attributes, paint=rgb(c)
    for(let i=0;i<p.count;i++){
      this.pos.push(x+p.getX(i),y+p.getY(i),z+p.getZ(i))
      this.norm.push(n.getX(i),n.getY(i),n.getZ(i))
      this.colors.push(paint.r,paint.g,paint.b)
    }
    if(g.index) for(const id of g.index.array)this.indices.push(id+offset)
    else for(let i=0;i<p.count;i++)this.indices.push(i+offset)
    g.dispose()
  }
  box(c,x,y,z,w,h,d,r=0,rotation){
    const geo=r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d)
    this.add(geo,c,x,y,z,rotation)
  }
  disk(c,x,y,z,r,depth,n=28){
    this.add(new T.CylinderGeometry(r,r,depth,n).rotateX(PI/2),c,x,y,z)
  }
  sphere(c,x,y,z,r,ry=r,rz=r,n=14){
    this.add(new T.SphereGeometry(1,n,max(5,n/2|0)).scale(r,ry,rz),c,x,y,z)
  }
  ring(c,x,y,z,r,t,rotation,n=32){
    this.add(new T.TorusGeometry(r,t,7,n),c,x,y,z,rotation)
  }
  line(c,points,width,n=10){
    const path=new T.CatmullRomCurve3(points.map(vec))
    this.add(new T.TubeGeometry(path,n,width,6,false),c)
  }
  polygon(c,points,z,d,bevel=.008,rotation){
    const shape=points instanceof T.Shape?points:new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
    const g=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:bevel>0,bevelThickness:bevel,
      bevelSize:bevel,bevelSegments:1,curveSegments:7})
    this.add(g,c,0,0,z,rotation)
  }
  lathe(c,profile,n=24){
    this.add(new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),n),c)
  }
  bake(){
    if(!this.pos.length)return null
    const g=new T.BufferGeometry()
    for(const [key,values] of [['position',this.pos],['normal',this.norm],['color',this.colors]]){
      g.setAttribute(key,new T.Float32BufferAttribute(values,3))
    }
    g.setIndex(this.indices)
    const m=new T.Mesh(g,new T.MeshPhongMaterial({vertexColors:true,shininess:this.shine,
      specular:this.gloss,side:T.DoubleSide}))
    this.parent.add(m)
    this.pos=this.norm=this.colors=this.indices=null
    return m
  }
}

// The royal cross, the engraved 車, and a small go problem have different
// silhouettes even at the size of a thumb.
function chess({base:b,trim:t,moving:m,pivot:p}){
  b.lathe(C.ink,[[0,-.474],[.256,-.474],[.289,-.456],[.297,-.408],[.28,-.368],[.237,-.342],
    [.246,-.289],[.217,-.269],[.17,-.235],[.129,-.173],[.097,-.015],[.114,.037],
    [.19,.059],[.197,.094],[.163,.13],[.14,.142],[.208,.218],[.201,.278],[0,.278]])
  for(const [height,radius,width] of [[-.375,.277,.021],[-.266,.216,.017],[.081,.192,.017],[.258,.202,.019]]){
    t.ring(C.gold,0,height,0,radius,width,turn(PI/2,0,0))
  }
  t.sphere(C.brass,0,.272,0,.16,.049,.16)
  for(let j=0;j<8;j++){
    const a=j*PI/4
    t.sphere(C.sun,.184*sin(a),.192,.184*cos(a),.025)
  }
  m.box(C.gold,0,.393,0,.076,.249,.08,.021)
  m.box(C.gold,0,.431,0,.229,.067,.079,.017)
  m.sphere(C.orange,0,.431,.043,.027,.027,.015)
  return (v,beat)=>{p.rotation.y=(v-.5)*1.1+beat*.33}
}

function xiangqi({base:b,trim:t,moving:m,pivot:p}){
  const cinnabar=0xb71b1e
  b.disk(0xc47332,0,0,0,.435,.163,48)
  b.disk(0xffcc76,0,0,.086,.418,.046,48)
  t.ring(C.gold,0,0,.037,.43,.013)
  t.ring(C.brass,0,0,-.06,.429,.012)
  t.ring(cinnabar,0,0,.109,.369,.017)
  t.ring(cinnabar,0,0,.109,.333,.006)
  for(const [y,w] of [[.192,.402],[.091,.336],[.002,.323],[-.081,.341],[-.172,.449]]){
    m.box(cinnabar,.002,y,.12,w,.035,.028,.01,turn(0,0,.029))
  }
  m.box(cinnabar,.001,0,.12,.038,.529,.029,.009)
  for(const sign of [-1,1])m.box(cinnabar,.152*sign,.004,.122,.035,.21,.025,.009,turn(0,0,-.038*sign))
  return (v,beat)=>{p.position.z=beat*.025}
}

function go({base:b,trim:t,moving:m,pivot:p}){
  // A legal single-stone capture. The surrounded white stone disappears
  // only when the final black stone touches the board.
  const white=new Kit(b.parent,0x535461,44)
  white.sphere(C.ivory,0,0,0,.078,.078,.046)
  const captured=white.bake()
  captured.position.z=.113
  b.box(0xb76121,0,-.009,0,.798,.798,.124,.049)
  b.box(0xf1b456,0,0,.041,.793,.79,.075,.035)
  for(let i=-2;i<=2;i++){
    b.box(0x522b17,i*.155,0,.082,.009,.686,.006)
    b.box(0x522b17,0,i*.155,.082,.686,.009,.006)
  }
  for(const [a,d,c] of [[1,1,1],[-1,0,0],[0,1,0],[0,-1,0],[-1,1,1],[1,-1,1],[2,2,0],[-1,-1,0]]){
    t.sphere(c?C.ivory:C.night,.155*a,.155*d,.113,.078,.078,.046)
  }
  m.sphere(C.night,.155,0,.113,.078,.078,.046)
  m.ring(C.orange,.155,0,.159,.03,.008)
  return (v,beat)=>{
    const removed=min(1,max(0,(v-.8)*5))
    p.position.z=.16*max(0,1-v/.8)+max(0,beat)*.046
    captured.visible=removed<1
    captured.scale.setScalar(max(.001,1-removed*removed))
    captured.position.z=.113+.12*removed
  }
}

function book({base:b,trim:t,moving:m,pivot:p}){
  for(const s of [-1,1]){
    b.box(0x9f2341,s*.216,0,-.066,.463,.695,.082,.031,turn(0,-s*.135,0))
    b.box(C.cream,s*.209,.006,-.001,.409,.624,.112,.028,turn(0,-s*.135,0))
    b.box(C.ivory,s*.209,.005,.063,.401,.616,.021,.009,turn(0,-s*.135,0))
    for(let j=0;j<6;j++)b.box(0x8a6453,s*.207,.13-.067*j,.079,.204+(j%3)*.037,.014,.008,0,turn(0,-s*.135,0))
    t.box(C.red,s*.19,.211,.077,.191,.041,.016,.006,turn(0,-s*.135,0))
  }
  b.box(0x8b1437,0,0,-.111,.087,.672,.096,.037)
  t.polygon(C.orange,[[.24,-.241],[.303,-.241],[.303,-.42],[.271,-.375],[.24,-.42]],.103,.01,.003)
  m.box(0xffeecc,.191,.005,0,.381,.601,.018,.008)
  for(let j=0;j<5;j++)m.box(0x80787a,.193,.103-.061*j,.012,.233,.014,.006)
  m.box(C.teal,.193,.196,.014,.207,.045,.007)
  p.position.z=.065
  return (v,beat)=>{p.rotation.y=-.17-(PI-.34)*v+beat*.045}
}

function chip({base:b,trim:t,moving:m,pivot:p}){
  b.box(0x007b69,0,0,-.048,.816,.816,.122,.041)
  for(let j=0;j<4;j++){
    const a=PI*j/2
    t.ring(C.gold,.339*cos(a)-.339*sin(a),.339*sin(a)+.339*cos(a),.015,.033,.011,null,16)
    for(let i=-2;i<=2;i++){
      const r=.268
      t.box(C.sun,r*cos(a)-.074*i*sin(a),r*sin(a)+.074*i*cos(a),.047,.105,.033,.038,.007,turn(0,0,a))
      b.box(0x79dcc6,.353*cos(a)-.074*i*sin(a),.353*sin(a)+.074*i*cos(a),.014,.097,.012,.01,0,turn(0,0,a))
    }
    m.sphere(C.aqua,.353*cos(a),.353*sin(a),.027,.026,.026,.026,8)
  }
  b.box(C.night,0,0,.088,.492,.492,.154,.043)
  b.box(C.slate,0,0,.164,.406,.406,.018,.009)
  t.sphere(C.cream,-.174,.174,.176,.018)
  for(let i=0;i<8;i++){
    const a=i*PI/4
    m.box(C.orange,.091*cos(a),.091*sin(a),.181,.086,.029,.021,.01,turn(0,0,a))
  }
  return (v,beat)=>{p.position.z=.062*v+beat*.039}
}

function lens({base:b,trim:t,moving:m,pivot:p}){
  b.box(0xabb6bd,0,0,-.034,.882,.579,.277,.065)
  b.box(0x202739,0,-.048,-.029,.89,.398,.287,.041)
  b.box(0x192139,-.355,-.054,.071,.145,.413,.148,.038)
  t.box(0xcad0d5,.046,.271,0,.304,.167,.21,.04)
  t.box(0x212843,.046,.303,.108,.179,.067,.037,.015)
  t.box(C.orange,-.299,.311,0,.115,.047,.128,.021)
  t.disk(C.orange,.31,.151,.117,.044,.024)
  b.disk(C.night,.032,-.048,.147,.264,.102)
  t.ring(0xcdd9dd,.032,-.048,.184,.251,.022)
  p.position.set(.032,-.048,.154)
  m.disk(C.ink,0,0,.051,.225,.119)
  m.ring(C.gold,0,0,.099,.214,.015)
  m.ring(0x7897ac,0,0,.111,.171,.013)
  m.sphere(0x135580,0,0,.113,.155,.155,.051)
  m.sphere(0x141e3e,.018,-.006,.142,.108,.109,.042)
  m.sphere(0xb0f3fa,-.052,.061,.172,.043,.037,.017)
  m.sphere(C.ivory,.071,-.046,.184,.021)
  return (v,beat)=>{p.position.z=.166+.071*v-.048*beat;p.rotation.z=(v-.5)*1.15}
}

function orb({base:b,trim:t,moving:m,pivot:p}){
  b.sphere(0x2780be,0,0,0,.327,.321,.327,28)
  for(const [y,c,h] of [[-.194,0x233f8b,.028],[-.146,0x35d4d6,.014],[.081,0x2e63ac,.049],[.143,0x51cee8,.012],[.248,0x78e3fb,.021]]){
    b.ring(c,0,y,0,Math.sqrt(.327**2-y*y),h,turn(PI/2,0,0))
  }
  t.ring(C.gold,0,0,0,.443,.027,turn(PI/2-.111,0,.013))
  t.ring(C.sun,0,0,0,.512,.011,turn(PI/2-.111,0,.013))
  m.sphere(C.sun,.457,0,0,.059)
  m.sphere(C.cream,-.36,.234,.231,.039)
  return (v,beat,time)=>{p.rotation.y=time*.69+v*4.34+beat*.42;p.rotation.z=.18}
}

function paper({base:b,trim:t,moving:m,pivot:p}){
  // Die-cut flower. The pierced petals are open volumes from either side.
  const outline=new T.Shape()
  for(let i=0;i<128;i++){
    const a=TAU*i/128, r=.386+.071*cos(8*a)+.011*cos(16*a)
    outline[i?'lineTo':'moveTo'](...polar(a,r))
  }
  outline.closePath()
  for(let i=0;i<8;i++){
    const a=i*PI/4
    const petal=new T.Path()
    petal.absellipse(...polar(a,.253),.101,.044,0,TAU,true,a)
    outline.holes.push(petal)
    const eye=new T.Path()
    eye.absarc(...polar(a+PI/8,.258),.027,0,TAU,true)
    outline.holes.push(eye)
    t.sphere(C.sun,...polar(a,.398),.024,.025,.025,.014,8)
    m.sphere(C.gold,...polar(a,.091),.026,.048,.024,.014,8)
  }
  b.polygon(0xe22128,outline,-.021,.042,.005)
  t.ring(C.gold,0,0,.025,.141,.008)
  m.sphere(C.sun,0,0,.042,.068,.068,.023)
  return (v,beat)=>{p.rotation.z=PI*v+.2*beat}
}

function cat({base:b,trim:t,moving:m,pivot:p}){
  const fur=0xffab46,milk=0xffedd0
  for(const s of [-1,1]){
    b.polygon(fur,[[.102*s,.236],[.353*s,.396],[.389*s,.054]],-.047,.158,.033)
    t.polygon(C.rose,[[.199*s,.228],[.335*s,.351],[.344*s,.155]],.133,.03,.012)
  }
  b.sphere(fur,0,.024,0,.429,.333,.282,28)
  b.sphere(milk,0,-.077,.079,.377,.247,.249,24)
  for(const s of [-1,1]){
    b.sphere(milk,s*.084,-.088,.297,.117,.093,.049,14)
    t.sphere(C.night,.168*s,.031,.299,.041,.058,.024)
    t.sphere(C.ivory,.168*s-.013,.055,.32,.015)
    t.sphere(0xf88361,.243*s,-.053,.274,.053,.024,.016)
    for(let i=0;i<2;i++)t.line(0x733e29,[[.229*s,-.08-i*.037,.291],[.341*s,-.081-i*.042,.236],
      [.478*s,-.044-i*.092,.173]],.009,6)
    t.line(C.ink,[[0,-.102,.349],[s*.037,-.139,.342],[s*.084,-.116,.345]],.011,6)
    t.line(0xd56223,[[.124*s,.32,.079],[.11*s,.276,.163],[.092*s,.227,.217]],.022,6)
  }
  t.line(0xd56223,[[0,.341,.048],[0,.251,.189],[0,.18,.251]],.023,6)
  t.sphere(0x843a29,0,-.082,.348,.043,.027,.021)
  b.box(C.teal,0,-.292,.025,.424,.09,.201,.045)
  p.position.set(0,-.284,.181)
  m.sphere(C.gold,0,-.075,0,.078)
  m.ring(C.sun,0,-.073,0,.079,.008,turn(PI/2,0,0))
  m.sphere(C.brass,0,-.091,.076,.014)
  return (v,beat,time)=>{p.rotation.z=.24*sin(time*3)+(v-.5)*1.05+beat*.31}
}

function chart({base:b,trim:t,moving:m,pivot:p}){
  b.box(C.ink,0,-.357,0,.876,.092,.31,.031)
  b.box(C.teal,-.292,-.195,0,.19,.254,.237,.021)
  b.box(0x4d95cd,0,-.1,0,.19,.434,.237,.021)
  p.position.set(.292,-.31,0)
  m.box(C.orange,0,.32,0,.19,.64,.237,.021)
  t.polygon(C.gold,[[-.388,.077],[-.162,.273],[-.055,.197],[.167,.393],[.115,.442],
    [.299,.461],[.278,.278],[.221,.338],[-.05,.094],[-.162,.173],[-.338,.016]],.109,.056,.008)
  return (v,beat)=>{p.scale.y=.51+.54*v+.088*beat}
}

function pen({base:b,trim:t,moving:m,pivot:p}){
  b.lathe(C.teal,[[0,-.231],[.069,-.219],[.078,-.15],[.084,.21],
    [.077,.344],[.063,.46],[.038,.507],[0,.516]])
  t.lathe(C.ink,[[0,-.226],[.074,-.218],[.081,-.137],[.086,-.128],[.085,-.065],[0,-.065]])
  for(const [y,r] of [[-.211,.074],[-.068,.085],[.39,.072],[.436,.068]])t.ring(C.gold,0,y,0,r,.012,turn(PI/2,0,0))
  t.box(C.gold,.034,.245,.074,.033,.312,.032,.014)
  t.sphere(C.sun,.036,.094,.083,.026)
  t.polygon(C.gold,[[-.046,-.222],[-.098,-.321],[0,-.493],[.098,-.321],[.046,-.222]],-.028,.052,.006)
  t.line(C.ink,[[0,-.315,.037],[0,-.479,.037]],.007,4)
  t.sphere(C.ink,0,-.313,.037,.024)
  m.sphere(C.teal,0,-.525,.007,.027,.026,.021,10)
  return (v,beat)=>{p.scale.y=.972+.058*v+.043*beat}
}

function light({base:b,trim:t,moving:m,pivot:p}){
  b.disk(C.night,0,0,0,.439,.132,48)
  t.ring(C.gold,0,0,.05,.436,.018)
  t.ring(C.slate,0,0,-.036,.439,.011)
  const samples=[]
  const golden=PI*(3-Math.sqrt(5))
  for(let i=0;i<144;i++){
    const a=i*golden, r=.403*Math.sqrt(i/144)
    const c=new T.Color().setHSL((.51+i/205)%1,.94,.6,T.SRGBColorSpace)
    samples.push({c,start:m.colors.length})
    m.sphere(c,r*cos(a),r*sin(a),.071,.021,.021,.018,6)
  }
  let last=-1
  return (v,beat,time)=>{
    const phase=v*7.5+time*.73
    p.rotation.z=.55*v+.082*beat
    if(abs(phase-last)<.034&&!beat)return
    last=phase
    const attr=p.children[0].geometry.attributes.color
    samples.forEach(({c,start},i)=>{
      const end=samples[i+1]?.start??attr.array.length
      const k=.63+1.77*pow(.5+.5*sin(phase-i*.113),3)+.78*beat
      for(let j=start;j<end;j+=3){
        attr.array[j]=c.r*k
        attr.array[j+1]=c.g*k
        attr.array[j+2]=c.b*k
      }
    })
    attr.needsUpdate=true
  }
}

function cloud({base:b,trim:t,moving:m,pivot:p}){
  b.sphere(0x99c9ed,-.08,-.123,.032,.386,.139,.167,24)
  b.sphere(0xf7fcff,-.301,-.061,.033,.17,.158,.169,18)
  b.sphere(0xe4f8ff,-.094,.021,.067,.205,.224,.214,22)
  b.sphere(0xe6f3fc,.114,-.045,.102,.174,.176,.158,18)
  t.sphere(0xddedfa,.217,-.113,.077,.123,.109,.121)
  m.sphere(0xffaf16,0,0,0,.167)
  for(let j=0;j<10;j++){
    const a=TAU*j/10
    m.box(C.sun,...polar(a,.23),0,.089,.033,.033,.015,turn(0,0,a))
  }
  return (v,beat)=>p.position.set(-.103+.39*v,.011+.2*v+.031*beat,-.123)
}

function gear({base:b,trim:t,moving:m,pivot:p}){
  const wheel=(builder,n,r,x,y,color,phase)=>{
    const shape=new T.Shape()
    for(let i=0;i<n;i++)for(let j=0;j<4;j++){
      const a=(i+(j+.5)*.25)*TAU/n+phase
      const d=j===1||j===2?r:r-.067
      shape[i||j?'lineTo':'moveTo'](x+d*cos(a),y+d*sin(a))
    }
    shape.closePath()
    const hole=new T.Path()
    hole.absarc(x,y,r*.265,0,TAU,true)
    shape.holes.push(hole)
    if(n>7)for(let i=0;i<5;i++){
      const gap=new T.Path(),a=TAU*i/5
      gap.absarc(x+r*.53*cos(a),y+r*.53*sin(a),r*.119,0,TAU,true)
      shape.holes.push(gap)
    }
    builder.polygon(color,shape,-.054,.109,.009)
    builder.ring(C.cream,x,y,.063,r*.31,.012)
    builder.ring(C.brass,x,y,.057,r-.094,.009)
  }
  wheel(b,10,.333,-.146,-.083,C.gold,0)
  wheel(m,6,.209,0,0,C.teal,0)
  p.position.set(.252,.185,.006)
  // Offset the fixed casting's origin so the gears turn in opposite directions.
  return (v,beat,time,baseMesh)=>{
    const a=v*1.38+beat*.3+time*.17
    const x=-.146,y=-.083
    baseMesh.position.set(x-x*cos(a)+y*sin(a),y-x*sin(a)-y*cos(a),0)
    baseMesh.rotation.z=a
    p.rotation.z=-a*10/6
  }
}

const builds={chess,xiangqi,go,book,chip,lens,orb,paper,cat,chart,pen,light,cloud,gear}
export const miniatureNames=Object.keys(builds)

export function makeMiniature(name){
  const group=new T.Group(),pivot=new T.Group()
  const base=new Kit(group),trim=new Kit(group,0x675c54,51),moving=new Kit(pivot,0x51464b,37)
  const update=builds[name]({base,trim,moving,pivot})
  const fixed=base.bake()
  trim.bake()
  moving.bake()
  group.add(pivot)
  group.userData.update=(v,beat,time)=>update(v,beat,time,fixed)
  group.userData.hue=({orb:0x55afff,lens:0x51aaff,light:0x91baff,chip:0x43dac9,pen:0x83dbd8,
    book:0xffdba3,cat:0xffb567,chart:0x6fbbfe,cloud:0x9fd7ff,go:0xf3bb74})[name]||0xff8842
  return group
}
