import { projects as original } from './projects.js'
import { extra } from './extra.js'
import { honors } from './honors.js'
const projects=[...original,...extra]
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const num=n=>String(n).padStart(2,'0')
const cover=(i,j=0)=>'./works/'+i+'-'+j+'.webp'
const pref=matchMedia('(prefers-reduced-motion: reduce)')
const light=!!(navigator.connection?.saveData || navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=2)
const motionKey='weichen-in-focus.motion.'+location.pathname
let requestedMotion=new URLSearchParams(location.search).get('motion')
try {
  if(requestedMotion==='auto')localStorage.removeItem(motionKey)
  else if(['full','reduced'].includes(requestedMotion))localStorage.setItem(motionKey,requestedMotion)
  else requestedMotion=localStorage.getItem(motionKey)
}catch{/* Session only when storage is disabled. */}
function setMotion(next){
  const url=new URL(location.href)
  url.searchParams.set('motion',next)
  url.hash=''
  location.replace(url)
}
const toggle=document.createElement('button')
toggle.id='motionToggle'
toggle.textContent=requestedMotion==='full'?'动效跟随系统':'开启完整动效'
toggle.onclick=()=>setMotion(requestedMotion==='full'?'auto':'full')
$('#replay').after(toggle)
let simple=requestedMotion==='full'?false:requestedMotion==='reduced'||pref.matches||light
document.documentElement.classList.toggle('full',requestedMotion==='full')
document.documentElement.classList.toggle('simple',simple)
let current=0, audioOn=false, keys
function feedback(){
  if(!audioOn)return
  if(!keys)keys=new Audio('./art/keys.wav')
  keys.currentTime=0
  keys.volume=.34
  keys.play().catch(()=>{})
}
$('#audio').onclick=e=>{
  audioOn=!audioOn
  e.currentTarget.setAttribute('aria-pressed',audioOn)
  e.currentTarget.title=(audioOn?'关闭':'开启')+'交互音效'
  e.currentTarget.setAttribute('aria-label',e.currentTarget.title)
  if(!audioOn)keys?.pause()
  else feedback()
}
function animate(el,frames,duration=600,delay=0){
  if(!simple||playing)return el.animate(frames,{duration,delay,easing:'cubic-bezier(.22, .72, .16, 1)',fill:'backwards'})
}
const startFull=document.createElement('button')
startFull.className='startFull'
startFull.textContent='完整动效 ↗'
startFull.onclick=()=>setMotion('full')
$('.pitch .eyebrow').append(startFull)
const opening=$('#opening'),stage=$('.stage'), instrument=$('.instrument')
let playing=false, sequence=[]
function finish(){
  if(!playing)return
  playing=false
  opening.hidden=true
  for(const a of sequence)a.cancel()
  sequence=[]
  stage.inert=false
  $('#header').inert=false
}
function play(requested=false){
  finish()
  if(simple&&!requested)return
  stage.inert=true
  $('#header').inert=true
  playing=true
  opening.hidden=false
  const lens=$('.lens')
  const mobile=innerWidth<751
  const y=mobile?-innerHeight*.17:-innerHeight*.05
  const dx=lens.clientWidth*.228
  const move=(x,dy,k,ang)=>'translate('+x+'px,'+dy+'px) rotate('+ang+'deg) scale('+k+')'
  sequence.push(lens.animate([
    {transform:move(dx*.18,y*.82,.82,-9),offset:0},
    {transform:move(0,y,1,0),offset:.36},
    {transform:move(-dx*.7,y*.9,1.8,1),offset:.68},
    {transform:move(-dx,y,mobile?12:6,0)}
  ],{duration:1740,easing:'cubic-bezier(.35,.12,.52,1)',fill:'both'}))
  sequence.push(animate(instrument,[{transform:'scale(.48) rotate(-19deg)'},{transform:'none'}],1550))
  for(let [i,cap] of $$('.cap').entries()){
    sequence.push(animate(cap,[{transform:'translateY(-90px) rotate(-35deg) scale(.4)',opacity:0},{transform:'none',opacity:1}],590,870+i*80))
  }
  sequence.push(animate($('.pitch'),[{transform:'translateY(26px)',opacity:0},{opacity:1}],450,1160))
  sequence.push(animate($('.hostFace'),[{translate:'0 42%',opacity:0},{translate:'0 -5%',opacity:1,offset:.76},{translate:'0 0',opacity:1}],620,930))
  sequence.push(animate($('.thumbnails'),[{translate:'0 40px',opacity:0},{translate:'0 0',opacity:1}],480,1260))
  const exit=opening.animate([{opacity:1},{opacity:0}],{duration:240,delay:1500,fill:'forwards'})
  sequence.push(exit)
  exit.onfinish=finish
}
$('#skip').onclick=finish
for(const event of ['wheel','touchmove','pointerdown'])window.addEventListener(event,e=>{if(playing && !e.target.closest('#skip'))finish()},{passive:true})
$('#replay').onclick=()=>{change(0);window.scrollTo({top:0,behavior:'instant'});play(true)}
if(!location.hash && !simple && !scrollY && performance.getEntriesByType('navigation')[0]?.type!=='back_forward')play()
const keyboard=$('.keyArt')
for(const item of $$('.cap,.keyArt,.thumb,.circle')){
  if(item.getAttribute('aria-label'))item.title=item.getAttribute('aria-label')
}
keyboard.onclick=()=>{
  feedback()
  const flat=keyboard.getAttribute('aria-pressed')!=='true'
  keyboard.setAttribute('aria-pressed',flat)
  keyboard.title=flat?'回到倾斜视角':'切换至俯视角度'
}
$('.spark').onclick=()=>{
  if(simple){keyboard.click();return}
  feedback()
  for(const [i,el] of $$('.cap').entries()){
    animate(el,[{transform:'translateY(0)'},{transform:'translateY(-41%) rotate(29deg)',offset:.32},{transform:'translateY(9%) rotate(-8deg)',offset:.72},{transform:'none'}],740,i*90)
  }
  const burst=document.createElement('div')
  burst.className='burst'
  instrument.append(burst)
  for(let k=0;k<11;k++){
    const part=document.createElement('i'),phase=k*Math.PI*2/11
    burst.append(part)
    const dist=(k%3+3)*17
    animate(part,[{opacity:0,transform:'translate(0,0)'},{opacity:1,offset:.18},{opacity:0,transform:'translate('+Math.cos(phase)*dist+'px,'+Math.sin(phase)*dist+'px) rotate(180deg)'}],540)
  }
  setTimeout(()=>burst.remove(),610)
  animate(keyboard,[{scale:'1'},{scale:'.955',offset:.18},{scale:'1.02',offset:.58},{scale:'1'}],660)
}
$('.command').onclick=()=>openProject(0)
$('.shift').onclick=()=>change(current+1)
// Each frame has its own short caption and lighting.
const features=[
 [0,'键帽落下，指腹知道它弹了回来。','隔着一层屏幕，怎么把这点手感还给你？','#ffb882'],
 [1,'同一块光伏板，云飘过来的那几秒，','曲线会往哪儿走？我给太阳装了个旋钮。','#84d7bb'],
 [2,'我把一条上学的路卷进了鼠标滚轮。','往回拨一点，还能赶上小青蛙那声招呼。','#9dcff6'],
 [3,'雪落下来只要一瞬。','借我 54 秒，陪一颗冰晶长出六条枝臂。','#79cfe5'],
 [9,'剪纸最让人屏息的一步，是把它展开。','落下这一剪，会开出几瓣花？','#ec937d'],
 [12,'把一座小院交给两台相机。','一台悬在空中，另一台跟着脚步走。','#c3c380']
]
const thumbs=$('.thumbnails'), art=$('.otherArt'),featured=features.map(([id])=>projects[id])
const title=$('#heroTitle')
const ribbon=$('.trail g')
ribbon.innerHTML=Array.from({length:18},(_,i)=>'<path d="M -90 '+(361+5*i)+' C 40 '+(380-6*i)+' 149 '+(103+11*i)+' 330 '+(245+i*4)+' S 637 '+(510-i*11)+' 810 '+(95+i*8)+'"/>').join('')
thumbs.innerHTML=featured.map((p,i)=>'<button class="thumb" aria-label="切换到'+p.title+'" aria-current="'+(i===0)+'"><img alt="" src="'+(i?cover(p.id):'./art/board.webp')+'"><span>'+num(i+1)+'</span><b>'+p.title+'</b></button>').join('')
function letterpress(str) {
  title.replaceChildren()
  for(const [i,ch] of [...str].entries()){
    const tag=document.createElement(i<2?'em':'span')
    tag.textContent=ch
    title.appendChild(tag)
    animate(tag,[{opacity:.1,transform:'translate3d(0,35%,0) rotate(9deg)'},{opacity:1,transform:'none'}],460,i*47)
  }
}
function change(index) {
  finish()
  const dir=index<current?-1:1
  current=(index+featured.length)%featured.length
  feedback()
  const p=featured[current]
  letterpress(p.title)
  $('#top').style.setProperty('--glow',features[current][3])
  $('#plate').textContent=num(current+1)+' / '+num(featured.length)
  $('#kind').textContent=p.kind
  $('#intro').innerHTML=features[current].slice(1,3).join('<br>')
  $('#original').href=p.url
  $('.counter strong').textContent=num(current+1)
  $('.counter b').style.width=(current+1)*100/featured.length+'%'
  $$('.thumb').forEach((b,i)=>{
    b.setAttribute('aria-current',current===i)
    if(current===i && thumbs.scrollWidth>thumbs.clientWidth)
      thumbs.scrollTo({left:b.offsetLeft-(thumbs.clientWidth-b.offsetWidth)*.5,behavior:simple?'instant':'smooth'})
  })
  instrument.hidden=!!current
  keyboard.setAttribute('aria-pressed','false')
  keyboard.title='切换至俯视角度'
  art.hidden=!current
  if(current)art.innerHTML='<img src="'+cover(p.id)+'" alt="查看'+p.title+'详情">'
  animate($('#intro'),[{opacity:.1,translate:'0 16px'},{opacity:1,translate:'0'}],450,110)
  animate(current?art:instrument,[{opacity:0,scale:'.77',translate:dir*12+'% 6%',rotate:(dir*11)+'deg'},{opacity:1,scale:'1',translate:'0 0',rotate:'0deg'}],600)
  animate(ribbon,[{opacity:0,translate:dir*22+'% 0'},{opacity:1,translate:'0'}],750)
}


