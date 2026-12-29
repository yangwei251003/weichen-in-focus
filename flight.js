import { rotorAudio } from './foley.js'

// The circuit is the single source of commands. The rotor has inertia, while
// the bench diagram stays slow enough to read the current path at each step.
export function connectFlight({character,simple,tone}){
  const el=s=>document.querySelector(s)
  const home=el('#homeBase'),status=el('#flightStatus'),button=el('#liftOff')
  const throttle=el('#throttle'),readout=el('#flightStrip output')
  const frame={time:0,lift:0,power:0,dir:1,step:0,wake:0,impulse:0,attention:0,angle:0,moving:false}
  let drive,command,raf=0,last=0,velocity=0,climb=0,airborne=false
  const toggle=()=>{if(!frame.trip)drive.toggle()}
  const refresh=()=>{if(home.dataset.view==='flight'&&home.contains(status))character()?.setFlight(frame)}
  button.onclick=toggle
  throttle.oninput=()=>drive.setRate(+throttle.value)
  throttle.onchange=()=>tone('tick',(+throttle.value-.5)/1.5)
  function label(){
    const {playing,dir}=command
    const stage=playing?(dir*velocity<-.03?'换向':frame.lift<.5?'起飞':dir<0?'反转演示':'悬停'):
      frame.lift>.008?'降落':frame.power>.04?'停桨':'待机'
    if(frame.trip)return
    if(stage!==status.textContent){
      status.textContent=stage
      status.classList.toggle('live',stage!=='待机')
    }
  }
  const active=()=>!document.hidden&&(frame.trip?!frame.trip.suspended:home.dataset.view==='flight'&&command.visible)
  function schedule(){
    if(!raf&&active())raf=requestAnimationFrame(tick)
  }
  function wake(){
    if(active())schedule()
    else{
      cancelAnimationFrame(raf)
      raf=last=0
      rotorAudio(0)
    }
  }
  document.addEventListener('visibilitychange',wake)
  function begin(trip){
    frame.trip=trip
    drive.run(true)
    schedule()
  }
  function end(hard=false){
    frame.trip=null
    drive.run(false)
    if(hard){
      velocity=climb=frame.lift=frame.power=frame.attention=frame.impulse=0
      airborne=frame.moving=false
      rotorAudio(0)
    }
    label()
    refresh()
    schedule()
  }
  function tick(t){
    raf=0
    const quiet=simple(),{rate,dir,playing}=command
    if(quiet&&frame.trip&&last&&t-last<42){schedule();return}
    const dt=last?Math.min(.08,(t-last)*.001):.016
    last=t
    const thrust=frame.trip?.mix||0
    const target=playing?dir*((.20+.39*rate)*(1-thrust)+thrust*(.52+.46*(frame.trip?.speed||0))):0
    // Ease through zero before changing the counter-rotating pairs' direction.
    velocity+=(target-velocity)*(quiet?1:1-Math.exp(-dt*(playing?4.6:2.7)))
    if(Math.abs(velocity)<.004&&!playing)velocity=0
    frame.dir=Math.sign(velocity)||dir
    frame.power=Math.abs(velocity)
    if(!quiet){
      frame.time+=dt
      frame.wake=(frame.wake+dt*(.52+.5*frame.power))%1
      frame.angle=(frame.angle+velocity*21*dt)%(Math.PI*2)
    }
    const height=playing?Math.max(0,Math.min(1,(frame.power-.125)*4))*(.39+.61*frame.power):0
    // Critically damped approach, followed by gentle hand recoil on contact.
    const k=playing?7:8
    const offset=frame.lift-height, slope=climb+k*offset, damping=Math.exp(-dt*k)
    climb=quiet?0:(climb-k*slope*dt)*damping
    frame.lift=quiet?height:Math.max(0,height+(offset+slope*dt)*damping)
    if(frame.lift>.25)airborne=true
    frame.attention*=Math.exp(-dt*1.65)
    frame.impulse*=Math.exp(-dt*3.4)
    if(!playing&&frame.lift<.008){
      climb=frame.lift=0
      if(airborne){
        airborne=false
        if(!quiet){frame.impulse=.56;frame.attention=.68}
        if(command.manual)tone('key',.22)
      }
    }
    frame.moving=!quiet&&(playing||!!velocity||frame.lift>0||frame.impulse>.01||frame.attention>.025)
    if(!playing&&!frame.moving)frame.impulse=frame.attention=0
    frame.trip?.advance(dt,frame)
    label()
    refresh()
    rotorAudio(frame.power,frame.dir,frame.trip)
    if(frame.moving||frame.trip)schedule()
    else last=0
  }
  function receive(next){
    const prev=command
    const change=!prev||next.playing!==prev.playing||next.rate!==prev.rate||next.dir!==prev.dir
    const moved=prev&&prev.mechanical!==next.mechanical
    next.manual=next.playing?!next.preview:prev?.manual
    command=next
    if(change){
      button.querySelector('span').textContent=next.playing?'降落':'起飞'
      button.setAttribute('aria-pressed',String(next.playing))
      throttle.value=next.rate
      throttle.setAttribute('aria-valuetext',next.rate+' 倍')
      throttle.style.setProperty('--pct',100*(next.rate-.5)/1.5+'%')
      readout.value=next.rate+'×'
      if(prev&&!simple()){
        frame.impulse=next.playing?(next.dir!==prev.dir?1:prev.playing?.47:.82):.22
        frame.attention=1
      }
    }
    if(!active()){wake();return}
    if(!next.playing&&moved){
      const delta=(next.mechanical-prev.mechanical)*Math.PI/180
      frame.angle+=Math.atan2(Math.sin(delta),Math.cos(delta))
    }
    if(simple()&&next.playing)frame.angle=next.mechanical*Math.PI/180
    const stepped=frame.step!==next.step
    frame.step=next.step
    if(change||moved||stepped||!prev?.visible||next.playing)schedule()
  }
  return {receive,toggle,refresh,begin,end,wake,attach:d=>{drive=d}}
}
