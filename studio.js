import poses from './studio-poses.json'
import { mountInstrument } from './instruments.js'

export const cases = [
  {
    slug: 'dianqi-practice-lab', art: 'solar', title: '电气实训', short: '光伏追踪',
    ask: '一片云飘过，光伏板的功率怎么变？',
    why: '书上的曲线停在晴天。我想把一朵云移到光伏板前，再把两次的曲线叠在一起看。',
    assist: '我按实训步骤拆好工位，把三维演示和读数联动交给 AI 辅助实现。拖动一个控件，就能同时看到光照和功率变化。',
    check: '我固定温度，只改光照，检查峰值是否随光照减弱而下降，再拉回晴天，看曲线能否重合。',
    result: '8 个方向、48 个虚拟工位，10 项开放实操，其余用于预习。',
    related: ['automation-simulation-labs','nengce-pilot'],
    exact: true
  },
  {
    slug: 'chip-comics-51', art: 'board', title: '单片机学习', short: '八位灯阵',
    ask: '怎样把一串 0 和 1 讲给同学听？',
    why: '复习 51 单片机时，背下答案很快，换一个数就容易卡住。我把考点拆成对话，再让同学关上解释自己试。',
    assist: '我用 AI 生成了 13 幅分格漫画，把抽象的位权画成一盏盏灯，再把这些画面和自测题配对。',
    check: '我让每盏灯都能单独开关。点亮最左和最右两盏，核对十进制是不是 129，再试试十六进制。',
    result: '74 道题可自测、乱序模考和复盘，简答与编程题留给读者复核。',
    related: ['stm32-ai-mentor','stm32f103-classroom-labs'],
    exact: true
  },
  {
    slug: 'benchlab-studio', art: 'scope', title: '工程验证', short: '带载分压',
    ask: '两只相同的电阻，电压一定对半分吗？',
    why: '我想让电路题经得起追问。如果把负载接到输出端，原来的分压结论还成立吗？',
    assist: '我把器材、预算和通过条件写进任务，借助本机 Codex 比较方案、整理接线与验证场景。',
    check: '我用并联公式独立复算。换三种负载，比较空载和带载读数，再查看实验台里的虚拟总线回放。',
    result: '能按器件追线、看指令回放。这里演示理想电路，实板仍需另测。',
    related: ['jlceda-stm32-bringup','active-inspection'],
    exact: true
  },
  {
    slug: 'phyllotaxis', art: 'lamp', title: '硬件创意', short: '叶序灯',
    ask: '只改一个角度，灯光能开出几瓣花？',
    why: '向日葵的籽排列得很密。我想把同样的排列借给灯珠，在做出实物前先试一试光纹。',
    assist: '让 AI 把灯号、角度和半径写成参数，按同一份坐标生成灯盘预览，方便换角度做对照。',
    check: '我用特殊角度检查排列。每次转 144°，五步刚好绕两圈，所以 144 颗灯应该排成五束。',
    result: '数字设计含 144 颗灯和 STM32F411 候选固件。实板与外壳配合待测。',
    related: ['8051-led-chaser','stm32-learning-workbench'],
    exact: false
  },
  {
    slug: 'foldlab-carton', art: 'parcel', title: '结构设计', short: '纸盒打样',
    ask: '一张平面纸样，折起来会是什么样？',
    why: '看刀版时，哪一面会立起来很难想象。我希望拖一个滑块，就能跟着每条折线看清成形过程。',
    assist: '我把折痕、连接边和折叠顺序讲给 AI，让它把平面坐标换算成各面的转轴和转角。',
    check: '我从展开图开始，停在半程看相邻的边，再对齐盒盖。纸厚和插舌余量还要用白样试折。',
    result: '40 款结构及变体，可对照刀版、预览和导出打样文件。',
    related: ['zhishang-youshu','campus-material-toolkit'],
    exact: false
  },
  {
    slug: 'xuanjia-local', art: 'calc', title: '生活工具', short: '元件选价',
    ask: '买十颗元件，可能比买九颗还便宜吗？',
    why: '给电子项目凑材料时，单价、数量门槛和运费经常分散在不同页面。我想直接看到整单到手价。',
    assist: '我用 Codex 按型号和封装查找报价，整理阶梯价和来源。每条报价都留着原链接，方便回查。',
    check: '我先对齐规格，再把运费加回来。试着在 9 颗和 10 颗间切换，看哪一家更合算。',
    result: '本地采购工具支持单品和物料清单。此处用示例价格，不查询实时商品。',
    related: ['relay-order-desk','lixu-prompt-studio'],
    exact: true
  }
]

