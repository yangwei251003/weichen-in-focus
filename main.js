import { projects as original } from './projects.js'
import { extra } from './extra.js'
import { honors } from './honors.js'
import './experiments.css'
import { catalog } from './catalog.js'
import { scenes, subjects } from './scenes.js'
import { play as tone, enable, hush } from './foley.js'
import { jacket } from './print.js'
const projects=[...original,...extra,...catalog].map((p,id)=>{
  const [subject,prop,action,reaction,sound]=scenes[p.slug]
  return {...p,id,subject,prop,action,reaction,sound,art:p.art??p.slides.length,
    title:p.slug==='liberty-go-dojo'?'弈间 · 围棋':p.title,
    state:p.state||([13,21].includes(id)?'开发记录':[15,16].includes(id)?'体验样例':'访问原作')}
})
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const indexOfSlug=new Map(projects.map(p=>[p.slug,p]))
const number=x=>String(x).padStart(3,'0')
const shelfKey='wy-folio-v3:'+location.pathname
function stored(name,defaultValue){
  try{return JSON.parse(localStorage.getItem(shelfKey+name))??defaultValue}catch{return defaultValue}
}
function remember(name,value){try{localStorage.setItem(shelfKey+name,JSON.stringify(value))}catch{}}
let recent=indexOfSlug.get(stored('last',''))||projects[0]
const poster=p=>p.art?'./works/'+p.id+'-0.webp':jacket(p)
const pool=subjects.map(s=>projects.filter(p=>p.subject===s))
const sequenceList=[]
// Cycle through fields instead of pinning six entries to the front of the reel.
const cycle=[2,1,0,4,5,7,3,9,6,8,10,11]
const rounds=Math.max(...pool.map(group=>group.length))
for(let round=0;round<rounds;round++)for(const i of cycle){
  if(pool[i].length)sequenceList.push(pool[i].shift())
}
const order=new Map(sequenceList.map((p,i)=>[p.slug,i]))
const edition=p=>number(order.get(p.slug)+1)
const fallbackColors=['#ebc4ab','#b8ddd4','#a0c2df','#b6d3e5','#f0ddae','#ecd4bb','#f4c7b7','#c0dab4','#c1d2e1','#efc1ac','#d1c6de','#ced6c6']
const color=p=>fallbackColors[subjects.indexOf(p.subject)]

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
let current=0,audioOn=false,character
function feedback(){tone('key')}
function soundToggle(){
  audioOn=enable(!audioOn)
  for(const b of [$('#audio'),$('#soundInRoom')]){
    b.setAttribute('aria-pressed',audioOn)
    b.title=(audioOn?'关闭':'开启')+'交互音效'
    b.setAttribute('aria-label',b.title)
  }
  $('#soundInRoom').textContent=audioOn?'声音已开':'开启声音'
}
$('#audio').onclick=$('#soundInRoom').onclick=soundToggle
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
  exposeTrail(projects[0]);const burst=document.createElement('div')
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
 [4,'同一块电池，换个时间充电，','到了月底，账单上会差多少钱？','#b3c584'],
 [5,'我把 144 颗灯珠排成一朵向日葵。','放一段节拍，看它从中心亮起。','#edd38a'],
 [6,'这一手，你会下在哪儿？','先在九路棋盘上落子，再听我数气。','#8acbbd'],
 [7,'偷偷把一个 0 改成 1。','顺着校验的线索，找回动过的那一位。','#a3bde3'],
 [75,'黑马盯上了 e4。','轮到白方。稳稳走 d3，还是直接走 d4？','#adc6a6'],
 [79,'黑马刚跳出来，过河车已经到了河对岸。','你想挺七兵，还是先跳边马？','#e7be8c'],
 [0,'键帽落下，指腹知道它弹了回来。','隔着一层屏幕，怎么把这点手感还给你？','#ffb882'],
 [1,'同一块光伏板，云飘过来的那几秒，','曲线会往哪儿走？我给太阳装了个旋钮。','#84d7bb'],
 [2,'我把一条上学的路卷进了鼠标滚轮。','往回拨一点，还能赶上小青蛙那声招呼。','#9dcff6'],
 [3,'雪落下来只要一瞬。','借我 54 秒，陪一颗冰晶长出六条枝臂。','#79cfe5'],
 [9,'剪纸最让人屏息的一步，是把它展开。','落下这一剪，会开出几瓣花？','#ec937d'],
 [12,'把一座小院交给两台相机。','一台悬在空中，另一台跟着脚步走。','#c3c380']
]
const thumbs=$('.thumbnails'),art=$('.otherArt'),featured=sequenceList
const title=$('#heroTitle'),ribbon=$('.trail g')
ribbon.innerHTML=Array.from({length:18},(_,i)=>'<path d="M -90 '+(361+5*i)+' C 40 '+(380-6*i)+' 149 '+(103+11*i)+' 330 '+(245+i*4)+' S 637 '+(510-i*11)+' 810 '+(95+i*8)+'"/>').join('')
thumbs.innerHTML=featured.map((p,i)=>'<button class="thumb" aria-label="切换到'+esc(p.title)+'" aria-current="'+(i===0)+'"><img loading="lazy" decoding="async" alt="" src="'+(!p.id?'./art/board.webp':poster(p))+'"><span>'+number(i+1)+'</span><b>'+esc(p.title)+'</b></button>').join('')
for(const btn of thumbs.children)btn.tabIndex=btn.getAttribute('aria-current')==='true'?0:-1
// A travelling glint follows the actual curves used by the opening illustration.
function exposeTrail(project,direction=1){
  if(simple)return
  const paths=ribbon.children
  const points=project.prop==='light'?6:3
  for(let n=0;n<points;n++){
    const path=paths[(project.id+5*n)%18]
    path.getAnimations().forEach(anim=>anim.cancel())
    path.setAttribute('pathLength','100')
    path.animate([
      {strokeDasharray:'0 100',strokeDashoffset:direction>0?5:-95,strokeWidth:1.4},
      {strokeDasharray:'19 100',strokeDashoffset:-42,stroke:'#f0480c',strokeWidth:2.8,offset:.55},
      {strokeDasharray:'0 100',strokeDashoffset:direction>0?-95:4,strokeWidth:.75}
    ],{duration:1060,delay:n*72,easing:'cubic-bezier(.18,.6,.38,1)'})
  }
}
function letterpress(str) {
  title.replaceChildren()
  const pair=/^[\u3400-\u9fa5]{2}/.test(str)
  title.classList.toggle('latin',!pair)
  for(const [i,ch] of [...str].entries()){
    const tag=document.createElement(pair&&i<2?'em':'span')
    tag.textContent=ch===' '?'\u00a0':ch
    title.appendChild(tag)
    animate(tag,[{opacity:.1,transform:'translate3d(0,26%,0) rotate(6deg)'},{opacity:1,transform:'none'}],355,Math.min(8,i)*31)
  }
  fitTitle()
}
function fitTitle(){
  title.style.fontSize=''
  const width=Math.min($('.pitch').clientWidth-2,innerWidth*.91)
  const box=title.lastElementChild
  if(!box)return
  const natural=box.offsetLeft+box.offsetWidth-title.firstElementChild.offsetLeft
  if(natural>width&&width>0)title.style.fontSize=(parseFloat(getComputedStyle(title).fontSize)*width/natural*.97)+'px'
}
window.addEventListener('resize',fitTitle)
document.fonts.ready.then(fitTitle)
function touchProject(p){
  recent=p;remember('last',p.slug)
  welcome(p)
  if(!$('#tourRoom').open&&character)character.cue(p.prop)
}
function change(index,quiet=false) {
  if(!quiet)finish()
  const dir=index<current?-1:1
  current=(index+featured.length)%featured.length
  if(!quiet)tone('film')
  const p=featured[current]
  const profile=features.find(f=>f[0]===p.id)
  letterpress(p.title)
  $('#top').style.setProperty('--glow',profile?.[3]||color(p))
  $('#plate').textContent=edition(p)+' / '+featured.length
  $('#kind').textContent=p.kind
  $('#intro').innerHTML=(profile?profile.slice(1,3):p.intro||[p.brief,p.action]).map(esc).join('<br>')
  $('#original').href=p.url||'#play-'+p.slug
  $('#original').target=p.url?'_blank':'_self'
  $('#original').onclick=p.url?null:e=>{e.preventDefault();tour(p)}
  $('#original').innerHTML=esc(p.state)+icon(p.url?'out':'right')
  $('.counter strong').textContent=number(current+1)
  $('.counter b').style.width=(current+1)*100/featured.length+'%'
  const b=thumbs.children[current]
  const previous=thumbs.querySelector('[aria-current=true]')
  if(previous){previous.setAttribute('aria-current','false');previous.tabIndex=-1}
  b.tabIndex=0
  if(previous===document.activeElement&&previous!==b)b.focus({preventScroll:true})
  b.setAttribute('aria-current','true')
  thumbs.scrollTo({left:b.offsetLeft-(thumbs.clientWidth-b.offsetWidth)*.5,behavior:simple||quiet?'instant':'smooth'})
  instrument.hidden=!!p.id
  keyboard.setAttribute('aria-pressed','false')
  keyboard.title='切换至俯视角度'
  art.hidden=!p.id
  if(p.id)art.innerHTML='<img src="'+poster(p)+'" alt="查看'+esc(p.title)+'详情">'
  if(!quiet){
    touchProject(p)
    exposeTrail(p,dir)
    animate($('#intro'),[{opacity:.15,translate:'0 14px'},{opacity:1,translate:'0'}],340,60)
    animate(p.id?art:instrument,[{opacity:.12,scale:'.87',translate:dir*10+'% 5%',rotate:(dir*7)+'deg'},{opacity:1,scale:'1',translate:'0 0',rotate:'0deg'}],490)
    animate(ribbon,[{opacity:.1,translate:dir*22+'% 0'},{opacity:1,translate:'0'}],620)
  }
}
if(recent.id&&!location.hash)change(order.get(recent.slug),true)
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
const search=$('#searchbox'),galleryBox=$('#gallery'),workFilters=$('#workFilters')
let category='',page=1,allAtOnce=false,access=0,onlySaved=false
let chosen=[...new Set(stored('playlist',[]))].filter(k=>indexOfSlug.has(k))
let filtered=[],detailProject=null
const PER_PAGE=12
const extraSearch={'chess-study-atelier':'西洋棋 chess 国际象棋 意大利开局','xiangqi-study-studio':'中象 中国象棋 皮卡鱼 棋谱','liberty-go-dojo':'围棋 棋谱 weiqi go','weichen-career-lab':'技术销售 课程 求职 面试 无人机 96 112'}
const keywords=[
  '键盘 3D three.js 动画 音效', '电路 仿真 光伏 MPPT 新能源 3D', '角色 3D 滚动动画 青蛙', '视频 雪花 对称 物理',
  '储能 能源 光伏 电价', '嵌入式 stm32 麦克风 灯光 音乐', '围棋 AI 棋谱', '算法 计算机 实验 漫画',
  '3D 着色器 粒子 音效 星空', '剪纸 工坊 数学 几何 团队', '心理 互动 漫画 视频', '塔防 电气 配电 电网',
  '三维 3D Blender Godot', '硬件 巡检 嵌入式 stm32', '城市 地图 数据分析 3D', '提示词 Windows AI',
  '系统工具 内存 磁盘空间', '猫咪 地图 宠物 游戏', '无人机 教学 技术销售', '视觉设计 术语 动画',
  '控制原理 电气 闭环 反馈', '无人机 低空 飞行 模拟 Godot', '科普 3D 机械 动画', '文旅 旅行 地图'
]

