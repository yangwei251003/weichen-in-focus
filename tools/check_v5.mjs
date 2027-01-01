// Browser checks. Exported functions are self-contained for page.evaluate.
// Run against an isolated preview with ?motion=reduced, not a visitor's page.
export function checkWorkshop(){
  const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
  const errors=[],readings={},checked={}
  const test=(valid,reason)=>{if(!valid)errors.push(reason)}
  const read=()=>$('.readout strong').innerText
  const choose=i=>$('.panelKeys').children[i].click()
  const input=v=>{
    const x=$('.testbed input')
    x.value=v
    x.dispatchEvent(new Event('input',{bubbles:true}))
  }
  const cases=['solar','board','scope','lamp','parcel','calc']
  for(const [i,key] of cases.entries()){
    $('.caseTabs').children[i].click()
    const current=()=>new URL(location.href).searchParams.get('case')
    test(current()===key&&location.hash==='#ai','URL '+key)
    const mark=read()
    for(let k=0;k<3;k++){
      $('.playCase').click()
      test($('#trial').children[k].ariaPressed==='true','trial '+key+' step '+k)
      test($('.advice').textContent.includes(['我提问','AI 协助','我验证'][k]),'perspective '+key+k)
    }
    readings[key]=all('#trial b').map(x=>x.innerText)
    test(readings[key].every(x=>/[0-9]/.test(x)),'receipt '+key)
    const expected={
      solar:['100.0%','33.4%','100.0%'],board:['0','128','129'],
      scope:['2.50 V','1.67 V','1.25 V'],lamp:['137.508°','144.0°','135.0°'],
      parcel:['0°','90°','90°'],calc:['¥ 4.65','¥ 0.50','¥ 3.75']
    }
    test(readings[key].join(' ')==expected[key].join(' '),'receipt numbers '+key)
    $('.clearCase').click()
    test(read()===mark&&$('#trial').hidden,'reset '+key)
    $('.playCase').click()
    if(!i){
      let last=0
      for(let v=20;v<=100;v++){
        input(v)
        const w=parseFloat(read())
        test(w>last && w<=v,'solar monotonic '+v)
        last=w
      }
      test($('#actual').getAttribute('d')===$('.reference').getAttribute('d'),'sunny curve')
      checked.light=81
    }
    if(i===1){
      choose(0)
      const bits=all('.logicBit'),seen=new Set()
      for(let v=0;v<256;v++){
        const code=v^(v>>1)
        if(v)bits[7-Math.log2(v&-v)].click()
        const actual=bits.map(b=>b.querySelector('span').textContent).join('')
        test(parseInt(actual,2)===code,'LED state '+code)
        test(read().split('/').every(n=>Number(n)===code),'byte '+code)
        seen.add(actual)
      }
      checked.ledStates=seen.size
    }
    if(i===2){
      const volts=['2.50 V','2.00 V','1.67 V','1.25 V']
      for(const [k,v] of volts.entries()){
        choose(k)
        test(read()===v,'volts '+v)
        test(!!Number($('#loadR').style.opacity)===!!k,'load connection '+v)
      }
      checked.loads=volts.length
    }
    if(i===3){
      for(const [k,n] of [144,5,8].entries()){
        choose(k)
        const rays=all('.bead').map(d=>{
          const a=Math.atan2(d.cy.baseVal.value,d.cx.baseVal.value)
          // +π and −π represent the same ray. Round before wrapping.
          return (Math.round(a*18000/Math.PI)+36000)%36000
        })
        test(rays.length===144 && new Set(rays).size===n,'lamp rays '+n)
      }
      checked.lights=all('.bead').length
    }
    if(i===4){
      for(let v=0;v<=100;v++){
        input(v)
        const pts=all('.faces polygon').map(f=>[...f.points].map(p=>[p.x,p.y]))
        const same=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<.001
        test(pts.length===7&&pts.flat().every(([x,y])=>x>=0&&x<=500&&y>=0&&y<=236),'carton bounds '+v)
        test(same(pts[1][3],pts[6][0])&&same(pts[1][2],pts[6][1]),'lid hinge '+v)
        if(v===100)test(same(pts[6][3],pts[4][3])&&same(pts[6][2],pts[4][2]),'closed carton')
      }
      checked.folds=101
    }
    if(i===5){
      for(let n=1;n<=20;n++){
        input(n)
        const a=(n>=10?2.5:3)*n+6,b=3.15*n
        const amounts=[...all('.plot .digit'),$('.readout strong')].map(e=>Number(e.textContent.slice(2)))
        test([a,b,Math.abs(a-b)].every((v,k)=>Math.abs(v-amounts[k])<.001),'total '+n)
      }
      checked.quantities=20
    }
    test($('#trial').hidden,'manual takeover '+key)
    $('.clearCase').click()
    test(read()===mark,'second reset '+key)
  }
  return {checked,readings,errors}
}

