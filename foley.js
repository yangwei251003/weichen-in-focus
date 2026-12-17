// Gesture-driven Web Audio. No audio device is opened at import time.
import {scoreName,makeSample} from './audio-palettes.js'

const unit=(v,fallback=.5)=>Number.isFinite(v)?Math.max(0,Math.min(1,v)):fallback
const db=n=>10**(n/20)
const cache=new Map(), voices=new Set(), recent=new Map()
let mode='off',volume=.8,graph=null,request=0,hold=null,glide=null
let density=0,previousTime=0
const takes=new Map()
const visits=[0,-.028,.017,-.012,.029,-.019,.009]
const badge=new Set(['award','stamp','complete','switch'])
const navigation=new Set(['filter','tick','detail','film','turn','route','rewind','pin','hint','close','zoom'])
const continuousPitch=new Set(['solar','level','charge','crystal','spiral','chaser','detent','tick'])
const choiceSounds=new Set(['musicbox','verify','chaser'])
const transientPriority={gesture:1,controls:2,material:3,accent:4}
const curvedVolume=()=>volume<=0||mode==='off'?0:volume**1.65*(mode==='light'?db(-7):1)

function build(){
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
  if(!Audio)return null
  const ctx=new Audio({latencyHint:'interactive'})
  const gain=level=>{const n=ctx.createGain();n.gain.value=level;return n}
  const mix=gain(1),master=gain(0)
  const buses={gesture:gain(db(-2)),controls:gain(db(-1.8)),material:gain(1),accent:gain(1)}
  for(const bus of Object.values(buses))bus.connect(mix)
  const rumble=ctx.createBiquadFilter()
  rumble.type='highpass'
  rumble.frequency.value=53;rumble.Q.value=.65
  const comp=ctx.createDynamicsCompressor()
  comp.threshold.value=-10;comp.ratio.value=5;comp.knee.value=5
  comp.attack.value=.003;comp.release.value=.14
  // Transparent at ordinary levels. The last 25% is headroom for the
  // reconstructed waveform, also when the user triggers overlapping actions.
  const limiter=ctx.createWaveShaper(),table=new Float32Array(4097)
  for(let i=0;i<table.length;i++){
    const x=i/2048-1,z=Math.abs(x)
    table[i]=z<.5?x:Math.sign(x)*(.5+.25*Math.tanh((z-.5)*4))
  }
  limiter.curve=table
  mix.connect(rumble);rumble.connect(comp);comp.connect(limiter)
  limiter.connect(master);master.connect(ctx.destination)
  if(ctx.addEventListener)ctx.addEventListener('statechange',()=>{
    if(graph?.ctx===ctx && ctx.state!=='running')hush()
  })
  return {ctx,buses,master}
}
function glideTo(param,target,now,tau=.006){
  param.cancelScheduledValues(now)
  param.setTargetAtTime(target,now,tau)
}
function disconnect(v){
  if(v.done)return
  v.done=true;voices.delete(v)
  if(glide===v)glide=null
  v.source.onended=null
  v.source.disconnect()
  v.env.disconnect()
  if(v.pan)v.pan.disconnect()
}
function silence(v,t=.003){
  if(!v||v.done||v.stopping)return
  v.stopping=true
  voices.delete(v)
  if(glide===v)glide=null
  const {ctx}=graph
  if(ctx.state!=='running'){disconnect(v);return}
  const now=ctx.currentTime
  glideTo(v.env.gain,0,now,t)
  v.source.stop(now+t*5)
}
export function hush(){
  stopRotors()
  for(const v of voices)silence(v,.002)
  recent.clear()
  hold=glide=null
  density=0;previousTime=0
  if(graph){
    const {ctx,buses}=graph
    for(const [key,level] of [['gesture',-2],['controls',-1.8]]){
      const param=buses[key].gain
      param.cancelScheduledValues(ctx.currentTime)
      param.setValueAtTime(db(level),ctx.currentTime)
    }
  }
}
export function setVolume(amount){
  volume=unit(amount,volume)
  if(!graph)return
  const {ctx,master}=graph
  if(!volume)hush()
  glideTo(master.gain,curvedVolume(),ctx.currentTime,.007)
}
async function wake(ctx){
  if(ctx.state==='running')return true
  let timer
  try{
    // Some browsers leave resume pending indefinitely without a user gesture.
    await Promise.race([ctx.resume(),new Promise(resolve=>{timer=setTimeout(resolve,800)})])
    return ctx.state==='running'
  }catch{return false}
  finally{clearTimeout(timer)}
}
export async function enable(next,amount=volume){
  const token=++request
  if(next===true)next='studio'
  const initial=mode
  if(!['light','studio'].includes(next)){
    mode='off';hush();setVolume(amount)
    return false
  }
  try{
    if(!graph||graph.ctx.state==='closed'){
      cache.clear()
      graph=build()
    }
    if(!graph)return false
    const ok=await wake(graph.ctx)
    if(token!==request)return false
    if(!ok){mode='off';hush();setVolume(amount);return false}
    if(initial!==next)hush()
    mode=next;setVolume(amount)
    if(initial!==mode)play('switch')
    return graph.ctx.state==='running'
  }catch{
    if(token===request)mode='off'
    return false
  }
}
function remember(key,sample){
  // Small LRU; short UI events and long lamp tails use the same byte budget.
  cache.set(key,sample)
  let size=0
  for(const b of cache.values())size+=b.length*b.numberOfChannels*4
  while(size>5*1024*1024){
    const key=cache.keys().next().value,b=cache.get(key)
    size-=b.length*b.numberOfChannels*4
    cache.delete(key)
  }
  return sample
}
function sample(name,v,index){
  const light=mode==='light'
  const steps=continuousPitch.has(name)?24:4
  const q=Math.round(v*steps)/steps
  const ix=choiceSounds.has(name)?index:-1
  const key=[name,q,ix,light].join('/')
  const prev=cache.get(key)
  if(prev){cache.delete(key);cache.set(key,prev);return prev}
  return remember(key,makeSample(graph.ctx,name,q,ix,light))
}
function duck(which){
  const {ctx,buses}=graph,t=ctx.currentTime
  const lower=(key,base,depth,hold)=>{
    const p=buses[key].gain
    glideTo(p,db(base-depth),t,.007)
    p.setTargetAtTime(db(base),t+hold,.063)
  }
  if(which==='accent'||which==='material')lower('gesture',-2,6,.09)
  if(which==='accent')lower('controls',-1.8,5,.17)
}
function voice(bus,id){
  const {ctx,buses}=graph
  const max=mode==='light'?4:8
  for(const v of voices)if(v.until<ctx.currentTime)disconnect(v)
  if(voices.size>=max){
    let victim
    for(const v of voices)if(!victim||v.priority<victim.priority)victim=v
    if(victim.priority>transientPriority[bus])return null
    silence(victim)
  }
  const env=ctx.createGain()
  const pan=ctx.createStereoPanner?.()
  const source=ctx.createBufferSource()
  source.connect(env)
  if(pan){env.connect(pan);pan.connect(buses[bus])}
  else env.connect(buses[bus])
  const v={source,env,pan,id,priority:transientPriority[bus],bus}
  voices.add(v)
  source.onended=()=>disconnect(v)
  return v
}
function hit(sound,value,index,id,bus,level=1,position=value){
  const {ctx}=graph,now=ctx.currentTime
  const old=recent.get(id),age=old?now-old.t:Infinity
  const rateLimit=bus==='gesture'?.083:bus==='controls'?.05:.041
  if(age<rateLimit && sound===old.sound)return
  const take=((takes.get(id)??-1)+1)%visits.length
  takes.set(id,take)
  recent.set(id,{take,t:now,sound})
  const prev=[...voices].filter(v=>v.id===id)
  if(prev.length>(age<.18?0:1))silence(prev[0],.007)
  if(bus==='accent')for(const v of voices)if(v.bus==='accent')silence(v,.011)
  const buffer=sample(sound,value,index)
  const v=voice(bus,id)
  if(!v)return
  const t=ctx.currentTime
  const jitter=visits[take]
  const tuned=continuousPitch.has(sound)||['verify','musicbox','switch','complete','route'].includes(sound)
  const rate=1+jitter*(tuned?.14:1)
  // A small energy budget for fast swipes and keyboard auto-repeat. It
  // adapts to event spacing without touching the user's volume slider.
  density=density*Math.exp(-Math.max(0,t-previousTime)/.22)+(bus==='gesture'?.4:1)
  previousTime=t
  const fatigue=db(-Math.min(12,Math.max(0,density-1.75)*1.62))
  const gain=level*(age<.145?.75:1)*(1+jitter*1.5)*fatigue
  v.source.buffer=buffer
  v.source.playbackRate.value=rate
  v.env.gain.value=gain
  if(v.pan)v.pan.pan.value=((position-.5)*.54+jitter*2)*(mode==='light'?.35:1)
  v.until=t+buffer.duration/rate
  duck(bus)
  v.source.start(t)
}

