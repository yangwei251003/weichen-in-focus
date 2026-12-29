// Compact, deterministic teaching models. No API requests or model inference.
const graph=(alt,contents,view='0 0 500 236')=>`<svg class="plot" viewBox="${view}" role="img" aria-label="${alt}">${contents}</svg>`
const seq=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
const lines=(n,x0,y0,step,w)=>seq(n,i=>`<path d="M${x0} ${y0+i*step}h${w}"/>`)
const range=(name,lo,hi,step,initial)=>`<label class="wheel"><span>${name}</span><input aria-label="${name}" type="range" min="${lo}" max="${hi}" step="${step}" value="${initial}"><output></output></label>`
const options=names=>`<div class="panelKeys">${names.map((n,i)=>`<button data-key="${i}">${n}</button>`).join('')}</div>`
const el=(where,s)=>where.querySelector(s)

function sun(x,y){
  return `<g transform="translate(${x} ${y})" class="solarSun">
    ${seq(12,k=>`<path transform="rotate(${k*30})" d="M0 -25v-5"/>`)}
    <circle r="18" fill="#ff964a" stroke="none"/></g>`
}

function solar(panel,{tone}){
  const {canvas,controls,read,explain}=panel
  // Normalised demonstration with constant temperature: a monotone saturation
  // in current, a small log change in Voc, and an analytical maximum.
  function curve(g){
    const v=1+.043*Math.log(g)
    const peak=Math.pow(1/11,.1)
    const power=u=>g*v*u*(1-u**10)/(peak*(1-peak**10))
    const x=u=>207+v*267*u,y=u=>196-143*power(u)
    const point=u=>x(u).toFixed(1)+' '+y(u).toFixed(1)
    return {d:seq(101,i=>(i?'L':'M')+point(i/100)),x:x(peak),y:y(peak),power:power(peak)}
  }
  const base=curve(1)
  canvas.innerHTML=graph('左边是光伏板和云，右边是当前功率曲线与晴天参考线',`
    ${sun(63,55)}
    <g id="skyCloud"><path d="M28 92a15 15 0 0 1-3-30a23 23 0 0 1 43 0a16 16 0 1 1 6 30Z" fill="#ccd3cf"/></g>
    <g stroke="#c7d8d1" stroke-width="2.6"><path d="M86 142v46M57 192h61M69 187h38"/></g>
    <g transform="translate(41 107) skewX(-19)"><rect width="122" height="58" rx="4" fill="#3b6874" stroke="#c2ceca" stroke-width="2.5"/>
      <g stroke="#a8d4e0" stroke-width="1">${seq(5,k=>`<path d="M${(k+1)*20.33} 0v58"/>`)}${lines(2,0,19,19,122)}</g>
      <rect id="shade" fill="#0d171f" width="122" height="58" rx="4"/></g>
    <g class="gridlines">${lines(5,207,52,36,267)}${seq(7,k=>`<path d="M${207+k*44.5} 40v156"/>`)}</g>
    <path d="M207 34v162h275" class="axes"/>
    <text x="198" y="25">相对功率</text><text x="479" y="222" text-anchor="end">电压 →</text>
    <path d="${base.d}" class="reference"/><path class="trace" id="actual"/>
    <path class="pinLine"/><circle id="sunPeak" r="6" fill="#ff824f"/><text x="479" y="25" text-anchor="end" class="sunLegend">┄ 晴天</text>`)
  controls.innerHTML=range('光照',20,100,1,65)
  const input=el(controls,'input')
  function change(){
    const g=+input.value/100,{x,y,d,power}=curve(g)
    el(controls,'output').textContent=input.value+'%'
    el(canvas,'#actual').setAttribute('d',d)
    el(canvas,'#sunPeak').setAttribute('cx',x)
    el(canvas,'#sunPeak').setAttribute('cy',y)
    el(canvas,'.pinLine').setAttribute('d',`M${x} ${y}V196`)
    el(canvas,'#shade').setAttribute('opacity',.7*(1-g))
    el(canvas,'#skyCloud').setAttribute('transform',`translate(${(g-.2)*127} ${(1-g)*-16})`)
    read('相对峰值功率',(power*100).toFixed(1)+'%')
    explain(g===1?'两条曲线重合。试试把光照往左调。':'调高光照，观察橙色峰值怎样靠近晴天虚线。')
  }
  input.oninput=()=>{change();tone('tick',input.value/100)}
  change()
  return v=>{input.value=v;change()}
}

