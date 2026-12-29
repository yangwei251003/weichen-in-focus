// Flight along a live document. Positions are CSS pixels, with the page as
// the vertical camera rail. No scroll lock, cloned site or synthetic content.
const $=s=>document.querySelector(s)
const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x))
const mix=(a,b,t)=>a+(b-a)*t
const ease=t=>t*t*(3-2*t)
const smooth=(a,b,k,dt)=>mix(a,b,1-Math.exp(-k*dt))
const {PI,sin,cos,abs,hypot}=Math
const text=(el,t)=>{if(el.textContent!==t)el.textContent=t}
const route=['荣誉展架','作品集','AI 实践']
const steering=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD']

export function initVoyage({flight,crew,prepare,simple,tone,finish,hideMixer}){
  const sky=$('#sky'),body=$('#airFrame'),shadow=$('#airShadow'),lens=$('#airLens')
  const home=$('#homeBase'),hand=$('#portrait'),status=$('#flightStatus')
  const away=$('#flyAway'),stick=$('#stick'),knob=stick.querySelector('i')
  const title=$('#skyTitle'),read=$('#pilotMode'),mark=$('#pilotMark'),hint=$('#pilotHint')
  const auto=$('#flyAuto'),cam=$('#flyCam'),back=$('#flyHome'),exit=$('#flyExit')
  const finder=$('#skyFinder'),meter=$('#skyMeter i'),trail=pen($('#wakeTrail'))
  const locked=[hand,$('#driveLab'),$('#flightStrip'),$('.figureTools'),$('#profileMode')]
  const pressed=new Set()
  const dial={x:0,y:0,id:null},pose={x:0,y:0,yaw:0,pitch:0,roll:0,span:0,mix:0}
  const plan={advance,feed:$('#crewFeed'),cheer:0,skyY:0,mix:0,speed:0,pan:0,near:0,doppler:0,duck:0,lookX:0,lookY:0,suspended:false}
  let mode='',age=0,elapsed=0,check=0,source,air=null,link=null,station=-1,hold
  let vx=0,vy=0,high=false,depth=0,prevY=0,width=0,height=0
  let left=0,right=0,top=0,floor=0,span=0,coast=0,ready=false,generation=0
  const busy=()=>!!mode
  const returning=()=>mode==='return'||mode==='catch'
  const manual=()=>mode==='free'
  const obscured=()=>!!$('dialog[open]')
  function measure(){
    const w=document.documentElement.clientWidth,h=innerHeight
    if(w===width&&h===height)return
    if(width&&height){
      pose.x*=w/width;pose.y*=h/height
      if(hold){hold.x*=w/width;hold.y*=h/height}
    }
    width=w;height=h
    const mobile=w<=750
    const bar=$('#header').offsetHeight
    const dock=$('#airDock').offsetHeight
    span=Math.min(clamp(w*(mobile?.3:.174),108,240),h*.35)
    left=span*.58+4;right=w-left
    top=bar+Math.min(span*.41,64)+4
    floor=Math.max(top+6,h-dock-Math.min(span*.36,57)-22)
    if(floor>h-45){top=.35*h;floor=.69*h}
    trail.resize(w,h)
  }
  const limit=()=>Math.max(0,document.documentElement.scrollHeight-height)
  const scroll=y=>window.scrollTo({top:clamp(y,0,limit()),behavior:'instant'})
  const berth=()=>clamp(home.getBoundingClientRect().top+scrollY-
    Math.max(85,(height-Math.min($('.figure').offsetHeight,hand.offsetHeight+162))*.4),0,limit())
  function waypoint(i){
    if(i===2)return 0
    if(width<=750){
      const heading=$(i===0?'#honors h2':'#works h2').getBoundingClientRect()
      return clamp(heading.top+scrollY-clamp((height-670)*.17+96,92,171),0,limit())
    }
    const target=i===0?($('.shelf').hidden?$('#honors'):$('.rack')):
      ($('#gallery .tile .visual')||$('#works .sectionHead'))
    const r=target.getBoundingClientRect()
    const lead=i===0?clamp((height-770)*.4,0,78):0
    return clamp(scrollY+r.top+Math.min(r.height,height*.62)/2-(top+floor)*.5-lead,0,limit())
  }
  function modeTo(next){
    mode=next;age=0;check=0
    finder.hidden=true
    sky.dataset.state=next
    const free=manual()
    const label=free?'跟飞':'悬停'
    auto.dataset.manual=String(free)
    auto.setAttribute('aria-label',label)
    auto.title=free?'继续自动导览':'停在此处，自由驾驶'
    text(auto.querySelector('span'),label)
    auto.disabled=returning()||next==='approach'
    back.disabled=returning()
    text(read,({approach:'前往起点',launch:'起飞',leg:'自动领航',orbit:'到站',free:'自由飞行',return:'正在返航',catch:'准备降落'})[next]||'')
    text(status,returning()?'返航':next==='launch'?'起飞':'巡航')
    status.classList.add('live')
    if(!free)release()
  }
  function resetStick(){
    dial.x=dial.y=0
    const id=dial.id
    dial.id=null
    if(id!==null&&stick.hasPointerCapture(id))stick.releasePointerCapture(id)
    stick.classList.remove('active')
    knob.style.transform=''
  }
  function release(){
    pressed.clear()
    resetStick()
    vx=vy=0
  }
  function signal(name,v){
    tone(name,v)
    plan.duck=1
  }
  function enterFree(){
    if(manual()||!busy()||returning()||mode==='approach')return
    coast=plan.mix
    modeTo('free')
    signal('filter',.4)
  }
  function leg(i){
    if(i===3&&high)camera()
    station=i
    modeTo(i===3?'return':'leg')
    const y=i===3?berth():waypoint(i)
    const distance=abs(scrollY-y)/height
    hold={x:pose.x,y:pose.y,scroll:scrollY,seconds:simple()?.12:
      i===3?clamp(1.15+.38*distance,1.25,3.7):clamp(1.55+.53*distance,1.85,4.9)}
    signal(i===3?'rewind':'turn',i===3?.3:.74)
  }
  function returnHome(){
    if(!busy()||returning()||plan.suspended)return
    if(mode==='approach'){stop(true);return}
    leg(3)
  }
  function togglePilot(){
    if(!busy()||auto.disabled||plan.suspended)return
    if(manual()){
      const i=[0,1,2].find(n=>waypoint(n)<scrollY-height*.15)
      leg(i??0)
    }else enterFree()
  }
  function camera(){
    high=!high
    cam.setAttribute('aria-pressed',String(high))
    text(cam.querySelector('span'),high?'跟拍':'俯拍')
    cam.title=high?'切换跟拍视角':'切换俯拍视角'
    cam.setAttribute('aria-label',cam.title)
    signal('zoom',high?.81:.28)
  }
  async function start(button){
    if(busy()){returnHome();return}
    finish();hideMixer()
    const token=++generation
    source=button
    sky.hidden=false
    away.setAttribute('aria-expanded','true')
    for(const el of locked)el.inert=true
    width=0;measure()
    ready=false;station=-1;elapsed=depth=coast=0
    pose.mix=plan.mix=plan.speed=plan.near=plan.pan=plan.doppler=0
    pose.pitch=.33;pose.roll=0;pose.yaw=-.22;pose.span=span
    plan.feed.hidden=true
    plan.lookX=plan.lookY=plan.skyY=plan.cheer=0
    plan.suspended=false
    link=null
    title.disabled=true;text(title,'掌上起飞');text(mark,'W–01')
    hint.classList.remove('faded')
    modeTo('approach')
    stick.focus({preventScroll:true,focusVisible:false})
    signal('switch',.45)
    const y0=scrollY,duration=simple()?0:clamp(abs(berth()-y0)*.34,0,1150)
    const cameraReady=new Promise(resolve=>{
      const startTime=performance.now()
      function approach(now){
        if(generation!==token||obscured())return resolve()
        const t=duration?clamp((now-startTime)/duration):1
        scroll(mix(y0,berth(),ease(t)))
        if(t<1)requestAnimationFrame(approach)
        else resolve()
      }
      requestAnimationFrame(approach)
    })
    await Promise.all([cameraReady,prepare()])
    if(generation!==token)return
    if(obscured()){stop(true);return}
    scroll(berth())
    try{air=crew()?.openSky(lens)}
    catch(e){console.warn('三维跟拍不可用，改用平面航标。',e);air=null}
    $('#airPlan').toggleAttribute('hidden',!!air)
    lens.hidden=!air
    modeTo('launch')
    prevY=scrollY
    ready=true
    flight.begin(plan)
  }
  function stop(hard=false){
    if(!busy())return
    generation++
    release()
    if(high)camera()
    if(air){
      plan.feed.hidden=true
      air.dock()
      air=null
    }
    sky.hidden=true
    body.style.visibility='hidden'
    trail.clear()
    for(const el of locked)el.inert=false
    away.setAttribute('aria-expanded','false')
    mode=''
    if(ready)flight.end(hard)
    else{text(status,'待机');status.classList.remove('live')}
    ready=false
    if(!hard){
      crew()?.hint()
      tone('complete',.72)
    }
    const destination=hard?source:away
    if(!obscured())destination?.focus({preventScroll:true})
  }
  function suspend(){
    if(!busy())return
    plan.suspended=obscured()
    sky.hidden=plan.suspended
    for(const el of locked)el.inert=!plan.suspended
    if(plan.suspended){
      if(mode==='approach'){stop(true);return}
      if(!returning())enterFree()
      release()
    }else{
      width=0
      prevY=scrollY
      check=0
    }
    flight.wake()
  }
  const dialogs=new MutationObserver(suspend)
  for(const el of document.querySelectorAll('dialog'))dialogs.observe(el,{attributeFilter:['open']})
  // Compute the title from the currently rendered card, respecting filters,
  // pagination and list view. Use the site's existing detail/award handlers.
  function inspect(){
    let label='',location='04 / 关于我'
    link=null
    if(returning())label='返回掌心'
    else if(mode==='launch')label='掌上起飞'
    else if(mode==='leg')label='飞往'+route[station]
    else{
      const center=clamp(pose.y,top,floor)
      const above=s=>$(s).getBoundingClientRect().top<=center
      if(above('#about')){
        label='杨炜晨 · 掌上试飞'
      }else if(above('.honorWrap')){
        location='03 / 荣誉'
        const near=nearest('.awards:not([hidden]) .award',center)
        const rack=$('.rack [aria-current=true]')
        if(near){
          link=near
          label=near.querySelector('.stats b')?.textContent
        }else if(!$('.shelf').hidden&&rack){
          link=$('.look')
          label=$('.captionText h3').textContent
        }
        label||='荣誉展架'
      }else if(above('#works')){
        location='02 / 作品'
        const tile=nearest('.tile',center)
        link=tile?.querySelector('.open-card')
        label=tile?.querySelector('.meta b').textContent||'作品图册'
      }else if(!$('#screening').hidden&&above('#screening')){
        location='02 / 放映台'
        label=$('#heroTitle').textContent
        link=$('#details')
      }else{
        location='01 / AI 实践'
        link=$('#caseDetail')
        label=link?.dataset.title||'AI 应用案例'
      }
    }
    text(mark,mode==='leg'?'0'+(2-station)+' / 航线':returning()?'W–01':location)
    title.disabled=!link
    title.title=link?'查看'+label:label
    text(title,label)
    const target=link?.matches('.look')?$('.rack button[aria-current=true]'):
      link?.querySelector('.visual,.certificate')
    if(target!==focusTarget){
      focusTarget=target
      finder.hidden=!target
      if(target&&!simple()){
        finder.animate([{scale:'1.1',opacity:0},{scale:'1',opacity:1}],{duration:310,easing:'ease-out'})
        if(manual()&&elapsed>1&&plan.speed<.45)signal('detent',.64)
      }
    }
  }
  let focusTarget
  function focusMark(){
    if(!focusTarget?.isConnected||(!manual()&&mode!=='orbit')){
      finder.hidden=true
      return
    }
    const r=focusTarget.getBoundingClientRect()
    finder.hidden=r.top<60||r.bottom>height-76
    if(finder.hidden)return
    const padding=5
    finder.style.left=(r.left-padding)+'px'
    finder.style.top=(r.top-padding)+'px'
    finder.style.width=(r.width+2*padding)+'px'
    finder.style.height=(r.height+2*padding)+'px'
  }
  function nearest(selector,center){
    let closest=null,distance=Infinity
    for(const item of document.querySelectorAll(selector)){
      const b=item.getBoundingClientRect()
      if(!b.width||b.bottom<64||b.top>height-85)continue
      const score=hypot(Math.max(0,Math.abs(pose.x-(b.x+b.width*.5))-b.width*.38),
        Math.max(0,Math.abs(center-(b.y+b.height*.5))-b.height*.35))
      if(score<distance){distance=score;closest=item}
    }
    return closest
  }
  function steer(dt){
    const key=(a,b)=>Number(pressed.has(a)||pressed.has(b))
    const x=dial.x+key('KeyD','ArrowRight')-key('KeyA','ArrowLeft')
    const y=dial.y+key('KeyS','ArrowDown')-key('KeyW','ArrowUp')
    const l=Math.max(1,hypot(x,y))
    const boost=pressed.has('ShiftLeft')||pressed.has('ShiftRight')?1.65:1
    const response=simple()?90:x||y?10:14
    vx=smooth(vx,x/l*boost,response,dt)
    vy=smooth(vy,y/l*boost,response,dt)
    if(!x&&abs(vx)<.008)vx=0
    if(!y&&abs(vy)<.008)vy=0
    if(dial.id===null)knob.style.transform='translate('+vx*51/boost+'%,'+vy*51/boost+'%)'
    const delta=dt*clamp(height*.87,380,980)*vy
    pose.x=clamp(pose.x+dt*clamp(width*.64,320,1010)*vx,left,right)
    // Advance the camera as the pilot reaches the upper or lower third.
    const towards=(vy<0?floor-pose.y:pose.y-top)/Math.max(1,floor-top)
    const track=ease(clamp((towards-.47)/.43))
    if(delta&&track>.001){
      const before=scrollY
      scroll(before+delta*track*1.6)
      pose.y+=delta-(scrollY-before)/1.6
    }else pose.y+=delta
    pose.y=clamp(pose.y,top,floor)
  }
  function stationPoint(n){
    const compact=width<=750
    const x=[compact?.88:.84,compact?.83:.71,compact?.085:.50,compact?.17:.095][n]
    let y=mix(top,floor,[.075,.08,compact?.035:.4,.065][n])
    // Park beside titles, above the certificate caption or the first row.
    if(n<2){
      const heading=$(n===0?'#honors h2':'#works h2').getBoundingClientRect()
      if(compact)y=heading.top+heading.height*.38+scrollY-waypoint(n)
      else if(n===0&&!$('.shelf').hidden){
        const caption=$('.captionText').getBoundingClientRect()
        y=caption.top+scrollY-waypoint(0)-span*.39
      }else if(n===1){
        const card=$('#gallery .tile')
        if(card)y=card.getBoundingClientRect().top+scrollY-waypoint(n)-span*.32
      }
    }
    return {x:mix(left,right,x),y:clamp(y,top,floor)}
  }
  function navigate(dt,anchor){
    const quiet=simple()
    age+=dt;elapsed+=dt;check-=dt
    if(elapsed>4.1&&!hint.classList.contains('faded'))hint.classList.add('faded')
    if(mode==='launch'){
      if(age<.6&&!quiet)return 0
      const t=ease(clamp(quiet?1:(age-.6)/1.2))
      const end=stationPoint(3)
      pose.x=mix(anchor.x,end.x,t)
      pose.y=mix(anchor.y,end.y,t)-sin(t*PI)*Math.min(height*.12,88)
      coast=t
      if(t>=1){if(quiet)enterFree();else leg(0)}
      return t
    }
    if(mode==='leg'||mode==='return'){
      const u=clamp(age/hold.seconds),v=quiet?1:ease(u)
      const end=stationPoint(station)
      const bank=quiet?0:sin(u*PI)
      const destiny=returning()?berth():waypoint(station)
      scroll(mix(hold.scroll,destiny,v))
      const arc=[-.27,-.4,.19,-.15][station]
      pose.x=clamp(mix(hold.x,end.x,v)+bank*width*arc,left,right)
      pose.y=clamp(mix(hold.y,end.y,v)+bank*(returning()?.24:.22)*height,top,floor)
      if(u===1){
        if(returning()){
          modeTo('catch')
          hold={x:pose.x,y:pose.y}
        }else{
          modeTo('orbit')
          signal(['award','film','complete'][station],.42+.18*station)
          plan.cheer=1
          if(station===1)crew()?.hint()
          trail.arrive()
        }
      }
    }else if(mode==='orbit'){
      const home=stationPoint(station)
      pose.x=home.x+(quiet?0:sin(age*1.28)*Math.min(23,width*.031))
      pose.y=home.y+(quiet?0:sin(age*2.21)*9)
      if(age>3.55){
        if(station<2)leg(station+1)
        else enterFree()
      }
    }else if(manual()){
      steer(dt)
    }else if(mode==='catch'){
      scroll(berth())
      const t=ease(clamp(quiet?1:age/1.17))
      pose.x=mix(hold.x,anchor.x,t)
      pose.y=mix(hold.y,anchor.y,t)-sin(t*PI)*Math.min(height*.09,76)
      return 1-t
    }
    // An early takeover still lifts the aircraft out of the palm before steering.
    coast=quiet?1:clamp(coast+dt*2.1)
    return coast
  }
  function advance(dt,f){
    if(!busy()||plan.suspended)return
    dt=Math.max(.001,dt)
    measure()
    const r=hand.getBoundingClientRect()
    const anchor=air?.palm()||{x:r.left+.3*r.width,y:r.top+.6*r.height}
    const oldX=pose.x,oldY=pose.y
    if(mode==='launch'&&age<.6){
      pose.x=anchor.x;pose.y=anchor.y
    }
    const k=navigate(dt,anchor)
    if(mode==='catch'&&k<=0){stop();return}
    const quiet=simple()
    plan.mix=pose.mix=k
    const dx=clamp((pose.x-oldX)/dt/width,-1,1)
    const dy=clamp((pose.y-oldY+scrollY-prevY)/dt/height,-1.7,1.7)
    prevY=scrollY
    const effort=clamp(hypot(dx*1.6,dy*.65))
    plan.speed=smooth(plan.speed,effort,6,dt)
    const camEase=quiet?1:1-Math.exp(-dt*5)
    depth=mix(depth,Number(high),camEase)
    const sweep=mode==='leg'||mode==='return'?sin(PI*age/hold.seconds):0
    const near=quiet?0:clamp((1-depth)*(.48*sweep+.85*(mode==='launch'||mode==='catch'?sin(k*PI):0)))
    const old=plan.near
    plan.near=mix(old,near,camEase)
    plan.doppler=smooth(plan.doppler,clamp((plan.near-old)/dt,-1,1),6,dt)
    plan.pan=clamp(pose.x/width*2-1,-1,1)
    plan.skyY=clamp(.93-pose.y/height,-.22,.7)
    plan.cheer=Math.max(0,plan.cheer-dt*1.13)
    plan.duck*=Math.exp(-dt*3.1)
    const aimX=(pose.x-(r.left+.7*r.width))/(r.width*.41||1)
    const aimY=(r.top+.36*r.height-pose.y)/(r.height*.43||1)
    plan.lookX=clamp(aimX,-1,1);plan.lookY=clamp(aimY,-1,1)
    const idle=quiet?0:sin(elapsed*1.22)
    const gaze=quiet?0:clamp(dx*1.5-plan.pan*.68+.12*idle,-1.32,1.32)
    pose.yaw=mix(pose.yaw,gaze*(1-depth*.76)+depth*2.88,camEase)
    pose.pitch=mix(pose.pitch,.31+depth*.84+(quiet?0:dy*.112+.027*idle),camEase)
    pose.roll=mix(pose.roll,quiet?0:-dx*.39+.033*idle,camEase)
    pose.span=span*(.9+.53*plan.near-.11*depth)
    const x=mix(anchor.x,pose.x,mode==='launch'||mode==='catch'?1:k)
    const y=mix(anchor.y,pose.y,mode==='launch'||mode==='catch'?1:k)+(quiet?0:3*sin(elapsed*3.05)*k)
    if(k>0){
      body.style.transform='translate3d('+x+'px,'+y+'px,0)'
      if(air)air.draw(pose,f,anchor)
      else $('#airPlan').style.transform='translate(-50%,-50%) rotate('+pose.yaw+'rad)'
      body.style.visibility='visible'
      shadow.style.transform='translateY('+(pose.span*(.32+.25*depth)+12)+'px) scale('+pose.span/171+')'
      shadow.style.opacity=k*(.9-.6*plan.near)
      if(!quiet)trail.paint(x,y,dt,scrollY,k,pose.span)
    }
    if(check<=0){check=.125;inspect()}
    focusMark()
    meter.style.transform='scaleX('+(1-scrollY/(limit()||1))+')'
  }
  function move(e){
    if(dial.id!==e.pointerId)return
    const b=stick.getBoundingClientRect(),range=.31*b.width
    const x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2
    const d=Math.max(.01,hypot(x,y)),force=clamp((d/range-.08)/.92)
    dial.x=x/d*force;dial.y=y/d*force
    knob.style.transform='translate('+range*dial.x+'px,'+range*dial.y+'px)'
  }
  stick.onpointerdown=e=>{
    if(!ready||returning()||dial.id!==null||e.button!==0)return
    enterFree()
    dial.id=e.pointerId
    stick.setPointerCapture(e.pointerId)
    stick.classList.add('active')
    move(e)
  }
  stick.onpointermove=move
  stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=e=>{
    if(dial.id===e.pointerId)resetStick()
  }
  window.addEventListener('keydown',e=>{
    if(!busy()||plan.suspended||e.metaKey||e.ctrlKey||e.altKey||e.isComposing||
      e.target.closest('input,textarea,select,[contenteditable=true],dialog,#soundPanel'))return
    const k=e.code
    if(k==='Space'&&e.target.closest('button,a,summary'))return
    if(k==='Escape'&&$('#soundPanel').getClientRects().length)return
    if(steering.includes(k)){
      if(!ready||returning())return
      enterFree();pressed.add(k)
    }else if(k==='ShiftLeft'||k==='ShiftRight'){pressed.add(k);return}
    else if(['Space','Escape','KeyR','KeyC'].includes(k)){
      if(!e.repeat){
        if(k==='Escape')stop(true)
        if(k==='Space')togglePilot()
        if(k==='KeyR')returnHome()
        if(k==='KeyC')camera()
      }
    }else return
    e.preventDefault()
    e.stopImmediatePropagation()
  },true)
  window.addEventListener('keyup',e=>pressed.delete(e.code))
  window.addEventListener('blur',release)
  document.addEventListener('visibilitychange',release)
  function userScroll(e){
    if(!busy()||plan.suspended||e.target.closest?.('#sky,#soundPanel,dialog'))return
    if(mode==='approach')stop(true)
    else if(!returning())enterFree()
  }
  window.addEventListener('wheel',userScroll,{passive:true})
  document.addEventListener('touchmove',userScroll,{passive:true})
  document.addEventListener('pointerdown',e=>{
    if(!busy()||plan.suspended||e.target.closest('#sky,#header,#flyAway,#soundPanel,dialog'))return
    if(e.target.closest('#replay'))stop(true)
    else if(e.target.closest('button,a,input,summary,select'))enterFree()
  },true)
  for(const a of document.querySelectorAll('header nav a,.brand')){
    a.addEventListener('click',e=>{
      if(!busy()||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
      e.preventDefault()
      if(!ready||returning())return
      if(a.hash==='#ai'){stop(true);$('#ai').scrollIntoView({behavior:'instant'});return}
      leg(['#honors','#works','#top','#about'].indexOf(a.hash))
    })
  }
  title.onclick=()=>{
    if(!link?.isConnected)return
    enterFree()
    link.click()
  }
  away.onclick=()=>start(away)
  auto.onclick=()=>{togglePilot();stick.focus({preventScroll:true})}
  cam.onclick=()=>{camera();stick.focus({preventScroll:true})}
  back.onclick=returnHome
  exit.onclick=()=>stop(true)
  return {cancel(){stop(true)}}
}

// Two tapered ink traces linger in page space, fading within half a second.
// The rings mark a waypoint only once, on arrival.
function pen(canvas){
  const c=canvas.getContext('2d')
  let w,h,path=[],pulse=1
  function clear(){
    path.length=0
    pulse=1
    c?.clearRect(0,0,w||0,h||0)
  }
  function resize(width,height){
    w=width;h=height
    const scale=Math.min(devicePixelRatio||1,1.35,1550/Math.max(w,h))
    canvas.width=w*scale;canvas.height=h*scale
    c?.setTransform(scale,0,0,scale,0,0)
    clear()
  }
  function paint(x,y,dt,scroll,alpha,span){
    if(!c)return
    if(!path.length&&pulse>=1){path.push({x,y,scroll,t:0});return}
    for(const a of path)a.t+=dt
    c.clearRect(0,0,w,h)
    while(path[0]?.t>.53)path.shift()
    const last=path.at(-1)
    if(!last||hypot(x-last.x,y-last.y+(scroll-last.scroll)*.33)>3)path.push({x,y,scroll,t:0})
    c.lineCap='round'
    for(const sign of [-1,1]){
      c.strokeStyle=sign>0?'#ed5b27':'#fff6cf'
      let prev
      for(const p of path){
        const f=clamp(1-p.t/.53)
        const px=p.x+sign*(f*.15+.05)*span,py=p.y+(p.scroll-scroll)*.33
        if(prev){
          c.globalAlpha=f*.75*alpha
          c.lineWidth=.45+2*f
          c.beginPath();c.moveTo(prev.x,prev.y);c.lineTo(px,py);c.stroke()
        }
        prev={x:px,y:py}
      }
    }
    if(pulse<1){
      pulse+=dt*1.37
      c.globalAlpha=clamp(1-pulse)*alpha
      c.lineWidth=1.6
      for(let i=0;i<2;i++){
        c.strokeStyle=i?'#ffefe0':'#ed5b27'
        c.beginPath()
        const r=span*(.34+pulse*.54+i*.05)
        c.ellipse(x,y,r,r*.55,0,0,2*PI);c.stroke()
      }
    }
    c.globalAlpha=1
  }
  return {resize,paint,clear,arrive:()=>{pulse=0}}
}