$$('.thumb').forEach((e,i)=>e.onclick=()=>change(i))
$('.controls .next').onclick=()=>change(current+1)
$('.controls .prev').onclick=()=>change(current-1)
$('#details').onclick=art.onclick=()=>openProject(featured[current].id)
const exhibit=$('.exhibit')
let x0=null
exhibit.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')x0=[e.clientX,e.clientY]})
exhibit.addEventListener('pointerup',e=>{
  if(!x0)return
  const dx=e.clientX-x0[0], dy=e.clientY-x0[1]
  x0=null
  if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.5){
    exhibit.addEventListener('click',ev=>{if(ev.detail){ev.stopImmediatePropagation();ev.preventDefault()}},{capture:true,once:true,signal:AbortSignal.timeout(280)})
    change(current+Math.sign(-dx))
  }
})
exhibit.addEventListener('pointercancel',()=>x0=null)
stage.addEventListener('pointermove',e=>{
  if(simple||current||e.pointerType!=='mouse')return
  instrument.style.setProperty('--x',e.clientX/innerWidth*2-1)
  instrument.style.setProperty('--y',e.clientY/innerHeight*2-1)
})
stage.onpointerleave=()=>{instrument.style.removeProperty('--x');instrument.style.removeProperty('--y')}

function filters(root,values,select){
  const all=['全部',...new Set(values)]
  root.innerHTML=all.map((v,i)=>'<button aria-pressed="'+!i+'">'+v+'</button>').join('')
  Array.from(root.children).forEach((button,i)=>button.onclick=()=>{
    for(const item of root.children)item.setAttribute('aria-pressed',item===button)
    select(i===0?'':all[i])
  })
}
const palette=['#e4e2db','#d7e4df','#e4eefc','#162530','#e3e9de','#ebeff6','#e1e1ce','#202f39','#141321','#f1e0d1','#f0e5db','#15213d','#d7e3dc','#e3eded','#dee9ef','#e7e7e3','#e2e8f3','#eaf1da','#e0e9ec','#24252d','#f2e6db','#bfd6e2','#c1d3d3','#d1e1cf']
const chapters={
 '交互艺术':[0,8,9,12],
 '电气与硬件':[1,5,13],
 '动画影像':[2,3,22],
 '数据与工具':[4,14,15,16],
 '游戏与棋艺':[6,11,21],
 '科普与教学':[7,10,19,20],
 '生活与实践':[17,18,23]
}
const categories=Object.keys(chapters)
const search=$('#searchbox'), galleryBox=$('#gallery')
let category=''
const workFilters=$('#workFilters')
// Technical nicknames should be searchable even when the exhibit label is poetic.
const keywords=[
  '键盘 3D three.js 动画 音效', '电路 仿真 光伏 MPPT 新能源 3D', '角色 3D 滚动动画 青蛙', '视频 雪花 对称 物理',
  '储能 能源 光伏 电价', '嵌入式 stm32 麦克风 灯光 音乐', '围棋 AI 棋谱', '算法 计算机 实验 漫画',
  '3D 着色器 粒子 音效 星空', '剪纸 工坊 数学 几何 团队', '心理 互动 漫画 视频', '塔防 电气 配电 电网',
  '三维 3D Blender Godot', '硬件 巡检 嵌入式 stm32', '城市 地图 数据分析 3D', '提示词 Windows AI',
  '系统工具 内存 磁盘空间', '猫咪 地图 宠物 游戏', '无人机 教学 技术销售', '视觉设计 术语 动画',
  '控制原理 电气 闭环 反馈', '无人机 低空 飞行 模拟 Godot', '科普 3D 机械 动画', '文旅 旅行 地图'
]
const corpus=projects.map(p=>[keywords[p.id],p.title,p.en,p.slug,p.kind,p.brief,p.role,p.result,p.story,...p.slides,categories.find(c=>chapters[c].includes(p.id))].join(' ').toLowerCase())
function gallery(){
  const query=search.value.toLowerCase().trim().split(/\s+/)
  const items=projects.filter(p=>(!category||chapters[category].includes(p.id)) && query.every(q=>corpus[p.id].includes(q)))
  $('#count').textContent=num(items.length)
  $('#empty').hidden=!!items.length
  galleryBox.innerHTML=items.map(p=>'<button class="tile" data-id="'+p.id+'"><div class="visual" style="--tile:'+palette[p.id]+'"><img loading="lazy" decoding="async" src="'+cover(p.id)+'" alt="'+p.slides[0]+'"></div><div class="meta"><b>'+p.title+'</b>'+icon('out')+'</div><span class="tech"><i>'+num(p.id+1)+'</i>'+p.kind+'</span><p>'+p.brief+'</p></button>').join('')
  $$('.tile').forEach((el,i)=>{
    el.onclick=()=>openProject(+el.dataset.id,el)
    if(category||search.value)animate(el,[{opacity:.1,translate:'0 15px'},{opacity:1,translate:'0'}],380,Math.min(i,8)*35)
  })
  schedule()
}
filters(workFilters,categories,type=>{category=type;gallery()})
Array.from(workFilters.children).forEach((b,i)=>{
  const n=document.createElement('small')
  n.textContent=num(i?chapters[categories[i-1]].length:projects.length)
  b.append(n)
})
search.oninput=gallery
$('#empty button').onclick=()=>{search.value='';workFilters.firstElementChild.click();search.focus()}
for(const button of [$('#tiles'),$('#rows')])button.onclick=()=>{
  const rows=button.id==='rows'
  $('#tiles').setAttribute('aria-pressed',!rows)
  $('#rows').setAttribute('aria-pressed',rows)
  galleryBox.classList.toggle('asRows',rows)
  animate(galleryBox,[{opacity:.3,translate:'0 16px'},{opacity:1,translate:'0'}],350)
  schedule()
}
// Horizontal gestures on art never take over the vertical scroll.
// A mobile browser can drop a synthetic click just after a sideways pan.
// Only complete short, stationary taps on the controls alongside draggable areas.
let finger=null
document.addEventListener('touchstart',e=>{
  const control=e.target.closest('.controls button,.thumbnails button,.exhibit button,.rackTools button,.tools button,.inspect,.switcher button,.props button,.figureTools button,.guideText button,#endTour,#modal .close')
  const t=e.touches[0]
  finger=control&&e.touches.length===1?{control,x:t.clientX,y:t.clientY,time:e.timeStamp}:null
},{passive:true})
document.addEventListener('touchcancel',()=>{finger=null},{passive:true})
document.addEventListener('touchend',e=>{
  const start=finger
  finger=null
  if(!start||!e.cancelable||e.touches.length||e.timeStamp-start.time>580)return
  const t=e.changedTouches[0]
  if(Math.hypot(t.clientX-start.x,t.clientY-start.y)>8)return
  if(!start.control.contains(document.elementFromPoint(t.clientX,t.clientY)))return
  e.preventDefault()
  start.control.click()
},{passive:false})
function swipe(box,move,commit,guard=()=>true){
  let start,block=false
  box.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||!guard(e))return
    block=false
    start={x:e.clientX,y:e.clientY,id:e.pointerId}
  })
  box.addEventListener('pointermove',e=>{
    if(!start||start.id!==e.pointerId)return
    const dx=e.clientX-start.x,dy=e.clientY-start.y
    if(!block&&Math.abs(dy)>Math.abs(dx)+6){start=null;return}
    if(Math.abs(dx)>7&&!block){
      block=true
      box.setPointerCapture(e.pointerId)
    }
    if(block)move(dx)
  })
  function end(e){
    if(!start||start.id!==e.pointerId)return
    const d=start.x-e.clientX
    start=null
    if(block)commit(Math.abs(d)>32&&e.type==='pointerup'?Math.sign(d):0)
  }
  box.addEventListener('pointerup',end)
  box.addEventListener('pointercancel',end)
  box.addEventListener('click',e=>{
    if(block&&e.detail){e.preventDefault();e.stopImmediatePropagation();block=false}
  },true)
}
const highlights=[0,1,6,9]
const curated=[...highlights.map(i=>honors[i]),...honors.filter((_,i)=>!highlights.includes(i))]
let expanded=false,list=curated,awardType='',focusAward=0
const rack=$('.rack')
function arrange(delta=0){
  const n=list.length
  for(const [i,b] of Array.from(rack.children).entries()){
    let d=i-focusAward+delta
    d-=Math.round(d/n)*n
    const distance=Math.abs(d)
    b.style.setProperty('--slot',d)
    b.style.setProperty('--away',distance)
    b.style.zIndex=Math.round(30-distance*10)
    b.style.opacity=distance>2.35?'0':Math.max(.24,1-distance*.38)
    b.toggleAttribute('inert',distance>2.35)
    b.tabIndex=distance<.5?0:-1
    b.setAttribute('aria-current',distance<.5)
  }
}
function selectAward(i){
  focusAward=(i+list.length)%list.length
  const h=list[focusAward]
  arrange()
  const cap=$('.captionText')
  cap.innerHTML='<small>'+h.level+'　 /　'+h.date+'</small><h3>'+h.title.replace('第四届全国大学生大数据','第四届全国大学生<br>大数据')+'</h3><strong>'+h.award+'</strong><p>'+h.issuer+'</p>'
  $('.rackTools span').textContent=num(focusAward+1)+' / '+num(list.length)
  animate(cap,[{opacity:.2,translate:'0 12px'},{opacity:1,translate:'0'}],350)
}
function awards(type=awardType,showAll=false){
  if(type!==awardType)focusAward=0
  awardType=type
  expanded=showAll
  list=type?honors.filter(h=>h.category===type):curated
  rack.innerHTML=list.map(h=>'<button aria-label="'+h.title+'"><img loading="lazy" alt="'+h.award+'" src="'+h.thumb+'"></button>').join('')
  Array.from(rack.children).forEach((b,i)=>b.onclick=()=>i===focusAward?openAward(i):selectAward(i))
  selectAward(focusAward)
  const grid=$('.awards')
  grid.hidden=!expanded
  grid.innerHTML=expanded?list.map(h=>'<button class="award"><div class="certificate"><img alt="'+h.title+'展图" loading="lazy" src="'+h.thumb+'"></div><div class="stats"><b>'+h.level+'</b>'+h.date+'</div><strong>'+h.title+'</strong><p>'+h.award+'</p><small>'+h.issuer+'</small></button>').join(''):''
  $$('.award').forEach((b,i)=>b.onclick=()=>openAward(i))
  const more=$('#moreAwards')
  more.textContent=expanded?'收起档案 ↑':'平铺查看 '+list.length+' 份档案 ↓'
  more.setAttribute('aria-expanded',expanded)
  schedule()
}
$('.rackTools .prev').onclick=()=>selectAward(focusAward-1)
$('.rackTools .next').onclick=()=>selectAward(focusAward+1)
$('.look').onclick=()=>openAward(focusAward)
swipe(rack,dx=>{rack.classList.add('moving');arrange(Math.max(-1,Math.min(1,dx/(rack.offsetWidth*.37))))},dir=>{
  rack.classList.remove('moving');selectAward(focusAward+dir)
})
$('#moreAwards').onclick=()=>{
  awards(awardType,!expanded)
  const el=expanded?$('.awards'):$('#honors')
  el.scrollIntoView({block:'start',behavior:simple?'instant':'smooth'})
}
filters($('#awardFilters'),honors.map(h=>h.category),type=>awards(type))