function byte(panel,{tone}){
  const {canvas,controls,read,explain}=panel
  let value=0x55
  canvas.innerHTML=`<div class="logicBoard" role="group" aria-label="二进制位，从左到右为高位到低位">
    ${seq(8,i=>`<button class="logicBit" aria-label="切换第 ${7-i} 位，权值 ${1<<(7-i)}">
     <i></i><span></span><small>${1<<(7-i)}</small></button>`)}
    </div>`
  controls.innerHTML=options(['全灭','首尾两盏','隔位亮','全亮'])
  const presets=[0,129,85,255]
  const bits=[...canvas.querySelectorAll('button')]
  const keys=[...controls.querySelectorAll('button')]
  function change(v){
    value=v
    bits.forEach((b,i)=>{
      const on=!!(v&(1<<(7-i)))
      b.setAttribute('aria-pressed',on)
      b.querySelector('span').textContent=Number(on)
    })
    keys.forEach((k,i)=>k.setAttribute('aria-pressed',v===presets[i]))
    read('十进制 / 十六进制',v+'  /  0x'+v.toString(16).toUpperCase().padStart(2,'0'))
    const sum=bits.map((b,i)=>v&(1<<(7-i))).filter(Boolean).join(' + ')||'0'
    explain((v===129?'算对了，首尾相加。':'点灯切换位值。')+' '+sum+' = '+v)
  }
  keys.forEach((k,i)=>k.onclick=()=>{tone('route',i/3);change(presets[i])})
  bits.forEach((b,i)=>b.onclick=()=>{tone('switch',1-i/7);change(value^(1<<(7-i)))})
  change(value)
  return change
}

function divider(panel,{tone}){
  const {canvas,controls,read,explain}=panel
  canvas.innerHTML=graph('5 伏理想分压电路，负载与下臂并联，右侧仪表显示输出',`
    <g class="schem"><path d="M80 20v28m0 44v54m0 44v26M67 216h26m-20 6h14M80 118h150"/>
      <rect x="71" y="48" width="18" height="44" rx="3"/>
      <rect x="71" y="146" width="18" height="44" rx="3"/>
      <path id="loadWire" d="M181 118v28m0 44v20H80"/>
      <rect id="loadR" x="172" y="146" width="18" height="44" rx="3"/>
    </g>
    <g class="junction"><circle cx="80" cy="20" r="5"/><circle cx="80" cy="118" r="5"/><circle cx="181" cy="118" r="5"/><circle cx="230" cy="118" r="4"/></g>
    <text x="98" y="28">5 V</text><text x="99" y="74">1 kΩ</text><text x="99" y="176">1 kΩ</text>
    <text id="loadLabel" x="202" y="176"></text><text x="195" y="103">输出</text>
    <g transform="translate(375 152)">
     <path class="dialArc" d="M-95 0a95 95 0 0 1 190 0"/>
     ${seq(21,i=>`<path transform="rotate(${9*i-90})" class="dialMark" d="M0 -85v${i%4?6:14}"/>`)}
     <path id="needle" d="M0 0V-74"/><circle fill="#ff834b" r="8"/>
     <text x="-92" y="28" text-anchor="middle">0</text><text x="0" y="-112" text-anchor="middle">2.5 V</text>
     <text x="92" y="28" text-anchor="middle">5</text>
     <text x="0" y="52" text-anchor="middle">输出电压</text>
    </g>`)
  controls.innerHTML=options(['空载','接 2 kΩ','接 1 kΩ','接 500 Ω'])
  const values=[Infinity,2000,1000,500]
  const keys=[...controls.querySelectorAll('button')]
  function change(i){
    const equiv=1/(1/1000+1/values[i]),v=5*equiv/(1000+equiv)
    keys.forEach((k,j)=>k.setAttribute('aria-pressed',j===i))
    el(canvas,'#loadWire').setAttribute('opacity',i?1:.25)
    el(canvas,'#loadR').style.opacity=i?1:0
    el(canvas,'#loadLabel').textContent=i?keys[i].textContent.slice(2):'开路'
    el(canvas,'#needle').style.transform='rotate('+(v/5*180-90)+'deg)'
    read('输出电压',v.toFixed(2)+' V')
    explain(i?'下臂等效电阻约 '+Number(equiv.toFixed(1))+' Ω，输出比空载低 '+(2.5-v).toFixed(2)+' V。':'空载时各分一半。接入负载，观察指针往哪边偏。')
  }
  keys.forEach((k,i)=>k.onclick=()=>{change(i);tone('detent',1-i/4)})
  change(0)
  return change
}

