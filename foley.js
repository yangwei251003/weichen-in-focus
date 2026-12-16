// Event-driven Foley. All samples are built here, after an explicit gesture.
let ctx, bus, noise, lastTick=0, active=false
const voices=new Set()
function init(){
  if(ctx)return
  ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'})
  bus=ctx.createGain()
  bus.gain.value=.39
  bus.connect(ctx.destination)
  noise=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate)
  const x=noise.getChannelData(0)
  for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1
}
export function hush(){
  for(const v of voices){
    v.env.gain.cancelScheduledValues(ctx.currentTime)
    v.env.gain.setTargetAtTime(.00001,ctx.currentTime,.008)
    v.s.stop(ctx.currentTime+.045)
  }
  voices.clear()
}
export function enable(on){
  if(!on){active=false;hush();return false}
  try{
    init()
    if(ctx.state!=='running')ctx.resume().catch(()=>{})
    active=true;play('switch')
    return true
  }catch{return false}
}
function note(freq,len,vol,delay=0,type='sine',end=freq,attack=.002){
  const t=ctx.currentTime+delay, env=ctx.createGain()
  let s
  if(type==='noise'){
    s=ctx.createBufferSource();s.buffer=noise
    const f=ctx.createBiquadFilter()
    f.type='bandpass';f.Q.value=1.25
    f.frequency.setValueAtTime(freq,t);f.frequency.exponentialRampToValueAtTime(end,t+len)
    s.connect(f);f.connect(env)
  }else{
    s=ctx.createOscillator();s.type=type
    s.frequency.setValueAtTime(freq,t);s.frequency.exponentialRampToValueAtTime(end,t+len)
    s.connect(env)
  }
  env.gain.setValueAtTime(.00001,t)
  env.gain.exponentialRampToValueAtTime(vol,t+attack)
  env.gain.exponentialRampToValueAtTime(.00001,t+len)
  env.connect(bus)
  const v={s,env};voices.add(v);s.onended=()=>{voices.delete(v);s.disconnect();env.disconnect()}
  s.start(t);s.stop(t+len+.008)
}
export function play(tag='tick',level=.5,live=false){
  if(!active||document.hidden||voices.size>21)return
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  if(live){
    if(performance.now()-lastTick<105)return
    lastTick=performance.now()
    note(390+430*level,.066,.085,0,'triangle',270+240*level)
    return
  }
  const hit=(hz,v=.27,d=0)=>{note(hz,.096,v,d,'sine',hz*.7);note(hz*3.7,.063,v*.47,d,'triangle',hz*2);note(2400,.051,.26,d,'noise',610)}
  const air=(v=.24,d=0)=>note(4200,.205,v,d,'noise',520,.025)
  if(tag==='switch'){note(493,.138,.22);note(739,.23,.15,.068);return}
  if(tag==='filter'||tag==='tick'){hit(495,.145);return}
  if(tag==='film'){air(.154);hit(252,.155,.048);return}
  if(tag==='key'){hit(237,.37);hit(480,.17,.077);return}
  const {prop,sound=''}=tag
  if(prop==='go'){hit(765,.33);note(1220,.16,.13);return}
  if(prop==='chess'){air(.085);hit(234,.31,.04);return}
  if(prop==='xiangqi'){hit(363,.34);note(685,.105,.154,.007);return}
  if(prop==='key')return play('key')
  if(prop==='light'||prop==='snow'||prop==='cat'||/八音盒|铃|星点|晶/.test(sound)){
    const top=prop==='snow'?1046:prop==='cat'?790:523
    ;[1,1.25,1.5].slice(0,prop==='light'?3:2).forEach((k,i)=>note(top*k,.235,.14-i*.028,i*.051))
  }else if(/剪|翻|纸|摩擦|卡片|归档|书签/.test(sound)||prop==='book'||prop==='paper'){
    air(.28);note(880,.117,.22,.065,'noise',2030,.013);hit(228,.089,.13)
  }else if(prop==='pen'){note(1550,.17,.22,0,'noise',2900,.018);note(1730,.14,.185,.09,'noise',1300)}
  else if(prop==='lens'){hit(360,.17);hit(280,.16,.054);note(3400,.085,.22,.032,'noise',1080)}
  else if(prop==='orb'||/水滴/.test(sound)){note(330,.172,.205,0,'sine',850);note(644,.19,.086,.054,'sine',1100)}
  else if(/双音/.test(sound)){note(659,.125,.16);note(493,.13,.069,.082)}
  else {hit(290+level*210,.18);note(390+level*340,.16,.1,.026,'sine',530+level*300)}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()})