const modal=$('#modal'),inside=$('.inside')
let before, step=null
function show(body,view,trigger){
  inside.innerHTML=body
  if(!modal.open){
    before={focus:trigger??document.activeElement,id:trigger?.dataset.id,y:scrollY}
    if(history.state?.view!==view)history.pushState({view},'', '#'+view)
    modal.showModal()
  }else history.replaceState({view},'','#'+view)
  inside.scrollTo({top:0,behavior:'instant'})
  modal.scrollTop=0
  if(before.focus?.matches('.tile,.award,.thumb,.toWork,.rack button') && !simple){
    const b=before.focus.getBoundingClientRect()
    const dx=(b.left+b.width/2-innerWidth/2)*.33
    const dy=(b.top+b.height/2-innerHeight/2)*.33
    animate(inside,[{opacity:.4,translate:dx+'px '+dy+'px',scale:'.84'},{opacity:1,translate:'0 0',scale:'1'}],320)
  }
}
function dismiss(){
  if(!modal.open)return
  if(history.state?.view)history.back()
  else restore()
}
function restore(){
  if(!modal.open)return
  inside.replaceChildren()
  modal.close()
  step=null
  const trigger=before.id!==undefined?document.querySelector('#gallery [data-id="'+before.id+'"]'):before.focus
  trigger?.focus({preventScroll:true})
  requestAnimationFrame(()=>{
    if(!modal.open && document.activeElement===document.body)trigger?.focus({preventScroll:true})
  })
  window.scrollTo({top:before.y,behavior:'instant'})
}
modal.oncancel=e=>{e.preventDefault();dismiss()}
$('.close').onclick=dismiss
modal.onclick=e=>{if(e.target===modal)dismiss()}
function openProject(i,trigger){
  const p=projects[i]
  const link=(text,url,css)=>'<a class="'+css+'" href="'+url+'" target="_blank" rel="noopener">'+text+icon('out')+'</a>'
  const items=p.video?['播放短片',...p.slides]:p.slides
  show(`<div class="caseStudy" style="--mat:${palette[i]}">
    <div class="mediaPanel">
      <div class="showcase"></div>
      <div class="switcher">${items.map(label=>'<button>'+label+'</button>').join('')}</div>
    </div>
    <div class="copy">
      <div class="caseHeading"><div class="eyebrow">${num(i+1)} / ${p.en.toUpperCase()}${p.id===9?' · 团队作品':' · AI 辅助创作'}</div>
      <h2 id="modalTitle">${p.title}</h2></div>
      <div class="story"><p>${p.story}</p><h3>我做了什么</h3><p>${p.role}</p><h3>现在能体验到什么</h3><p>${p.result}</p></div>
      <div class="actions">${link([13,21].includes(i)?'开发记录':[15,16].includes(i)?'体验样例':'访问原作',p.url,'primary')}${link('GitHub 源码',p.repo,'smallLink')}</div>
    </div></div>`,'work-'+p.slug,trigger)
  let selected=0
  function slide(j){
    selected=(j+items.length)%items.length
    const media=$('.showcase')
    media.classList.remove('large')
    media.parentElement.querySelector('.inspect')?.remove()
    media.scrollTo(0,0)
    const index=p.video?selected-1:selected
    media.innerHTML=index<0?'<video controls playsinline preload="none" poster="'+cover(i)+'" src="'+p.video+'"></video>':'<img alt="'+items[selected]+'" src="'+cover(i,index)+'">'
    if(index>=0){
      const zoom=document.createElement('button')
      zoom.className='inspect'
      zoom.textContent='放大 ＋'
      zoom.setAttribute('aria-pressed','false')
      media.after(zoom)
      enableZoom(media,zoom)
    }
    $$('.switcher button').forEach((b,k)=>b.setAttribute('aria-pressed',k===selected))
    animate(media.firstChild,[{opacity:.3},{opacity:1}],260)
  }
  $$('.switcher button').forEach((b,j)=>b.onclick=()=>{
    slide(j)
    if(p.video&&!j)$('video').play().catch(()=>{})
  })
  $('.switcher').hidden=items.length<2
  const box=$('.showcase')
  if(items.length>1)swipe(box,()=>{},dir=>{if(dir)slide(selected+dir)},e=>!box.classList.contains('large') && !e.target.closest('video,button'))
  step=d=>slide(selected+d)
  slide(0)
}
function enableZoom(box,button){
  const img=box.querySelector('img')
  img.draggable=false
  let drag=null,moved=false
  function zoom(e){
    if(moved && e.currentTarget===img){moved=false;return}
    const rect=img.getBoundingClientRect()
    const center=e.currentTarget===button
    const x=center ? .5 : (e.clientX-rect.left)/rect.width
    const y=center ? .42 : (e.clientY-rect.top)/rect.height
    const large=box.classList.toggle('large')
    button.textContent=large?'还原 －':'放大 ＋'
    button.setAttribute('aria-pressed',large)
    if(large){
      box.scrollLeft=x*img.offsetWidth-box.clientWidth/2
      box.scrollTop=y*img.offsetHeight-box.clientHeight/2
    }else box.scrollTo(0,0)
  }
  button.onclick=img.onclick=zoom
  img.onpointerdown=e=>{
    moved=false
    if(!box.classList.contains('large')||!e.isPrimary||e.button!==0)return
    drag={x:e.clientX,y:e.clientY,l:box.scrollLeft,t:box.scrollTop}
    img.setPointerCapture(e.pointerId)
  }
  img.onpointermove=e=>{
    if(!drag||!img.hasPointerCapture(e.pointerId))return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(Math.abs(dx)+Math.abs(dy)>4)moved=true
    if(moved){box.scrollLeft=drag.l-dx;box.scrollTop=drag.t-dy}
  }
  img.onpointerup=img.onpointercancel=()=>{drag=null}
}
function openAward(index){
  index=(index+list.length)%list.length
  const h=list[index]
  show('<div class="zoomview"><img alt="'+h.title+' · 已脱敏证书" src="'+h.image+'"></div><div class="tools"><button class="circle prev" aria-label="上一份证书">'+icon('right')+'</button><span>'+num(index+1)+' / '+num(list.length)+'</span><button class="circle next" aria-label="下一份证书">'+icon('right')+'</button><button class="zoom" aria-pressed="false">放大 ＋</button></div><div class="certificateCopy"><b>'+h.level+' · '+h.award+'</b><h2 id="modalTitle">'+h.title+'</h2><p>'+h.issuer+' · '+h.date+'</p></div>','record-'+(honors.indexOf(h)+1))
  step=d=>openAward(index+d)
  $('.tools .prev').onclick=()=>step(-1)
  $('.tools .next').onclick=()=>step(1)
  enableZoom($('.zoomview'),$('.zoom'))
  swipe($('.zoomview'),()=>{},d=>{if(d)step(d)},()=>!$('.zoomview').classList.contains('large'))
}
function goToView(){
  const hash=location.hash.slice(1)
  const project=projects.find(p=>'work-'+p.slug===hash)
  const record=/^record-[1-9][0-9]*$/.test(hash)?honors[Number(hash.slice(7))-1]:null
  document.getElementById('missing-link')?.remove()
  if(!record&&!project&&/^(work|record)-/.test(hash)){
    restore()
    const section=hash.startsWith('work-')?'#works':'#honors'
    history.replaceState(null,'',location.pathname+location.search+section)
    const note=document.createElement('div')
    note.id='missing-link'
    note.setAttribute('role','status')
    note.textContent='链接指向的内容已找不到，请从下方列表重新选择。 '
    const close=document.createElement('button')
    close.textContent='关闭提示'
    close.onclick=()=>note.remove()
    note.append(close)
    $(section).prepend(note)
    $(section).scrollIntoView({behavior:'instant'})
    return
  }
  if((project||record)&&!history.state?.view&&!modal.open){
    history.replaceState(null,'',location.pathname+location.search+(project?'#works':'#honors'))
    $(project?'#works':'#honors').scrollIntoView({behavior:'instant'})
  }
  if(project)openProject(project.id)
  else if(record){
    if(!list.includes(record))list=honors
    openAward(list.indexOf(record))
  }
  else if(modal.open)restore()
}
window.addEventListener('popstate',goToView)
window.addEventListener('keydown',e=>{
  if(playing){finish();if(e.key!=='Tab')e.preventDefault();return}
  if(e.target.matches('input,video,canvas') || e.altKey||e.metaKey||e.ctrlKey)return
  const delta=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
  if(!delta)return
  if(modal.open)step?.(delta)
  else if($('#tourRoom').open || e.target.closest('.figure'))pick(prop+delta)
  else if(e.target.closest('.shelf')){selectAward(focusAward+delta);if(e.target.closest('.rack'))rack.children[focusAward].focus({preventScroll:true})}
  else if(scrollY<stage.offsetHeight*.56)change(current+delta)
  else return
  e.preventDefault()
})