// A short seamless wavetable under a continuous gesture. Only one voice is
// allocated per drag. Retargeting the pitch preserves phase across events.
function continuousBuffer(name){
  const soft=['solar','gate','crystal','level'].includes(name)
  const key=soft?'@sine':'@reel'
  if(cache.has(key))return cache.get(key)
  const sr=Math.min(48000,graph.ctx.sampleRate),n=Math.round(sr*.25)
  const b=graph.ctx.createBuffer(1,n,sr),x=b.getChannelData(0)
  for(let j=0;j<n;j++){
    const angle=2*Math.PI*j/n,carrier=angle*100
    x[j]=soft?Math.sin(carrier)+.19*Math.sin(2*carrier)+.05*Math.sin(3*carrier):
      (.19*Math.sin(carrier)+.1*Math.sin(2*carrier)+.18*Math.sin(angle*151))*(.8+.2*Math.sin(9*angle))
  }
  return remember(key,b)
}
function drag(name,value,id,position){
  const {ctx}=graph,t=ctx.currentTime
  const last=glide
  if(last&&(last.id!==id||t>last.until-.09))silence(last)
  const first=!glide
  if(first){
    glide=voice('gesture',id)
    if(!glide)return
    glide.env.gain.value=0
    glide.source.buffer=continuousBuffer(name)
    glide.source.loop=true
    glide.source.start(t)
  }
  const g=glide
  const speed=first?0:Math.min(1,Math.abs(value-g.value)/Math.max(.003,t-g.last)*.24)
  const end=name==='gate',pressure=end?.012+.066*value**1.5:.039+.014*speed
  const pitch=({gate:147+value*146.66,solar:330+value*260,crystal:740+value*370,level:312+value*185})[name]||240+170*value
  glideTo(g.source.playbackRate,pitch/400,t,first?.001:.019)
  if(g.pan)glideTo(g.pan.pan,(position-.5)*(mode==='light'?.21:.73),t,.019)
  glideTo(g.env.gain,pressure,t,.011)
  // Guard against a lost pointer-up, inactivity or an unmounted experiment.
  g.env.gain.setTargetAtTime(0,t+.078,.024)
  g.until=t+.29
  g.source.stop(g.until)
  g.last=t;g.value=value
  const stop=Math.round(value*8)
  if(!first&&!end&&name!=='solar'&&name!=='crystal'&&stop!==g.stop)
    hit('detent',value,-1,id+'-notch','gesture')
  if(first&&name==='solar')hit('solar',value,-1,id+'-touch','gesture',.77,position)
  g.stop=stop
}

