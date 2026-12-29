import { initVoyage } from './voyage.js'
import { connectFlight } from './flight.js'
import { mountDrive } from './motor.js'
import './motor.css'
import { projects as original } from './projects.js'
import { extra } from './extra.js'
import { honors } from './honors.js'
import './experiments.css'
import { catalog } from './catalog.js'
import { scenes, subjects } from './scenes.js'
import { play as tone, enable, hush, setVolume } from './foley.js'
import { jacket } from './print.js'
import { setupStudio, cases } from './studio.js'
import { methodFor, methods, attachMethod } from './methods.js'
const projects=[...original,...extra,...catalog].map((p,id)=>{
  const [subject,prop,action,reaction,sound]=scenes[p.slug]
  return {...p,artId:p.id??id,id,subject,prop,action,reaction,sound,art:p.art??p.slides.length,
    title:p.slug==='liberty-go-dojo'?'弈间 · 围棋':p.title,
    state:p.state||([13,20].includes(id)?'开发记录':[15,16].includes(id)?'体验样例':'访问原作')}
})
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const indexOfSlug=new Map(projects.map(p=>[p.slug,p]))
const number=x=>String(x).padStart(3,'0')
const shelfKey='wy-folio-v3:'+location.pathname
function stored(name,defaultValue){
  try{return JSON.parse(localStorage.getItem(shelfKey+name))??defaultValue}catch{return defaultValue}
}
function remember(name,value){try{localStorage.setItem(shelfKey+name,JSON.stringify(value))}catch{}}
let recent=indexOfSlug.get(stored('last',''))||projects[1]
const poster=p=>p.art?'./works/'+p.artId+'-0.webp':jacket(p)
const pool=subjects.map(s=>projects.filter(p=>p.subject===s))
const sequenceList=[...cases.map(c=>indexOfSlug.get(c.slug)),indexOfSlug.get('lixu-prompt-studio'),indexOfSlug.get('nengce-pilot')]
// Start with work that can be tried in the AI studio, then alternate fields.
const cycle=[11,4,3,7,1,10,2,5,0,9,6,8]
const rounds=Math.max(...pool.map(group=>group.length))
for(let round=0;round<rounds;round++)for(const i of cycle){
  const p=pool[i].shift()
  if(p&&!sequenceList.includes(p))sequenceList.push(p)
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
const soundMenu=$('#soundPanel'),volume=$('#level')
let mix='off',intent=0
volume.value=stored('volume',85)
$('#percent').textContent=volume.value+'%'
function hideMixer(){
  if(soundMenu.hidePopover){
    if(soundMenu.matches(':popover-open'))soundMenu.hidePopover()
  }else soundMenu.classList.remove('lit')
}
async function listen(next){
  const ticket=++intent
  const running=await enable(next,+volume.value/100)
  if(ticket!==intent)return
  audioOn=!!running
  mix=audioOn?next:'off'
  if(audioOn)remember('acoustic',mix)
  const name={off:'开启声音',studio:'沉浸展览',light:'面试轻声'}[mix]
  for(const b of [$('#audio'),$('#soundInRoom')]){
    b.setAttribute('aria-pressed',audioOn)
    b.title=audioOn?name+' · 声音设置':name
    b.setAttribute('aria-label',b.title)
  }
  $('#soundInRoom').textContent=name
  for(const b of $$('[data-mix]'))b.setAttribute('aria-pressed',b.dataset.mix===mix)
  $('#mixNote').textContent=!running&&next!=='off'?'浏览器未开启音频，请轻点重试。':
    {studio:'听听芯片点亮、琴弦振动与棋子落盘的声音。',light:'只留轻柔的操作反馈，适合边讲边试。',off:'安静浏览。所有提示仍可通过画面阅读。'}[mix]
}
function soundToggle(e){
  const btn=e.currentTarget
  if((soundMenu.hidePopover?soundMenu.matches(':popover-open'):soundMenu.classList.contains('lit'))){hideMixer();return}
  ;(tourRoom.open?tourRoom:document.body).append(soundMenu)
  if(!audioOn)listen(stored('acoustic','studio'))
  if(soundMenu.showPopover)soundMenu.showPopover()
  else soundMenu.classList.add('lit')
  const r=btn.getBoundingClientRect()
  soundMenu.style.top=Math.min(innerHeight-195,r.bottom+7)+'px'
  soundMenu.style.left=Math.max(10,Math.min(innerWidth-soundMenu.offsetWidth-10,r.right-soundMenu.offsetWidth+10))+'px'
}
$('#quiet').onclick=hideMixer
for(const b of $$('[data-mix]'))b.onclick=()=>listen(b.dataset.mix)
volume.oninput=()=>{setVolume(+volume.value/100);$('#percent').textContent=volume.value+'%'}
volume.onchange=()=>{remember('volume',+volume.value);tone('tick')}
$('#audio').onclick=$('#soundInRoom').onclick=soundToggle
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#soundPanel,#audio,#soundInRoom'))hideMixer()},true)
document.addEventListener('play',e=>{if(e.target.matches('video'))hush()},true)
function animate(el,frames,duration=600,delay=0){
  if(!simple||playing)return el.animate(frames,{duration,delay,easing:'cubic-bezier(.22, .72, .16, 1)',fill:'backwards'})
}
const startFull=document.createElement('button')
startFull.className='startFull'
startFull.textContent='完整动效 ↗'
startFull.onclick=()=>setMotion('full')
$('.pitch .eyebrow').append(startFull)
const opening=$('#opening'),stage=$('.stage'), instrument=$('.instrument'),coverPage=$('#cover'),reel=$('#screening')
let playing=false, sequence=[]
function finish(){
  if(!playing)return
  playing=false
  opening.hidden=true
  for(const a of sequence)a.cancel()
  sequence=[]
  coverPage.inert=false
  $('#header').inert=false
}
function play(requested=false){
  finish()
  if(simple&&!requested)return
  coverPage.inert=true
  $('#header').inert=true
  playing=true
  opening.hidden=false
  const lens=$('.lens')
  const mobile=innerWidth<751
  // The familiar eyeglass mark now opens onto the AI partner's display.
  sequence.push(animate($('.glint'),[{translate:'-150px',opacity:0},{opacity:1,offset:.5},{translate:'165px',opacity:0}],630,100))
  sequence.push(animate($('.introSpark'),[{scale:'.38',rotate:'-45deg'},{scale:'1.15',offset:.6},{scale:'1',rotate:'0deg'}],485))
  const y=mobile?-innerHeight*.17:-innerHeight*.05
  const dx=lens.clientWidth*.228
  const move=(x,dy,k,ang)=>'translate('+x+'px,'+dy+'px) rotate('+ang+'deg) scale('+k+')'
  sequence.push(lens.animate([
    {transform:move(dx*.18,y*.82,.82,-9),offset:0},
    {transform:move(0,y,1,0),offset:.36},
    {transform:move(-dx*.7,y*.9,1.8,1),offset:.68},
    {transform:move(-dx,y,mobile?12:6,0)}
  ],{duration:1250,easing:'cubic-bezier(.35,.12,.52,1)',fill:'both'}))
  sequence.push(animate($('.apparatus'),[{transform:'translateY(26px) scale(.72)'},{transform:'none'}],830,300))
  sequence.push(animate($('.manifesto'),[{transform:'translateY(18px)',opacity:0},{opacity:1}],395,700))
  sequence.push(animate($('#inHand'),[{scale:'.25',opacity:0},{scale:1.05,opacity:1,offset:.8},{scale:1}],380,850))
  sequence.push(animate($('.choiceStrip'),[{translate:'0 28px',opacity:0},{translate:'0 0',opacity:1}],370,843))
  const exit=opening.animate([{opacity:1},{opacity:0}],{duration:190,delay:1060,fill:'forwards'})
  sequence.push(exit)
  exit.onfinish=()=>{finish();studio.wake();if(requested)tone('key')}
}
$('#skip').onclick=finish
for(const event of ['wheel','touchmove','pointerdown'])window.addEventListener(event,e=>{if(playing && !e.target.closest('#skip'))finish()},{passive:true})
$('#replay').onclick=()=>{window.scrollTo({top:0,behavior:'instant'});play(true)}
let seen=false
try{seen=sessionStorage.getItem('studio-intro')==='1'}catch{}
if(!seen&&!location.hash&&!simple&&!scrollY&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
  play()
  try{sessionStorage.setItem('studio-intro','1')}catch{}
}
// The first frame is complete even when the larger image is still streaming.
const keyboard=$('.keyArt')
const previews=import.meta.glob('./previews/[0-9]*.webp',{eager:true,query:'?url',import:'default'})
const firstFrame=$('.board').src
const smallCover=p=>!p.id?firstFrame:previews['./previews/'+p.artId+'.webp']||poster(p)
const crispImages=new Map()
for(const el of $$('img[data-hd]')){
  if(reel.contains(el))continue
  const source=el.dataset.hd
  if(!crispImages.has(source)){
    const full=new Image()
    full.fetchPriority=el.classList.contains('flat')?'low':'high'
    full.src=source
    crispImages.set(source,full.decode().then(()=>full.src,()=>null))
  }
  const startURL=el.src
  crispImages.get(source).then(src=>{if(src&&el.isConnected&&el.src===startURL)el.src=src})
}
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
  animate($('#signalLight'),[{scale:'.12',opacity:0},{scale:'.72',opacity:1,offset:.38},{scale:'2.2',opacity:0}],790)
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
 [0,'一枚键帽，按下去只要一瞬。','隔着屏幕，你能感觉到回弹吗？','#ffb882'],
 [1,'一片云经过，峰顶会往哪儿走？','我把太阳装进一个可以拖动的旋钮。','#84d7bb'],
 [2,'我把一条上学的路卷进了鼠标滚轮。','往回拨一点，还能赶上小青蛙那声招呼。','#9dcff6'],
 [3,'雪落下来只要一瞬。','借我 54 秒，陪一颗冰晶长出六条枝臂。','#79cfe5'],
 [9,'剪纸最让人屏息的一步，是把它展开。','落下这一剪，会开出几瓣花？','#ec937d'],
 [12,'把一座小院交给两台相机。','一台悬在空中，另一台跟着脚步走。','#c3c380']
]
const thumbs=$('.thumbnails'),art=$('.otherArt'),featured=sequenceList
const title=$('#heroTitle'),ribbon=$('.trail g')
ribbon.innerHTML=Array.from({length:18},(_,i)=>'<path d="M -90 '+(361+5*i)+' C 40 '+(380-6*i)+' 149 '+(103+11*i)+' 330 '+(245+i*4)+' S 637 '+(510-i*11)+' 810 '+(95+i*8)+'"/>').join('')
thumbs.innerHTML=featured.map((p,i)=>'<button class="thumb" aria-label="切换到'+esc(p.title)+'" aria-current="'+(i===0)+'"><img loading="lazy" decoding="async" alt="" src="'+smallCover(p)+'"><span>'+number(i+1)+'</span><b>'+esc(p.title)+'</b></button>').join('')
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
function swapFocus(from,dir){
  if(simple||reel.hidden)return
  $('.outgoing')?.remove()
  const img=from.querySelector('img')
  if(!img?.complete)return
  const r=from.getBoundingClientRect(),o=$('.exhibit').getBoundingClientRect()
  const ghost=new Image()
  ghost.className='outgoing';ghost.alt='';ghost.src=img.currentSrc||img.src
  Object.assign(ghost.style,{left:r.x-o.x+'px',top:r.y-o.y+'px',width:r.width+'px',height:r.height+'px'})
  $('.exhibit').append(ghost)
  animate(ghost,[{opacity:.86,translate:'0 0',scale:1},{opacity:0,translate:dir*-18+'% -3%',scale:1.16,rotate:dir*-6+'deg'}],305).onfinish=()=>ghost.remove()
}
// Use the clicked image as the camera's starting frame. Never intercept scrolling.
function carry(source,dest,layer,reverse=false){
  if(simple||!source||!dest||!source.complete||!source.naturalWidth)return
  const a=source.getBoundingClientRect(),b=dest.getBoundingClientRect(),l=layer===document.body?{x:0,y:0}:layer.getBoundingClientRect()
  if(!a.width||!b.width||!a.height||!b.height||b.bottom<0||a.bottom<0||a.y>innerHeight||b.y>innerHeight)return
  const copy=new Image()
  copy.className='carried';copy.src=source.currentSrc||source.src;copy.alt=''
  const factor=Math.min(b.width/a.width,b.height/a.height)
  Object.assign(copy.style,{width:a.width+'px',height:a.height+'px',left:a.x-l.x+'px',top:a.y-l.y+'px'})
  layer.append(copy)
  const x=b.x+b.width/2-a.x-a.width/2,y=b.y+b.height/2-a.y-a.height/2
  const end='translate('+x+'px,'+y+'px) scale('+factor+')'
  const a1=animate(copy,[{transform:'none',opacity:.95},{transform:end,opacity:.78,offset:.78},{transform:end,opacity:0}],reverse?295:407)
  a1.onfinish=a1.oncancel=()=>copy.remove()
}
function touchProject(p){
  recent=p;remember('last',p.slug)
  welcome(p)
}
function change(index,quiet=false) {
  if(!quiet)finish()
  const dir=index<current?-1:1
  current=(index+featured.length)%featured.length
  if(!quiet)tone('film')
  const p=featured[current]
  if(!quiet)swapFocus(art.hidden?keyboard:art,dir)
  const profile=features.find(f=>f[0]===p.artId)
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
  $('.counter strong').dataset.total=featured.length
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
    animate(p.id?art:instrument,[{opacity:0,scale:'.84',translate:dir*12+'% 4%',rotate:(dir*5)+'deg'},{opacity:1,offset:.62},{opacity:1,scale:'1',translate:'0 0',rotate:'0deg'}],412)
    animate(ribbon,[{opacity:.1,translate:dir*22+'% 0'},{opacity:1,translate:'0'}],620)
  }
}
function present(p) {
  if(reel.hidden){
    reel.hidden=false
    for(const img of reel.querySelectorAll('img[data-hd]')){
      const copy=new Image()
      copy.src=img.dataset.hd
      copy.decode().then(()=>img.src=copy.src,()=>{})
    }
  }
  change(order.get(p.slug),true)
  requestAnimationFrame(fitTitle)
}
$('#closeReel').onclick=()=>{
  reel.hidden=true
  if(location.hash==='#screening')history.replaceState(null,'',location.pathname+location.search+'#works')
  $('#works').scrollIntoView({behavior:'instant'})
  $('#showReel').focus({preventScroll:true})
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
  if(simple||featured[current].id||e.pointerType!=='mouse')return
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
const latestBatch='20261229'
const additions=projects.filter(p=>p.batch===latestBatch)
let onlyNew=new URLSearchParams(location.search).get('batch')===latestBatch
let category='',method='',page=1,allAtOnce=false,access=0,onlySaved=false
let chosen=[...new Set(stored('playlist',[]))].filter(k=>indexOfSlug.has(k))
let filtered=[],detailProject=null
const PER_PAGE=12
const extraSearch={'chess-study-atelier':'西洋棋 chess 国际象棋 意大利开局','xiangqi-study-studio':'中象 中国象棋 皮卡鱼 棋谱','liberty-go-dojo':'围棋 棋谱 weiqi go','weichen-career-lab':'技术销售 课程 求职 面试 无人机 96 112'}
const keywords=[
  '键盘 3D three.js 动画 音效', '电路 仿真 光伏 MPPT 新能源 3D', '角色 3D 滚动动画 青蛙', '视频 雪花 对称 物理',
  '储能 能源 光伏 电价', '嵌入式 stm32 麦克风 灯光 音乐', '围棋 AI 棋谱', '算法 计算机 实验 漫画',
  '3D 着色器 粒子 音效 星空', '剪纸 工坊 数学 几何 团队', '心理 互动 漫画 视频', '塔防 电气 配电 电网',
  '三维 3D Blender Godot', '硬件 巡检 嵌入式 stm32', '城市 地图 数据分析 3D', '提示词 Windows AI',
  '系统工具 内存 磁盘空间', '无人机 教学 技术销售', '视觉设计 术语 动画',
  '控制原理 电气 闭环 反馈', '无人机 低空 飞行 模拟 Godot', '科普 3D 机械 动画', '文旅 旅行 地图'
]

const corpus=projects.map(p=>{
  const {label,prompt,check}=methodFor(p)
  return [keywords[p.id],extraSearch[p.slug],p.keywords,p.title,p.en,p.slug,p.kind,p.state,p.tech,p.brief,p.role,p.result,p.story,p.subject,p.action,label,prompt,check,...p.slides].join(' ').toLowerCase()
})
$('#capability').innerHTML=`<label>${icon('neural')}<select id="method" aria-label="按 AI 用法筛选作品">
  <option value="">全部 AI 用法</option>${Object.entries(methods).map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join('')}
  </select></label>
  <div class="methodTabs" role="group" aria-label="按 AI 用法筛选作品">
    <button data-method="">${icon('neural')}全部 AI 用法</button>
    ${Object.entries(methods).map(([id,label])=>'<button data-method="'+id+'">'+label+'<small></small></button>').join('')}
  </div>
  <button id="showReel">作品放映台 ${icon('right')}</button>`
function applyMethod(id){
  method=$('#method').value=id
  tone('filter')
  gallery()
}
$('#method').onchange=e=>applyMethod(e.target.value)
for(const tab of $$('.methodTabs button'))tab.onclick=()=>applyMethod(tab.dataset.method)
$('#showReel').onclick=()=>{
  present(filtered.includes(recent)?recent:filtered[0]||featured[0])
  history.replaceState(null,'',location.pathname+location.search+'#screening')
  reel.scrollIntoView({behavior:'instant'})
  $('#details').focus({preventScroll:true})
}
const visibleTiles=new Set()
const tileObserver=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(isIntersecting)visibleTiles.add(target)
    else visibleTiles.delete(target)
  }
  schedule()
},{rootMargin:'220px'})
function refreshList(){
  $('#works').classList.toggle('hasSelection',!!chosen.length)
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
  tone('pin')
  if(onlySaved)gallery()
  else refreshList()
}
// A short, independent tour. Switching stops never resets the gallery.
const routeNotes=cases.slice(0,3)
const engineering=routeNotes.map(c=>indexOfSlug.get(c.slug))
const stops=engineering.map((p,index)=>{
  const button=document.createElement('button')
  button.textContent=num(index+1)+' '+p.title
  button.onclick=()=>visit(index)
  $('#stops').append(button)
  return button
})
let station=0
function visit(index,audible=true){
  if(audible)tone("route",index/2)
  station=index
  const {ask,assist,check,result}=routeNotes[index]
  const project=engineering[index]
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
    photo.src=poster(project)
  }
  retry.onclick=loadStation
  loadStation()
  $('#question').textContent=ask
  $('#experiment').textContent=assist
  $('#role').textContent=check
  $('#scope').textContent=result
  $('#tryWork').href=project.url
  $('#tryWork').textContent='打开'+project.title+' ↗'
  $('#detailWork').onclick=e=>openProject(project.id,e.currentTarget)
  $('#nextWork').textContent=index===routeNotes.length-1?'回到首站 ↺':'下一站 →'
  $('#nextWork').onclick=()=>visit((index+1)%routeNotes.length)
}
function interview(){
  tour(engineering[0],engineering)
  coachStep('prompt')
}
$('#interview').onclick=interview
$('#playThree').onclick=()=>tour(engineering[station],[...engineering.slice(station),...engineering.slice(0,station)])
$('#energy').onclick=()=>tour(projects[1],[projects[1],projects[5],projects[4]])
$('#pitchRoute').onclick=()=>tour(projects[17],[projects[17],projects[1],projects[4]])
function foldFilters(open){
  $('#works').classList.toggle('filtering',open)
  $('#filterControl').setAttribute('aria-expanded',open)
}
$('#filterControl').onclick=()=>{tone('filter');foldFilters($('#filterControl').getAttribute('aria-expanded')!=='true')}
$('#mobileTour').onclick=()=>{
  const route=$('#engineering')
  route.open=!route.open
  if(route.open)$('#program').scrollIntoView({block:'start',behavior:simple?'instant':'smooth'})
}
$('#engineering').ontoggle=()=>{
  $('#mobileTour').setAttribute('aria-expanded',$('#engineering').open)
  if($('#engineering').open){tone('route');foldFilters(false)}
}
function revealRoute(){
  if(location.hash==='#engineering'){$('#engineering').open=true;requestAnimationFrame(()=>$('#engineering').scrollIntoView({block:'start'}))}
}
window.addEventListener('hashchange',revealRoute)
revealRoute()
visit(0,false)
function gallery(reset=true){
  if(reset)page=1
  const query=search.value.toLowerCase().trim().split(/\s+/)
  const arr=onlySaved?chosen.map(k=>indexOfSlug.get(k)):onlyNew?additions:sequenceList
  const subset=method?arr.filter(p=>methodFor(p).id===method):arr
  for(const tab of $$('.methodTabs button')){
    const id=tab.dataset.method
    tab.setAttribute('aria-pressed',id===method)
    if(id)tab.querySelector('small').textContent=num(arr.filter(p=>methodFor(p).id===id).length)
  }
  filtered=subset.filter(p=>(!category||p.subject===category)&&(!access||access===(p.url?(p.url===p.repo?2:1):3))&&query.every(q=>corpus[p.id].includes(q)))
  const n=filtered.length,last=Math.max(1,Math.ceil(n/PER_PAGE))
  page=Math.min(last,page)
  const start=allAtOnce?0:(page-1)*PER_PAGE,stop=allAtOnce?n:Math.min(n,start+PER_PAGE)
  // Category numbers describe the current collection, including custom playlists.
  Array.from(workFilters.children).forEach((button,i)=>{
    const total=i?subset.filter(p=>p.subject===subjects[i-1]).length:subset.length
    button.querySelector('small').textContent=num(total)
  })
  $('#latest').setAttribute('aria-pressed',onlyNew)
  $('#latest').textContent=onlyNew?'新收录 ×':'新收录 '+additions.length
  $('#count').textContent=n
  $('#filterControl span').textContent=category||(access?channels[access].textContent:'全部分类')
  $('#works').classList.toggle('hasSelection',!!chosen.length)
  $('#filterControl').classList.toggle('condition',!!access||!!category)
  galleryBox.dataset.found=n
  $('#empty').hidden=!!n
  $('#found').textContent=n?(onlySaved?'串讲顺序　':'')+(start+1)+' – '+stop+'　/　'+n+' 项':'没有匹配项'
  $('#allAtOnce').hidden=n<=PER_PAGE
  $('#allAtOnce').textContent=allAtOnce?'按页浏览 ↑':'全部平铺 ↓'
  $('#allAtOnce').setAttribute('aria-pressed',allAtOnce)
  visibleTiles.clear();tileObserver.disconnect()
  galleryBox.innerHTML=filtered.slice(start,stop).map(p=>`<article class="tile" data-id="${p.id}">
    <button class="open-card" aria-label="查看《${esc(p.title)}》">
      <span class="visual" style="--tile:${color(p)}"><img loading="lazy" decoding="async" src="${poster(p)}" alt=""><span class="promptPreview" aria-hidden="true">${esc(methodFor(p).prompt)}</span></span>
      <span class="meta"><b>${esc(p.title)}</b>${icon('out')}</span>
      <span class="tech"><i>${edition(p)}</i>${esc(p.kind)}</span>
      <span class="summary">${esc(p.brief)}</span></button>
    <button class="useAI" aria-label="查看《${esc(p.title)}》的 AI 协作示例，${methodFor(p).label}">${icon('neural')}AI · ${methodFor(p).label} ${icon('right')}</button>
    <button class="pin" data-pin="${p.slug}"></button>
    <button class="try" aria-label="和杨炜晨一起试《${esc(p.title)}》"><img src="./art/guide.webp" alt="">一起试试</button>
   </article>`).join('')
  $$('.tile').forEach((el,i)=>{
    const p=projects[+el.dataset.id]
    el.querySelector('.open-card').onclick=e=>openProject(p.id,e.currentTarget)
    el.querySelector('.useAI').onclick=e=>{
      openProject(p.id,e.currentTarget)
      $('#methodNote details').open=true
      $('#methodNote summary').focus({preventScroll:true})
    }
    el.querySelector('.try').onclick=()=>tour(p,filtered)
    tileObserver.observe(el.querySelector('.visual'))
    if(i<12)animate(el,[{translate:'0 8px'},{translate:'0'}],145,Math.min(3,i)*20)
  })
  refreshList()
  $('#pages').innerHTML=n<=PER_PAGE||allAtOnce?'':Array.from({length:last},(_,i)=>'<button aria-label="第 '+(i+1)+' 页" aria-current="'+(page===i+1)+'">'+(i+1)+'</button>').join('')
  $$('#pages button').forEach((b,i)=>b.onclick=()=>{
    tone('filter');page=i+1;gallery(false)
    $('#archiveInfo').scrollIntoView({behavior:'instant',block:'start'})
    $('.open-card')?.focus({preventScroll:true})
  })
  schedule()
}
filters(workFilters,subjects,type=>{category=type;tone('filter');foldFilters(false);gallery()})
for(const button of workFilters.children)button.append(document.createElement('small'))
const channels=$$('#channel button')
function mode(i){
  access=i
  channels.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
channels.forEach((b,i)=>b.onclick=()=>{mode(i);foldFilters(false);gallery();tone('filter')})
search.oninput=()=>gallery()
function resetGallery(saved=false,newOnly=false){
  if(onlyNew!==newOnly){
    onlyNew=newOnly
    const url=new URL(location.href)
    if(onlyNew)url.searchParams.set('batch',latestBatch)
    else url.searchParams.delete('batch')
    history.replaceState(history.state,'',url)
  }
  onlySaved=saved;search.value='';method=$('#method').value='';mode(0);workFilters.firstElementChild.click()
}
$('#empty button').onclick=()=>{resetGallery();search.focus()}
$('#chosen').onclick=()=>resetGallery(!onlySaved)
$('#latest').onclick=()=>resetGallery(false,!onlyNew)
$('#allAtOnce').onclick=()=>{tone('filter');allAtOnce=!allAtOnce;gallery()}
$('#clearList').onclick=()=>{chosen=[];remember('playlist',[]);resetGallery()}
$('#runList').onclick=()=>tour(indexOfSlug.get(chosen[0]),chosen.map(k=>indexOfSlug.get(k)))
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-pin]')
  if(b)pin(b.dataset.pin)
})
for(const button of [$('#tiles'),$('#rows')])button.onclick=()=>{
  tone('filter')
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
$('#honorTotal').textContent=honors.length
const archiveSearch=$('#recordSearch')
const recordCard=h=>'<span class="ledger"><small>'+esc(h.category)+'</small><b>'+esc(h.award)+'</b><i>'+esc(h.date)+'</i></span>'
const proof=h=>h.thumb?'<img loading="lazy" alt="'+esc(h.award)+'" src="'+h.thumb+'">':recordCard(h)
const relatedWork=h=>{
  const text=h.title+' '+h.award
  if(/低空|飞行器|无人机/.test(text))return 'low-altitude-twin-pulse'
  if(/机器人|嵌入式|传智杯/.test(text))return 'phyllotaxis'
  if(/低压电工|电工作业|物理实验/.test(text))return 'dianqi-practice-lab'
  if(/普通话|CET|四级/.test(text))return 'saybridge'
  if(/创业培训/.test(text))return 'weichen-career-lab'
  if(/图像处理|Photoshop/.test(text))return 'visual-expression-atlas'
  return ''
}
function recordLink(h){
  const p=indexOfSlug.get(relatedWork(h))
  return p?'<button id="contextDemo">相关练习 · '+esc(p.title)+' ↗</button>':''
}
const seriesName=h=>['传智杯','高校计算机能力挑战赛','机器人及人工智能大赛'].find(k=>h.title.includes(k))
function series(h){
  const key=seriesName(h)
  if(!key)return ''
  return '<div class="stages">'+honors.filter(x=>seriesName(x)===key).sort((a,b)=>a.date.localeCompare(b.date)).map(x=>'<button data-record="'+honors.indexOf(x)+'" aria-current="'+(h===x)+'">'+esc(x.date.slice(0,7))+'　'+esc(x.level)+'</button>').join('')+'</div>'
}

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
function selectAward(i,audible=true){
  if(audible&&list.length)tone("award",i/list.length)
  focusAward=(i+list.length)%list.length
  const h=list[focusAward]
  $('.look').textContent=h.image?'查看证书 ↗':'查看记录 ↗'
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
  const query=archiveSearch.value.toLowerCase().trim().split(/\s+/)
  list=list.filter(h=>query.every(q=>[h.title,h.date,h.award,h.category,h.issuer,h.level,h.note].join(' ').toLowerCase().includes(q)))
  focusAward=Math.min(focusAward,Math.max(0,list.length-1))
  $('#recordCount').textContent=list.length?list.length+' 条记录 · '+list.filter(h=>h.image).length+' 张展图':'未找到，换个关键词试试'
  $('.shelf').hidden=$('#moreAwards').hidden=!list.length
  if(!list.length){$('.awards').hidden=true;return}
  rack.innerHTML=list.map(h=>'<button aria-label="'+esc(h.title)+'">'+proof(h)+'</button>').join('')
  Array.from(rack.children).forEach((b,i)=>b.onclick=()=>i===focusAward?openAward(i):selectAward(i))
  selectAward(focusAward,false)
  const grid=$('.awards')
  grid.hidden=!expanded
  grid.innerHTML=expanded?list.map(h=>'<button class="award"><div class="certificate">'+proof(h)+'</div><div class="stats"><b>'+h.level+'</b>'+h.date+'</div><strong>'+h.title+'</strong><p>'+h.award+'</p><small>'+h.issuer+'</small></button>').join(''):''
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
  tone('film');awards(awardType,!expanded)
  const el=expanded?$('.awards'):$('#honors')
  el.scrollIntoView({block:'start',behavior:simple?'instant':'smooth'})
}
filters($('#awardFilters'),honors.map(h=>h.category),type=>{
  archiveSearch.value=''
  tone('award');awards(type,expanded)
})
archiveSearch.oninput=()=>{focusAward=0;awards(awardType,expanded)}
const qualifications=honors.filter(h=>h.category==='技能资质')
$('.licenses').innerHTML=qualifications.map(h=>'<button data-proof="'+honors.indexOf(h)+'">'+esc(/普通话/.test(h.title)?'普通话':/四级/.test(h.title)?'CET-4':/低压|特种/.test(h.title+h.award)?'低压电工':/图像|计算机/.test(h.title)?'Photoshop':'GYB 创业培训')+' ↗</button>').join('')
$$('[data-proof]').forEach(el=>el.onclick=()=>{
  const h=honors[+el.dataset.proof]
  openAward(qualifications.indexOf(h),qualifications)
})
const homeBase=$('#homeBase')
const flightLink=()=>['#homeBase','#flightStrip','#driveLab'].includes(location.hash)
homeBase.dataset.view=flightLink()?'flight':'ai'
const flight=connectFlight({simple:()=>simple,character:()=>character,tone})
flight.attach(mountDrive($('#driveLab'),{tone,simple:()=>simple,onSignal:flight.receive}))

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
  if(before.focus?.matches('.open-card,.award,.thumb,.toWork,.rack button') && !simple && !inside.querySelector('.caseStudy')){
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
  const photo=$('.showcase img,.zoomview img')
  const source=before.focus?.querySelector('img')
  if(photo&&source)carry(photo,source,document.body,true)
  tone('close')
  inside.replaceChildren()
  modal.close()
  step=null
  detailProject=null
  if(requestTop){
    requestTop=false
    history.replaceState(null,'',location.pathname+location.search+'#screening')
    // popstate fires before the browser restores the previous scroll offset.
    // The new destination should win after history traversal has finished.
    requestAnimationFrame(()=>{
      if(reel.hidden||modal.open||tourRoom.open)return
      reel.scrollIntoView({behavior:'instant'})
      $('#details').focus({preventScroll:true})
    })
    return
  }
  const trigger=before.focus?.isConnected?before.focus:
    before.id!==undefined?document.querySelector('#gallery [data-id="'+before.id+'"] .open-card')||$('#searchbox'):null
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
  tone("detail")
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
      <div class="story">
       <div id="methodNote"></div>
       <div class="decision"><h3>我的取舍</h3><p>${esc(p.role)}</p>
       <h3>验证到哪一步</h3><p>${esc(p.result)}</p></div>
       <details><summary>展开创作手记</summary><p>${esc(p.story)}</p>
        ${p.tech?'<p class="stack">'+esc(p.tech)+'</p>':''}
       </details>
      </div>
      <div class="actions">${p.url?link(p.state,p.url,'primary'):'<a class="primary localPlay" href="#play-'+p.slug+'">站内演示 '+icon('right')+'</a>'}${p.repo!==p.url?link('GitHub 源码',p.repo,'smallLink'):''}</div>
      <div class="caseTools"><button data-pin="${p.slug}"></button><button id="moveHere">移到放映台</button><button id="share">复制链接</button></div>
    </div></div>`,'work-'+p.slug,trigger)
  const originImg=trigger?.querySelector('img')||(!trigger&&!reel.hidden?(p.id?art:keyboard).querySelector('img'):null)
  const carryIn=()=>{if(originImg)carry(originImg,$('.showcase'),modal)}
  $('.story details').ontoggle=()=>tone('film')
  attachMethod($('#methodNote'),p,{tone,icon,esc,tryIt:()=>{ $('.liveDemo').click();coachStep('prompt') }})
  refreshList()
  if(!p.url)$('.localPlay').onclick=e=>{e.preventDefault();$('.liveDemo').click()}
  $('.liveDemo').onclick=()=>{inside.querySelector('video')?.pause();tour(p,filtered.includes(p)?filtered:sequenceList)}
  $('#moveHere').onclick=()=>{
    present(p)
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
    carryIn()
    step=null
    return
  }
  let selected=0
  function slide(j,initial=false){
    if(!initial)tone("film")
    selected=(j+items.length)%items.length
    const media=$('.showcase')
    media.classList.remove('large')
    media.parentElement.querySelector('.inspect')?.remove()
    media.scrollTo(0,0)
    const index=p.video?selected-1:selected
    media.innerHTML=index<0?'<video controls playsinline preload="none" poster="'+cover(p.artId)+'" src="'+p.video+'"></video>':'<img alt="'+esc(items[selected])+'" src="'+cover(p.artId,index)+'">'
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
  slide(0,true)
  carryIn()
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
    tone('zoom');const large=box.classList.toggle('large')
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
function openAward(index,items=list){
  if(!items.length)return
  index=(index+items.length)%items.length
  const h=items[index],view='record-'+(honors.indexOf(h)+1)
  tone(modal.open?'award':'stamp')
  show('<div class="zoomview'+(h.image?'':' written')+'">'+
    (h.image?'<img alt="'+esc(h.title)+' · 公开展图" src="'+h.image+'">':recordCard(h))+
    '</div><div class="tools"><button class="circle prev" aria-label="上一份档案">'+icon('right')+'</button><span>'+num(index+1)+' / '+num(items.length)+'</span><button class="circle next" aria-label="下一份档案">'+icon('right')+'</button>'+
    (h.image?'<button class="zoom" aria-pressed="false">放大 ＋</button>':'')+
    '</div><div class="certificateCopy"><b>'+esc(h.level)+' · '+esc(h.award)+'</b><h2 id="modalTitle">'+esc(h.title)+'</h2><p>'+esc(h.issuer)+' · '+esc(h.date)+'</p>'+
    (h.note?'<p>'+esc(h.note)+'</p>':'')+series(h)+recordLink(h)+'</div>',view)
  step=d=>openAward(index+d,items)
  $('.tools .prev').onclick=()=>step(-1)
  $('.tools .next').onclick=()=>step(1)
  $$('[data-record]').forEach(b=>b.onclick=()=>openAward(+b.dataset.record,honors))
  if($('#contextDemo'))$('#contextDemo').onclick=()=>tour(indexOfSlug.get(relatedWork(h)))
  const preview=$('.zoomview')
  swipe(preview,()=>{},d=>{if(d)step(d)},()=>!preview.classList.contains('large'))
  if(!h.image)return
  const photo=preview.querySelector('img')
  if(!photo.complete){
    preview.style.backgroundImage='url("'+h.thumb+'")'
    photo.onload=()=>{preview.style.backgroundImage='';animate(photo,[{opacity:.6},{opacity:1}],165)}
  }
  photo.onerror=()=>{photo.hidden=true;const retry=document.createElement('button');retry.className='retry';retry.textContent='重新加载证书';retry.onclick=()=>openAward(index,items);preview.append(retry)}
  enableZoom(preview,$('.zoom'))
  if(photo.complete&&!photo.naturalWidth)photo.onerror()
}
function goToView(){
  const hash=location.hash.slice(1)
  if(tourRoom.open){closeRoom();return}
  if(hash==='ai-tour'){
    history.replaceState(null,'',location.pathname+location.search+'#ai')
    $('#ai').scrollIntoView({behavior:'instant'})
    interview()
    return
  }
  const lab=hash.startsWith('play-')?indexOfSlug.get(hash.slice(5)):null
  if(lab){
    const forward=history.state?.lab
    if(!forward)history.replaceState(null,'',location.pathname+location.search+'#works')
    const guided=history.state?.interview&&engineering.includes(lab)
    tour(lab,guided?engineering:sequenceList,!!forward)
    if(guided)coachStep('prompt')
    return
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
    const records=list.includes(record)?list:honors
    openAward(records.indexOf(record),records)
  }
  else if(modal.open)restore()
}
window.addEventListener('popstate',goToView)
window.addEventListener('keydown',e=>{
  if(playing){finish();if(e.key!=='Tab')e.preventDefault();return}
  // Handle stacked dialogs before native CloseWatcher dismisses the top
  // dialog. Two quick Escape presses should not discard the underlying notes.
  if(e.key==='Escape'&&tourRoom.open&&!soundMenu.getClientRects().length){
    e.preventDefault()
    if(!e.repeat)leaveLayer()
    return
  }
  if(e.target.matches('input,video,canvas,select')||e.target.closest('.experiment') || e.altKey||e.metaKey||e.ctrlKey)return
  const delta=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
  if(!delta)return
  if(tourRoom.open)browse(delta)
  else if(modal.open)step?.(delta)
  else if(e.target.closest('.figure'))character?.rotate(delta*Math.PI/4)
  else if(e.target.closest('.shelf')){selectAward(focusAward+delta);if(e.target.closest('.rack'))rack.children[focusAward].focus({preventScroll:true})}
  else if(!reel.hidden&&Math.abs(reel.getBoundingClientRect().top)<innerHeight*.52)change(current+delta)
  else if(e.target.closest('#cover'))studio.turn(delta)
  else return
  e.preventDefault()
})

let ticking=false
function frame(){
  ticking=false
  const h=innerHeight,y=scrollY
  $('#header').classList.toggle('scrolled',y>32)
  $('#header').style.setProperty('--scroll',y/Math.max(1,document.documentElement.scrollHeight-h))
  const workHere=$('#works').getBoundingClientRect().top<h*.4||!reel.hidden&&reel.getBoundingClientRect().top<h*.4
  const here=$('#about').getBoundingClientRect().top<h*.4||y+h>=document.documentElement.scrollHeight-5?3:$('#honors').getBoundingClientRect().top<h*.4?2:workHere?1:0
  $$('nav a').forEach((a,i)=>{
    if(a.classList.contains('on')!==(i===here))a.classList.toggle('on',i===here)
    if(i===here&&!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location')
    if(i!==here&&a.hasAttribute('aria-current'))a.removeAttribute('aria-current')
  })
  const offset=reel.hidden?0:Math.max(0,-reel.getBoundingClientRect().top)
  stage.style.setProperty('--film',simple?0:Math.min(1,offset/h))
  if(!simple){
    $('#top').style.setProperty('--passing',Math.min(1,offset/(.84*h)))
    if(y<=coverPage.offsetHeight+100)coverPage.style.setProperty('--scrollY',Math.min(1,y/h))
    const indexY=$('#works').getBoundingClientRect().top
    $('#works').style.setProperty('--arrival',Math.max(0,Math.min(1,(h-indexY)/(.68*h))))
  }
  $('.shelf').style.setProperty('--rise',simple?0:Math.max(0,Math.min(1,($('.shelf').getBoundingClientRect().top/h-.18)*1.25)))
  exhibit.style.setProperty('--depth',simple?0:Math.min(1,offset/h))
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
const coach=$('#coach'),showCoach=$('#showCoach')
// On narrow screens the note sits in the layout between the portrait
// and its controls, so a longer prompt can wrap without covering the face.
figure.querySelector('.figureTools').before(coach)
const [askAI,validate,hideCoach]=coach.querySelectorAll('button')
function coachStep(step){
  if(step&&!$('#insight').hidden)explain(false)
  const entering=coach.hidden
  coach.hidden=!step
  showCoach.setAttribute('aria-expanded',!!step)
  if(!step)return
  const m=methodFor(activeWork)
  askAI.setAttribute('aria-pressed',step==='prompt')
  validate.setAttribute('aria-pressed',step==='check')
  $('#coach small').textContent=m.label+'示例'
  $('#coach p').textContent=m[step]
  if(entering)animate(coach,[{opacity:.2,translate:'0 9px'},{opacity:1,translate:'0'}],190)
  else animate($('#coach p'),[{opacity:.2,translate:'0 4px'},{opacity:1,translate:'0'}],180)
}
showCoach.onclick=()=>{tone('filter');coachStep(coach.hidden?'prompt':null)}
askAI.onclick=()=>coachStep('prompt')
validate.onclick=()=>coachStep('check')
hideCoach.onclick=()=>{coachStep(null);showCoach.focus({preventScroll:true})}
function welcome(p){
  $('.guideText span').textContent='《'+p.title+'》 · '+p.action
  figure.dataset.cue=p.prop
  figure.style.setProperty('--tint',color(p))
}
function explain(open=$('#insight').hidden){
  if(!tourRoom.open){tour(recent);origin.ask=true;return}
  if(!session&&open)return
  if(open)coachStep(null)
  $('#insight').hidden=!open
  $('#hint').setAttribute('aria-pressed',open)
  $('#hint').textContent=open?'收起':'提示'
  character?.hint?.(open)
  if(!open)return
  $('#insight span').textContent=session.hint()
  tone('hint')
  animate($('#insight'),[{translate:'0 8px',scale:.96,opacity:0},{translate:'0 0',scale:1,opacity:1}],240)
}
$('#hint').onclick=()=>explain()
$('#insight button').onclick=()=>explain(false)
function perform(){
  if(tourRoom.open)session?.advance()
  else if(homeBase.dataset.view==='ai')interview()
  else tour(recent)
}
function refreshHome(){
  if(!homeBase.contains(figure))return
  if(homeBase.dataset.view==='flight')flight.refresh()
  else character?.cue('companion')
}
function setProfileMode(view){
  const air=view==='flight'
  if(!air&&homeBase.dataset.view==='flight'){
    voyage.cancel()
    flight.end(true)
  }
  homeBase.dataset.view=view
  for(const btn of $$('#profileMode button'))btn.setAttribute('aria-pressed',btn.dataset.mode===view)
  $('#motorPanel').hidden=!air
  $('#evidence').hidden=air
  $('.bioHelp').textContent=air?'拖动旋转 · 点无人机起降':'拖动旋转 · 点 AI 伙伴'
  flight.wake()
  refreshHome()
}
function mount(){
  if(character)return
  if(!loading){
    holder.classList.add('preparing')
    loading=mountPortrait().finally(()=>{loading=null})
  }
  return loading
}
async function mountPortrait(){
  try{
    const {createPortrait}=await import('./portrait.js')
    character=createPortrait(holder,{reduced:simple,full:requestedMotion==='full',
      onActivate:()=>tourRoom.open||homeBase.dataset.view==='flight'?explain():interview(),
      onProp:perform,onAircraft:flight.toggle})
    $('#leftTurn').onclick=()=>{tone('turn',0);character.rotate(-Math.PI/4)}
    $('#rightTurn').onclick=()=>{tone('turn',1);character.rotate(Math.PI/4)}
    $('#reset').onclick=()=>{character.reset();tone('rewind')}
    if(tourRoom.open){character.cue(activeWork.prop);session?.sync()}
    else refreshHome()
  }catch(error){
    console.warn('3D 初始化失败，使用静态渲染。',error)
    holder.classList.remove('preparing')
    holder.innerHTML='<img src="./art/portrait.webp" alt="杨炜晨三维形象正面渲染">'
    figure.querySelector('.figureTools').hidden=true
    const retry=document.createElement('button')
    retry.className='retry'
    retry.textContent='静态肖像 · 重试 3D'
    retry.onclick=()=>{holder.replaceChildren();figure.querySelector('.figureTools').hidden=false;mount()}
    holder.append(retry)
  }
}
const menu=()=>selectProject.innerHTML=walk.map((p,i)=>'<option value="'+i+'">'+edition(p)+'　'+esc(p.title)+'</option>').join('')
function browse(delta){pick((turn+delta+walk.length)%walk.length)}
let generation=0,completed=false,completionTimer
async function pick(n){
  const token=++generation
  completed=false
  clearTimeout(completionTimer)
  $('#forwardOne').textContent='下一件 →'
  explain(false)
  const lastScene=$('#scene .experiment')
  const dir=n<turn?-1:1
  if(lastScene)lastScene.getAnimations().forEach(a=>a.cancel())
  session?.destroy();session=null
  turn=n;const p=activeWork=walk[n]
  if(!coach.hidden)coachStep('prompt')
  hush();tone(walk.length>1&&n===walk.length-1&&walk.length<=12?'route':'film');touchProject(p)
  character?.cue(p.prop)
  $('#scene').replaceChildren()
  if(tourRoom.scrollTop>0)tourRoom.scrollTop=0
  selectProject.value=String(n)
  $('#backOne').disabled=$('#forwardOne').disabled=walk.length<2
  $('#nowAt').textContent=(n+1)+' / '+walk.length+' ▾'
  $('#labTitle').textContent=p.title
  $('#prompt').textContent=({
    'dianqi-practice-lab':'一片云经过，峰顶会往哪儿走？',
    'phyllotaxis':'再点亮一圈，螺旋会变成什么样？',
    'nengce-pilot':'同样买 10 千瓦时，深夜能少付多少？',
    'motion-observatory':'先猜一猜，松手后会弹几次？',
    'weichen-career-lab':'两份课表写的学时不同，你会怎么答复？'
  })[p.slug]||p.action
  $('#sectionName').textContent=p.subject+'  /  互动示意'
  $('#bench').dataset.slug=p.slug
  $('#undo').disabled=true
  $('#doIt').disabled=true
  $('#prompt').removeAttribute('title')
  $('#dock').style.setProperty('--sceneLight',color(p))
  animate($('#labTitle'),[{translate:dir*15+'px 0',opacity:.1},{opacity:1,translate:'0 0'}],255)
  if(visiting)history.replaceState({...history.state,lab:p.slug},'','#play-'+p.slug)
  try{
    labModule??=await import('./experiments.js')
    if(generation!==token||!tourRoom.open)return
    session=labModule.mountExperiment($('#scene'),p,(value,progress=false,meta={})=>{
      if(generation!==token)return
      $('#undo').disabled=!meta.canUndo
      character?.react?.(value,progress,meta)
      if(meta.initial||meta.cancelled){
        if(meta.cancelled)tone('cancel')
        return
      }
      if(!$('#insight').hidden)explain(false)
      tone(p,value,progress,meta)
      if(!progress){
        if(!coach.hidden)coachStep('check')
        animate($('#prompt'),[{translate:'0 4px'},{translate:'0'}],200)
        animate($('.ex-result'),[{opacity:.45,translate:'0 4px'},{opacity:1,translate:'0 0'}],235)
        if(walk.length>1&&walk.length<=12&&turn===walk.length-1&&!completed){
          completed=true
          $('#forwardOne').textContent='结束串讲 ✓'
          completionTimer=setTimeout(()=>{if(token===generation)tone('complete')},420)
        }
      }
    })
    session.sync()
    if(origin.ask){origin.ask=false;explain(true)}
    $('#doIt').disabled=false
    animate($('#scene'),[{translate:'9px 0',scale:'.97'},{translate:'0',scale:'1'}],245)
  }catch(e){
    console.error(e)
    $('#scene').textContent='互动资源暂时无法载入，可在作品详情中打开原作。'
  }
}
// Use the source's live bounds so a lens can open from the hero, a tile, or the portrait.
function openLens(anchor){
  if(simple||!anchor)return
  const a=anchor.getBoundingClientRect(),r=tourRoom.getBoundingClientRect()
  if(!a.width||!a.height||a.top>innerHeight||a.bottom<0)return
  const x=Math.max(0,Math.min(r.width,a.left+a.width*.5-r.left))
  const y=Math.max(0,Math.min(r.height,a.top+a.height*.5-r.top))
  const radius=Math.hypot(Math.max(x,r.width-x),Math.max(y,r.height-y))
  const iris=n=>'circle('+n+'px at '+x+'px '+y+'px)'
  animate(tourRoom,[{clipPath:iris(Math.min(a.width,a.height)*.39),opacity:.65},
    {opacity:1,offset:.26},{clipPath:iris(radius+15)}],392)
  animate($('#bench'),[{translate:'0 12px',opacity:.15},{translate:'0',opacity:1}],280,85)
}
function returnLens(anchor){
  if(simple||!anchor?.isConnected)return
  const a=anchor.getBoundingClientRect()
  if(!a.width||!a.height||a.top>innerHeight||a.bottom<0)return
  const ring=document.createElement('i')
  ring.setAttribute('aria-hidden','true')
  ring.className='returnLens'
  const d=Math.max(54,Math.min(a.width,a.height)*.94)
  Object.assign(ring.style,{width:d+'px',height:d+'px',left:a.left+(a.width-d)/2+'px',top:a.top+(a.height-d)/2+'px'})
  ;(modal.open?modal:document.body).append(ring)
  const glide=animate(ring,[{scale:2.7,opacity:0},{scale:1.15,opacity:.78,offset:.66},{scale:.66,opacity:0}],370)
  glide.onfinish=glide.oncancel=()=>ring.remove()
  animate(anchor,[{scale:'.97'},{scale:'1.026',offset:.55},{scale:'1'}],335)
}
function tour(p=recent,line=sequenceList,viaHistory=false){
  finish()
  if(tourRoom.open)return
  const route=Array.isArray(line)&&line.includes(p)?line:sequenceList
  walk=route.slice()
  const focus=document.activeElement
  const anchor=viaHistory?null:modal.open?$('.liveDemo'):
    scrollY<coverPage.offsetHeight*.58?$('#inHand'):
    focus?.closest('.tile')?.querySelector('.visual')||(figure.contains(focus)?$('#resume'):focus!==document.body?focus:null)
  origin={y:scrollY,focus,anchor}
  $('#homeBase').style.minHeight=figure.offsetHeight+'px'
  $('#dock').append(figure)
  hideMixer()
  tourRoom.showModal()
  animate($("#dock"),[{opacity:.2,scale:.9,translate:"-4% 2%"},{opacity:1,scale:1,translate:"0 0"}],410)
  tourRoom.scrollTop=0
  openLens(anchor)
  $('#endTour').focus({preventScroll:true})
  document.getElementById('missing-link')?.remove()
  if(!viaHistory)history.pushState({...history.state,lab:p.slug,interview:line===engineering},'','#play-'+p.slug)
  visiting=true
  menu();pick(walk.indexOf(p));mount()
}
function exitLab(){
  if(visiting&&history.state?.lab)history.back()
  else closeRoom()
}
function closeRoom(){
  if(!tourRoom.open)return
  explain(false);coachStep(null);hideMixer();clearTimeout(completionTimer)
  visiting=false;generation++
  session?.destroy();session=null
  hush()
  tourRoom.close()
  $('#scene').replaceChildren()
  homeBase.append(figure)
  refreshHome()
  $('#homeBase').style.minHeight=''
  origin.focus?.focus({preventScroll:true})
  window.scrollTo({top:origin.y,behavior:'instant'})
  if(!nextDetail)returnLens(origin.anchor)
  if(nextDetail){
    const p=nextDetail;nextDetail=null
    if(!modal.open||detailProject!==p)openProject(p.id)
  }
}
selectProject.onchange=()=>pick(+selectProject.value)
$('#forwardOne').onclick=()=>completed?exitLab():browse(1)
$('#backOne').onclick=()=>browse(-1)
$('#doIt').onclick=()=>perform()
function restoreStep(undo){
  clearTimeout(completionTimer);completed=false
  $('#forwardOne').textContent='下一件 →'
  explain(false);hush();session?.reset(undo);tone('rewind')
  if(!coach.hidden)coachStep('prompt')
}
$('#rewind').onclick=()=>restoreStep(false)
$('#undo').onclick=()=>restoreStep(true)
$('#toWork').onclick=()=>{nextDetail=activeWork;exitLab()}
$('#endTour').onclick=exitLab
function leaveLayer(){
  if(!$('#insight').hidden)explain(false)
  else if(!coach.hidden)hideCoach.click()
  else exitLab()
}
tourRoom.oncancel=e=>{e.preventDefault();leaveLayer()}
tourRoom.onclick=e=>{if(e.target===tourRoom)exitLab()}
const studio=setupStudio({indexOfSlug,simple:()=>simple,tone,icon,openProject,tour})
$('#tour').onclick=()=>tour($('#ai').getBoundingClientRect().bottom>innerHeight*.35?studio.project():recent)
$('.hostFace').onclick=()=>tour(featured[current])
$('#resume').onclick=()=>tour(recent)
$('#aiIntro').onclick=interview
for(const link of $$('#evidence a'))link.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  openProject(indexOfSlug.get(link.hash.slice(6)).id,link)
}
welcome(recent)
const voyage=initVoyage({flight,crew:()=>character,prepare:mount,simple:()=>simple,tone,finish,hideMixer})
setProfileMode(homeBase.dataset.view)
for(const btn of $$('#profileMode button'))btn.onclick=()=>{
  if(btn.dataset.mode===homeBase.dataset.view)return
  setProfileMode(btn.dataset.mode)
  history.replaceState(history.state,'',btn.dataset.mode==='flight'?'#homeBase':'#about')
  tone('filter')
}
window.addEventListener('hashchange',()=>{
  if(flightLink()||location.hash==='#about'){
    const view=flightLink()?'flight':'ai'
    if(homeBase.dataset.view!==view)setProfileMode(view)
  }
})
const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){observer.disconnect();mount()}
},{rootMargin:'480px'})
observer.observe(holder)
awards()
gallery()
if(location.hash==='#screening')present(recent)
goToView()
pref.addEventListener('change',()=>{
  if(['full','reduced'].includes(requestedMotion))return
  voyage.cancel()
  simple=pref.matches||light
  document.documentElement.classList.toggle('simple',simple)
  if(simple)finish()
  if(character){character.dispose();character=null;mount()}
  frame()
})
// Light follows free scrolling. A scaled-down renderer only paints on demand.
const lamp=$('.orbit span')
function orbit(){
  if(simple||stage.getBoundingClientRect().bottom<0||tourRoom.open||modal.open)return
  lamp.style.setProperty('--travel',Math.min(1,scrollY/Math.max(1,stage.clientHeight)))
}
window.addEventListener('scroll',orbit,{passive:true})
orbit()
$('#works').addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('#works').classList.contains('filtering')){
    foldFilters(false);$('#filterControl').focus()
  }
})