// Start on #works, with an empty query, default mode and no active filters.
export async function checkArchive({images=false}={}){
  const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
  const errors=[],titles=new Set(),prompts=new Set(),checks=new Set(),srcs=new Set()
  const assert=(ok,msg)=>{if(!ok)errors.push(msg)}
  const choose=id=>{const m=$('#method');m.value=id;m.dispatchEvent(new Event('change'))}
  const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve))
  const query=str=>{const input=$('#searchbox');input.value=str;input.dispatchEvent(new Event('input'))}
  $('#latest').click()
  assert($('#count').textContent==='11','edition 4.6 selection')
  query('羽毛球')
  assert(all('.tile').length===2,'sports search')
  query('BOM')
  assert(all('.tile').length===1&&$('.tile b').textContent==='选价','BOM search')
  $('#latest').click()
  assert(!$('#searchbox').value,'clear query')
  $('#allAtOnce').click()
  const methods={}
  for(const option of all('#method option').slice(1)){
    choose(option.value)
    const label=option.textContent,tiles=all('.tile')
    methods[label]=tiles.length
    assert(tiles.length>0&&tiles.every(t=>t.querySelector('.useAI').textContent.includes(label)),label)
  }
  assert(Object.values(methods).reduce((a,b)=>a+b,0)===107,'AI methods coverage')
  choose('model')
  query('分压')
  assert(!!$('.tile [data-pin="benchlab-studio"]'),'combined filters')
  query('no-such-xyz123')
  assert(!$('#empty').hidden,'empty state')
  $('#empty button').click()
  assert($('#method').value===''&&$('#count').textContent==='107','reset method')
  for(const button of all('#workFilters button').slice(1)){
    button.click()
    assert(all('.tile').length===Number(button.querySelector('small').textContent),'subject '+button.textContent)
  }
  $('#workFilters button').click()
  const list=all('.tile')
  assert(list.length===107,'archive count')
  assert(list[0].querySelector('b').textContent==='电气实训台','ranking')
  assert(!list.slice(0,12).some(t=>t.querySelector('b').textContent.includes('动效观察室')),'keyboard prominence')
  for(const im of all('.tile .visual img,.rack img,#cover img,#about img'))srcs.add(im.src)
  let slides=0
  for(const [i,tile] of list.entries()){
    const title=tile.querySelector('b').textContent
    tile.querySelector('.open-card').click()
    assert($('#modalTitle').textContent===title,'title '+title)
    assert(location.hash==='#work-'+tile.querySelector('.pin').dataset.pin,'hash '+title)
    const link=$('.copy a')
    assert(link.href.startsWith('https://')||link.hash.startsWith('#play-'),'link '+title)
    const [task,check]=all('.methodBody p')
    titles.add(title);prompts.add(task.textContent);checks.add(check.textContent)
    assert(!/undefined|NaN/.test($('#methodNote').textContent),'AI note '+title)
    assert($('#methodNote summary').textContent.includes(tile.querySelector('.useAI').textContent.slice(5).trim()), 'method label '+title)
    for(const b of all('.switcher button')){
      b.click()
      const im=$('.showcase img')
      if(im){slides++;srcs.add(im.src)}
    }
    if(i%10===9)await tick()
  }
  for(const [name,items] of Object.entries({titles,prompts,checks}))assert(items.size===107,name)
  const queue=[...srcs].filter(s=>s&&!s.startsWith('data:'))
  if(images)for(let i=0;i<queue.length;i+=6)await Promise.all(queue.slice(i,i+6).map(async src=>{
    const img=new Image()
    img.src=src
    try{await img.decode()}catch{errors.push('image '+src.split('/').pop())}
  }))
  return {titles:titles.size,prompts:prompts.size,checks:checks.size,slides,methods,filesChecked:images?queue.length:0,errors}
}