export function play(tag='tick',value=.5,live=false,meta={}){
  if(tag==='cancel'||meta.cancelled){hush();return}
  if(mode==='off'||!volume||!graph||globalThis.document?.hidden)return
  const {ctx}=graph
  if(ctx.state!=='running'){
    // Resume *within* the gesture when returning from an OS interruption.
    // Never replay stale pointer events after a delayed resume.
    if(!live&&(ctx.state==='suspended'||ctx.state==='interrupted'))ctx.resume().catch(()=>{})
    return
  }
  const project=typeof tag==='object'&&tag!==null
  const key=project?(meta.slug||tag.slug||tag.sound||tag.prop):tag
  const name=scoreName(tag||'tick',meta)
  // PV reports remaining power between 0.32 and 1. The fader still travels
  // from left to right; keep the sound attached to it as pitch falls.
  const v=name==='solar'&&meta.kind==='pv'?unit((value-.32)/.68):unit(value)
  const position=name==='stone'&&Number.isInteger(meta.cell)?unit((meta.cell%9)/8):
    name==='key'?.5:unit(meta.raw,v)
  const index=Number.isInteger(meta.index)?meta.index:-1
  if(project&&name==='key'){
    if(live){
      if(hold!==key)hit('press',v,index,key,'material',1,position)
      hold=key
    }else{
      const wasDown=hold===key
      hold=null
      hit(wasDown?'release':'key',v,index,key,'material',1,position)
    }
    return
  }
  if(live){drag(name,v,key,position);return}
  if(glide&&(project||tag==='rewind'||tag==='close'))silence(glide,.003)
  const bus=badge.has(name)?'accent':navigation.has(name)?'controls':'material'
  hit(name,v,index,key,bus,1,position)
}
if(typeof document!=='undefined'){
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()})
  globalThis.addEventListener?.('pagehide',hush)
}

