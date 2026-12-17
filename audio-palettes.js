// A small score for each interaction. Read meaning before prop, e.g. the
// frog splashes, the course check sounds a pair of notes.
const byAction = {
  纸卡过手:'handoff', 快门:'shutter', 逐层拆合:'layers', 三次轻扣:'trio',
  键入:'type', 归位:'dock', 展开:'unfold', 落笔:'ink', 开关:'toggle',
  插扣:'jack', 拨轮:'dial', 卡合:'latch', 拨片:'pick', 接口轻响:'plug',
  拍点:'beat', 滑轨:'track', 翻卡:'card', 铅笔:'pencil', 翻页:'page',
  取景:'focus', 开合:'lever', 纸张:'sheet', 刻度:'measure', 连扣:'chain',
  盖章:'stamp', 场记板:'slate', 定位:'locate', 抽卡:'draw', 接合:'join',
  排字:'sort', 停顿双音:'pause', 书签:'bookmark', 贴纸:'sticker',
  步进:'step', 翻纸:'leaf', 卡槽:'slot', 装订:'bind', 纸张摩擦:'rub',
  归档:'file', 纸片归位:'place', 短节拍:'pulse', 节拍:'metronome',
  拨杆:'toggle', 翻档:'index', 轻扣:'knock', 脚步:'steps', 毛毡落子:'felt',
  通电:'power', 石子落木:'stone', 配件扣合:'clip', 两段键声:'key',
  旋钮:'knob', 水滴:'water', 细晶碰响:'crystal', 木子轻磕:'lacquer',
  计数:'count', 轻拨:'plucked', 三音:'spiral', 渐强:'gate', 翻片:'film',
  短双音:'bits', 哨音:'whistle', 点击:'tick', 翻牌:'flip', 跳音:'pixel',
  卡片:'card', 八音盒:'musicbox', 接通:'power', 门响:'portal', 折页:'fold',
  合拢:'snap', 铃铛:'collar', 脚印:'paws', 气泡:'bubble', 转场:'world',
  皮带节奏:'belt', 滑扣:'slide', 勾选:'check', 焦环:'focus',
  核查双音:'verify', 星点:'star', 轻铃:'bell', 一剪一展:'cut',
  接力:'relay', 消息轻响:'message'
}
const byWork = {
  'dianqi-practice-lab':'solar', 'zhishang-youshu':'cut', 'motion-observatory':'key',
  'phyllotaxis':'spiral', '8051-led-chaser':'chaser', 'aether-null':'gate',
  'pond-skip':'water', 'nengce-pilot':'charge', 'powerlinebench':'inspect',
  'weichen-career-lab':'verify',
  'liberty-go-dojo':'stone', 'chess-study-atelier':'felt', 'xiangqi-study-studio':'lacquer',
  'grandma-birthday-album':'musicbox', 'loop-comic-lab':'snap',
  'framefields-motion-demo':'frame', 'shukan-city-explorer':'slide',
  'water-quality-modeling-study':'level', 'science-animation-skill-lab':'belt',
  'active-inspection':'camera', 'system-space':'lever','jobpilot':'togglePin',
  'math-modeling-super-brain':'graphite', 'rea-local':'report',
  'wechat-article-reader':'column', 'stm32f103-classroom-labs':'manual',
  'manyou-knowledge-comics':'comic', 'xinjian-manyou':'diary', 'zhiying':'resume',
  'zhiyin-lianchuang-web':'stock', 'video-link-reader':'timecode',
  'jlceda-stm32-bringup':'plugIn', 'windows-font-audit':'typecase',
  'client-intelligence-platform':'digest', 'stm32-learning-workbench':'tab',
  'zhiying-vite-prototype':'label', 'lingualens':'cue',
  'personal-brand-website':'ruler', 'gridwatch':'circuit',
  'twilight-gilded-portfolio':'brassKnob','yuemumu-rewards-platform':'credit',
  'real-world-learning-mentor':'prompt','on-demand-tools':'switchLock',


  'automation-simulation-labs':'gauge',

}
const byKind = {pv:'solar',spiral:'spiral',chess:'felt',go:'stone',xiangqi:'lacquer',
  gate:'gate',key:'key',charge:'charge',frog:'water',verify:'verify',snow:'crystal'}