const corpus=projects.map(p=>[keywords[p.id],extraSearch[p.slug],p.title,p.en,p.slug,p.kind,p.state,p.tech,p.brief,p.role,p.result,p.story,p.subject,p.action,...p.slides].join(' ').toLowerCase())
const visibleTiles=new Set()
const tileObserver=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(isIntersecting)visibleTiles.add(target)
    else visibleTiles.delete(target)
  }
  schedule()
},{rootMargin:'220px'})
function refreshList(){
  $('#chosen b').textContent=chosen.length
  $('#chosen').setAttribute('aria-pressed',onlySaved)
  $('#clearList').hidden=$('#runList').hidden=!chosen.length
  for(const btn of $$('[data-pin]')){
    const yes=chosen.includes(btn.dataset.pin), label=yes?'移出串讲':'加入串讲'
    btn.setAttribute('aria-pressed',yes)
    btn.title=label
    btn.setAttribute('aria-label',label+' · '+indexOfSlug.get(btn.dataset.pin).title)
    btn.textContent=btn.closest('#gallery')?(yes?'✓':'＋'):(yes?'已加入串讲 ✓':'＋ 加入串讲')
  }
}
function pin(key){
  if(chosen.includes(key))chosen=chosen.filter(k=>k!==key)
  else chosen.push(key)
  remember('playlist',chosen)
  tone('filter')
  if(onlySaved)gallery()
  else refreshList()
}
// A short, independent tour. Switching stops never resets the gallery.
const routeNotes=[
  [1,'阳光变弱时，功率峰值会怎样移动？','在光伏曲线实验固定温度，只改变光照，比较两次曲线的峰顶。','10 项为软件仿真，其余 38 项仅供预习。未核对实物测量。'],
  [5,'同一段声音，怎样排成三种光纹？','使用合成信号，保持输入不变，切换灯效看光纹如何传播。','画面为数字预演。实板、供电与外壳配合仍待实测。'],
  [4,'储能策略的费用差，发生在哪一刻？','在公开案例中比较两种策略，回到同一个 15 分钟时段核对充放电。','线上案例只读，重算需要本机环境。示例电价无法证明实际收益。']
]
const stops=routeNotes.map(([id],index)=>{
  const button=document.createElement('button')
  button.textContent=num(index+1)+' '+projects[id].title
  button.onclick=()=>visit(index)
  $('#stops').append(button)
  return button
})
function visit(index){
  const [id,q,experiment,scope]=routeNotes[index]
  const project=projects[id]
  stops.forEach((s,j)=>s.setAttribute('aria-pressed',String(j===index)))
  const frame=$('#tourCover'), notice=frame.querySelector('span'), retry=frame.querySelector('button')
  function loadStation(){
    frame.querySelector('img')?.remove()
    retry.hidden=true
    notice.textContent='正在加载 · '+project.title
    const photo=new Image()
    photo.id='tourImage'
    photo.loading=$('#engineering').open?'eager':'lazy'
    photo.alt=project.title+' · '+project.slides[0]
    photo.onload=()=>{
      if(!photo.isConnected)return
      photo.dataset.ready='true'
      notice.textContent=''
    }
    photo.onerror=()=>{
      if(!photo.isConnected)return
      notice.textContent=project.title+' · 配图加载失败'
      retry.hidden=false
    }
    frame.append(photo)
    photo.src=cover(id)
  }
  retry.onclick=loadStation
  loadStation()
  $('#question').textContent=q
  $('#experiment').textContent=experiment
  $('#role').textContent=project.role
  $('#scope').textContent=scope
  $('#tryWork').href=project.url
  $('#tryWork').textContent='打开'+project.title+' ↗'
  $('#detailWork').onclick=e=>openProject(id,e.currentTarget)
  $('#nextWork').textContent=index===routeNotes.length-1?'回到首站 ↺':'下一站 →'
  $('#nextWork').onclick=()=>visit((index+1)%routeNotes.length)
}
$('#playThree').onclick=()=>{
  const line=routeNotes.map(([id])=>projects[id])
  tour(line[0],line)
}
function revealRoute(){
  if(location.hash==='#engineering')$('#engineering').open=true
}
window.addEventListener('hashchange',revealRoute)
revealRoute()
visit(0)
function gallery(reset=true){
  if(reset)page=1
  const query=search.value.toLowerCase().trim().split(/\s+/)
  const arr=onlySaved?chosen.map(k=>indexOfSlug.get(k)):sequenceList
  filtered=arr.filter(p=>(category==='八件精选'?p.id<original.length:!category||p.subject===category)&&(!access||access===(p.url?(p.url===p.repo?2:1):3))&&query.every(q=>corpus[p.id].includes(q)))
  const n=filtered.length,last=Math.max(1,Math.ceil(n/PER_PAGE))
  page=Math.min(last,page)
  const start=allAtOnce?0:(page-1)*PER_PAGE,stop=allAtOnce?n:Math.min(n,start+PER_PAGE)
  $('#count').textContent=n
  galleryBox.dataset.found=n
  $('#empty').hidden=!!n
  $('#found').textContent=n?(onlySaved?'串讲顺序　':'')+(start+1)+' – '+stop+'　/　'+n+' 项':'没有匹配项'
  $('#allAtOnce').hidden=n<=PER_PAGE
  $('#allAtOnce').textContent=allAtOnce?'按页浏览 ↑':'全部平铺 ↓'
  $('#allAtOnce').setAttribute('aria-pressed',allAtOnce)
  visibleTiles.clear();tileObserver.disconnect()
  galleryBox.innerHTML=filtered.slice(start,stop).map(p=>`<article class="tile" data-id="${p.id}">
    <button class="open-card" aria-label="查看《${esc(p.title)}》">
      <span class="visual" style="--tile:${color(p)}"><img loading="lazy" decoding="async" src="${poster(p)}" alt=""></span>
      <span class="meta"><b>${esc(p.title)}</b>${icon('out')}</span>
      <span class="tech"><i>${edition(p)}</i>${esc(p.kind)}</span>
      <span class="summary">${esc(p.brief)}</span></button>
    <button class="pin" data-pin="${p.slug}"></button>
    <button class="try" aria-label="和杨炜晨一起试《${esc(p.title)}》"><img src="./art/guide.webp" alt="">一起试试</button>
   </article>`).join('')
  $$('.tile').forEach((el,i)=>{
    const p=projects[+el.dataset.id]
    el.querySelector('.open-card').onclick=e=>openProject(p.id,e.currentTarget)
    el.querySelector('.try').onclick=()=>tour(p,filtered)
    tileObserver.observe(el.querySelector('.visual'))
    if(i<12)animate(el,[{translate:'0 8px'},{translate:'0'}],145,Math.min(3,i)*20)
  })
  refreshList()
  $('#pages').innerHTML=n<=PER_PAGE||allAtOnce?'':Array.from({length:last},(_,i)=>'<button aria-label="第 '+(i+1)+' 页" aria-current="'+(page===i+1)+'">'+(i+1)+'</button>').join('')
  $$('#pages button').forEach((b,i)=>b.onclick=()=>{
    tone('filter');page=i+1;gallery(false)
    $('#archiveTools').scrollIntoView({behavior:'instant',block:'start'})
    $('.open-card')?.focus({preventScroll:true})
  })
  schedule()
}
filters(workFilters,['八件精选',...subjects],type=>{category=type;tone('filter');gallery()})
Array.from(workFilters.children).forEach((b,i)=>{
  const n=document.createElement('small')
  n.textContent=num(i?(i===1?original.length:projects.filter(p=>p.subject===subjects[i-2]).length):projects.length)
  b.append(n)
})
const channels=$$('#channel button')
function mode(i){
  access=i
  channels.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
channels.forEach((b,i)=>b.onclick=()=>{mode(i);gallery();tone('filter')})
search.oninput=()=>gallery()
function resetGallery(saved=false){
  onlySaved=saved;search.value='';mode(0);workFilters.firstElementChild.click()
}
$('#empty button').onclick=()=>{resetGallery();search.focus()}
$('#chosen').onclick=()=>resetGallery(!onlySaved)
$('#allAtOnce').onclick=()=>{allAtOnce=!allAtOnce;gallery()}
$('#clearList').onclick=()=>{chosen=[];remember('playlist',[]);resetGallery()}
$('#runList').onclick=()=>tour(indexOfSlug.get(chosen[0]),chosen.map(k=>indexOfSlug.get(k)))
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-pin]')
  if(b)pin(b.dataset.pin)
})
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
    if(!e.isPrimary){start=null;block=false;return}
    if(e.button!==0||!guard(e))return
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
let before, step=null,requestTop=false
function show(body,view,trigger){
  document.getElementById('missing-link')?.remove()
  inside.innerHTML=body
  if(!modal.open){
    before={focus:trigger??document.activeElement,id:trigger?.closest('.tile')?.dataset.id,y:scrollY}
    if(history.state?.view!==view)history.pushState({view},'', '#'+view)
    modal.showModal()
  }else history.replaceState({view},'','#'+view)
  inside.scrollTo({top:0,behavior:'instant'})
  modal.scrollTop=0
  if(before.focus?.matches('.open-card,.award,.thumb,.toWork,.rack button') && !simple){
    const b=before.focus.getBoundingClientRect()
    const dx=(b.left+b.width/2-innerWidth/2)*.33
    const dy=(b.top+b.height/2-innerHeight/2)*.33
    animate(inside,[{translate:dx+'px '+dy+'px',scale:'.84'},{opacity:1,translate:'0 0',scale:'1'}],320)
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
  detailProject=null
  if(requestTop){
    requestTop=false
    history.replaceState(null,'',location.pathname+location.search+'#top')
    window.scrollTo({top:0,behavior:'instant'})
    $('#details').focus({preventScroll:true})
    return
  }
  const trigger=before.id!==undefined?document.querySelector('#gallery [data-id="'+before.id+'"] .open-card')||$('#searchbox'):before.focus
  trigger?.focus({preventScroll:true})
  requestAnimationFrame(()=>{
    if(!modal.open && !tourRoom.open && document.activeElement===document.body)trigger?.focus({preventScroll:true})
  })
  window.scrollTo({top:before.y,behavior:'instant'})
}
modal.oncancel=e=>{e.preventDefault();dismiss()}
$('.close').onclick=dismiss
modal.onclick=e=>{if(e.target===modal)dismiss()}
function openProject(i,trigger){
  const p=projects[i]
  detailProject=p
  touchProject(p)
  const link=(text,url,css)=>'<a class="'+css+'" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(text)+icon('out')+'</a>'
  const items=p.video?['播放短片',...p.slides]:p.slides
  show(`<div class="caseStudy" style="--mat:${color(p)}">
    <div class="mediaPanel">
      <div class="showcase"></div>
      <div class="switcher">${items.map(label=>'<button>'+esc(label)+'</button>').join('')}</div>
      ${!p.art?'<div class="diagramLabel">图形封面 · 本站互动示意</div>':''}
    </div>
    <div class="copy">
      <div class="caseHeading"><div class="eyebrow">${edition(p)} / ${p.subject}　·　${esc(p.kind)}</div>
      <h2 id="modalTitle">${esc(p.title)}</h2></div>
      <button class="liveDemo"><img src="./art/guide.webp" alt=""><span><b>跟我一起试试</b><small>${esc(p.action)}</small></span>${icon('right')}</button>
      <div class="story"><p>${esc(p.story)}</p>
       <details><summary>展开做法与成果</summary>
        ${p.tech?'<p class="stack">'+esc(p.tech)+'</p>':''}<h3>我做了什么</h3><p>${esc(p.role)}</p>
        <h3>可以验证什么</h3><p>${esc(p.result)}</p>
        ${i===7?link('旧版兼容入口','https://github.com/yangwei251003/algorithm-wonderland-site','smallLink'):''}
       </details>
      </div>
      <div class="actions">${p.url?link(p.state,p.url,'primary'):'<a class="primary localPlay" href="#play-'+p.slug+'">站内演示 '+icon('right')+'</a>'}${p.repo!==p.url?link('GitHub 源码',p.repo,'smallLink'):''}</div>
      <div class="caseTools"><button data-pin="${p.slug}"></button><button id="moveHere">移到首屏</button><button id="share">复制链接</button></div>
    </div></div>`,'work-'+p.slug,trigger)
  refreshList()
  if(!p.url)$('.localPlay').onclick=e=>{e.preventDefault();$('.liveDemo').click()}
  $('.liveDemo').onclick=()=>{inside.querySelector('video')?.pause();tour(p,filtered.includes(p)?filtered:sequenceList)}
  $('#moveHere').onclick=()=>{
    change(order.get(p.slug))
    requestTop=true
    dismiss()
  }
  $('#share').onclick=async e=>{
    const b=e.currentTarget
    try{await navigator.clipboard.writeText(location.href);b.textContent='已复制 ✓'}
    catch{const field=document.createElement('input');field.readOnly=true;field.value=location.href;b.replaceWith(field);field.select()}
  }
  if(!p.art){
    $('.switcher').hidden=true
    $('.showcase').innerHTML='<img alt="'+esc(p.title)+'图形封面" src="'+poster(p)+'">'
    step=null
    return
  }
  let selected=0
  function slide(j){
    selected=(j+items.length)%items.length
    const media=$('.showcase')
    media.classList.remove('large')
    media.parentElement.querySelector('.inspect')?.remove()
    media.scrollTo(0,0)
    const index=p.video?selected-1:selected
    media.innerHTML=index<0?'<video controls playsinline preload="none" poster="'+cover(i)+'" src="'+p.video+'"></video>':'<img alt="'+esc(items[selected])+'" src="'+cover(i,index)+'">'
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
    tone("filter");slide(j)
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
    }else {img.style.width='';box.scrollTo(0,0)}
  }
  button.onclick=img.onclick=zoom
  let spacing=0,initial=0
  const span=ts=>Math.hypot(ts[0].clientX-ts[1].clientX,ts[0].clientY-ts[1].clientY)
  img.ontouchstart=e=>{
    if(e.touches.length===2){
      spacing=span(e.touches);initial=img.clientWidth
      if(!box.classList.contains('large'))button.click()
      moved=true;drag=null
    }
  }
  img.ontouchmove=e=>{
    if(e.touches.length!==2||!spacing)return
    if(e.cancelable)e.preventDefault()
    const width=Math.min(box.clientWidth*4,Math.max(box.clientWidth,initial*span(e.touches)/spacing))
    const w=img.clientWidth||1
    const l=(box.scrollLeft+box.clientWidth/2)/w,top=(box.scrollTop+box.clientHeight/2)/w
    img.style.width=width+'px'
    box.scrollLeft=l*width-box.clientWidth/2;box.scrollTop=top*width-box.clientHeight/2
  }
  img.ontouchend=()=>{spacing=0}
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
  const preview=$('.zoomview')
  const photo=preview.querySelector('img')
  if(!photo.complete){
    preview.style.backgroundImage='url("'+h.thumb+'")'
    photo.onload=()=>{preview.style.backgroundImage='';animate(photo,[{opacity:.6},{opacity:1}],165)}
  }
  photo.onerror=()=>{photo.hidden=true;const retry=document.createElement('button');retry.className='retry';retry.textContent='重新加载证书';retry.onclick=()=>openAward(index);preview.append(retry)}
  step=d=>openAward(index+d)
  $('.tools .prev').onclick=()=>step(-1)
  $('.tools .next').onclick=()=>step(1)
  enableZoom($('.zoomview'),$('.zoom'))
  swipe($('.zoomview'),()=>{},d=>{if(d)step(d)},()=>!$('.zoomview').classList.contains('large'))
}
function goToView(){
  const hash=location.hash.slice(1)
  if(tourRoom.open){closeRoom();return}
  const lab=hash.startsWith('play-')?indexOfSlug.get(hash.slice(5)):null
  if(lab){
    const forward=history.state?.lab
    if(!forward)history.replaceState(null,'',location.pathname+location.search+'#works')
    tour(lab,sequenceList,!!forward);return
  }
  const project=projects.find(p=>'work-'+p.slug===hash)
  const record=/^record-[1-9][0-9]*$/.test(hash)?honors[Number(hash.slice(7))-1]:null
  document.getElementById('missing-link')?.remove()
  if(!record&&!project&&/^(work|play|record)-/.test(hash)){
    restore()
    const section=hash.startsWith('record-')?'#honors':'#works'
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
  if(e.target.matches('input,video,canvas,select')||e.target.closest('.experiment') || e.altKey||e.metaKey||e.ctrlKey)return
  const delta=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
  if(!delta)return
  if(tourRoom.open)browse(delta)
  else if(modal.open)step?.(delta)
  else if(e.target.closest('.figure'))character?.rotate(delta*Math.PI/4)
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
  for(const visual of visibleTiles){
    const pos=visual.closest('.tile').getBoundingClientRect()
    const amount=simple?0:Math.max(0,Math.min(1,(pos.top/h-.26)*1.5))
    visual.style.setProperty('--lift',amount)
    visual.closest('.tile').style.setProperty('--tilt',amount)
  }
}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
window.addEventListener('scroll',schedule,{passive:true})
window.addEventListener('resize',schedule)
const holder=$('#portrait'), figure=$('.figure'),tourRoom=$('#tourRoom')
let loading,origin,session,activeWork=recent,walk=sequenceList,turn=0
let visiting=false,nextDetail=null,labModule
const selectProject=$('#whichWork')
function welcome(p){
  $('.guideText span').textContent='《'+p.title+'》 · '+p.action
  figure.dataset.cue=p.prop
  figure.style.setProperty('--tint',color(p))
}
function perform(){
  if(tourRoom.open)session?.advance()
  else tour(recent)
}
async function mount(){
  if(character||loading)return
  loading=true
  try{
    const {createPortrait}=await import('./portrait.js')
    character=createPortrait(holder,{reduced:simple,full:requestedMotion==='full',onActivate:perform,onProp:perform})
    $('#leftTurn').onclick=()=>character.rotate(-Math.PI/4)
    $('#rightTurn').onclick=()=>character.rotate(Math.PI/4)
    $('#reset').onclick=()=>{character.reset();character.cue((tourRoom.open?activeWork:recent).prop)}
    character.cue((tourRoom.open?activeWork:recent).prop)
  }catch(error){
    console.warn('3D 初始化失败，使用静态渲染。',error)
    holder.innerHTML='<img src="./art/portrait.webp" alt="杨炜晨三维形象正面渲染">'
    holder.nextElementSibling.hidden=true
    const retry=document.createElement('button')
    retry.className='retry'
    retry.textContent='静态肖像 · 重试 3D'
    retry.onclick=()=>{holder.replaceChildren();holder.nextElementSibling.hidden=false;mount()}
    holder.append(retry)
  }finally{loading=false}
}
const menu=()=>selectProject.innerHTML=walk.map((p,i)=>'<option value="'+i+'">'+edition(p)+'　'+esc(p.title)+'</option>').join('')
function browse(delta){pick((turn+delta+walk.length)%walk.length)}
let generation=0
async function pick(n){
  const token=++generation
  const lastScene=$('#scene .experiment')
  if(lastScene)lastScene.getAnimations().forEach(a=>a.cancel())
  session?.destroy();session=null
  turn=n;const p=activeWork=walk[n]
  hush();tone('film');touchProject(p)
  character?.cue(p.prop)
  $('#scene').replaceChildren()
  if(tourRoom.scrollTop>0)tourRoom.scrollTop=0
  selectProject.value=String(n)
  $('#backOne').disabled=$('#forwardOne').disabled=walk.length<2
  $('#nowAt').textContent=(n+1)+' / '+walk.length+' ▾'
  $('#labTitle').textContent=p.title
  $('#prompt').textContent=p.action
  $('#sectionName').textContent=p.subject+'  /  互动示意'
  $('#bench').dataset.slug=p.slug
  $('#doIt').disabled=true
  $('#prompt').title=p.reaction
  if(visiting)history.replaceState({...history.state,lab:p.slug},'','#play-'+p.slug)
  try{
    labModule??=await import('./experiments.js')
    if(generation!==token||!tourRoom.open)return
    session=labModule.mountExperiment($('#scene'),p,(value,progress=false)=>{
      if(generation!==token)return
      character?.react?.(value,progress)
      tone(p,value,progress)
      if(!progress)animate($('#prompt'),[{translate:'0 4px'},{translate:'0'}],200)
    })
    $('#doIt').disabled=false
    animate($('#scene'),[{translate:'9px 0',scale:'.97'},{translate:'0',scale:'1'}],245)
  }catch(e){
    console.error(e)
    $('#scene').textContent='互动资源暂时无法载入，可在作品详情中打开原作。'
  }
}
function tour(p=recent,line=sequenceList,viaHistory=false){
  finish()
  if(tourRoom.open)return
  const route=Array.isArray(line)&&line.includes(p)?line:sequenceList
  walk=route.slice()
  origin={y:scrollY,focus:document.activeElement}
  $('#homeBase').style.minHeight=figure.offsetHeight+'px'
  $('#dock').append(figure)
  tourRoom.showModal()
  tourRoom.scrollTop=0
  $('#endTour').focus({preventScroll:true})
  document.getElementById('missing-link')?.remove()
  if(!viaHistory)history.pushState({...history.state,lab:p.slug},'','#play-'+p.slug)
  visiting=true
  menu();pick(walk.indexOf(p));mount()
}
function exitLab(){
  if(visiting&&history.state?.lab)history.back()
  else closeRoom()
}
function closeRoom(){
  if(!tourRoom.open)return
  visiting=false;generation++
  session?.destroy();session=null
  hush()
  tourRoom.close()
  $('#scene').replaceChildren()
  $('#homeBase').append(figure)
  $('#homeBase').style.minHeight=''
  origin.focus?.focus({preventScroll:true})
  window.scrollTo({top:origin.y,behavior:'instant'})
  if(nextDetail){
    const p=nextDetail;nextDetail=null
    if(!modal.open||detailProject!==p)openProject(p.id)
  }
}
selectProject.onchange=()=>pick(+selectProject.value)
$('#forwardOne').onclick=()=>browse(1)
$('#backOne').onclick=()=>browse(-1)
$('#doIt').onclick=()=>perform()
$('#rewind').onclick=()=>{session?.reset();character?.cue(activeWork.prop);tone('filter')}
$('#toWork').onclick=()=>{nextDetail=activeWork;exitLab()}
$('#endTour').onclick=exitLab
tourRoom.oncancel=e=>{e.preventDefault();exitLab()}
tourRoom.onclick=e=>{if(e.target===tourRoom)exitLab()}
$('#tour').onclick=()=>tour(scrollY<stage.offsetHeight*.58?featured[current]:recent)
$('.hostFace').onclick=()=>tour(featured[current])
$('#resume').onclick=()=>tour(recent)
welcome(recent)
const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){observer.disconnect();mount()}
},{rootMargin:'480px'})
observer.observe(holder)
awards()
gallery()
goToView()
pref.addEventListener('change',()=>{
  if(['full','reduced'].includes(requestedMotion))return
  simple=pref.matches||light
  document.documentElement.classList.toggle('simple',simple)
  if(simple)finish()
  if(character){character.dispose();character=null;mount()}
  frame()
})