let ticking=false
function frame(){
  ticking=false
  const h=innerHeight,y=scrollY
  $('#header').classList.toggle('scrolled',y>32)
  $('#header').style.setProperty('--scroll',y/Math.max(1,document.documentElement.scrollHeight-h))
  const here=$('#about').getBoundingClientRect().top<h*.4||y+h>=document.documentElement.scrollHeight-5?2:$('#honors').getBoundingClientRect().top<h*.4?1:0
  $$('nav a').forEach((a,i)=>a.classList.toggle('on',i===here))
  stage.style.setProperty('--film',simple?0:Math.min(1,y/h))
  $('.shelf').style.setProperty('--rise',simple?0:Math.max(0,Math.min(1,($('.shelf').getBoundingClientRect().top/h-.18)*1.25)))
  exhibit.style.setProperty('--depth',simple?0:Math.min(1,y/h))
  for(const el of $$('.sectionHead,.certificate')){
    const v=el.getBoundingClientRect().top/h
    el.style.setProperty(el.classList.contains('sectionHead')?'--enter':'--rise',simple?0:Math.max(0,Math.min(1,(v-.6)*2.4)))
  }
  for(const visual of $$('.visual')){
    const pos=visual.parentElement.getBoundingClientRect()
    const amount=simple?0:Math.max(0,Math.min(1,(pos.top/h-.26)*1.5))
    visual.style.setProperty('--lift',amount)
    visual.parentElement.style.setProperty('--tilt',amount)
  }
}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
window.addEventListener('scroll',schedule,{passive:true})
window.addEventListener('resize',schedule)
awards()
gallery()
goToView()
const holder=$('#portrait'), figure=$('.figure'),tourRoom=$('#tourRoom')
const routes=[
 {prop:'key',name:'键帽',ids:[0,8,2],lines:['先从一声咔哒开始。把键盘翻过来，找找藏在键帽下的机关。','滚轮一路向前，到了最后一道门，请停一下，按住它。','想和这只青蛙多待一会儿？把滚轮往回拨。']},
 {prop:'spark',name:'灯泡',ids:[1,5,11],lines:['如果能伸手挪一片云，光伏板的读数会怎样变？','借一首歌，看看 144 颗灯珠怎样开成一朵向日葵。','海岛天黑了。只剩这么多电，你打算先送到哪儿？']},
 {prop:'snow',name:'雪晶',ids:[3,9,22],lines:['枝杈各长各的，雪花怎么还记得自己有六个角？','从雪花到窗花，试着用一次对折藏起一半图案。','镜头再往下，桌上是一条小小的分拣线。哪一段先堵车？']}
]
let character,loading,prop=0,stop=0,liveProp=false,origin
const props=$('.props')
props.innerHTML=routes.map(r=>'<button>'+r.name+'</button>').join('')
const guideText=$('.guideText')
guideText.setAttribute('aria-live','polite')
function pick(which,offset=0,showProp=true){
  prop=(which+routes.length)%routes.length
  stop=(offset+routes[prop].ids.length)%routes[prop].ids.length
  const r=routes[prop],id=r.ids[stop]
  liveProp=showProp
  figure.dataset.cue=r.prop
  if(character)character.cue(showProp?r.prop:'hello')
  Array.from(props.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===prop))
  guideText.innerHTML='<p>'+r.lines[stop]+'</p><div><button class="toWork">看《'+projects[id].title+'》'+icon('out')+'</button><button class="nextStop">下一站　'+(stop+1)+'/3 '+icon('right')+'</button></div>'
  $('.toWork').onclick=()=>openProject(id)
  $('.nextStop').onclick=()=>pick(prop,stop+1)
  animate(guideText,[{opacity:.2,translate:'0 12px'},{opacity:1,translate:'0'}],320)
}
Array.from(props.children).forEach((b,i)=>b.onclick=()=>pick(i))
function activate(){pick(liveProp?prop+1:prop)}
async function mount(){
  if(character||loading)return
  loading=true
  try{
    const {createPortrait}=await import('./portrait.js')
    character=createPortrait(holder,{reduced:simple,full:requestedMotion==='full',onActivate:activate})
    $('#leftTurn').onclick=()=>character.rotate(-Math.PI/4)
    $('#rightTurn').onclick=()=>character.rotate(Math.PI/4)
    $('#reset').onclick=()=>{character.reset();liveProp=false}
    character.cue(liveProp?routes[prop].prop:'hello')
  }catch(error){
    console.warn('3D 初始化失败，使用静态渲染。',error)
    holder.innerHTML='<img src="./art/portrait.webp" alt="杨炜晨三维形象正面渲染">'
    $('.figureTools').textContent='静态肖像 · 仍可选道具逛展'
  }finally{loading=false}
}
function tour(){
  finish()
  origin={y:scrollY,focus:document.activeElement}
  $('#homeBase').style.minHeight=figure.offsetHeight+'px'
  $('#dock').append(figure)
  tourRoom.showModal()
  tourRoom.scrollTop=0
  $('#endTour').focus({preventScroll:true})
  let i=routes.findIndex(r=>r.ids.includes(featured[current].id))
  if(i<0)i=0
  pick(i,Math.max(0,routes[i].ids.indexOf(featured[current].id)))
  mount()
}
$('#endTour').onclick=()=>tourRoom.close()
tourRoom.onclick=e=>{if(e.target===tourRoom)tourRoom.close()}
tourRoom.onclose=()=>{
  $('#homeBase').append(figure)
  $('#homeBase').style.minHeight=''
  origin.focus?.focus({preventScroll:true})
  window.scrollTo({top:origin.y,behavior:'instant'})
}
$('#tour').onclick=$('.hostFace').onclick=tour
pick(0,0,false)
const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){observer.disconnect();mount()}
},{rootMargin:'480px'})
observer.observe(holder)
pref.addEventListener('change',()=>{
  if(['full','reduced'].includes(requestedMotion))return
  simple=pref.matches||light
  document.documentElement.classList.toggle('simple',simple)
  if(simple)finish()
  if(character){character.dispose();character=null;mount()}
  frame()
})

