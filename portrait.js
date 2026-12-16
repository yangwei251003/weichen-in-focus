import * as THREE from 'three'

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
          float edge = pow(1.0 - max(0.0,dot(normal,view)),2.5);
          float side = smoothstep(0.43,1.0,abs(normal.x)+normal.y*0.61);
          vec3 rim = mix(vec3(.032,.047,.072),vec3(.156,.093,.061),normal.x*.5+.5);
          outgoingLight += edge * side * rim;
          #include <opaque_fragment>`)
      }
    }
    m.castShadow=m.receiveShadow=!this.params.transparent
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
function sculptFace(skin,ink,lip,eyes,glint,low) {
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
    const sclera=rgb(0xfff5e8),iris=rgb(0x6d3e2f), pupil=rgb(0x180f18), rim=rgb(0x311e21)
    eyes.grid(low?43:63,low?31:38,(u,v)=>{
      const [x,y,z]=eye(u*2-1,v), dx=abs(x)-ec+.016,dy=y-.011, d=Math.hypot(dx,dy)
      const col=sclera.clone().lerp(rose,.44*abs(u*2-1)**4)
      const ir=iris.clone().lerp(rim,smooth((dy+.087)/.13)).lerp(pupil,smooth((d-.111)/.024))
        .lerp(pupil,1-smooth((d-.081)/.011))
      col.lerp(ir,1-smooth((d-.138)/.006)).multiplyScalar(1-.52*smooth((v-.59)/.41))
      return [x,y,z,col]
    },false,s<0)
    const path=(v,offset,r)=>Array.from({length:13},(_,i)=>{
      const a=i/6-1,[x,y,z]=eye(a,v), k=sin(PI*i/12)
      return [x,y+offset*k,z+.004,.001+r*k**.58]
    })
    ink.sweep(path(1,.001,.02),brow,[0,0,1],34)
    skin.sweep(path(0,-.004,.011),rgb(0xdc8f74),[0,0,1],34)
    skin.sweep(path(1,.059,.009).map(([x,y,,r])=>[x,y,face(x,y)+.002,r]),rgb(0xd68668),[0,0,1],30)
    const dot=(dx,dy,r,col)=>{
      const a=(dx*s-.018)/ew, [x,y,z]=eye(a,(dy-.021*a)/(1-a*a)**.68/.229+.459)
      glint.oval(col,x,y,z+.004,r,r,.012,0,16)
    }
    dot(-.042,.067,.033,rgb(0xffffff))
    dot(.043,-.052,.014,rgb(0xffdbb3))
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
  const spark=new Surface(head,0xffffff,96,{emissive:0xb9bdc4})
  const frame=new Surface(head,0x615867,78)
  const metal=new Surface(head,0xbebfcc,86)
  const lens=new Surface(head,0x222229,60,{transparent:true,opacity:.062,depthWrite:false})
  const flare=new Surface(head,0x878797,60,{transparent:true,opacity:.28,depthWrite:false})
  const hair=new Surface(head,0x211f21,34)
  const cloth=new Surface(bust,0x10111b,17)
  const neck=new Surface(bust,0x1c1310,19)
  const pin=new Surface(bust,0xfcc987,62)
  sculptFace(skin,matte,lip,pupil,spark,low)
  spectacles(frame,metal,lens,flare)
  hairstyle(hair,low)
  wardrobe(neck,cloth,pin)
  for(const layer of [skin,lip,pupil,matte,spark,frame,metal,lens,flare,hair,cloth,neck,pin]) layer.finish()
  return {bust,head}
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
    key.shadow.radius=5
    key.shadow.blurSamples=6
    key.shadow.intensity=.65
    key.shadow.normalBias=.018
    key.shadow.bias=-.00075
  }
  return key
}