const $ = selector => document.querySelector(selector)
const pic = art => './studio/' + art + '.webp'
const quick = import.meta.glob('./previews/studio-*.webp',{eager:true,query:'?inline',import:'default'})
const pad = i => String(i + 1).padStart(2, '0')
const next = (i, delta=1) => (i + delta + cases.length) % cases.length
const clamp = (x,a,b) => Math.max(a, Math.min(b,x))

function circuit() {
  const svg = $('.strands')
  // Tailor the traces to the positions of the hand, shoulder and three objects.
  const curves = [
    'M175 259 C58 293 49 516 320 552 S825 288 696 151',
    'M180 262 C77 128 324 4 566 136 S787 446 666 501',
    'M180 263 C78 367 189 487 296 470 S722 430 707 293'
  ]
  const paths=curves.map((d,i)=>'<path class="orbitLine" id="wire'+i+'" d="'+d+'"/>').join('')
  const tapes=Array.from({length:17},(_,i)=>{
    const d='M-206 '+(484+i*6)+' C 50 '+(594-9*i)+' 113 '+(89+i*16)+' 348 '+(301+6*i)+' S 703 '+(689-i*17)+' 1034 '+(303+8*i)
    return '<path class="filament" d="'+d+'"/>'
  })
  const marks=[[107,177],[640,68],[731,376],[294,533],[90,454],[459,81]].map(([x,y],i)=>
    '<g transform="translate('+x+' '+y+')">'+(i%2?'<circle class="padDot" r="4.5"/><circle r="10"/>':'<path d="M-7 0H7M0 -7V7"/>')+'</g>')
  svg.innerHTML='<defs><linearGradient id="wireInk"><stop stop-color="#ea6c2c" stop-opacity="0"/><stop offset=".13" stop-color="#ea6c2c" stop-opacity=".1"/><stop offset=".28" stop-color="#ea6c2c"/><stop offset=".86" stop-color="#ea6c2c"/><stop offset="1" stop-color="#ea6c2c" stop-opacity="0"/></linearGradient></defs>'+tapes.join('')+paths+marks.join('')+curves.map(d=>'<path class="pulse" pathLength="100" d="'+d+'"/>').join('')
}