function lamp(panel,{tone}){
  const {canvas,controls,read,explain}=panel
  const golden=180*(3-Math.sqrt(5))
  let angle=golden
  canvas.innerHTML=graph('144 颗灯珠按角度逐次排开，对比黄金角、五束与八束',`
    <g transform="translate(250 116)">
      <g class="lampGrid">${seq(4,i=>`<circle r="${28*(i+1)}"/>`)}</g>
      ${seq(144,i=>`<circle class="bead" r="4.1" style="fill:hsl(${13+(i/144)*38} 94% ${66+Math.cos(i*.14)*8}%)"/>`)}
    </g><text x="18" y="49">144 LED</text><text x="484" y="210" text-anchor="end">俯视 · 角度对比</text>`)
  controls.innerHTML=options(['黄金角','144°','135°'])+range('转角',125,150,.1,137.5)
  const input=el(controls,'input'),dots=[...canvas.querySelectorAll('.bead')]
  const keys=[...controls.querySelectorAll('button')]
  const list=[golden,144,135]
  function change(v) {
    angle=v
    input.value=v
    keys.forEach((k,i)=>k.setAttribute('aria-pressed',v===list[i]))
    dots.forEach((d,i)=>{
      const r=Math.sqrt((i+.5)/144)*106,a=i*v*Math.PI/180
      d.setAttribute('cx',r*Math.cos(a))
      d.setAttribute('cy',r*Math.sin(a))
    })
    el(controls,'output').textContent=v.toFixed(1)+'°'
    read('相邻灯珠转角',v.toFixed(v===golden?3:1)+'°')
    explain(v===144?'5 步 × 144° = 720°，灯珠排成五束。':v===135?'8 步 × 135° = 1080°，这次排成八束。':'拖动角度找一找，哪一刻灯珠会聚成几条直线？')
  }
  keys.forEach((k,i)=>k.onclick=()=>{tone('route',i/2);change(list[i])})
  input.oninput=()=>{change(+input.value);tone('tick',(angle-125)/25)}
  change(golden)
  return change
}

// Six rigid panels. The lid's pivot is the moving edge of the rear wall.
// All coordinates share one world unit, including at the two flat endpoints.
function carton(panel,{tone}){
  const {canvas,controls,read,explain}=panel
  const w=1.46,d=.88,h=1.37
  const project=([x,y,z])=>[250+41*(.84*x+.54*y),160+41*(.313*x-.487*y-.8146*z)]
  const poly=(pts,fill)=>`<polygon fill="${fill}" points="${pts.map(project).join(' ')}"/>`
  const seam=(a,b)=>`<polyline points="${project(a)} ${project(b)}"/>`
  const bottom=[[-w,-d,0],[w,-d,0],[w,d,0],[-w,d,0]]
  controls.innerHTML=range('折叠',0,100,1,47)
  const slider=el(controls,'input')
  function change(){
    const t=+slider.value/100
    const wall=Math.min(1,t/.71)*Math.PI/2
    const lid=wall+Math.max(0,t-.71)/.29*Math.PI/2
    const rise=h*Math.sin(wall),side=h*Math.cos(wall)
    const back=y=>[-w,d+y*Math.cos(wall),y*Math.sin(wall)]
    const rear=back(h)
    const edge=[-w,rear[1]+2*d*Math.cos(lid),rear[2]+2*d*Math.sin(lid)]
    const flip=([x,y,z])=>[-x,y,z]
    const front=x=>[x,-d-side,rise]
    const left=y=>[-w-side,y,rise]
    const right=y=>[w+side,y,rise]
    const [a,b,c,e]=bottom
    const shapes=[
      poly(bottom,'#965735'),poly([e,c,flip(rear),rear],'#b76c3b'),poly([e,a,left(-d),left(d)],'#cd7843'),
      poly([b,c,right(d),right(-d)],'#ca7342'),poly([a,b,front(w),front(-w)],'#f3b47b'),
      poly([[-.31,-d,0],[.31,-d,0],front(.31),front(-.31)],'#f34e19'),
      poly([rear,flip(rear),flip(edge),edge],'#ffcc91')
    ]
    const joints=[[a,b],[b,c],[c,e],[e,a],[rear,flip(rear)]]
    canvas.innerHTML=graph('纸盒由六块相连的硬板组成，四面先立起，盒盖再合上',`
     <g class="faces">${shapes.join('')}</g><g class="hinges">${joints.map(pair=>seam(...pair)).join('')}</g>
     <text x="17" y="30">┄ 折线</text><text x="484" y="223" text-anchor="end">6 个面</text>`)
    el(controls,'output').textContent=slider.value+'%'
    read(t<=.71?'侧板转角':'盒盖相对转角',Math.round((t<=.71?wall:lid-wall)*180/Math.PI)+'°')
    explain(t===1?'盖板边缘已对齐。纸厚和插舌配合还要打白样。':t>.71?'侧板已经竖起，盒盖绕背板顶边继续转动。':'拖动折叠滑块，橙色标记所在的面会先立起来。')
  }
  slider.oninput=()=>{change();tone('tick',slider.value/100)}
  change()
  return v=>{slider.value=v;change()}
}