// Start with the full, unfiltered tour open and the first exhibit loaded.
export async function checkRooms(){
  const $=s=>document.querySelector(s)
  const menu=$('#whichWork'),slugs=new Set(),notes=new Set(),errors=[]
  const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve))
  let undone=0
  for(let i=0;i<menu.options.length;i++){
    menu.value=i
    menu.dispatchEvent(new Event('change'))
    const id=$('#bench').dataset.slug
    const assert=(ok,msg)=>{if(!ok)errors.push(id+' '+msg)}
    slugs.add(id)
    const detail=$('.experiment output'),stage=$('#scene .ex-art')
    if(!stage||!detail?.textContent||location.hash!=='#play-'+id){errors.push('missing '+id);continue}
    const html=()=>stage.innerHTML+detail.textContent
    const initial=html()
    $('#hint').click()
    assert(!$('#insight').hidden&&$('#insight span').textContent&&!$('#insight').innerText.includes('undefined')&&initial===html(),'hint')
    $('#showCoach').click()
    const task=$('#coach p').textContent
    notes.add(task)
    assert(!$('#coach').hidden&&$('#insight').hidden&&task.length>=15,'AI note')
    $('#doIt').click()
    const after=html()
    assert(after!==initial,'motion')
    assert(!/NaN|undefined/.test(after),'finite')
    if(id==='motion-observatory'){
      // The keyboard finishes only after the keycap springs back.
      const deadline=performance.now()+1500
      while($('#coach p').textContent===task&&performance.now()<deadline)await tick()
    }
    assert(!$('#coach').hidden&&$('#coach p').textContent!==task,'validation')
    assert($('#tourRoom').scrollWidth<=$('#tourRoom').clientWidth+2,'width')
    assert($('#coach').getBoundingClientRect().bottom<=$('#tourRoom .figureTools').getBoundingClientRect().top+1,'coach controls')
    if(!$('#undo').disabled){
      $('#undo').click()
      assert(html()===initial,'undo')
      undone++
    }
    $('#rewind').click()
    assert($('#coach p').textContent===task&&html()===initial,'rewind')
    if(i%7===6)await tick()
  }
  return {tours:slugs.size,notes:notes.size,undone,errors}
}

export async function checkRecords(){
  const $=s=>document.querySelector(s)
  let errors=[],seen=new Set(),written=0
  for(let i=0;i<48;i++){
    const a=$('.zoomview img'),zoom=$('.zoom')
    if(a){
      seen.add(a.src)
      try{await a.decode()}catch{errors.push('image '+i)}
      zoom.click()
      if(!a.parentElement.classList.contains('large'))errors.push('zoom '+i)
      zoom.click()
    }else if(!zoom&&$('.written .ledger'))written++
    else errors.push('record '+i)
    $('.tools .next').click()
  }
  return {photos:seen.size,written,errors}
}

// Use a visible flight module. A phase changes midway through the transition.
// Wait for the rotor to reach its detent before checking the next command.
export async function checkMotor(){
  const $=s=>document.querySelector(s)
  const assert=(ok,note)=>{if(!ok)throw Error(note)}
  const wait=async(test,note)=>{
    const limit=performance.now()+6000
    while(!test()){
      if(performance.now()>limit)throw Error(note)
      await new Promise(requestAnimationFrame)
    }
  }
  const step=()=>+$('.phaseSteps [aria-pressed=true]').textContent
  const angle=()=>$('.motorRotor').getAttribute('transform')
  const at=i=>step()===i&&Math.abs(parseFloat(angle().slice(7))-((i-1)*60-120))<.001
  $('#driveLab').scrollIntoView({block:'center',behavior:'instant'})
  await wait(()=>$('#driveLab').dataset.visible==='true','drive hidden')
  if($('#lesson').ariaPressed==='true')$('#lesson').click()
  if($('#escTiming').hidden)$('.scopeSwitch').click()
  const pairs=[]
  for(const [i,pair] of ['14','16','36','32','52','54'].entries()){
    $('.phaseSteps button:nth-child('+(i+1)+')').click()
    await wait(()=>at(i+1),'motor step '+(i+1)+' timeout')
    const actual=['.leg[data-state=hot] .upper .part','.leg[data-state=cold] .lower .part'].map(k=>$(k).textContent)
    assert(actual.join('')==='Q'+pair[0]+'Q'+pair[1],'wrong pair '+actual)
    for(const color of ['hot','cold'])assert(document.querySelectorAll('.tooth[data-state='+color+']').length===2,'motor winding '+color)
    pairs.push(actual)
  }
  $('.advanceDrive').click()
  await wait(()=>at(1),'advance')
  const before=angle()
  $('.reverseDrive').click()
  assert(step()===4&&angle()===before,'reverse jump')
  $('.diagramTap').click()
  await wait(()=>step()===3,'reverse advance')
  $('.rateDrive').click()
  assert($('#throttle').value==='2'&&$('#lesson').ariaPressed==='true','speed')
  const start=angle()
  await wait(()=>angle()!==start,'rotor stopped')
  $('#lesson').click()
  $('.reverseDrive').click()
  $('#throttle').value=1
  $('#throttle').dispatchEvent(new Event('input',{bubbles:true}))
  $('#lesson').click()
  $('.scopeSwitch').click()
  const overflow=Math.max(...['#driveLab','.lesson','.motorLabel','.motorControls'].map(k=>$(k).scrollWidth-$(k).clientWidth))
  assert($('#escTiming').hidden&&$('#lesson').ariaPressed==='false'&&overflow<2,'reset '+overflow)
  return {pairs,reverse:true,overflow}
}