// Two close blade-pass tones, quieter motor harmonics and a filtered slipstream.
// These sources share the existing opt-in mixer, compressor and master volume.
let rotor=null
function stopRotors(){
  if(!rotor)return
  const {ctx,mix,sources}=rotor
  rotor=null
  const time=ctx.currentTime
  glideTo(mix.gain,0,time,.018)
  for(const s of sources)s.stop(time+.11)
  sources[0].onended=()=>mix.disconnect()
}
function startRotors(){
  const {ctx,buses}=graph
  const mix=ctx.createGain(),sources=[],bands=[]
  mix.gain.value=0
  const pan=ctx.createStereoPanner?.()
  if(pan)mix.connect(pan).connect(buses.material)
  else mix.connect(buses.material)
  for(const [ratio,amount] of [[.989,.43],[1.012,.37],[2.02,.19],[3.98,.072]]){
    const osc=ctx.createOscillator(),gain=ctx.createGain()
    gain.gain.value=amount
    osc.connect(gain).connect(mix)
    sources.push(osc)
    bands.push({osc,ratio})
  }
  const air=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
  const noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.8),ctx.sampleRate)
  const channel=noise.getChannelData(0)
  for(let i=0;i<channel.length;i++)channel[i]=Math.random()*2-1
  air.buffer=noise
  air.loop=true
  filter.type='bandpass'
  filter.Q.value=.76
  air.connect(filter).connect(mix)
  sources.push(air)
  for(const s of sources)s.start()
  return {ctx,mix,bands,filter,sources,pan}
}
export function rotorAudio(power,dir=1,flight=null){
  if(power<.016||!volume||mode==='off'||graph?.ctx.state!=='running'||document.hidden){
    stopRotors()
    return
  }
  if(!rotor)rotor=startRotors()
  const {ctx,bands,mix,filter}=rotor,now=ctx.currentTime
  const travel=flight?.mix||0,speed=(flight?.speed||0)*travel
  const near=flight?.near||0
  if(rotor.pan)glideTo(rotor.pan.pan,(flight?.pan||0)*travel*.77,now,.075)
  const pitch=(62+159*power)*(1+travel*(flight?.doppler||0)*.066)
  for(const {osc,ratio} of bands)glideTo(osc.frequency,pitch*ratio,now,.046)
  glideTo(filter.frequency,(dir>0?475:330)+1330*power+820*speed,now,.065)
  // Pull back the motor when hovering over a work or sounding a waypoint.
  const trim=db(travel*(-5+near*3+speed*3.5-(flight?.duck||0)*5))
  glideTo(mix.gain,trim*(mode==='light'?.019:.066)*Math.pow(power,.78),now,.048)
}