export function scoreName(tag, meta={}){
  if(typeof tag==='string') return tag
  return byWork[meta.slug || tag.slug] || byKind[meta.kind] || byAction[tag.sound] ||
    ({go:'stone',chess:'felt',xiangqi:'lacquer',paper:'sheet',key:'key',book:'page',
      light:'bell',pen:'ink',lens:'focus',chip:'jack',gear:'knob'})[tag.prop] || 'tick'
}

// Pitch, time and gentle pan gestures. All frequencies in Hz, offsets in seconds.
// None of the samples use recordings or require a network connection.
const wood=[1,1.64,3.8,5.25], brass=[1,2.01,3.97], glass=[1,1.878,2.2], felt=[1,2.74,4]
const motif=[293.66,440,587.33,880,587.33,440,587.33]
const actions={
  // Contact frequency, gain, bounce delay, bounce ratio, brushed lead-in
  latch:[410,.32,.031,1.55], clip:[287,.39,.047,2.1,.042], plug:[654,.23,.027,.5],
  plugIn:[458,.28,.029,1.25], dock:[220,.35,.053,1.6,.052], slide:[383,.22,.042,.63,.058],
  step:[351,.27,.035,2], join:[297,.29,.047,1.9], jack:[466,.26,.014,.58,.024],
  toggle:[581,.26,.038,.52], lever:[316,.3,.046,1.91,.027],
  dial:[611,.2,.026,.83], knob:[319,.24,.034,1.21], snap:[353,.3,.014,1.85],
  track:[390,.21,.043,.68,.082], check:[699,.21,.032,1.31], pick:[529,.22,.023,1.52],
  camera:[465,.27,.048,.6,.031], togglePin:[415,.228,.046,1.35],
  graphite:[538,.117,.034,.9,.104], timecode:[734,.172,.028,1.45,.022],
  typecase:[508,.198,.021,.64,.027], cue:[503,.22,.057,1.33],
  ruler:[390,.17,.021,1.32,.125], circuit:[368,.32,.063,1.79],
  switchLock:[380,.247,.03,.66],nib:[634,.114,.046,.75,.068],
  divider:[359,.148,.058,1.18,.092], aperture:[680,.161,.019,.79,.019],
  gauge:[527,.162,.043,1.48], counter:[606,.215,.026,1.25],
  brassKnob:[485,.191,.034,1.68,.023], credit:[481,.21,.05,1.5],
  slot:[358,.25,.021,1.71,.082], bind:[270,.35,.061,1.77,.036], pin:[570,.23,.028,1.6],
  measure:[471,.21,.031,1.81], count:[410,.29,.042,1.42], knock:[378,.3,.052,.8],
  locate:[588,.19,.051,1.51], type:[374,.31,.046,1.63], flip:[502,.26,.037,.65,.04],
  beat:[237,.29,.016,2.68], metronome:[525,.23,.022,.6], pulse:[346,.24,.036,2.4],
  inspect:[381,.25,.065,1.23,.044], rewind:[539,.21,.065,.59,.047],
  filter:[503,.18,.024,.64], close:[290,.23,.047,.69,.032]
}
// Mid-band, paper stroke duration, wood contact, direction.
const paper={
  page:[2000,.218,234,1], leaf:[2450,.184,321,-1], film:[2350,.21,270,1],
  turn:[1830,.124,323,-1], fold:[1630,.141,218,1], unfold:[2270,.196,251,-1],
  handoff:[1510,.151,340,1], sheet:[1920,.198,262,1], rub:[1350,.239,0,-1],
  sticker:[3150,.106,435,-1], draw:[2940,.129,298,1], index:[1710,.119,220,1],
  bookmark:[1610,.12,418,-1], place:[1780,.097,410,1], file:[1250,.181,194,-1],
  card:[2150,.102,346,1], sort:[2980,.092,538,-1],
  report:[1870,.137,350,-1],column:[2310,.155,0,1],manual:[1490,.212,227,-1],
  comic:[2200,.16,313,1],diary:[1540,.22,260,1],resume:[2420,.127,343,-1],
  stock:[1250,.201,191,1],digest:[2830,.144,340,-1],tab:[1600,.106,499,1],
  label:[2780,.142,354,1],prompt:[1720,.171,323,-1],
  directory:[1880,.081,420,1],slidePage:[1930,.14,355,-1],flashcard:[2040,.124,369,1]
}
function score(name,v,index,light){
  const notes=[]
  const ring=(t,hz,amp,d,partials=brass,pan=0,attack=.002,sweep=0)=>
    notes.push({t,hz,amp,d,partials,pan,attack,sweep})
  const air=(t,lo,hi,amp,d,pan=0,peak=.32)=>
    notes.push({t,lo,hi,amp,d,pan,peak})
  const tap=(t,hz,amp,pan=0)=>{
    ring(t,hz,amp,.074,wood,pan,.00055,.23)
    air(t,900,4900,.14*amp,.046,pan,.042)
    ring(t+.004,hz*.54,.56*amp,.126,felt,pan,.003,-.056)
  }
  const melody=(ar,amp=.14,d=.38,step=.09,parts=brass,start=0)=>{
    const n=light?Math.min(2,ar.length):ar.length
    for(let j=0;j<n;j++)ring(start+j*step,ar[j],amp*(1-.07*j),d,parts,
      .3*(j-(n-1)/2),.0035)
  }
  const p=v-.5, ix=index<0?Math.round(v*2):index
  if(actions[name]){
    const [h,g,t,r,b=0]=actions[name]
    if(b)air(0,630,2800,.033,b+.019,-.13,.48)
    tap(b*.7,h*(1+p*.18),g,-.048)
    ring(b*.7+t,h*r,g*.53,.084,wood,.055,.0007,.17)
  }else if(paper[name]){
    const [h,d,thump,dir]=paper[name]
    air(0,h*.44,h*2.25,.042,d,-dir*.25,.52)
    air(d*.38,h*.19,h*.86,.049,d*.82,.25*dir,.47)
    if(thump)tap(d*.91,thump,.225,.23*dir)
  }else switch(name){
    case 'key': case 'press': case 'release':
      if(name!=='release')tap(0,510,.43,-.04)
      if(name!=='press')tap(name==='key'?.084:0,778,.203,.065)
      break
    case 'felt':
      air(0,750,2750,.029,.111,-.15,.55)
      tap(.072,267,.51,.105)
      break
    case 'stone':
      tap(0,743,.311)
      ring(.001,1190,.167,.226,glass,.043,.00065,-.045)
      break
    case 'lacquer':
      tap(0,337,.47,.054)
      ring(.002,668,.168,.178,[1,2.18,3.3],-.028,.0008,-.1)
      break
    case 'stamp': case 'award':
      if(name==='award')air(0,880,3250,.039,.149,-.21,.36)
      {
        const t=name==='award'?.093:0
        tap(t,229,.403,.052)
        ring(t,131,.25,.17,[1,1.79],.06,.002,.31)
        tap(t+.119,500,.123,.07)
        if(name==='award'&&!light)melody([587,880],.105,.43,.086,brass,.147)
      }
      break
    case 'complete':melody([293.66,440,587.33],.192,.88,.164);break
    case 'route':melody([293.66,440],.145,.33,.087);break
    case 'switch':melody([440,587.33],.16,.28,.066);break
    case 'detail':air(0,680,3350,.035,.145,-.16,.48);tap(.084,346,.238,.1);break
    case 'hint':ring(0,740,.092,.202,brass);break
    case 'shutter':
      tap(0,610,.249,-.05);air(.024,1220,4500,.04,.057)
      tap(.067,323,.32,.061);tap(.103,769,.093);break
    case 'focus':case 'zoom':
      air(0,480,2080,.045,.121,-.13,.5)
      ring(0,366,.113,.127,felt,.08,.014,.29-.53*v)
      tap(.107,name==='zoom'?624:523,.141,.13);break
    case 'cut':
      air(0,2550,6600,.055,.074,-.1,.6)
      tap(.044,824,.223)
      air(.119,1160,3670,.047,.157,.146,.45);break
    case 'pencil':case 'ink':{
      const lo=name==='ink'?1140:2300
      air(0,lo,5400,.046,.097,-.11,.12)
      air(.073,lo*.69,3740,.038,.134,.125,.34)
      if(name==='ink')tap(.006,453,.095)
      break
    }
    case 'steps':case 'paws':
      for(let j=0;j<2;j++){
        const soft=name==='paws',t=j*(soft?.085:.16)
        air(t,340,1780,soft?.021:.034,.1,j?.15:-.15)
        ring(t,soft?364:177,soft?.119:.202,.107,felt,j?.15:-.15,.004,.195)
      }
      break
    case 'water':case 'bubble':
      ring(0,name==='water'?730:1080,.243,.161,[1,1.98],-.06,.004,-.74)
      ring(.071,name==='water'?934:760,.11,.196,[1],.126,.004,-.41)
      air(0,400,2550,.012,.11);break
    case 'whistle':ring(0,928,.127,.211,[1,2.03],0,.016,-.27);air(0,1700,3400,.017,.15);break
    case 'spiral':
      for(let j=0;j<(light?3:7);j++)
        ring(j*(light?.073:.137),motif[j],.144,.452,[1,2,3.01,4.98],Math.sin(j*.94+v*2)*.506,.004)
      break
    case 'chaser':melody(motif.slice(ix%3,3+ix%3),.13,.222,.042+v*.049);break
    case 'power':tap(0,270,.218);melody([220,330],.117,.25,.069,felt,.036);break
    case 'bits':melody(v<.5?[660,440]:[440,660],.122,.147,.054);break
    case 'verify':melody(ix===2?[440,587.33]:[493.88,369.99],.155,.245,.102);break
    case 'pause':melody([523.25,392],.134,.21,.174);break
    case 'message':melody([587,740],.118,.214,.074);break
    case 'collar':melody([1056,1319],.096,.303,.047,glass);break
    case 'charge':tap(0,339,.19);ring(.03,293.66+293.67*v,.14,.23,brass);break
    case 'level':tap(0,490,.155);ring(.021,312+v*185,.108,.21,glass);break
    case 'solar':ring(0,330+260*v,.169,.41,brass,0,.006);break
    case 'gate':if(v>=.99)melody([293.66,440,587.33],.14,.43,.074);else tap(0,189,.178);break
    case 'musicbox':melody([[587,740,880],[740,880,987],[880,740,587]][ix%3],.14,.56,.132,glass);break
    case 'star':melody([740,1108],.094,.32,.071,glass);break
    case 'bell':ring(0,784,.148,.4,glass,.025,.001);break
    case 'pixel':melody([392,587,784],.128,.143,.049,[1,3,5]);break
    case 'crystal':melody([880+v*220,1320+v*110],.106,.437,.087,glass);break
    case 'slate':tap(0,277,.363);tap(.018,506,.214);air(0,1190,5820,.046,.052);break
    case 'world':case 'portal':
      air(0,430,2480,.031,.286,-.14,.43)
      ring(.026,name==='world'?330:196,.123,.315,felt,.156,.028,.21)
      if(name==='portal')tap(.106,283,.219)
      break
    case 'chain':case 'layers':case 'belt':case 'relay':case 'trio':case 'frame':{
      const [base,gap,ratio]={chain:[380,.048,1.24],layers:[499,.075,.79],belt:[226,.079,1.072],
        relay:[354,.089,1.41],trio:[522,.055,1.01],frame:[256,.061,1.5]}[name]
      for(let j=0;j<(light?2:3);j++)tap(j*gap,base*ratio**j,.218-.026*j,(j-1)*.244)
      break
    }
    case 'plucked':ring(0,440,.187,.215,wood);break
    case 'detent':tap(0,540+v*129,.099);break
    default:tap(0,482+83*v,.179)
  }
  return notes
}