function compare(panel,{tone}){
  const {canvas,controls,read,explain}=panel
  controls.innerHTML=range('数量',1,20,1,9)+options(['买 9 颗','买 10 颗','买 15 颗'])
  const input=el(controls,'input')
  const keys=[...controls.querySelectorAll('button')]
  function change(n) {
    input.value=n
    const price=n>=10?250:300
    const a=n*price+600,b=n*315,delta=Math.abs(a-b)
    const money=v=>(v/100).toFixed(2)
    const scale=402/Math.max(a,b,3500)
    const bar=(i,tag,unit,freight,total)=>`<g transform="translate(19 ${i*107+13})">
      <text x="0" y="24">${tag}</text><text x="462" y="24" text-anchor="end" class="digit">¥ ${money(total)}</text>
      <rect x="0" y="40" rx="5" height="19" width="462" fill="#ffffff13"/>
      <rect x="0" y="40" rx="5" height="19" width="${scale*total}" fill="${total<=Math.min(a,b)?'#ff8657':'#83b8ac'}"/>
      <text x="0" y="87" class="formula">${n} × ¥${money(unit)}${freight?' + ¥6.00 运费':' · 包邮'}</text></g>`
    canvas.innerHTML=graph('两家示例商店含运费的总价对比',bar(0,'甲 · 满十颗单价 2.50 元',price,600,a)+bar(1,'乙 · 不限数量',315,0,b))
    el(controls,'output').textContent=n+' 颗'
    keys.forEach((k,i)=>k.setAttribute('aria-pressed',n===[9,10,15][i]))
    read(delta?(a<b?'甲':'乙')+' 更便宜':'到手总价相同','¥ '+money(delta))
    explain(n===10?'达到整单折扣，甲买 10 颗比买 9 颗还省 2 元。':'甲收 6 元运费，乙包邮。切换数量，看运费何时被折扣抵消。')
  }
  keys.forEach((k,i)=>k.onclick=()=>{change([9,10,15][i]);tone('detent',i/2)})
  input.oninput=()=>{change(+input.value);tone('tick',input.value/20)}
  change(9)
  return change
}

