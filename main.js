import { projects } from './projects.js'
import { honors } from './honors.js'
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
  const y=mobile?-innerHeight*.19:0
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
  animate(keyboard,[{scale:'1'},{scale:'.955',offset:.18},{scale:'1.02',offset:.58},{scale:'1'}],660)
}
$('.command').onclick=()=>openProject(0)
$('.shift').onclick=()=>change(current+1)
const thumbs=$('.thumbnails'), art=$('.otherArt'), featured=projects.slice(0,4)
thumbs.innerHTML=featured.map((p,i)=>'<button class="thumb" aria-label="切换到'+p.title+'" aria-current="'+(i===0)+'" style="background-image:url('+(i?cover(i):'./art/board.webp')+')"></button>').join('')+'<a href="#works" aria-label="作品索引">'+icon('grid')+'</a>'
function change(index) {
  finish()
  current=(index+featured.length)%featured.length
  feedback()
  const p=projects[current]
  $('#heroTitle').textContent=p.title
  $('#kind').textContent=p.kind
  $('#intro').innerHTML=p.intro.join('<br>')
  $('#original').href=p.url
  $('.counter strong').textContent=num(current+1)
  $('.counter b').style.width=(current+1)*25+'%'
  $$('.thumb').forEach((b,i)=>b.setAttribute('aria-current',current===i))
  instrument.hidden=!!current
  keyboard.setAttribute('aria-pressed','false')
  keyboard.title='切换至俯视角度'
  art.hidden=!current
  if(current) art.innerHTML='<img src="'+cover(current)+'" alt="查看'+p.title+'详情">'
  animate($('.pitch'),[{opacity:.1,translate:'0 22px'},{opacity:1,translate:'0'}],480)
  animate(current?art:instrument,[{opacity:0,scale:'.82',rotate:'-4deg'},{opacity:1,scale:'1',rotate:'0deg'}],580)
}
$$('.thumb').forEach((e,i)=>e.onclick=()=>change(i))
$('.controls .next').onclick=()=>change(current+1)
$('.controls .prev').onclick=()=>change(current-1)
$('#details').onclick=art.onclick=()=>openProject(current)
const exhibit=$('.exhibit')
let x0=null
exhibit.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')x0=[e.clientX,e.clientY]})
exhibit.addEventListener('pointerup',e=>{
  if(!x0)return
  const dx=e.clientX-x0[0], dy=e.clientY-x0[1]
  x0=null
  if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.5){
    exhibit.addEventListener('click',ev=>{ev.stopImmediatePropagation();ev.preventDefault()},{capture:true,once:true,signal:AbortSignal.timeout(280)})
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
const palette=['#e4e2db','#d7e4df','#e4eefc','#162530','#e3e9de','#ebeff6','#e1e1ce','#202f39']
function gallery(type=''){
  const items=projects.filter(p=>!type||p.type===type)
  $('#gallery').innerHTML=items.map(p=>'<button class="tile" data-id="'+p.id+'"><div class="visual '+([2,3,5].includes(p.id)?'full':'')+'" style="--tile:'+palette[p.id]+'"><img loading="lazy" src="'+cover(p.id)+'" alt="'+p.slides[0]+'"></div><div class="meta"><b>'+p.title+'</b><span>'+p.kind+' ↗</span></div><p>'+p.brief+'</p></button>').join('')
  $$('.tile').forEach((el,i)=>{
    if([2,3].includes(+el.dataset.id))el.classList.add('wideArt')
    el.onclick=()=>openProject(+el.dataset.id)
    if(type)animate(el,[{opacity:.1,translate:'0 15px'},{opacity:1,translate:'0'}],380,i*40)
  })
  frame()
}
const highlights=[0,1,6,9]
const curated=[...highlights.map(i=>honors[i]),...honors.filter((_,i)=>!highlights.includes(i))]
let expanded=false,list=curated,awardType=''
function awards(type=awardType,showAll=false){
  awardType=type
  expanded=showAll
  list=type?honors.filter(h=>h.category===type):curated
  const group=expanded?list:list.slice(0,4)
  $('.awards').innerHTML=group.map(h=>'<button class="award"><div class="certificate"><img alt="'+h.title+'展图" loading="lazy" src="'+h.thumb+'"></div><div class="stats"><b>'+h.level+'</b>'+h.date+'</div><strong>'+h.title+'</strong><p>'+h.award+'</p><small>'+h.issuer+'</small></button>').join('')
  $$('.award').forEach((b,i)=>b.onclick=()=>openAward(i))
  const more=$('#moreAwards')
  more.hidden=list.length<=4
  more.textContent=expanded?'收起档案 ↑':'展开全部 '+list.length+' 份档案 ↓'
  more.setAttribute('aria-expanded',expanded)
  schedule()
}
$('#moreAwards').onclick=()=>{
  awards(awardType,!expanded)
  if(!expanded)$('#honors').scrollIntoView({behavior:'instant'})
}
filters($('#workFilters'),projects.map(p=>p.type),gallery)
filters($('#awardFilters'),honors.map(h=>h.category),type=>awards(type))

const modal=$('#modal'),inside=$('.inside')
let before, step=null
function show(body,view){
  inside.innerHTML=body
  if(!modal.open){
    before={focus:document.activeElement,y:scrollY}
    if(history.state?.view!==view)history.pushState({view},'', '#'+view)
    modal.showModal()
  }else history.replaceState({view},'','#'+view)
  inside.scrollTo({top:0,behavior:'instant'})
  modal.scrollTop=0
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
  before.focus?.focus({preventScroll:true})
  window.scrollTo({top:before.y,behavior:'instant'})
}
modal.oncancel=e=>{e.preventDefault();dismiss()}
$('.close').onclick=dismiss
modal.onclick=e=>{if(e.target===modal)dismiss()}
function openProject(i){
  const p=projects[i]
  const link=(text,url,css)=>'<a class="'+css+'" href="'+url+'" target="_blank" rel="noopener">'+text+icon('out')+'</a>'
  const items=p.video?['播放短片',...p.slides]:p.slides
  show(`<div class="caseStudy" style="--mat:${palette[i]}">
    <div class="mediaPanel">
      <div class="showcase"></div>
      <div class="switcher">${items.map(label=>'<button>'+label+'</button>').join('')}</div>
    </div>
    <div class="copy">
      <div class="caseHeading"><div class="eyebrow">${num(i+1)} / ${p.en.toUpperCase()}</div>
      <h2 id="modalTitle">${p.title}</h2></div>
      <div class="story"><p>${p.story}</p><h3>我的工作</h3><p>${p.role}</p><h3>项目成果</h3><p>${p.result}</p></div>
      <div class="actions">${link('访问原作',p.url,'primary')}${link('GitHub 源码',p.repo,'smallLink')}</div>
    </div></div>`,'work-'+p.slug)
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
  // A browser can suppress the first synthetic click immediately after panning.
  button.addEventListener('touchend',e=>{
    if(!e.cancelable||e.changedTouches.length!==1)return
    const finger=e.changedTouches[0]
    const r=button.getBoundingClientRect()
    if(finger.clientX<r.left||finger.clientX>r.right||finger.clientY<r.top||finger.clientY>r.bottom)return
    // Resizing the image moves the toolbar. Avoid a second tap on the image below it.
    e.preventDefault()
    zoom(e)
  },{passive:false})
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
  show('<div class="zoomview"><img alt="'+h.title+' · 已脱敏证书" src="'+h.image+'"></div><div class="tools"><button class="circle prev" aria-label="上一份证书">'+icon('right')+'</button><span>'+(index+1)+' / '+list.length+'</span><button class="circle next" aria-label="下一份证书">'+icon('right')+'</button><button class="zoom" aria-pressed="false">放大 ＋</button></div><div class="certificateCopy"><b>'+h.level+' · '+h.award+'</b><h2 id="modalTitle">'+h.title+'</h2><p>'+h.issuer+' · '+h.date+'</p></div>','record-'+(honors.indexOf(h)+1))
  step=d=>openAward(index+d)
  $('.tools .prev').onclick=()=>step(-1)
  $('.tools .next').onclick=()=>step(1)
  enableZoom($('.zoomview'),$('.zoom'))
}
function goToView(){
  const hash=location.hash.slice(1)
  const project=projects.find(p=>'work-'+p.slug===hash)
  const record=honors[Number(hash.split('record-')[1])-1]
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
  exhibit.style.setProperty('--depth',simple?0:Math.min(1,y/h))
  for(const el of $$('.sectionHead,.certificate')){
    const v=el.getBoundingClientRect().top/h
    el.style.setProperty(el.classList.contains('sectionHead')?'--enter':'--rise',simple?0:Math.max(0,Math.min(1,(v-.6)*2.4)))
  }
  for(const visual of $$('.visual')){
    const pos=visual.getBoundingClientRect()
    visual.style.setProperty('--lift',simple?0:Math.max(0,Math.min(1,(pos.top/h-.26)*1.5)))
  }
}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
window.addEventListener('scroll',schedule,{passive:true})
window.addEventListener('resize',schedule)
awards()
gallery()
goToView()
const holder=$('#portrait')
let character
async function mount(){
  try{
    const {createPortrait}=await import('./portrait.js')
    character?.dispose()
    character=createPortrait(holder,{reduced:simple})
    $('#leftTurn').onclick=()=>character.rotate(-Math.PI/4)
    $('#rightTurn').onclick=()=>character.rotate(Math.PI/4)
    $('#reset').onclick=()=>character.reset()
  }catch(error){
    console.warn('3D 初始化失败，使用静态渲染。',error)
    holder.innerHTML='<img src="./art/portrait.webp" alt="杨炜晨三维形象正面渲染">'
    $('.figureTools').textContent='当前设备无法显示交互模型 · 静态渲染'
  }
}
const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){observer.disconnect();mount()}
},{rootMargin:'480px'})
observer.observe(holder)
pref.addEventListener('change',()=>{
  if(['full','reduced'].includes(requestedMotion))return
  simple=pref.matches||light
  document.documentElement.classList.toggle('simple',simple)
  if(simple)finish()
  if(character)mount()
  frame()
})

