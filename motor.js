// Normalized one-pole-pair illustration. One source, one return and one open phase.
// Each state is 60 electrical degrees. Playback speed is illustrative, not RPM.
const phases = ['U','V','W']
const states = [[0,1],[0,2],[1,2],[1,0],[2,0],[2,1]]
const xs = [73,135,197], ys = [63,90,117]
const mod = n => (n % 6 + 6) % 6
const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')
const path = (d,c='') => `<path d="${d}" class="${c}"/>`
const dot = (x,y,r,c='') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`
const word = (x,y,str,c='') => `<text x="${x}" y="${y}" class="${c}">${str}</text>`
const icon = d => `<svg aria-hidden="true" viewBox="0 0 24 24">${path(d)}</svg>`
const pad = n => String(n).padStart(2,'0')
const winding = ' a5 6 0 0 1 10 0'.repeat(5)
function leg(i){
  const x=xs[i],y=ys[i]
  return `<g class="leg">
    ${path('M'+x+' 17V30M'+x+' 51V'+y,'trace feed')}
    ${path('M'+x+' '+y+'V129M'+x+' 150V163','trace drain')}
    ${dot(x,17,3,'junction feed')}${dot(x,163,3,'junction drain')}
    ${[30,129].map((v,k)=>`<g class="blade ${k?'lower':'upper'}" transform="translate(${x} ${v})">
       ${path('M0 21V0','knife')}${dot(0,0,2.9)}${dot(0,21,2.9)}
       ${word(19,11,'Q'+(2*i+k+1),'part')}
    </g>`).join('')}
    ${path('M'+x+' '+y+'H219','insulator')}
    ${path('M'+x+' '+y+'H256'+winding+'H326','wire')}
    ${dot(x,y,3.3,'pin')}${dot(326,y,3,'pin')}
    ${dot(229,y,10,'tag')}${word(229,y+1,phases[i],'phaseLetter')}
  </g>`
}
// Three logic traces, not measured phase voltages. Dashed segments mean open.
function chart(){
  const row=(k,n)=>{
    const [h,l]=states[mod(n)]
    return k*31+18+(k===h?-9:k===l?9:0)
  }
  return `<div class="driveChart" hidden id="escTiming">
    <div class="waveLegend"><span>桥臂状态</span><b>上桥臂</b><b>下桥臂</b><i>悬空</i></div>
    <svg viewBox="0 0 510 98" class="timingGraph" role="img" aria-label="U、V、W 三相六步开关状态，实线为导通，虚线为悬空">
      <rect class="swath" y="1" width="80" height="96" rx="5"/>
      ${repeat(7,i=>path('M'+(25+i*80)+' 2v94','divider'))}
      ${repeat(3,k=>word(9,19+k*31,phases[k])+repeat(6,n=>{
        const x=25+n*80,y=row(k,n),[a,b]=states[n]
        return path('M'+x+' '+row(k,n-1)+'V'+y,'edge')+path('M'+x+' '+y+'h80',k===a?'hi':k===b?'lo':'free')
      }))}
      <path class="sweep" d="M0 2V96"/>
    </svg>
    <div class="driveNote"></div>
  </div>`
}
function section(){
  return `<g transform="translate(435 90)">
    <circle r="82" fill="url(#escShell)" stroke="#8b745c" stroke-width="1"/>
    <circle r="78" stroke="#fdf8ec" stroke-width="1"/>
    <circle r="71" fill="#292a2a" stroke="#706961" stroke-width="1.4"/>
    ${repeat(60,i=>`<path transform="rotate(${i*6})" d="M0 -79v${i%5?2:5}" stroke="#776557" stroke-width="${i%5?.75:1.5}"/>`)}
    ${repeat(6,i=>`<g transform="rotate(${30+i*60})">
        ${dot(0,-75,3,'screw')}${path('M-1.5 -74l3 -2','slot')}
    </g>`)}
    ${repeat(6,i=>`<g transform="rotate(${i*60})" class="tooth" data-coil="${[0,2,1,0,2,1][i]}">
      <path d="M-18 -67Q0 -73 18 -67L15 -62H10V-41H-10V-62H-15Z" fill="#aba599" stroke="#161816" stroke-width=".6"/>
      <rect x="-16" y="-64" width="32" height="24" rx="4" fill="#47261a"/>
      ${repeat(6,j=>`<rect x="-15" y="${-63+3.8*j}" width="30" height="3.7" rx="1.8" fill="url(#escCopper)" stroke="#562a1c" stroke-width=".65"/>`)}
      <path d="M-16 -39Q0 -32 16 -39L21 -45Q0 -38 -21 -45Z" fill="#ada99d"/>
      <rect x="-16" y="-64" width="32" height="24" rx="4" class="excited"/>
      ${dot(0,-52,8,'phaseCap')}
      <g transform="translate(0 -52) rotate(${-i*60})">${word(0,1,phases[[0,2,1,0,2,1][i]],'phaseLetter')}</g>
    </g>`)}
    <g class="motorRotor">
      <circle r="33" fill="#fff7e8" stroke="#151e20" stroke-width="1.5"/>
      <path d="M-31 -1a31 31 0 0 1 62 0Z" fill="url(#escNorth)"/>
      <path d="M31 1a31 31 0 0 1 -62 0Z" fill="url(#escSouth)"/>
      ${word(0,-21,'N','magnet')}${word(0,22,'S','magnet')}
      <circle r="12" fill="url(#escShell)" stroke="#242323" stroke-width="1.2"/>
      <path d="M0 -7L6 -3.5V3.5L0 7L-6 3.5V-3.5Z" fill="#302d29"/>
      ${dot(0,0,3,'shaft')}
    </g>
  </g>`
}
function diagram(){
  return `<svg viewBox="0 0 526 180" class="motorDrawing" aria-hidden="true">
    <defs>
      <linearGradient id="escShell" x2="1" y2="1"><stop stop-color="#a49b8b"/><stop offset=".32" stop-color="#fffcef"/><stop offset=".67" stop-color="#ada291"/><stop offset=".94" stop-color="#f7e9d6"/></linearGradient>
      <linearGradient id="escCopper"><stop stop-color="#99411b"/><stop offset=".25" stop-color="#ffb36c"/><stop offset=".46" stop-color="#e4783b"/><stop offset=".72" stop-color="#ffb274"/><stop offset="1" stop-color="#b74c18"/></linearGradient>
      <linearGradient id="escNorth" x2="0" y2="1"><stop stop-color="#ff7e38"/><stop offset="1" stop-color="#bb300d"/></linearGradient>
      <linearGradient id="escSouth" x2="0" y2="1"><stop stop-color="#0f434c"/><stop offset="1" stop-color="#238a95"/></linearGradient>
    </defs>
    ${path('M22 85V17H197M22 95V163H197M326 63V117','trace')}
    ${path('M7 85H37M14 95H30','supply')}${word(36,71,'+','plus')}${word(36,108,'−','minus')}
    ${word(38,36,'DC','part')}
    ${path('','liveRail hot')}${path('','liveRail cold')}
    ${[2,1,0].map(leg).join('')}
    ${path('','liveRail starWire')}
    ${path('','flow hot')}${path('','flow cold')}
    <path class="travel hot" d="M-6 -5L4 0L-6 5Z"/><path class="travel cold" d="M6 -5L-4 0L6 5Z"/>
    ${section()}
  </svg>`
}

export function mountDrive(root,{tone,simple,onSignal}){
  const get=s=>root.querySelector(s)
  root.innerHTML=`<div class="motorLabel"><strong>无刷电机 · 六步换相</strong><button class="scopeSwitch" aria-expanded="false" aria-controls="escTiming" title="显示或隐藏三相开关状态">${icon('M2 17H6V7H12V17H18V7H22')}波形</button><output aria-live="off"></output></div>
    <button class="diagramTap" aria-label="点按电路，暂停并演示下一步" title="点按电路，单步换相">${diagram()}</button>
    ${chart()}
    <div class="phaseSteps" role="group" aria-label="选择换相位置">${states.map(([h,l],i)=>`<button aria-label="第 ${i+1} 步，${phases[h]} 相流入，${phases[l]} 相流出">${pad(i+1)}</button>`).join('')}</div>
    <div class="motorControls">
      <button type="button" id="lesson"></button>
      <button class="advanceDrive">${icon('M5 5L15 12L5 19ZM19 5V19')}单步</button>
      <button class="reverseDrive"></button>
      <button class="rateDrive"></button>
    </div>`
  const play=get('#lesson'), speed=get('.rateDrive'), reverse=get('.reverseDrive')
  const legs=Array.from(root.querySelectorAll('.leg')).reverse()
  const teeth=root.querySelectorAll('.tooth')
  const steps=[...root.querySelectorAll('.phaseSteps button')]
  const rotor=get('.motorRotor')
  const home=document.getElementById("homeBase")
  let onBench=false,onStage=false,mechanical=0
  const signal=()=>onSignal({playing,visible,preview,rate,dir,step:index,mechanical})
  let index=-1,dir=1,position=.5,rate=1,visible=false,playing=false,preview=true,remaining=6
  let raf=0,last=0,begin=0,stop=0,tween=0
  const chartBox=get('.driveChart'),scope=get('.scopeSwitch'),sweep=get('.sweep')
  let clicks=0
  scope.onclick=()=>{
    chartBox.hidden=!chartBox.hidden
    scope.setAttribute('aria-expanded',String(!chartBox.hidden))
    tone('filter')
    draw()
  }
  function phase(n){
    const i=mod(n)
    if(index===i)return
    if(playing&&!preview&&clicks>0&&index!==-1){tone('detent',i/5);clicks--}
    index=i
    const [h,l]=states[i],open=3-h-l
    get('.swath').setAttribute('x',25+i*80)
    get('.driveNote').textContent=`Q${h*2+1} 与 Q${l*2+2} 导通，电流从 ${phases[h]} 相流入、${phases[l]} 相流出。`
    const status=k=>k===h?'hot':k===l?'cold':'off'
    legs.forEach((node,k)=>node.dataset.state=status(k))
    teeth.forEach(node=>node.dataset.state=status(+node.dataset.coil))
    steps.forEach((node,j)=>node.setAttribute('aria-pressed',j===i))
    get('output').innerHTML=`<b>${phases[h]} → ${phases[l]}</b>　${phases[open]} 相悬空`
    get('.liveRail.hot').setAttribute('d',`M22 85V17H${xs[h]}V${ys[h]}`)
    get('.liveRail.cold').setAttribute('d',`M${xs[l]} ${ys[l]}V163H22V95`)
    get('.starWire').setAttribute('d',`M326 ${ys[h]}V${ys[l]}`)
    get('.flow.hot').setAttribute('d',`M22 85V17H${xs[h]}V${ys[h]}H217M241 ${ys[h]}H256${winding}H326V${ys[l]}`)
    get('.flow.cold').setAttribute('d',`M326 ${ys[l]}H306${' a5 6 0 0 0 -10 0'.repeat(5)}H241M217 ${ys[l]}H${xs[l]}V163H22V95`)
    get('.travel.hot').setAttribute('transform',`translate(${h===2?315:163} ${ys[h]})`)
    get('.travel.cold').setAttribute('transform',`translate(${l===2?315:163} ${ys[l]})`)
  }
  function draw(){
    phase(Math.floor(position+1e-6))
    const angle=simple()?Math.floor(position)+.5:position
    // The field leads the two-pole rotor by 60–120 degrees in the selected direction.
    mechanical=mod(angle+(dir<0?3:0))*60-150
    rotor.setAttribute('transform','rotate('+mechanical.toFixed(3)+')')
    signal()
    if(!chartBox.hidden)sweep.setAttribute('transform','translate('+(25+mod(angle)*80)+' 0)')
  }
  function labels(){
    play.setAttribute('aria-pressed',String(playing))
    play.innerHTML=playing?icon('M7 5V19M17 5V19')+'暂停':icon('M6 4L19 12L6 20Z')+'播放'
    reverse.setAttribute('aria-label',dir===1?'当前正转，切换为反转':'当前反转，切换为正转')
    reverse.innerHTML=icon('M20 10A8 8 0 1 0 18 17M15 10H20V5')+(dir===1?'正转':'反转')
    reverse.classList.toggle('backwards',dir<0)
    speed.textContent=rate+'×'
    speed.setAttribute('aria-label','当前演示速度 '+rate+' 倍，点击切换')
    speed.title='切换演示速度'
    root.style.setProperty('--flowTime',.6/rate+'s')
    root.dataset.playing=String(playing)
    if(index>=0)signal()
  }
  function frame(t){
    raf=0
    if(!visible||document.hidden)return
    if(last&&t-last<28){raf=requestAnimationFrame(frame);return}
    const dt=last?Math.min(80,t-last):0
    last=t
    if(playing){
      const delta=dt*rate/790
      position+=dir*(preview?Math.min(remaining,delta):delta)
      if(preview&&(remaining-=delta)<=0){playing=false;preview=false;labels()}
    }else if(tween){
      const v=Math.min(1,(t-tween)/340)
      position=begin+(stop-begin)*v*v*(3-2*v)
      if(v>=1)tween=0
    }
    draw()
    if(playing||tween)raf=requestAnimationFrame(frame)
  }
  function schedule(){
    if(raf)cancelAnimationFrame(raf)
    raf=last=0
    if(visible&&!document.hidden&&(playing||tween))raf=requestAnimationFrame(frame)
  }
  function settle(){
    preview=false
    if(tween){position=stop;tween=0;draw()}
  }
  function jump(n){
    settle()
    playing=false;labels()
    let d=mod(n-index)
    if(d>3||d===3&&dir<0)d-=6
    begin=position;stop=Math.floor(position+1e-6)+d+.5
    if(simple()){position=stop;draw()}
    else tween=performance.now()
    tone('tick',mod(n)/5)
    schedule()
  }
  play.onclick=()=>{
    settle();playing=!playing
    clicks=playing?6:0
    labels();schedule();tone(playing?'switch':'key')
  }
  get('.diagramTap').onclick=get('.advanceDrive').onclick=()=>{settle();jump(index+dir)}
  steps.forEach((el,n)=>el.onclick=()=>jump(n))
  reverse.onclick=()=>{
    // Swap source and return together without moving the rotor at the instant of reversal.
    settle();position+=3*dir;dir=-dir
    draw();labels();tone('turn',dir>0?1:0)
  }
  function setRate(value){
    settle()
    rate=value
    if(!playing){playing=true;clicks=3;schedule()}
    labels()
  }
  speed.onclick=()=>{
    setRate(rate<1?1:rate<2?2:.5)
    tone('tick',(rate-.5)/1.5)
  }
  const dialogs=[...document.querySelectorAll('dialog')]
  function visibility(){
    visible=(onBench||onStage)&&!document.hidden&&!dialogs.some(d=>d.open)
    root.dataset.visible=String(visible)
    if(visible&&onBench&&preview&&!playing){playing=!simple();if(!playing)preview=false;labels()}
    signal()
    schedule()
  }
  document.addEventListener('visibilitychange',visibility)
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries){
      const seen=e.isIntersecting&&e.intersectionRatio>=.1
      if(e.target===root)onBench=seen
      else onStage=seen
    }
    visibility()
  },{threshold:.1})
  observer.observe(root)
  observer.observe(home)
  const modalObserver=new MutationObserver(visibility)
  for(const d of dialogs)modalObserver.observe(d,{attributeFilter:['open']})
  const preference=new MutationObserver(()=>{
    if(simple()&&(playing||tween)){settle();playing=false;draw();labels();schedule()}
  })
  preference.observe(document.documentElement,{attributeFilter:['class']})
  labels();draw()
  function run(start){
    settle()
    playing=start
    clicks=0
    labels()
    schedule()
  }
  return {toggle:()=>play.click(),setRate,run}
}