const lessons={
  solar:['PV / 01','光照与功率','固定温度 · 归一化示意',solar],
  board:['51 / 08','从位权读数字','亮灯表示 1 · 非实板电平',byte],
  scope:['DC / 05','分压电路','理想电阻 · 模拟读数',divider],
  lamp:['LED / 144','叶序灯盘','等面积排列 · 数字预演',lamp],
  parcel:['3D / 06','从纸张到纸盒','刚性折面 · 忽略纸厚',carton],
  calc:['BOM / 02','阶梯价与运费','虚拟报价 · 非实时行情',compare],
}
// The walkthrough drives the *same* models as the controls. Values here are
// inputs. All displayed readings come back from the active instrument.
const walkthroughs={
  solar:[
    [100,'晴天','先记下晴天的峰值，留一条参考线。'],
    [35,'云下','让一朵云遮住太阳，在同一张图上画出光照降到 35% 的曲线。'],
    [100,'移开云','恢复光照，两条曲线再次重合。现在由你来调光。']
  ],
  board:[
    [0,'全灭','把八盏灯当成一个字节，全灭时从 0 开始。'],
    [128,'最高位','把每一位的权值写在灯下。点亮最左边，读到 128。'],
    [129,'加最低位','再点亮最右边，128 + 1 = 129。你能试出 130 吗？']
  ],
  scope:[
    [0,'空载','先断开负载，两只相同的电阻平分 5 V。'],
    [2,'接 1 kΩ','把负载接到下臂，电路图和电压表一起更新。'],
    [3,'接 500 Ω','用并联公式复算。下臂约 333.3 Ω，输出为 5 V 的四分之一。']
  ],
  lamp:[
    [180*(3-Math.sqrt(5)),'黄金角','保持灯号和半径不变，只调相邻两灯的转角。'],
    [144,'五束','按灯号重算全部坐标。每五步绕两圈，灯光聚成五束。'],
    [135,'八束','数一数有几束。8 × 135° 刚好是三圈，方向每八步重复。']
  ],
  parcel:[
    [0,'铺平','先把纸盒拆成六个面，找出它们共用的边。'],
    [71,'立起','将折线设成转轴，四面立起，盒盖随背板一起移动。'],
    [100,'合盖','盒盖再转 90°，前沿与正面相接。真实打样还需考虑纸厚。']
  ],
  calc:[
    [9,'买 9 颗','先算含运费的差价。买 9 颗时，乙虽然单价更高，整单却便宜。'],
    [10,'买 10 颗','把阶梯价写进计算规则。买到 10 颗，甲的单价降为 2.50 元。'],
    [15,'买 15 颗','复算甲的到手价。15 × 2.50 + 6 = 43.50 元，运费只加一次。']
  ]
}
export function mountInstrument(root,c,env){
  const [code,title,scope,run]=lessons[c.art]
  root.innerHTML=`<div class="machineTitle"><i></i><span>${title}</span><small>${code}</small>
    <button class="playCase" aria-controls="trial"><img src="./studio/core.webp" alt=""><span>AI 协作演示</span></button>
    <button class="clearCase" aria-label="重置本次实验" title="重置实验"><svg aria-hidden="true"><use href="#refresh"/></svg></button></div>
    <div class="readout" aria-live="polite" aria-atomic="true"><span></span><strong></strong></div>
    <div class="outputGraph"></div><div class="handControls"></div>
    <div id="trial" role="group" aria-label="回看 AI 协作步骤" hidden></div>
    <p class="advice" role="status"></p>
    <div class="simCredit">本地互动示意　/　${scope}</div>`
  const canvas=el(root,'.outputGraph'),controls=el(root,'.handControls')
  const read=(a,b)=>{
    el(root,'.readout span').textContent=a
    el(root,'.readout strong').textContent=b
  }
  const explain=value=>{el(root,'.advice').textContent=value}
  const panel={canvas,controls,read,explain}
  const play=el(root,'.playCase'),label=el(play,'span'),trail=el(root,'#trial')
  const rows=walkthroughs[c.art], roles=['我提问','AI 协助','我验证']
  let apply=run(panel,env),timer,step=-1
  function pause(){
    clearTimeout(timer)
    timer=undefined
    root.classList.remove('isPlaying')
    label.textContent=step===2?'重新演示':step>=0?'下一步':'AI 协作演示'
  }
  function stop(){
    step=-1
    pause()
    trail.hidden=true
  }
  function show(i,auto){
    pause()
    step=i
    trail.hidden=false
    const [value,,explanation]=rows[i]
    apply(value)
    const reading=el(root,'.readout strong').textContent
    trail.children[i].querySelector('b').textContent=reading.split('  /')[0]
    for(const [k,button] of [...trail.children].entries())button.setAttribute('aria-pressed',k===i)
    explain(roles[i]+' · '+explanation)
    env.tone(i===2?'complete':'route',i/2)
    if(!env.simple()){
      el(root,'.readout strong').animate([{opacity:.5,translate:'0 3px'},{opacity:1,translate:'0'}],{duration:250})
    }
    if(i<2&&auto&&!env.simple()&&!document.hidden){
      root.classList.add('isPlaying')
      label.textContent='暂停演示'
      timer=setTimeout(()=>show(i+1,true),2800)
    }else pause()
  }
  for(const [i,row] of rows.entries()){
    const btn=document.createElement('button')
    btn.innerHTML=`<span>${row[1]}</span><b>· · ·</b>`
    btn.onclick=()=>show(i,false)
    trail.append(btn)
  }
  play.onclick=()=>{
    if(timer!==undefined)return pause()
    if(step<0||step===2)for(const b of trail.querySelectorAll('b'))b.textContent='· · ·'
    show((step+1)%3,true)
    const bounds=root.getBoundingClientRect()
    if(bounds.bottom>innerHeight-16||bounds.top<72)root.scrollIntoView({block:'center',behavior:env.simple()?'instant':'smooth'})
  }
  // Any manual change takes over immediately. Capturing precedes the
  // instrument's own change handler, so its result always wins.
  const takeOver=e=>{
    if(e.type==='input'||e.target.closest('button'))stop()
  }
  const background=()=>{if(document.hidden)pause()}
  document.addEventListener('visibilitychange',background)
  canvas.addEventListener('click',takeOver,true)
  controls.addEventListener('click',takeOver,true)
  controls.addEventListener('input',takeOver,true)
  el(root,'.clearCase').onclick=()=>{
    stop()
    apply=run(panel,env)
    env.tone('rewind')
  }
  return ()=>{pause();document.removeEventListener('visibilitychange',background);root.replaceChildren()}
}