// Drag sideways on touchscreens; vertical gestures are reserved for scrolling.
// The caller controls the lifetime and can rotate the bust by an angle in radians.
export function createPortrait(container,{reduced=false}={}) {
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
  const gl=renderer.getContext()
  const debug=gl.getExtension('WEBGL_debug_renderer_info')
  const software=debug && /swiftshader|llvmpipe|basic render/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  const low=reduced || software || navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=4
  const canvas=renderer.domElement
  canvas.setAttribute('role','group')
  canvas.setAttribute('aria-label','杨炜晨的三维肖像，拖动或按左右方向键旋转，按 Home 键复位')
  canvas.tabIndex=0
  Object.assign(canvas.style,{display:'block',cursor:'grab',width:'100%',height:'100%',touchAction:'pan-y pinch-zoom',userSelect:'none'})
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(24,1,.5,25)
  renderer.shadowMap.enabled=!low
  renderer.shadowMap.type=THREE.VSMShadowMap
  const key=lightRig(scene,low)
  const {bust,head}=makeBust(scene,low)
  container.appendChild(canvas)
  const start=-.245
  let yaw=start,target=start,pitch=0,pitchGoal=0,last=0,speed=0,lastDrag=-5000
  let raf=0,active=true,drag=null,destroyed=false,elapsed=0
  function queue(){
    if(active && !document.hidden && !raf && !destroyed) raf=requestAnimationFrame(tick)
  }
  function tick(now) {
    raf=0
    if(!active || document.hidden || destroyed) return
    const dragging=!!drag
    const moving=dragging||abs(speed)>.002||abs(target-yaw)>.0005||abs(pitchGoal-pitch)>.0005
    const delta=now-last
    if(!moving && !low && delta<45){queue();return}
    const dt=min(.083,delta/1000)
    last=now; elapsed+=dt
    if(!dragging && !reduced && abs(speed)>.002){
      target+=speed*dt
      speed*=exp(-6*dt)
    }
    const response=(reduced||dragging)?1:1-exp(-15*dt)
    yaw=mix(yaw,target,response)
    pitch=mix(pitch,pitchGoal,response)
    const idle=low||dragging?0:smooth((now-lastDrag-1600)/1800)
    bust.rotation.set(pitch,yaw,0,'XYZ')
    head.rotation.y=idle*.054*sin(elapsed*1.05)
    head.rotation.x=idle*.017*sin(elapsed*1.56)
    head.rotation.z=idle*.014*sin(elapsed*.94)
    renderer.render(scene,camera)
    if(!low || (moving && !reduced && !dragging)) queue()
  }
  function measure() {
    const w=container.clientWidth,h=container.clientHeight
    if(!w || !h) return
    renderer.setPixelRatio(min(window.devicePixelRatio||1,low?1.25:2,1400/max(w,h)))
    renderer.setSize(w,h,false)
    camera.aspect=w/h
    camera.position.set(0,.05,max(10.72,8.3/camera.aspect))
    camera.lookAt(0,-.28,0)
    camera.updateProjectionMatrix()
    queue()
  }
  const sizes=new ResizeObserver(measure)
  const seen=new IntersectionObserver(entries=>{
    active=entries[0].isIntersecting
    queue()
  })
  sizes.observe(container)
  seen.observe(container)
  measure()
  function down(e){
    if(drag || e.button!==0 || !e.isPrimary) return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,yaw,pitch}
    canvas.setPointerCapture(e.pointerId)
    canvas.style.cursor='grabbing'
    speed=0; target=yaw;pitchGoal=pitch
    lastDrag=performance.now()
    queue()
  }
  function move(e){
    if(e.pointerId!==drag?.id) return
    const scale=tau/max(280,canvas.clientWidth*1.12)
    const next=drag.yaw+(e.clientX-drag.x)*scale
    const dt=max(8,e.timeStamp-drag.t)
    speed=reduced?0:clamp((next-target)*1000/dt,-6,6)*.55+speed*.45
    target=next
    if(e.pointerType==='mouse') pitchGoal=clamp(drag.pitch+(e.clientY-drag.y)*.004,-.26,.26)
    drag.t=e.timeStamp
    queue()
  }
  function up(e){
    if(e.pointerId!==drag?.id) return
    if(e.timeStamp-drag.t>90 || e.type!=='pointerup') speed=0
    drag=null
    canvas.style.cursor='grab'
    lastDrag=performance.now()
    queue()
  }
  function rotate(delta){
    if(!Number.isFinite(delta))return
    speed=0
    target+=delta
    lastDrag=performance.now()
    queue()
  }
  function reset(){
    // Find the nearest equivalent orientation after multiple complete turns.
    target=yaw+Math.atan2(sin(start-yaw),cos(start-yaw))
    pitchGoal=0
    rotate(0)
  }
  function keydown(e){
    if(e.key==='ArrowLeft') rotate(-PI/6)
    else if(e.key==='ArrowRight') rotate(PI/6)
    else if(e.key==='Home') reset()
    else return
    e.preventDefault()
  }
  const listeners={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up,keydown,webglcontextrestored:queue}
  for(const [key,fn] of Object.entries(listeners)) canvas.addEventListener(key,fn)
  document.addEventListener('visibilitychange',queue)
  function dispose(){
    if(destroyed)return
    destroyed=true
    cancelAnimationFrame(raf)
    sizes.disconnect();seen.disconnect()
    for(const [key,fn] of Object.entries(listeners)) canvas.removeEventListener(key,fn)
    document.removeEventListener('visibilitychange',queue)
    scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
    key.shadow.dispose()
    renderer.dispose()
    canvas.remove()
  }
  return {rotate,reset,dispose}
}