export function setupStudio({indexOfSlug,simple,tone,icon,openProject,tour}) {
  const shell=$('#shell'), face=$('#displayPlane'), led=$('#signal'), gaze=$('.gaze')
  const partner=$('#partner'), hand=$('#inHand'), note=$('#handNote'), palm=$('#palmArt')
  const area=$('.apparatus'), group=$('#showpieces'), lab=$('#ai')
  const originals=cases.map(({slug})=>indexOfSlug.get(slug))
  const icons=new Map(cases.map(c=>[c.art,quick['./previews/studio-'+c.art+'.webp']]))
  const originalChip=palm.src
  let chosen=0, showing=-1, dispose, preload, currentPose=0, raf, started
  let cancelLook, blinkTimer, visible=false, scanning=false
  let pinned=-1, restoreHand
  const frames=[]
  const guideWire=$('#guideWire')
  circuit()
  group.innerHTML=cases.map((item,i)=>`<button type="button" data-piece="${i}" aria-controls="ai">
    <img src="${icons.get(item.art)}" width="76" height="76" alt=""><span><b>${item.title}</b><small>${item.short}</small></span>${icon('out')}</button>`).join('')
  const links=$('.satellites')
  links.innerHTML=[1,2,3].map((i,slot)=>`<button class="object object${slot}" data-piece="${i}" aria-controls="ai"
    aria-label="试一试${originals[i].title}"><img src="${icons.get(cases[i].art)}" alt=""><span>${cases[i].title}</span></button>`).join('')
  if(!navigator.connection?.saveData)for(const [i,c] of cases.entries()){
    const hi=new Image()
    hi.fetchPriority='low'
    hi.src=pic(c.art)
    hi.decode().then(()=>{
      icons.set(c.art,hi.src)
      for(const im of document.querySelectorAll('#cover [data-piece="'+i+'"] img'))im.src=hi.src
      if(showing===i)palm.src=hi.src
    },()=>{})
  }
  $('.scan').innerHTML=Array.from({length:9},(_,i)=>`<rect x="${i*24-104}" y="-37" width="14" height="74" rx="7" style="animation-delay:${i*.065}s"/>`).join('')

  // Frame poses are discrete Blender renders. The display and LED move in
  // synchrony with the projected plane. Never request the extra set on lite.
  function prime() {
    if(preload||simple()||navigator.connection?.saveData)return
    preload=Promise.all(poses.map(async(_,i)=>{
      const img=new Image()
      img.fetchPriority='low'
      img.src=pic(i?'buddy-'+i:'buddy')
      await img.decode()
      return img
    })).then(images=>frames.push(...images),()=>0)
  }
  function drawPose(i){
    if(!frames[i]||i===currentPose)return
    currentPose=i
    const {mat,led:[cx,cy]}=poses[i]
    shell.src=frames[i].src
    face.setAttribute('transform','matrix('+mat.join(' ')+')')
    led.setAttribute('cx',cx)
    led.setAttribute('cy',cy)
  }
  function look(on){
    cancelAnimationFrame(raf)
    if(simple()||!frames.length){drawPose(0);return}
    const to=on?poses.length-1:0, from=currentPose
    if(to===from)return
    started=performance.now()
    const tick=now=>{
      const u=clamp((now-started)/(Math.abs(to-from)*36),0,1)
      drawPose(Math.round(from+(to-from)*u*u*(3-2*u)))
      if(u<1&&visible&&!simple())raf=requestAnimationFrame(tick)
    }
    raf=requestAnimationFrame(tick)
  }
  function blink() {
    clearTimeout(blinkTimer)
    if(!visible||document.hidden||simple())return
    if(!scanning) $('.pupils').animate([{scale:'1 1'},{scale:'1 .08',offset:.45},{scale:'1 1'}],{duration:192})
    blinkTimer=setTimeout(blink,3900+Math.random()*2900)
  }
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    if(visible){
      if(!simple())blinkTimer=setTimeout(blink,2100)
      if(innerWidth>760&&!simple()&&!preload){
        if('requestIdleCallback' in window)requestIdleCallback(prime,{timeout:2900})
        else setTimeout(prime,2000)
      }
    }else{
      clearTimeout(blinkTimer)
      cancelAnimationFrame(raf)
      guideWire.replaceChildren()
      drawPose(0)
    }
  }).observe(area)
  document.addEventListener('visibilitychange',blink)
  $('#cover').addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||simple()||!visible)return
    const r=partner.getBoundingClientRect()
    const x=clamp((e.clientX-r.left)/r.width-.45,-.7,.8)
    const y=clamp((e.clientY-r.top)/r.height-.38,-.62,.62)
    gaze.style.translate=x*34+'px '+y*26+'px'
    area.style.setProperty('--mx',x.toFixed(3))
    area.style.setProperty('--my',y.toFixed(3))
  },{passive:true})
  $('#cover').onpointerleave=()=>{
    gaze.style.translate=''
    area.style.removeProperty('--mx');area.style.removeProperty('--my')
  }
  function wake(){
    if(simple())return
    for(const [i,path] of document.querySelectorAll('.pulse').entries()){
      path.getAnimations().forEach(a=>a.cancel())
      path.animate([{strokeDashoffset:12,opacity:0},{opacity:1,offset:.2},{opacity:.74,offset:.76},{strokeDashoffset:-100,opacity:0}],
        {duration:1050,delay:i*84,easing:'cubic-bezier(.23,.74,.23,1)'})
    }
    led.animate([{opacity:.1},{opacity:.95,offset:.47},{opacity:.14}],{duration:650})
  }
  // Send a short pulse along the actual chapter rule to the chosen object.
  // Recalculate on interaction, so responsive positioning needs no offsets.
  function connect(i){
    guideWire.replaceChildren()
    if(i<0||simple()||!visible||innerWidth<=750)return
    const rect=guideWire.getBoundingClientRect(),rule=$('.stripTitle i').getBoundingClientRect()
    const origin=hand.getBoundingClientRect(),dest=group.children[i].querySelector('img').getBoundingClientRect()
    if(rule.top>innerHeight+36||origin.bottom<0)return
    const x=origin.left+.44*origin.width-rect.left,y=origin.bottom-.03*origin.height-rect.top
    const v=rule.top-rect.top,u=dest.left+dest.width*.5-rect.left,end=dest.top+.13*dest.height-rect.top
    const branch=clamp(u,rule.left+4-rect.left,rule.right-4-rect.left)
    const junction=x-72,sign=branch>=junction?1:-1,bend=Math.min(23,Math.abs(junction-branch)*.45)
    const d=`M${x} ${y} C${x} ${y+34} ${junction} ${y+30} ${junction} ${v-32}
      Q${junction} ${v} ${junction+sign*bend} ${v} H${branch-sign*bend}
      Q${branch} ${v} ${branch} ${v+12} C${branch} ${v+24} ${u} ${v+22} ${u} ${end}`
    guideWire.innerHTML=`<path d="${d}" class="branch"/><path d="${d}" class="energy" pathLength="100" stroke-dasharray="9 110"/>
      <circle class="beam" r="4" cx="${branch}" cy="${v}"/>`
    const [base,beam,pad]=guideWire.children
    base.animate([{opacity:0},{opacity:.54,offset:.28},{opacity:0}],{duration:1060,fill:'both'})
    beam.animate([{strokeDashoffset:10},{strokeDashoffset:-101}],{duration:850,easing:'cubic-bezier(.25,.6,.6,1)',fill:'both'})
    const ping=pad.animate([{opacity:0,r:'2px'},{opacity:1,r:'5px',offset:.45},{opacity:0,r:'3px'}],{delay:450,duration:495,fill:'both'})
    ping.onfinish=()=>{if(pad.isConnected)guideWire.replaceChildren()}
  }
  window.addEventListener('resize',()=>guideWire.replaceChildren(),{passive:true})
  function resetPreview(){
    clearTimeout(restoreHand)
    restoreHand=setTimeout(()=>{if(!group.contains(document.activeElement)||!document.activeElement.matches(':focus-visible'))show(pinned,false)},1150)
  }
  function show(i,scan=true){
    clearTimeout(restoreHand)
    if(showing===i)return
    showing=i
    prime()
    const c=cases[i]
    palm.src=c?icons.get(c.art):originalChip
    if(!c){
      const chip=new Image()
      chip.src=pic('core')
      chip.decode().then(()=>{if(showing<0)palm.src=chip.src},()=>{})
    }
    note.querySelector('span').textContent=c?c.short+' ↘':'点亮芯片'
    hand.setAttribute('aria-label',c?'进入'+c.title+'案例':'点亮 AI 芯片，进入电气实训案例')
    for(const b of group.children)b.classList.toggle('active',Number(b.dataset.piece)===i)
    if(!simple()){
      if(scan)wake()
      connect(scan?i:-1)
      palm.animate([{translate:'0 16%',scale:.54,opacity:.15,rotate:'-8deg'},{translate:'0 -3%',scale:1.02,opacity:1,offset:.68},{translate:'0',scale:1,rotate:'0deg'}],{duration:385,easing:'ease-out'})
      clearTimeout(cancelLook)
      if(scan){
        look(true)
        scanning=true
        area.classList.add('processing')
      }
      cancelLook=setTimeout(()=>{
        scanning=false
        area.classList.remove('processing')
        look(false)
      },scan?620:120)
    }
  }
  function turn(delta=1){
    // The chip (-1) is part of the cycle in both directions.
    const count=cases.length+1
    const i=(showing+1+delta+count)%count-1
    pinned=i
    show(i)
    tone('route',Math.max(0,i)/5)
  }
  partner.onclick=()=>turn()
  partner.onpointerenter=prime
  hand.onpointerenter=note.onpointerenter=()=>clearTimeout(restoreHand)
  hand.onpointerleave=note.onpointerleave=resetPreview
  hand.onclick=note.onclick=()=>{pinned=showing;select(Math.max(0,showing),true)}
  for(const btn of [...links.children,...group.children]){
    const i=Number(btn.dataset.piece)
    btn.onclick=()=>{pinned=i;show(i);select(i,true)}
    btn.onpointerenter=e=>{if(e.pointerType==='mouse')show(i)}
    btn.onpointerleave=resetPreview
    btn.onblur=resetPreview
    btn.onfocus=()=>{if(btn.matches(':focus-visible'))show(i)}
  }
  lab.innerHTML=`
    <div class="sectionHead"><div><small><svg class="asterisk" aria-hidden="true"><use href="#star"/></svg>01　 /　 AI IN PRACTICE</small>
    <h2 id="workshopTitle">我和 AI 的分工</h2></div>
    <button id="tryLine">六件作品连着试 ${icon('right')}</button></div>
    <div class="caseTabs" role="group" aria-label="切换应用场景">${cases.map((c,i)=>`<button aria-pressed="${i===0}" aria-controls="caseStage"><i>${pad(i)}</i>${c.title}</button>`).join('')}</div>
    <div id="caseStage">
      <article class="projectBrief">
        <div class="caseName"><span></span><b></b></div>
        <h3 id="caseQuestion" tabindex="-1"></h3>
        <p id="caseOrigin"></p>
        <div class="exchange">
          <div><div>${icon('neural')} AI 协助</div><p id="caseAI"></p></div>
          <div><div><img src="./face.svg" width="24" height="24" alt="">我来核对</div><p id="caseCheck"></p></div>
        </div>
        <div class="caseActions"><button id="caseDetail">查看作品 ${icon('out')}</button><button id="originalLab">3D 导览 ${icon('right')}</button></div>
      </article>
      <div class="testbed"></div>
      <div class="projectOutcome"><span id="caseResult"></span><div id="caseRelated"></div></div>
    </div>`
  const tabs=[...lab.querySelectorAll('.caseTabs button')]
  function select(i,jump=false,update=true){
    const c=cases[i],p=originals[i]
    const stage=$('#caseStage')
    const dest=new URL(location.href)
    if(update){
      tone('route',i/5)
      dest.searchParams.set('case',c.art)
      dest.hash='ai'
      if(jump&&location.hash!=='#ai')history.pushState(null,'',dest)
      else history.replaceState(null,'',dest)
    }
    if(chosen!==i||!dispose){
      dispose?.()
      chosen=i
      tabs.forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i))
      $('.caseName span').textContent=pad(i)+'  /  '+p.title
      $('.caseName b').textContent=c.exact?'项目实践':'协作示例'
      $('#caseQuestion').textContent=c.ask
      $('#caseOrigin').textContent=c.why
      $('#caseAI').textContent=c.assist
      $('#caseCheck').textContent=c.check
      $('#caseDetail').dataset.title=p.title
      $('#caseResult').textContent=c.result
      $('#caseRelated').innerHTML='还可以看 '+c.related.map(id=>`<button data-related="${id}">${indexOfSlug.get(id).title} ↗</button>`).join('')
      for(const link of $('#caseRelated').children)link.onclick=()=>openProject(indexOfSlug.get(link.dataset.related).id,link)
      dispose=mountInstrument($('.testbed'),c,{tone,simple})
      if(!simple()&&update)stage.animate([{opacity:.4,translate:'0 7px'},{opacity:1,translate:'0 0'}],{duration:230,easing:'ease-out'})
    }
    if(jump){
      $('#caseQuestion').focus({preventScroll:true})
      const firstControl=lab.querySelector('.handControls').getBoundingClientRect()
      const available=innerHeight-90
      const skipHeading=firstControl.bottom-lab.getBoundingClientRect().top>available
      const target=skipHeading?lab.querySelector('.caseTabs'):lab
      target.scrollIntoView({behavior:simple()?'instant':'smooth',block:'start'})
    }
  }
  for(const [i,btn] of tabs.entries()){
    btn.onclick=()=>select(i)
    btn.onkeydown=e=>{
      if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return
      e.preventDefault()
      const k=e.key==='Home'?0:e.key==='End'?tabs.length-1:next(i,e.key==='ArrowRight'?1:-1)
      tabs[k].focus({preventScroll:true})
      select(k)
    }
  }
  $('#caseDetail').onclick=e=>openProject(originals[chosen].id,e.currentTarget)
  $('#originalLab').onclick=()=>tour(originals[chosen])
  $('#tryLine').onclick=()=>{
    tour(originals[chosen],[...originals.slice(chosen),...originals.slice(0,chosen)])
    $('#showCoach').click()
  }
  function fromURL(){
    const name=new URLSearchParams(location.search).get('case')
    const i=cases.findIndex(c=>c.art===name)
    select(Math.max(i,0),false,false)
  }
  fromURL()
  window.addEventListener('popstate',fromURL)
  return {wake,turn,project:()=>originals[showing<0||lab.getBoundingClientRect().top<innerHeight*.45?chosen:showing]}
}