// The dry sound is modelled in two channels, not a duplicated mono waveform.
// Partial decay shortens with harmonic number. Sweep decays with a 13 ms
// time constant so the pitch settles before the body of each impact.
function strike(left,right,offset,sr,n,note,a,b){
  const {hz,partials,amp,d,attack,sweep}=note
  const tau=2*Math.PI/sr, relaxation=Math.exp(-1/(sr*.013)), rise=Math.exp(-1/(sr*attack))
  for(let j=0;j<partials.length;j++){
    const pitch=hz*partials[j]
    if(pitch>sr*.45)continue
    const decay=Math.exp(-(6+2*j)/(sr*d)),omega=pitch*tau
    let level=amp/(1+1.7*j),r=1,bend=sweep,phase=0
    for(let i=0;i<n;i++){
      const s=level*(1-r)*Math.sin(phase)
      left[offset+i]+=a*s
      right[offset+i]+=b*s
      phase+=omega*(1+bend)
      bend*=relaxation
      r*=rise
      level*=decay
    }
  }
}
// Two cascaded one-poles on each edge of a grain. A local seed makes each
// grain reproducible for an offline bounce without repeating a noise loop.
function grain(left,right,offset,sr,n,note,a,b){
  const {amp,lo,hi,peak}=note
  const low=1-Math.exp(-Math.PI*2*lo/sr),high=1-Math.exp(-Math.PI*2*hi/sr)
  const gain=amp*2.21*Math.sqrt(sr/(hi-lo))
  let seed=(lo*32768+hi+n)|0,h1=0,h2=0,l1=0,l2=0
  for(let i=0;i<n;i++){
    seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5
    h1+=high*(seed/2147483648-h1);h2+=high*(h1-h2)
    l1+=low*(h2-l1);l2+=low*(l1-l2)
    const f=i/n,env=f<peak?f/peak:(1-f)/(1-peak)
    const s=gain*(h2-l2)*env*env
    left[offset+i]+=s*a
    right[offset+i]+=s*b
  }
}
export function makeSample(ctx,name,value,index,light){
  const notes=score(name,value,index,light)
  const sr=Math.min(48000,Math.max(24000,ctx.sampleRate)), duration=light?.78:1
  const dry=Math.ceil(Math.max(...notes.map(n=>n.t+n.d))*duration*sr)+2
  const length=dry+Math.ceil(sr*(light?.004:.12))
  const buf=ctx.createBuffer(2,length,sr),left=buf.getChannelData(0),right=buf.getChannelData(1)
  for(const note of notes){
    const offset=Math.round(note.t*sr*duration)
    const adjusted=light?{...note,d:note.d*duration}:note
    const n=Math.round(adjusted.d*sr)
    const p=note.pan*(light?.32:1)
    const a=Math.sqrt(.5-.5*p),b=Math.sqrt(.5+.5*p)
    ;(note.partials?strike:grain)(left,right,offset,sr,n,adjusted,a,b)
  }
  if(!light){
    // Backwards traversal prevents re-feeding the echoes. Finite reflections
    // belong to the voice, so cancel cuts its whole room tail too.
    const taps=[[.026,.088],[.041,.052],[.079,.028],[.113,.015]]
      .map(([time,g])=>[Math.round(sr*time),g])
    for(let i=dry-1;i>=0;i--){
      const l=left[i],r=right[i]
      for(let j=0;j<taps.length;j++){
        const o=i+taps[j][0],gain=taps[j][1]
        left[o]+=r*gain
        right[o]+=l*gain
      }
    }
  }
  return buf
}
