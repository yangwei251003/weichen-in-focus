// Small, self-contained exhibits. Values and records are illustrative, not live data.
// schema: scene | actions | first line | second line | outcomes
const exhibits = {
  'foldwalk-360': "parallax|西堤 长廊 水岸",
  'benchlab-studio': "divider|空载 2kΩ 1kΩ 500Ω",
  'jingwei-sea': "seabird|衔石 乘风 投石",
  'relaydesk': "devices|待配对 已授权 已撤销|||手机尚未取得项目访问权。/授权后，可以在手机上查看项目。/主机撤销授权，手机与项目断开。",
  'foldlab-carton': "carton|展平 立边 合盖",
  'jelly-tide': "island|营地 修船 登山|||先在营地备好食物和淡水。/沿海岸找到修船点，驶出海门。/沿山路攀上雪峰，点亮高地信标。",
  'xuanjia-local': "pricing|5颗 9颗 10颗",
  'chip-comics-51': "byte|0x00 0x81 0xFF 0x0F 0x55 0xAA",
  'aerostrike-v2': "formation|左右防守 前后进攻 轮转补位|||左右分区，防守两条直线。/搭档压到网前，你在后场等高球。/搭档退向右后场，你向左前方补位。",
  'aerostrike-badminton': "shuttle|高远球 吊球 扣杀|||高远球越过头顶，把对手压向后场。/网前轻吊，迫使对手向前移动。/从高点下压，缩短对方反应时间。",
  'relay-order-desk': "handoff|选购 核验 售后|选定套餐 比对订单 处理工单|买家 商家 商家|示例买家选定套餐，等待确认。/商家核对示例订单的状态。/售后工单与原订单关联，不必重复填写。",
  'agent-work-boundaries': "handoff|调研 设计 测试|访谈 效果图 操作记录|林同学 安同学 王同学|林同学接单，待归纳三条需求。/安同学接单，缺移动端排版。/王同学接单，待验证触屏返回。",
  'ai-super-image-art-director': "art|拼贴 木刻 几何|||山峰用纸块拼接，云层压在上方。/斜刻纹压暗山体，留下亮面。/把山、日、云压缩成三个形状。",
  'cli-anything-local': "terminal|图像 音频 文档|图片宽度 音频时长 文档页数|identify soxi pdfinfo|identify -format %w cover.png/soxi -D voice.wav/pdfinfo sample.pdf",
  'codex-computer-operator': "sort|交换前两步 交换后两步|定位 打开 保存|打开 定位 保存|",
  'codex-web-skill-adapters': "layout|作品墙 阅读页|||多图并排，先看内容再读标题。/收窄正文，标题与段落沿左边对齐。",
  'deepseek-harness-local-toolkit': "system|纯文本 图文 离线|输入 图片 网络|就绪 待补 本地|示意配置只需一段输入。/图文模式还缺一张样图。/离线配置只使用本地样例。",
  'dsh-polyglot-compat': "pair|接口A 接口B|prompt messages|text content|图中的 prompt 对应输入，text 对应返回值。/消息列表传入，读取回复的 content。",
  'dsh-skin-local': "dial|珊瑚 靛蓝 玉色 琥珀|||暖白配珊瑚，强调主操作。/靛蓝作为文字和边框色。/玉色用于标注已选项。/琥珀色提亮局部。",
  'dynamic-skill-router-plugin': "socket|分离 插入|扩展位 路由插件|空槽 可选择|插件还在槽位外。/拼片就位，任务路由入口可见。",
  'dynamic-skill-router': "pair|找资料 编排版式 验收|核对出处 海报布局 检查键盘|检索工具 排版工具 可访问性|原始出处比转述更有用。/需要的是网格和字级。/沿 Tab 顺序逐个检查控件。",
  'easyeda-local-mcp-adapter': "socket|断开 连接|EDA EDA|工具 请求返回|两个端点尚未连接。/演示往返：读取图纸名称 → 示例图 A。",
  'four-style-motion-video': "motion|推出 缩放 旋转 遮罩|||一帧从左侧滑入。/从中心放大同一颗星。/星形绕自身转轴落定。/从下至上逐行显露。",
  'math-modeling-super-brain': "pair|预测 分类 优化|时间序列 训练标签 资源上限|时间留出 混淆矩阵 可行范围|预测未来时，按时间切分样本。/分类错在哪里，逐格对照真实标签。/先检查结果是否满足约束。",
  'novel-to-comic-pipeline': "comic|我先过去 你看那边 等等我|小林 阿青 小林|过桥 看天 回身|人物移到桥头，为下一格留出方向。/沿手指方向看向远景。/转身后两人的视线重新相遇。",
  'on-demand-tools': "toggle|关 开|工具 预览|空闲 已启用|关闭后恢复初始状态。/打开临时预览，再点一次关闭。",
  'plainspoken-undercurrent': "edit|原句 精简|做了一次调研 走访工厂|走访工厂 记录工序|删去重复描述，写清具体动作。/“走访工厂，记录工序”说明了行动。",
  'rea-local': "document|来源 结论|访谈记录 研究摘要|原始陈述 初步判断|受访者提到“找不到入口”。/先验证入口是否醒目，再讨论原因。",
  'resumecraft-skill': "layout|双页 单页|||经历与项目分在左右两页。/压缩段前留白，让项目标题跟随正文。",
  'skill-orchestration-brain': "handoff|收集 核验 出图|问题卡 原始表 核对表|检索 复核 图表|从问题开始搜集材料。/检查材料出处和时间范围。/核对后的字段才进入图表。",
  'vibe-product-director-skill': "milestone|需求 原型 测试 交付|问题 画面 反馈 打包|需求卡 交互稿 反馈单 成品|写下最常见的使用场景。/原型应走通一条完整路径。/保留复现问题的操作步骤。/把运行说明和成品放在一起。",
  'video-creation-director': "timeline|镜头一 镜头二 镜头三|起步 过桥 到达|脚步声 风声 门铃|开场旁白从第一步响起。/走到桥中央，旁白让位给风声。/手触到门，门铃接上尾音。",
  'video-link-reader': "timeline|开门 转身 落座|门把转动 角色回头 人物入座|画面 脚步 椅响|片头，门把先转动。/回头前可以听到脚步。/椅响与落座动作对齐。",
  'wechat-article-reader': "source|首段 次段 末段|把书装好 骑车过桥 在树下读|书 桥 树|摘出“把书装好”，保留原句位置。/“过桥”指向第二段的行程。/最后一段交代阅读地点。",
  'weixin-reader-mcp-local': "pair|旧版 新版|article title|正文 文章标题|示例旧报文从 article 读取正文。/新版示意将 title 映射为标题。",
  'windows-font-audit': "type|中文 拉丁字母 生僻字|||看基线，中文方块字覆盖整格。/比较字母 a、g 在基线下方的部分。/虚线框模拟字库缺字后的占位。",
  'xiaozhixixi-dev-guardian': "select|目标 截图 回读|目标 截图 回读|✓ ✓ ✓|",
  'yuanbao-search-skill': "source|查时间 查地点 查人物|周六出发 城北集合 领队小禾|周六 城北 小禾|第一行提供时间依据。/第二行只写集合地点。/第三行写的是示例领队。",
  'zhiying-site-builder': "fill|姓名 经历 项目|林小舟 社团编辑 校园地图|姓名 经历 项目|",
  'zhiying-webdev-skill': "milestone|需求 开发 验收|方案 页面 复查|已记录 已生成 待确认|先确定访客最想看到什么。/示例页面已组成，下一站验收。/停在验收，缺少移动端回读。",
  'campus-material-toolkit': "frame|竖版A4 横版A4 方形|||虚线内保留标题与印刷正文。/纸张转为横版，检查两侧边距。/方幅会裁掉纵向超出的区域。",
  'careerflow': "handoff|运行维护 技术销售 项目管理|岗位 岗位 岗位|运行日志 演示记录 进度计划|请补一份故障排查记录。/用演示材料说明如何沟通需求。/补一张有起止时间的进度表。",
  'document-production-toolkit': "document|短标题 长标题 表格|班会纪要 项目阶段回顾 支出清单|单行标题 两行标题 按列排列|短标题只占一行。/标题换行，下面的段落随之下移。/当内容变成清单，金额靠右对齐。",
  'jianzuo-workbench': "handoff|待办 在做 验收|海报 海报 海报|待领取 排版中 等复核|卡片留在待办，先定主题。/排版中，预览出现图文骨架。/核对二维码和文字安全区。",
  'jobpilot': "toggle|通用 加英语|岗位 岗位|经历 英语证明|样例要求只需提供项目材料。/新增英语要求，需要补充语言证明。",
  'lixu-prompt-studio': "edit|口述 校正|做个页面 做招聘页|随便弄 作品优先|先圈出没有说明用途的描述。/“做招聘页，作品优先”明确了目标。",
  'local-voice-workstation': "wave|第一句 第二句 第三句|早上好 穿过小路 到花园|0.0–1.2s 1.2–3.1s 3.1–4.5s|第一句起音轻，结束后留一点空白。/中间一句最长，波形持续更久。/最后一句落稳。",
  'saybridge': "cards|场景 提示 练习|问路 方向 开口|Where Left Turn|想问书店在哪里，先确定地点。/试着说出 left 或 right。/指路时可以说 Turn left here.",
  'system-space': "meter|内存 磁盘|内存 磁盘|工作区 存储区|示例内存中的橙色段表示已占用。/示例磁盘占用变大，可用空间减少。",
  'evigate': "source|查依据 追原表 看边界|样本增加 表格第2行 限定样本|样本 原表 范围|“增加”需要前后两次记录。/定位到示例表第二行。/只有同一组样本可以比较。",
  'nengce-pilot': "charge|午后 傍晚 深夜",
  'powerlinebench': "bars|晴天 背光 雾天|可见 遮挡|96 55|晴天，检查识别框是否对齐。/背光，检查暗部的遗漏。/雾中，记录可见范围的变化。",
  'rural-revitalization-research': "graph|往年 当前 未来",
  'water-quality-modeling-study': "graph|前段 中段 后段",
  'ai3d-future-courtyard': "courtyard|俯视 行人",
  'chess-study-atelier': "chess|d3 d4",
  'framefields-motion-demo': "timeline|起拍 过渡 停住|横移 旋转 定格|平滑 加速 静止|两条轨道同时起步。/对照匀速与加速的当前位置。/在末帧重新对齐。",
  'last-beacon-complete': "beacon|照明 储备",
  'liberty-go-dojo': "go|H6 D7 G5",
  'low-altitude-twin-pulse': "drone|空载 相机 双挂",
  'motion-observatory': "key|按下星键",
  'polyforge-local': "poly|三角 六角 十二角",
  'pond-skip': "frog|到站 挥手 出发",
  'snowflake-hexagon-film': "snow|萌芽 盛放",
  'xiangqi-study-studio': "xiangqi|挺七兵 跳边马",
  '8051-led-chaser': "chaser|单步 双步 四步",
  '8051-two-digit-counter': "counter|−1 +1",
  'active-inspection': "inspect|样例甲 样例乙",
  'automation-simulation-labs': "conveyor|待机 输送 到位",
  'dianqi-practice-lab': "pv|晴天 云影",
  'jlceda-stm32-bringup': "chip|接口 电源 时钟|串口 供电 晶振|数据线 电源脚 时钟脚|连线框选中通信接口。/橙色触点标出电源分区。/沿虚线找到时钟入口。",
  'phyllotaxis': "spiral|内圈 中圈 外圈",
  'stm32f103-classroom-labs': "chip|闪灯 按键|LED KEY|led.c key.c|示例文件点亮输出引脚。/切到输入例程，标出按键读取点。",
  'tia-portal-v17-local': "system|读取 状态 断开|项目 模拟器 通道|离线副本 暂停 已关闭|示意读取一份本地工程副本。/页面演示暂停状态。/演示连接已关闭。",
  'aether-null': "gate|按住开门",
  'aippt-studio': "sort|换前两页 换后两页|方案 问题 结果|问题 方案 结果|",
  'algorithm-wonderland': "bits|1 2 3 4 5",
  'animal-world-cup': "bracket|猎豹 海豚 白鹤",
  'brainboost-flutter': "count|计数 +1",
  'brainboost': "memory|左 中 右",
  'carbonpie': "travel|步行 骑行 公交",
  'career-workbench': "pair|售前 设计 运营|沟通 构图 策划|演示稿 设计稿 活动单|用讲解记录验证沟通能力。/作品中保留前后两版构图。/用活动流程表检验完整性。",
  'client-intelligence-platform': "source|门店 新品 招募|周一开业 周二上新 周五招聘|公告 新品单 招聘页|周一的门店公告提到开业。/周二的产品清单列出新品。/周五的岗位页更新面试时间。",
  'grandma-birthday-album': "cake|翻开信 点蜡烛 合上",
  'gridwatch': "grid|近端 远端",
  'lingualens': "wave|起点 中间 结尾|Listen and repeat|00–01 01–02 02–03|循环第一段示例字幕。/切到连接词，缩短单次循环。/最后一段，跟读 repeat。",
  'liuzu-cloud-map': "map|独行 家人",
  'liuzu-cloud-tour': "map|山门 古树 后院",
  'loop-comic-lab': "loop|升温 散热 反馈",
  'manyou-knowledge-comics': "comic|物理 数学 美术|浮力 对称 光影|水面 折线 投影|水面升高时，试想排开了多少水。/沿轴对折，观察两边是否重合。/光从左上角来，影子会落在哪边？",
  'penguin-reflection-lab': "pair|冰山 羽翼 海洋|冰山 羽翼 海洋|融化 滑翔 远航|从冰山联想到温度。/从翅膀联想到空气阻力。/从海洋延伸到地理探索。",
  'personal-brand-website': "align|靠左 居中 靠右|||拖动对齐参考线，将标题移到左侧。/标题与中轴线重合。/向右移动标题，左侧留空。",
  'personal-portfolio-lite': "pair|旧站作品 学习目录|作品 学习|今日展厅 学习工具|从原型作品入口走到今日展厅。/学习目录汇入学习工具分组。",
  'real-world-learning-mentor': "cards|提问 动手 验证|怎样测量 做次记录 对照样本|问题 记录 证据|先选一个能观察到的现象。/把时间和结果记在同一张纸上。/再试一次，判断两次差异。",
  'science-animation-skill-lab': "conveyor|一台 两台 三台",
  'shukan-city-explorer': "bars|总量 人均|甲城 乙城|180 120|总量相同单位下，甲城领先。/示例人口分别为六份和三份，乙城人均更高。",
  'stm32-ai-mentor': "chip|输入 输出 计时|按键 灯珠 定时器|状态 亮灭 节拍|按下时检查引脚电平变化。/观察输出切换时的灯珠。/比较相邻两次闪烁的时间。",
  'stm32-learning-workbench': "document|串口 引脚 定时|串口笔记 引脚笔记 定时笔记|第03页 第08页 第12页|两端的速率设置应一致。/输入和输出的方向不同。/一个周期由若干计数拍组成。",
  'twilight-gilded-portfolio': "gold|晨光 暮色",
  'visual-expression-atlas': "lens|推镜 变焦",
  'wechat-official-article-designer': "layout|宽栏 窄栏|||手机宽栏容纳更多文字。/减少每行字数，段落向下延伸。",
  'weichen-career-lab': "verify|96 112 先核对",
  'wenya-starmap': "stars|单词 短语 句子",
  'xinghai-hub': "select|阅读 练习 复盘|阅读 练习 复盘|✓ ✓ ✓|",
  'xinjian-manyou': "school|正门 侧门 看路牌",
  'yuemumu-rewards-platform': "score|签到 志愿 展示",
  'zhishang-youshu': "paper|折边剪 外沿剪",
  'zhiwei-ai-learning': "handoff|提问 举例 追问|学生 导师 同伴|为什么 看例子 再问问|学生交出一道问题。/导师举一个可以观察的例子。/同伴追问，换个条件还成立吗？",
  'zhiyin-lianchuang-web': "handoff|接件 排版 交付|画册 画册 画册|核页数 核边距 核成品|确认画册总页数。/对照安全区检查裁切。/对照样张复核装订顺序。",
  'zhiying-vite-prototype': "fill|项目 工具 成果|校园地图 绘图工具 导览图|项目 工具 成果|",
  'zhiying': "document|技术岗 售前岗|制作原型 演示原型|测试报告 客户反馈|技术版讲实现过程与复测记录。/售前版突出需求澄清和演示反馈。",
  'zhiyou': "source|岗位 要求 提示|现场演示 能够出差 补充样例|职位 条件 提示|这份虚构岗位需要现场演示。/点亮岗位中提到的出差要求。/示例助手提示补一段讲解记录。",
}


const I='#252420', W='#fffdf7', O='#f45525', R='#b53c15', G='#7e7a70', T='#d5cfc1', B='#ebe6d9', M='#ffc09b'
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path=(d,s=I,w=1.4,f='none',a='')=>'<path d="'+d+'" stroke="'+s+'" stroke-width="'+w+'" fill="'+f+'" '+a+'/>'
const line=(x,y,X,Y,s=I,w=1.5,a='')=>path('M'+x+' '+y+'L'+X+' '+Y,s,w,'none',a)
const box=(x,y,w,h,f=W,r=4,s='none',z=1.2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+z+'"/>'
const dot=(x,y,r,f=I,s='none',w=1.5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const txt=(x,y,v,z=12,f=I,a='middle',w=600)=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+f+'" text-anchor="'+a+'" font-weight="'+w+'">'+v+'</text>'
const group=(s,t='',cl='')=>'<g transform="'+t+'" class="'+cl+'">'+s+'</g>'
const shift=(x,y)=>'translate('+x+' '+y+')'
const spin=(a,x=0,y=0)=>'rotate('+a+' '+x+' '+y+')'
const dash='stroke-dasharray="3 4"'
const clamp=x=>Math.max(0,Math.min(1,x))
const rad=v=>v*Math.PI/180
const mark=(x,y,r=9,c=O)=>group(times(8,i=>group(line(0,-r*.38,0,-r,c,r*.32),spin(i*45))),shift(x,y))
const sun=(x,y,r=20)=>dot(x,y,r,O)+dot(x,y,r+5,'none',M,1)
const route=(x,y,X,Y,s=O)=>line(x,y,X,Y,s,2,dash)+dot(x,y,3,s)+dot(X,Y,6,W,s,2)
const mountain=(x,y,w,h,f=I)=>path('M'+x+' '+y+'l'+w*.55+' -'+h+' '+w*.45+' '+h+'Z','none',0,f)
const pill=(x,y,v,s=I,z=12,w=84)=>box(x-w/2,y-14,w,28,s,14)+txt(x,y+4,v,z,s===I||s===R?W:I)
const zoom=(x,y,k)=>shift(x,y)+' scale('+k+')'
function chessboard(k,n,q) {
  let d='',r='',X=i=>21+i*17,Y=i=>16+i*17
  if(k==='chess'){
    // Italian Game, after 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6
    const fen=['r.bqkb.r','pppp.ppp','..n..n..','....p...','..B.P...','.....N..','PPPP.PPP','RNBQK..R']
    const symbols={p:'♟',r:'♜',n:'♞',b:'♝',q:'♛',k:'♚'}
    d=box(7,3,147,147,I,5)+times(8,y=>times(8,x=>{
      let c=fen[y][x]
      if(n>=0 && x===3){if(y===6)c='.';if(y===5-n)c='P'}
      const dark=c===c.toLowerCase(), active=x===3&&[4,5].includes(y)
      return box(X(x)-8,Y(y)-8,17,17,active?(c==='P'?O:M):x===4&&y===4?O:(x+y)%2?'#a9a18b':B,0)+
        (c==='.'?(active?dot(X(x),Y(y),3,R):''):'<text x="'+X(x)+'" y="'+(Y(y)+5.5)+'" font-family="Segoe UI Symbol,Apple Symbols,DejaVu Sans,serif" text-anchor="middle" font-size="16" stroke="'+I+'" stroke-width="'+(dark?.2:.7)+'" fill="'+(dark?I:W)+'">'+symbols[c.toLowerCase()]+'</text>')
    }))
    d+=line(X(5),Y(2),X(4),Y(4),R,1.1,dash)+dot(X(4),Y(4),8,"none",R,1.4)
    if(n>=0)d+=line(X(3),Y(4.96-n),X(4),Y(4-n),I,2,dash)
    d+=txt(230,31,'意大利开局',15)+txt(230,53,'Nf6 → e4',14,R)+pill(230,84,n<0?'白方走':n?'d4':'d3')+txt(230,122,n<0?'选择橙色格':n?'争夺中心':'保护 e4')
    r=n<0?'黑马刚到 f6，正盯着 e4 白兵。':n?'d4 兵攻击 e5，直接争夺中心。':'d3 兵斜向保护 e4，稳住中心。'
  }else if(k==='xiangqi'){
    X=i=>19+i*15;Y=i=>9+i*15
    d=box(4,0,150,154,'#f0dec1',6)+times(10,i=>line(X(0),Y(i),X(8),Y(i),G,.75))+times(9,i=>line(X(i),Y(0),X(i),Y(4),G,.75)+line(X(i),Y(5),X(i),Y(9),G,.75))
    for(const x of [0,8])d+=line(X(x),Y(4),X(x),Y(5),G,.85)
    for(const y of [0,7])d+=line(X(3),Y(y),X(5),Y(y+2),G,.8)+line(X(5),Y(y),X(3),Y(y+2),G,.8)
    const rows=['車.象士將士象車.','.........','.砲馬...馬砲.','卒.卒.卒..车卒','......卒..','.........','兵.兵.兵.兵.兵','.炮..炮.马..','.........','车马相仕帅仕相..']
    if(n>=0){
      let [x,y,u,v]=n?[1,9,0,7]:[2,6,2,5],p=rows[y][x]
      rows[y]=rows[y].substring(0,x)+'.'+rows[y].substring(x+1)
      rows[v]=rows[v].slice(0,u)+p+rows[v].slice(u+1)
      d+=route(X(x),Y(y),X(u),Y(v))
      d+=n?route(X(2),Y(3),X(2),Y(4),I):route(X(7),Y(2),X(8),Y(2),I)
    }
    d+=times(10,y=>times(9,x=>rows[y][x]==='.'?'':dot(X(x),Y(y),7,W,y>4||rows[y][x]==='车'?R:I,.95)+txt(X(x),Y(y)+3.8,rows[y][x],10.5,y>4||rows[y][x]==='车'?R:I)))
    d+=txt(231,33,'中炮过河车',15)+txt(231,54,'对屏风马',14,R)+pill(231,86,n<0?'红方走':n?'马八进九':'兵七进一')+txt(231,121,n<0?'试看两手':n?'可应 卒3进1':'可应 炮8平9')
    r=n<0?'黑方刚走马 2 进 3，现在轮到红方。':n?'跳边马疏通左翼，虚线示意黑卒进一。':'挺七兵后，黑炮可平至边线，打通车路。'
  }else{
    const coords='ABCDEFGHJ',start=['E7','F7','H5','C3','E3','G3','C7','G7','D6','E6','F6','G6']
    const cells=start.map((s)=>coords.indexOf(s[0])+9*(9-Number(s[1]))),black=new Set(cells.slice(0,6)),white=new Set(cells.slice(6))
    X=i=>18+16*i;Y=i=>12+16*i
    let choice=q??[34,21,42][n]
    let groupB=new Set(),lib=new Set()
    const neighbors=i=>[i-9,i+9,i%9?i-1:-1,i%9<8?i+1:-1].filter(x=>x>=0&&x<81)
    function visit(i){if(groupB.has(i))return;groupB.add(i);for(const v of neighbors(i))if(black.has(v))visit(v);else if(!white.has(v))lib.add(v)}
    if(choice!=null){black.add(choice);visit(choice)}
    d=box(5,0,154,154,'#ecd8af',5)+times(9,i=>line(X(0),Y(i),X(8),Y(i),G,.8)+line(X(i),Y(0),X(i),Y(8),G,.8))
    d+=times(81,i=>{
      let x=X(i%9),y=Y(Math.floor(i/9))
      if(white.has(i)||black.has(i))return dot(x,y,7,white.has(i)?W:I,groupB.has(i)?O:G,groupB.has(i)?2:.6)
      return lib.has(i)?dot(x,y,3.2,O):choice==null&&[34,21,42].includes(i)?dot(x,y,4,W,O):''
    })
    d+=txt(232,30,'九路 · 黑 13',15)+txt(232,64,choice==null?'试下一手':coords[choice%9]+(9-Math.floor(choice/9)),18,R)+txt(232,101,choice==null?'○':lib.size+' 气',27)+txt(232,129,'橙点标出气口',11)
    r=choice==null?'白棋已在 F6 连起。点棋盘空位试走。':'相连的 '+groupB.size+' 枚黑子共有 '+lib.size+' 个不同的气口。'
  }
  return [d,r]
}


function render(s) {
  const {k,id,a,b,c,results,n,v,flags,order,count,selected,held}=s
  const i=Math.max(0,n), N=a.length
  const label=a[i], u=b[i], w=c[i]
  let r=results[i]||'',d=''
  const note=(str,x=160,y=141)=>txt(x,y,str,11,G)
  const columns=(fn,z=N)=>times(z,j=>fn(j,(j+.5)*320/z,j===i))
  const word=(str,x=160,y=70)=>txt(x,y,str,22)
  const doc=(x,y,width,height,lines=4,col=W)=>box(x+3,y+4,width,height,T)+box(x,y,width,height,col,3,I)+times(lines,j=>line(x+10,y+height-11-j*9,x+width-(j%2?9:21),y+height-11-j*9,G,1.3))
  const chain=(words,active=i)=>line(54,69,266,69,T,2)+times(words.length,j=>{
    let x=(j+.5)*320/words.length,h=active===j
    return box(x-41,h?34:43,82,53,h?I:W,5,h?I:T)+txt(x,h?65:74,words[j],13,h?W:I)+dot(x,h?98:107,h?6:3,h?O:T)
  })
  switch(k){
  case 'parallax':{
    // Close columns move faster than the pagoda visible across the water.
    const x=235-75*v
    d=box(10,6,300,121,'#f8ebd5')+sun(257,33,14)+box(10,92,300,35,'#b9dcd7')
    d+=mountain(25,92,112,40,'#9aafa3')+mountain(78,92,154,60,'#7ba79d')
    d+=times(3,j=>box(x-10+j*2,75-j*19,20-4*j,17,'#e5945f',0,I)+mountain(x-19+j*3,75-j*19,38-6*j,10,I))
    d+=times(3,j=>line(x-20+j*8,98+6*j,x+20-j*6,98+6*j,W,2))
    d+=times(7,j=>{
      const col=40+72*j-v*141
      return col<18||col>302?'':box(col-5,14,10,107,R,1)+line(col+2,16,col+2,117,O,3)
    })+box(10,7,300,11,R,1)+box(10,119,300,8,I,1)+note(label+'  ·  照水塔',160,146)
    r=['从西堤望去，照水塔在画面右侧。','沿长廊前行，近处的柱子退得更快。','移到水岸，回看塔与山的相对位置。'][i]
    break
  }
  case 'divider':{
    // 5 V input, two equal 1 kΩ resistors, load parallel to R2.
    const volts=5/(2+[0,.5,1,2][i])
    const resistor=(x,y,t)=>box(x-6,y,12,28,W,1,I)+txt(x+13,y+18,t,11,I,'start')
    d=line(69,14,69,133)+line(69,72,194,72)+line(69,133,194,133)+line(194,72,194,85)+line(194,119,194,133)
    d+=dot(69,14,4,O)+txt(39,18,'5 V')+resistor(69,29,'1kΩ')+resistor(69,88,'1kΩ')+dot(69,72,4,O)
    d+=i?line(194,85,194,119)+resistor(194,88,label):dot(194,85,3,W,I)+dot(194,119,3,W,I)+txt(219,106,'开路',11)
    d+=line(194,72,194,53,O,2)+pill(194,36,volts.toFixed(2)+' V',R,15,98)+line(58,134,80,134)+line(62,139,76,139)+line(66,144,72,144)
    d+=box(276,16,11,116,T)+box(276,132-116*volts/5,11,116*volts/5,O)
    r=i?'并入 '+label+' 负载后，输出降至 '+volts.toFixed(2)+' V。':'空载时，两只等值电阻平分 5 V 电压。'
    break
  }
  case 'seabird':{
    const x=48+111*v,y=91-55*4*v*(1-v),drop=clamp(4*v-3)
    d=sun(240,38,21)+mountain(4,116,93,52,'#718d83')+mountain(45,116,94,29,'#92aba4')
    d+=path('M48 91Q159 -19 270 91',G,1,'none',dash)
    d+=times(3,j=>path('M14 '+(116+j*8)+' q9 -6 18 0 t18 0'.repeat(8),'#428984',2))
    d+=group(path('M-5 0Q-13 -18 -28 -18Q-20 -2 -12 6L-21 11Q-3 13 12 3L21 3L14 -2Q11 -8 7 -3L4 -2Q2 -19 -9 -25Z',I,1,I)+dot(11,-1,1.3,W)+line(14,1,22,2,O,2),shift(x,y))
    d+=dot(x+21,y+7+20*drop,4,O,I)+note('西山',36,149)+note('东海',278,149)
    r=v<.1?'从西山衔起一枚石子。':v<.75?'借风抬升，掠过海岸。':v<1?'精卫松开鸟喙，石子向海面落去。':'石子落入东海。'
    break
  }
  case 'devices':{
    const c=i===1?O:G
    d=box(24,30,94,68,W,6,I)+box(30,36,82,54,I)+line(71,97,71,112,I,4)+line(45,113,97,113,I,4)
    d+=times(4,j=>line(40,48+j*9,97-(j%3)*10,48+j*9,j===0?O:W,2))
    d+=box(244,19,48,96,I,8)+box(248,24,40,84,W,6)+line(260,30,276,30,I,2)
    d+=line(118,65,244,65,c,2,i===1?'':dash)+dot(181,65,14,c)+txt(181,70,['?','✓','×'][i],16,W)
    d+=i===1?times(4,j=>line(253,51+j*9,281-(j%3)*4,51+j*9,j===0?O:I,2)):dot(268,65,5,T)
    d+=note('个人主机',71,138)+note(label,181,107)+note('手机',268,138)
    break
  }
  case 'carton':{
    // Project a four-wall net. Each corner follows a circular arc about its crease.
    const t=Math.min(1,v*1.5)*Math.PI/2,lid=t+clamp(3*v-2)*Math.PI/2
    const project=([x,y,z])=>[160+x*.96-y*.45,109+x*.22+y*.49-z*.94]
    const panel=(verts,col)=>path('M'+verts.map(p=>project(p).join(',')).join('L')+'Z',I,1.25,col)
    const h=34*Math.sin(t),e=34*Math.cos(t)
    const A=[-39,-28,0],B0=[39,-28,0],C=[39,28,0],D=[-39,28,0]
    const left=[-39,-28-e,h],right=[39,-28-e,h]
    d=panel([A,B0,C,D],W)+panel([A,B0,right,left],'#f1ac78')+panel([A,D,[-39-e,28,h],[-39-e,-28,h]],M)
    d+=panel([B0,C,[39+e,28,h],[39+e,-28,h]],'#ce582e')+panel([D,C,[39,28+e,h],[-39,28+e,h]],'#ef8554')
    const end=x=>[x,-28-e-56*Math.cos(lid),h+56*Math.sin(lid)]
    d+=panel([left,right,end(39),end(-39)],'#f8dbab')
    d+=txt(14,23,v<2/3?'折边':'合盖',12,R,'start')+txt(14,41,Math.round((v<2/3?t:lid-t)*180/Math.PI)+'°',14,I,'start')
    r=v===0?'刀版摊开，底面四周各连一块侧板。':v<=2/3?'四面沿底边抬起，盒身逐渐成形。':v<.999?'盒盖绕后侧折线转动。':'盒盖与底面平行，完成试折。'
    break
  }
  case 'island':{
    d=box(8,5,304,144,'#cfe6e1',8)+times(18,j=>line(19+j*61%269,18+j*37%120,29+j*61%269,18+j*37%120,W,2))
    d+=path('M28 93Q28 69 66 62T132 86Q118 126 53 128Z M166 45Q169 7 235 17L268 47Q213 80 166 45Z M220 100Q263 59 297 109L249 136Z',W,3,'#8ab098')
    d+=mountain(184,47,49,38,I)+mountain(194,32,29,23,W)+mountain(211,52,42,26,'#45594a')
    d+=path('M48 106L66 80L84 106Z',I,1,M)+line(66,81,66,106)+path('M235 103h41l-7 9h-28Z M254 84v18h-17Z',I,1,W)
    if(i)d+=path(i===1?'M92 90Q146 133 228 106':'M92 90Q110 44 183 37',R,2,'none',dash)
    d+=mark([92,228,183][i],[90,106,37][i],10,R)+pill(68,25,label,I,11,62)
    break
  }
  case 'pricing':{
    const qty=[5,9,10][i],price=qty<10?3:2.5
    d=txt(26,19,'示例报价 · 满 10 颗每颗减 0.50 元',12,G,'start')
    d+=times(10,j=>box(26+27*j,33,21,24,j<qty?O:B,4)+dot(36+27*j,45,4,j<qty?W:T))
    d+=txt(26,88,qty+' × '+price.toFixed(2)+' 元  +  6 元运费',14,I,'start')
    d+=line(26,104,291,104,T)+txt(26,133,'到手价',12,G,'start')+txt(291,136,'¥ '+(qty*price+6).toFixed(2),24,R,'end')
    r=['先把运费算进总价，再比较报价。','还差一颗就能拿到第二档价格。','十颗比九颗少花 2 元，运费相同。'][i]
    break
  }
  case 'byte':{
    const value=parseInt(label,16)
    d=times(8,j=>{
      const x=34+j*36,on=value>>(7-j)&1
      return txt(x,27,'b'+(7-j),11,G)+dot(x,58,13,on?M:B)+dot(x,58,8,on?O:G)+txt(x,92,on,16,on?R:I)
    })+pill(160,126,label+' = '+value,I,14,126)
    r='按高电平点亮来读，'+value.toString(2).padStart(8,'0')+' 对应十进制 '+value+'。'
    break
  }
  case 'formation':{
    const pos=[[[111,103],[209,103]],[[160,122],[160,86]],[[108,86],[212,122]]][i]
    d=box(70,5,180,144,'#235b51',0)+box(80,12,160,130,'none',0,W)
    d+=times(2,j=>line(80,50+54*j,240,50+54*j,W,1)+line(160,12+92*j,160,50+92*j,W,1))+line(67,77,253,77,I,4)
    d+=dot(115,28,6,W)+dot(205,44,6,W)+times(2,j=>{
      const [x,y]=pos[j]
      return dot(x,y,13,j?W:O)+txt(x,y+4,j?'友':'你',12,j?I:W)
    })+txt(38,41,'对方',11,G)+txt(38,115,'我方',11,G)
    break
  }
  case 'shuttle':{
    const end=[278,190,254][i]
    d=box(12,121,296,17,'#9cc4ae',2)+line(14,121,306,121)+line(155,89,155,121,I,3)
    d+=times(5,j=>line(149,90+6*j,161,90+6*j,G,1))+dot(43,45,4,I)
    d+=path(['M43 45Q208 -39 278 121','M43 45Q155 31 190 121','M43 45L254 121'][i],O,2.4,'none',dash)
    d+=dot(end,121,5,R)+note('球网',155,150)+note('底线',282,150)
    break
  }
  case 'go':case 'xiangqi':case 'chess':return chessboard(k,n,selected)
  case 'handoff': case 'milestone':
    d+=line(36,75,287,75,T,2)+columns((j,x,on)=>dot(x,75,6,on?O:W,on?R:G)+txt(x,114,b[j],13,on?R:G)+txt(x,134,c[j],11))
    d+=line(38,75,(i+.5)*320/N,75,O,3)+group(box(-38,-19,76,38,I,4)+mark(-26,0,5)+txt(6,4,label,12,W),shift((i+.5)*320/N,40))
    break
  case 'socket':case 'system':case 'toggle':
    d+=box(23,23,274,106,B,8,T)+times(4,j=>dot(32+256*(j%2),33+85*(j>>1),2.5,G))
    d+=box(147,47,111,59,I,5)+times(4,j=>line(137,59+j*11,154,59+j*11,G,3))+dot(238,61,5,i?O:G)+txt(204,90,w,14,W)
    d+=group(box(0,0,88,53,i?O:W,5,I)+txt(44,31,u,14)+times(3,j=>box(88,9+j*15,10,5,i?I:O,0)),shift(i?60:36,50))
    break
  case 'terminal':
    d+=box(22,20,276,114,I,7)+times(3,j=>dot(38+12*j,33,3,j?G:O))+txt(39,68,'$ '+w,21,W,'start')+txt(39,97,u,13,M,'start')+box(265,94,8,15,O,0)
    break
  case 'pair':
    d+=box(17,16,125,122,W,7,T)+box(174,16,126,122,B,7)
    d+=times(N,j=>{
      const y=24+(j+.5)*106/N,active=j===i
      return box(25,y-15,107,29,active?I:W,4)+txt(78,y+4,b[j],14,active?W:G)+
        path('M133 '+y+' Q151 '+(y-13)+' 183 '+y,active?O:T,active?3:1)+dot(182,y,active?5:3,active?O:T)+txt(240,y+5,c[j],14,active?R:G)
    }); break
  case 'cards':
    d=group(box(0,0,109,100,T,8,I),shift(70,25)+spin(-12,55,50))+group(box(0,0,109,100,W,8,I),shift(85,30)+spin(-4,55,50))
    d+=group(box(0,0,128,112,I,7)+txt(14,22,'0'+(i+1),12,M,'start')+mark(108,19,9)+txt(64,62,u,19,W)+txt(64,90,w,13,M),shift(115,19)+spin(3*i,65,60),'ex-pop');break
  case 'sort': {
    const ok=order.every((t,j)=>t===c[j])
    d=chain(order,-1)+note('目标   '+c.join('  →  '))+times(3,j=>dot(53+j*107,28,6,order[j]===c[j]?O:T))
    r=ok?'顺序吻合，三个步骤已对齐。':'调换两项，把步骤排成下方的目标顺序。'
    break
  }
  case 'select':case 'fill': {
    let on=flags.filter(Boolean).length,missing=a.filter((_,j)=>!flags[j])
    d=columns((j,x)=>{
      let active=flags[j],y=active?32:45
      return doc(x-39,y,78,77,2,active?M:W)+box(x-27,y+9,13,13,active?I:W,2,I)+txt(x+9,y+21,a[j],12)+(active?txt(x-20,y+20,'✓',10,W):'')+
        txt(x,y+44,active?(k==='fill'?b[j]:c[j]):k==='fill'?'待填':b[j],14,active?I:G)
    })+box(15,138,290,4,T)+box(15,138,290*on/3,4,O)
    r=id==='xinghai-hub'?'模拟任务完成 '+on+' / 3。':missing.length?'待补：'+missing.join('、')+'。':'三个字段均已就位。'
    break
  }
  case 'edit':
    d=doc(30,16,260,120,0)+txt(51,46,'原稿',12,G,'start')+txt(91,46,b[0]+'，'+c[0],15,I,'start')+line(47,76,271,76,T,1)
    d+=i?line(90,41,211,41,O,2)+txt(51,110,'改后',12,R,'start')+txt(91,111,b[1]+'，'+c[1],16,I,'start'):box(90,98,153,15,B);break
  case 'source':
    d=doc(17,13,146,121,0)+times(3,j=>box(23,24+35*j,126,29,j===i?M:W,2)+txt(35,43+35*j,j+1,11,G)+txt(95,43+35*j,b[j],13))
    d+=path('M158 '+(39+i*35)+' Q194 70 208 77',O,2)+dot(158,39+i*35,4,O)+pill(252,77,w)+note(label,250,110)
    break
  case 'document':
    d=doc(67,16,183,117,i===2?2:4)+box(58,25+i*25,18,21,O,2)+txt(89,44,u,16,I,'start')+txt(92,67,w,13,R,'start')
    if(i===2)d+=times(3,j=>box(80+j*53,83,48,25,'none',2,T))
    break
  case 'frame':case 'art':case 'layout':case 'compare':case 'receipt':case 'align':case 'layers':case 'dial':case 'motion':case 'type':{
    if(k==='type'){
      const letters='晨Ab□'.split('')
      d=times(4,j=>box(28+66*j,34,65,73,(j===0?!i:j===3?i===2:i===1)?M:W,1,T)+txt(61+66*j,89,letters[j],44))+line(19,91,298,91,O,1.5,dash)+note(label)
    }else if(k==='dial'){
      let colors=['#ea5728','#4256a0','#3d7e70','#efaf3e']
      d=times(28,j=>group(line(89,13,89,33,colors[Math.floor(j/7)],7),spin(j*360/28,89,75)))+group(line(89,75,89,41,I,4),spin(v*270+39,89,75))+dot(89,75,8)
      d+=times(3,j=>box(181+37*j,36,32,69,[I,colors[i],B][j],3))+txt(234,125,'0'+(i+1)+'  '+label,13)
    }else if(k==='motion'){
      d=box(81,14,157,128,I,8)+group(mark(160,78,44),'','ex-in'+i)
    }else if(k==='frame'){
      const print=id==='campus-material-toolkit',wide=print?i===1:i===0,square=print?i===2:i===1
      const h=wide?99:134,l=wide?210:square?134:94
      d=box(160-l/2,76-h/2,l,h,W,1,I)+sun(160+l/6,60,14)+mountain(160-l*.39,110,l*.67,48)+box(170,64,6,39,O)+dot(173,55,6)
      d+=box(170-l/2,86-h/2,l-20,h-20,'none',1,O,1.4)+times(2,j=>line(160+l*(j-.5),76-h*.55,160+l*(j-.5),76+h*.55,I,.9))
    }else if(k==='art'){
      d=times(2,j=>{
        const x=11+j*155,m=j?i:0
        return box(x,15,141,119,m===1?I:B,3)+dot(x+89-m*14,53,23,m===1?M:O)+mountain(x+10,120,106,m===2?68:49,m===1?W:I)+mountain(x+62,120,70,44,m===2?O:G)+(m===1?times(9,q=>line(x+19+q*10,115,x+45+q*10,76,I,.9)):'')
      })
    }else if(k==='layers'){
      d=path('M88 111l58 -31 112 12 -55 35Z','none',0,i===3?G:T)+group(path('M0 0l53 24 53 -24 -53 -25Z',I,1.6,i===1?'none':M)+path('M0 0v54l53 24V24Z',I,1.6,i===1?'none':O)+path('M53 24l53 -24v54L53 78Z',I,1.6,i===1?'none':I),shift(99,45))
      if(i===3)d+=sun(48,29,12)+times(3,j=>line(50+j*9,49,91+j*5,86,O,1.4))
      if(i===1)d+=path('M99 99l53 -24 53 24M152 75V20',I,1.2,'none',dash)
    }else if(k==='compare'){
      const x=31+v*258
      d=box(21,24,277,106,I,5)+txt(44,82,'demo folder/index.html',16,W,'start')+box(21,24,x-21,106,M,3)
      d+=txt(160,53,v>.5?'路径已加引号':'空格拆开了参数',12,v>.5?I:W)
      d+=txt(44,82,'"demo folder\\index.html"'.slice(0,Math.floor(v*25)),16,I,'start')+line(x,18,x,136,O,3)+dot(x,104,9,O)
    }else if(k==='receipt'){
      let x=168-80*v
      d=doc(88,13,140,123,3)+txt(130,47,'金额',13)+box(164,34,47,18,M)+group(box(0,13,140,123,'none',3,O,2)+txt(38,68,'金额',13,R)+box(76,56,47,18,'none',0,R),shift(x,0))
    }else{
      const single=id!=='resumecraft-skill'||i, center=k==='align',x=single?39:17,l=single?238:135
      d=box(x,17,l,119,W,2,I)
      if(!single)d+=doc(164,17,135,119,6)
      if(center)d+=txt(79+v*157,70,'作品',25,I,'middle')+line(79+v*157,18,79+v*157,132,O,1,dash)+line(55,102,253,102,T,7)
      else if(id==='codex-web-skill-adapters'&&!i)d+=times(6,j=>box(48+74*(j%3),27+49*Math.floor(j/3),68,44,[O,I,T][j%3]))
      else{
        const overflow=false,narrow=id==='wechat-official-article-designer'&&i
        d+=box(x+12,32,l*.6,13,I,1)+box(x+12,57,l*.28,57,M,2)+times(narrow?8:5,j=>line(x+l*.37,57+j*(narrow?8:12),x+l*(narrow?.75:overflow&&j===1?1.09:.9)-j%2*12,57+j*(narrow?8:12),overflow&&j===1?O:G,3))
        if(overflow)d+=dot(287,69,19,'none',O,2)
      }
    }
    break
  }


  case 'timeline':case 'wave':{
    const wave=k==='wave',x=25+270*v
    d=box(15,17,290,121,I,6)+box(25+90*i,25,90,103,'#522e22',3)+times(3,j=>txt(70+j*90,43,b[j],12,j===i?M:W))
    if(wave)d+=times(64,j=>{let h=3+Math.abs(Math.sin(j*.88)*Math.cos(j*.16))*23;return line(28+4.17*j,76-h,28+4.17*j,76+h,j/21>=i&&j/21<i+1?O:W,2)})
    else d+=times(2,j=>line(25,62+25*j,295,62+25*j,G,2)+dot(25+270*(j?v*v:v),62+25*j,7,j?O:W))
    d+=line(x,24,x,129,O,2)+times(3,j=>txt(70+j*90,121,c[j],11,j===i?M:W))
    if(k==='wave'&&id==='local-voice-workstation')r=c[i]+' · '+r
    if(k==='timeline'&&id==='video-link-reader')r='00:0'+(i*3)+'   '+r
    break
  }
  case 'meter':case 'bars':{
    const meter=k==='meter',city=id==='shukan-city-explorer',power=id==='powerlinebench'
    if(power){
      d=box(30,11,260,132,[B,M,'#dedad0'][i])+sun(90+i*40,48,19)+times(2,j=>group(path('M0 0l-16 76h32Z',I,2,'none')+line(-20,19,20,19,I,2)+line(-25,34,25,34,I,2),shift(85+j*144,42)))+path('M65 61Q135 106 209 61',I)
      d+=box(53,31,65,97,'none',0,O,1.7)+box(188,26,74,104,'none',0,O,1.7)
      if(i===2)d+=group(box(30,11,260,132,W),'','ex-haze')
      d+=pill(155,123,label)
    }else if(meter){
      d=path('M65 112a95 95 0 0 1 190 0',T,16)+times(23,j=>group(line(160,24,160,36,j<(i?16:9)?O:I,4),spin(-90+j*8.18,160,112)))+group(line(160,112,160,50,I,4),spin(i?38:-22,160,112))+dot(160,112,10)+note(w)
    }else{
      const values=city?(i?[30,40]:[180,120]):(i?[4,6]:[120,90])
      d=times(2,j=>txt(39,55+j*51,b[j],13)+box(61,34+j*51,values[j]/Math.max(...values)*179,28,j===i?O:I,3)+txt(257,54+j*51,values[j],15,I,'start'))+note(i?(city?'人口份数   6 / 3':'户数   30 / 15'):'同一单位 · 合成样本')
    }
    break
  }
  case 'charge':{
    const prices=[.6,1.2,.3],cost=prices[i]*10
    d=columns((j,x,on)=>box(x-27,109-prices[j]*67,54,prices[j]*67,on?O:T)+txt(x,99-prices[j]*67,prices[j].toFixed(2),14)+txt(x,128,a[j],12))+line(16,110,305,110)+note('示例单价 · 元 / 千瓦时',160,148)
    r=cost===12?'傍晚是比较基准，10 千瓦时共 12 元。':'买 10 千瓦时需 '+cost+' 元，比傍晚少 '+(12-cost)+' 元。';break
  }
  case 'graph':{
    const x=68+177*v,isWater=id==='water-quality-modeling-study'
    d=times(5,j=>line(20,26+j*25,302,26+j*25,T,1,dash))+times(18,j=>{
      let X=24+15*j,Y=j=>81+30*Math.sin(j*.57)-j*1.55+(j%2)*9
      return line(X,Y(j),X+15,Y(j+1),X<x?I:O,2.5,X<x?'':dash)+dot(X,Y(j),2.8,X<x?I:O)
    })+line(x,15,x,132,O,1.5)+dot(x,27,6,O)+note(isWater?'拟合样本   /   预测区间':'参考年份   /   推演区间')
    r='合成序列 · '+(Math.floor((x-24)/15)+1)+' 个点用于'+(isWater?'拟合，虚线为模拟预测。':'回看，右侧为推演。');break
  }
  case 'pv':{
    const cloud=28+v*54,shade=v,loss=1-.68*v
    d=sun(79,32,18)+group(dot(-20,0,11,W,G,1)+dot(0,-6,18,W,G,1)+dot(19,0,12,W,G,1)+box(-24,-6,52,17,W),shift(cloud,34))
    d+=line(79,84,79,122,I,5)+line(58,123,101,123,I,4)+group(times(12,j=>box((j%4)*24,Math.floor(j/4)*15,22,13,j%4<Math.round(shade*4)?G:I,1)),shift(45,67)+' skewX(-23)')
    d+=path('M155 21V119H303',G)
    for(const l of [1,loss]){
      const f=x=>118-l*79*1.57*x*(1-Math.pow(x,7))
      d+=path('M155 118'+times(60,j=>'L'+(155+(j+1)*2.4)+' '+f((j+1)/60)),l===1?G:O,2.5,'none',l===1?dash:'')+dot(262,f(.743),5,l===1?I:O)
    }
    d+=note('晴天基线   /   云影',226,141)
    r=v<.03?'模拟功率曲线重合。拖动云看峰值变化。':'入射光减弱，橙色功率峰下移。虚线保留晴天基线。';break
  }
  case 'drone':{
    d=times(3,j=>path('M25 116Q128 '+(j*40-51)+' 292 97',i===j?O:T,i===j?3:1.5,'none',i===j?'':dash))+group(box(-21,-6,42,14,I)+line(-37,-11,37,-11,I,4)+times(2,j=>box(j*58-39,-19,20,3,I)+line(j*58-29,-16,j*58-29,-6))+times(i,j=>box(-15+17*j,8,13,10,O,1)),shift(145,30+i*20))
    d+=note('相同起点 · 示意航迹')
    r=['空载时保留一条基准轨迹。','加一件相机，示意航迹更低。','挂载两件装备，对照三条示例轨迹。'][i];break
  }
  case 'beacon':case 'grid':{
    const grid=k==='grid',x=157+v*123
    d=box(10,6,300,141,I,8)+times(3,j=>path('M25 '+(112+j*11)+'q18 -5 36 0t36 0t36 0t36 0t36 0t36 0t36 0',G,1))
    if(grid){
      d+=path('M54 95V47h7V95M37 57H78M46 74H69',W,2)+path('M77 57Q'+((77+x)/2)+' '+(92+34*v)+' '+x+' 52',O,2)
      d+=group(box(-16,55,34,39,W)+mountain(-24,55,48,21,O)+box(-8,65,12,11,I),shift(x,0))+line(72,30,x,30,T,1,dash)+txt((x+72)/2,23,Math.round(3+7*v)+' 格',13,W)
      r='示意线路跨越 '+Math.round(3+7*v)+' 格。距离改变，垂度随之变化。'
    }else{
      d+=path('M97 43L'+(279-v*140)+' '+(13+v*21)+'V'+(84-v*27)+'Z','none',0,M)+path('M71 104L80 44H97L106 104Z',W,1,W)+box(76,34,25,14,O)+mountain(68,34,39,19,W)+times(5,j=>box(155+25*j,119,21,9,j<Math.round((1-v)*5)?O:G))
      r='示例预算 5 格，照明 '+Math.round((1-v)*5)+' 格，储备 '+(5-Math.round((1-v)*5))+' 格。'
    }
    break
  }
  case 'key':case 'gate':{
    if(k==='key'){
      d=box(62,46,196,87,T,16,I)+line(83,117,238,117,G,1)+group(box(97,19,126,84,I,12)+box(97,9,126,80,W,12,I,2)+mark(160,49,25),shift(0,held?23:0),held?'':'ex-bounce')
      r=held?'键帽触底，松开让弹簧复位。':'按住星键，松手观察回弹。'
    }else{
      let z=2+v*55
      d=box(26,4,268,146,I,6)+box(87,18,146,103,'#454139',3)+box(160-z,18,2*z,103,O,1)+path('M'+(160-z)+' 121h'+(2*z)+'l39 26H'+(121-z)+'Z','none',0,M)+box(156-z,18,4,103,W)+box(160+z,18,4,103,W)
      r=held?'光束正在变宽。':'按住开门，松开后保留当前宽度。'
    }
    break
  }
  case 'poly':case 'snow':case 'spiral':{
    if(k==='snow'){
      d=times(6,j=>group(line(0,0,0,-(23+46*v),I,3)+times(3,u=>times(2,l=>line(0,-(12+u*17)*(.38+.62*v),(l?1:-1)*(6+11*v),-(24+u*17)*(.38+.62*v),u===1?O:I,2.4)))+dot(0,-(23+46*v),3,O),shift(160,77)+spin(j*60)))+dot(160,77,8,O)
      r='六枝相隔 60°，同时改变枝长。'
    }else if(k==='spiral'){
      const total=[24,56,96][i]
      d=times(96,j=>{const q=rad(j*137.507764),h=Math.sqrt(j)*7;return dot(160+Math.cos(q)*h,77+Math.sin(q)*h,4.3,j>=total?T:j%4===1?I:O)})+txt(275,77,total,20)+note('灯珠',275,96)
      r='相邻灯珠约转过 137.5°，目前点亮 '+total+' 颗。'
    }else{
      const m=Math.round(3+9*v), pts=Array.from({length:m},(_,j)=>[160+68*Math.cos(j*6.283/m+v),96+31*Math.sin(j*6.283/m+v)])
      d=path('M'+pts.join('L')+'Z',I,2,B)+times(m,j=>line(...pts[j],144+30*v,16,I,1.1)+dot(...pts[j],3,O))+dot(144+30*v,16,6,O)+txt(265,44,m+' 边',14)
      r='底面有 '+m+' 个顶点，轮廓随边数变化。'
    }
    break
  }
  case 'counter':case 'count':case 'chaser':case 'inspect':case 'chip':{
    if(k==='counter'||k==='count'){
      const chars=String(count).padStart(2,'0')
      d=times(2,j=>box(68+j*99,18,86,115,I,7)+txt(111+j*99,102,chars[j],70,O)+line(70+j*99,77,152+j*99,77,G,.7))
      r=k==='count'?'示例次数 '+count+'，加一次刷新一次界面。':count%10===0&&count?'个位从 9 回到 0，十位进 1。':'从 09 开始，点右侧观察十进制进位。'
    }else if(k==='chaser'||k==='inspect'){
      const inspect=k==='inspect',idx=inspect?i+2:count%8
      d=box(13,31,294,91,I,9)+times(8,j=>dot(40+j*34,75,12,j===idx?O:'#524f47',j===idx?M:G,2)+txt(40+j*34,107,j+1,10,W))+(inspect?dot(40+idx*34,75,17,'none',O):'')
      r=inspect?'两张样图对照，亮灯位置移至 '+(idx+1)+' 号。':'每拍前进 '+[1,2,4][i]+' 位，当前点亮 '+(idx+1)+' 号。'
    }else{
      d=box(90,31,109,94,I,4)+times(16,j=>box(78+Math.floor(j/8)*120,38+j%8*11,12,5,j===i+8?O:G,0))+txt(144,82,'STM32',16,W)+dot(103,44,3,W)+route(210,40+11*i,239,81)+txt(265,79,u,12)+txt(265,95,w,11,R)
    }break
  }
  case 'conveyor':{
    const scan=id==='science-animation-skill-lab',num=scan?i+1:1
    d=box(20,97,280,27,I,13)+times(13,j=>dot(34+21*j,110,6,B))+times(num,j=>box(55+43*j,30,32,47,T,4,I)+box(60+43*j,45,22,9,O,1))+box(238,25,38,50,I)+txt(257,53,scan?'贴单':'终点',12,W)
    d+=times(scan?5:1,j=>box(scan?(j<num*2?220-j*23:32+(j-num*2)*24):29+105*i,75,22,21,O,2,I))
    r=scan?['扫码口前有积压。','增加扫码机，更多包裹进入贴单队伍。','三台扫码机并行，贴单成为新瓶颈。'][i]:['示例传送带待机。','包裹离开起点。','到位，停止输送。'][i];break
  }


  case 'comic':case 'frog':case 'world':case 'school':case 'lens':case 'courtyard':{
    const world=k==='world',school=k==='school',courtyard=k==='courtyard',lens=k==='lens'
    const sky=world?[B,'#d9dfe1',M,'#ead0a6','#e6dfbd',I,'#383951'][i]:B
    const horizon=courtyard?108-v*59:99, scale=lens?(i?.65:1.2):1
    d=box(6,5,308,144,sky,5)+sun(250-i*8,36,15)+box(6,horizon,308,149-horizon,world?['#93a282','#829a9c',G,'#c6ae89','#8a8669',G,G][i]:T,1)
    if(school||courtyard||world&&i===2||lens){
      d+=group(times(3,j=>box(-43+j*29,-33-j%2*17,27,35+j%2*17,I,1)+times(4,l=>box(-38+j*29+(l%2)*10,-24+Math.floor(l/2)*10,6,7,W,0))),zoom(75,horizon,courtyard?.55+.6*v:scale))
    }else if(!world||i===4||i===0||i===3)d+=mountain(9,horizon,163,74,G)+mountain(74,horizon,152,55,I)
    if(world){
      if(i===0)d+=times(8,j=>mountain(20+28*j,115,35,32+j%3*18,'#354236'))
      if(i===1)d+=times(3,j=>path('M45 '+(112+j*12)+'q20 -6 40 0t40 0t40 0t40 0t40 0',W))
      if(i>=5)d+=times(11,j=>mark(32+j*22,20+j*17%68,j%3+2,W))
      d+=pill(160,75,label, I,13,126)
      r=label+' · '+'场景已切换，视点仍在画面中央。'
    }else if(courtyard){
      const y=horizon-2
      d+=path('M125 '+y+'H172L266 148H44Z','none',0,W)+group(times(2,j=>line(-26+j*52,-8,-26+j*52,10,I,3))+box(-36,-14,72,8,O,2)+box(-34,-27,68,9,O,2),zoom(219,113,.55+v*.66))
      d+=line(9,y,307,y,O,1,dash)
      r=v<.5?'从高处看清步道和长椅的相对位置。':'视线降到行人高度，长椅进入近景。'
    }else if(school){
      d+=group(box(0,0,92,61,I,2)+box(10,12,72,50,i?G:W,1)+times(i?6:0,j=>line(14+j*13,12,14+j*13,60,I,3))+box(-7,-7,106,12,O,1)+txt(46,-13,i?'侧门':'正门',13),shift(i?122:140,63))
      if(i===2)d+=box(38,59,111,37,O,4)+txt(93,82,'正门往左 ←',13,I)
      r=['赶上课的路上，正门还开着。','走近侧门，发现门闸已经落下。','绕去正门，这段折返解释了迟到。'][i]
    }else if(k==='frog'){
      d+=times(4,j=>box(23+j*75,119+6*(j%2),55,6,I,3))
      d+=group(line(15,0,37,i===1?-27:5,I,5)+dot(37,i===1?-27:5,5,O)+dot(0,0,24,'#9aa96a',I)+times(2,j=>dot(-13+26*j,-18,10,W,I)+dot(-11+26*j,-18,4))+path('M-9 5q9 8 18 0',I,2),shift(55+91*i,94-i%2*12))
      r=['跳上水面第一块踏板。','倒拨一格，小蛙停在挥手时。','小蛙正要离开，试试倒拨。'][i]
    }else if(lens){
      d+=group(mountain(0,100,94,62,I),zoom(i?194:175,i?35:-20,scale))+dot(160,58,21,I)+box(131,78,58,54,O,22)+box(128,31,64,106,'none',1,W,1.4)
      r=i?'变焦并调整机位，远处建筑相对缩小。':'前推并调整焦距，观察背景相对大小。'
    }else{
      d+=dot(63+i*47,71,14,I)+box(49+i*47,85,28,36,O,13)+pill(178,40,label,W,14,109)+txt(242,128,u+' · '+w,13)
    }
    break
  }
  case 'bits':{
    const bits=flags.map((x,j)=>Number(x)!==[1,0,1,1,1][j]?1:0)
    const bad=bits.reduce((x,y)=>x+y,0)%2
    d=columns((j,x)=>box(x-24,26,48,66,flags[j]?O:I,4)+txt(x,70,bits[j],32,W))+pill(160,122,bad?'奇数 · 报警':'偶数 · 通过',bad?R:I,13,124)
    r=bad?'奇数个 1，偶校验发现异常。':flags.some(Boolean)?'翻转偶数位时，偶校验可能漏报。':'初始共有四个 1，点任意一位翻转。';break
  }
  case 'bracket':
    d=times(3,j=>pill(58,30+j*45,a[j],j===i?I:B)+path('M100 '+(30+j*45)+'H'+(135+j*20)+'V76H225',j===i?O:T,j===i?4:1))+pill(257,76,label,O)+mark(258,39,13)
    r='模拟晋级 · '+label+' 进入下一轮。';break
  case 'memory':{
    const shapes=[dot(0,0,17,O),mark(0,0,19,O),mountain(-17,16,36,37,O)]
    d=columns((j,x)=>box(x-41,25,82,104,flags[j]?I:B,8,I)+group(flags[j]?shapes[j]:txt(0,9,'?',27,G),shift(x,77)))
    r=flags.every(Boolean)?'记下三个图案的位置，再点一次盖上。':'点卡片，找出星形所在的位置。';break
  }
  case 'travel':
    d=times(3,j=>txt(38,38+39*j,a[j],13,j===i?R:G)+times([2,4,8][j],t=>box(63+t*26,21+j*39,22,22,j===i?O:T,2)))
    r='选中'+label+'，方格仅代表示例记录次数。';break
  case 'cake':
    if(n<0||i===2)d=box(66,19,184,116,I,6)+path('M70 23L158 87 244 23',M,2)+mark(158,83,15,O)
    else d=box(70,77,181,54,I,7)+box(70,76,181,14,M,7)+times(7,j=>dot(84+j*25,88,10,M))+times(3,j=>box(115+40*j,43,10,34,O,1)+(i?group(path('M0 0Q-11 -7 0 -22Q13 -4 0 0','none',0,O),shift(120+j*40,40),'ex-pop'):''))+txt(160,119,'奶奶，生日快乐',14,W)
    r=n<0?'翻开这封信。':['把蛋糕放在音乐盒上。','三支蜡烛一起亮起。','合上信封，把祝福收藏起来。'][i];break
  case 'map':{
    const family=id==='liuzu-cloud-map'
    const places=['山门','古树','后院']
    d=box(15,11,290,133,B,7)+times(5,j=>line(24+j*54,139,64+j*54,15,W,6))+path('M26 73Q135 116 157 60T294 55','#a5c5c9',15)
    d+=path(family&&!i?'M55 105L253 87':'M55 105L160 46 253 87',O,2,'none',dash)
    d+=times(3,j=>{
      let x=[55,160,253][j],y=[105,46,87][j]
      return dot(x,y,11,i===j?O:W,I)+txt(x,y+4,j+1,12)+txt(x,y+28,places[j],12)
    })

    r=family?['独行，山门直达后院。','同行，在古树下多停一站。'][i]:['从山门出发。','古树旁停下，听一段院落故事。','走到后院，回望刚才的路。'][i]
    break
  }
  case 'loop':
    d=path('M160 25L61 113H255Z',O,2,'none',dash)+times(3,j=>pill([160,61,255][j],[32,110,110][j],a[j],i===j?I:B))+mark(160,78,10)
    r=['温度升高，温差扩大。','温差扩大，散热加快。','散热加快，减缓升温。'][i];break
  case 'gold':
    d=box(14,12,292,131,I,9)+times(49,j=>group(line(160,33,160,69,'hsl(38 75% '+(42+39*Math.cos(j*.128-6*v))+'%)',5.5),spin(j*360/49,160,77)))+dot(160,77,15,M)
    r='移动光源，金属纹路依次接住高光。';break
  case 'verify':
    d=times(2,j=>dot(91+j*135,73,49,n===j?I:W,n===j||n===2?O:T,3)+txt(91+j*135,83,a[j],31,n===j?W:I))+txt(159,80,'≠',24,R)
    r=n<0?'同一门课，两份资料。客户问起学时，你怎么回答？':n===2?'2 条记录，1 组冲突，能直接承诺的有 0 条。先核对课纲版本。':'如果答 '+a[n]+' 学时，另一份却写着 '+a[1-n]+'。再查查两份资料的版本。';break
  case 'stars':
    d=box(10,9,300,136,I,8)+times(23,j=>dot(20+17*j%285,20+27*j%113,1.1,T))+path('M55 94L157 38 260 90',G,1.2,'none',dash)+columns((j,x,on)=>mark(x,j===1?38:90,on?19:9,on?O:W)+txt(x,j===1?75:125,a[j],12,W))
    r=['试着读出 star。','把词连成 a bright star。','说一句完整的话：I see a bright star.'][i];break
  case 'score':
    d=txt(117,83,count,38)+txt(200,83,'积分',15,G)+times(14,j=>box(20+20*j,111,15,8,j<count%15?O:T,1))
    r='示例积分 · '+(count?label+' +'+[1,2,3][i]:'点一次实践卡增加积分。');break
  case 'paper':{
    // One half-cut reflects around the crease. Outer cuts cannot form a central hole.
    const edge=i||0
    d=box(19,32,73,94,M,1,I)+line(19,32,19,126,O,3)+dot(edge?92:19,79,14,W,R)+txt(112,83,'→',20)+note('折起',56,144)
    d+=box(142,23,152,112,B,0,I)+line(218,23,218,135,O,1.3,dash)
    if(n>=0){
      if(edge)d+=times(2,j=>dot(142+152*j,79,14,W,O,1.7)+box(j?295:126,62,16,34,W,0))
      else d+=dot(218,79,17,W,O,1.7)
    }
    d+=note('展开',218,149)
    r=n<0?'沿中线折一次，选在哪里剪半圆。':i?'外沿剪出两个对称的缺口，纸中央仍完整。':'折边上的两个半圆相接，展开得到一个圆孔。';break
  }
  default: throw new Error('Unregistered scene '+k)
  }
  return [d,r]
}


const sliders = new Set('carton parallax seabird align dial snow poly graph pv wave timeline receipt compare gold grid beacon courtyard milestone'.split(' '))
const checklists = new Set(['bits','select','fill','memory'])
const alternative = new Set(['go','chess','xiangqi','paper','cake','verify'])
const presser = new Set(['gate','key'])
const draggable = new Set(['handoff','fill','socket','loop','sort','chess','xiangqi','frog','go'])
const previewClick = new Set(['bits','memory','select','fill','bracket','stars','map','charge','loop'])
function initial(id,k,a,b,c,results){
  let n=alternative.has(k)?-1:k==='frog'?2:k==='beacon'?1:0
  return {id,k,a,b,c,results,n,v:Math.max(0,n)/(a.length-1||1),held:false,selected:null,
    flags:a.map(()=>id==='xiaozhixixi-dev-guardian'),order:[...b],count:k==='counter'?9:0}
}
export function mountExperiment(el,p,onChange=()=>{}) {
  const id=p.slug
  const descriptor=exhibits[id]
  if(!descriptor) throw new Error('Unknown exhibit: '+id)
  const [k,choices,first='',second='',states='']=descriptor.split('|')
  const a=choices.split(' '),b=first.split(' '),c=second.split(' '),results=states.split('/')
  const fresh=()=>initial(id,k,a,b,c,results)
  const max=a.length-1,slider=sliders.has(k),press=presser.has(k)
  const root=document.createElement('div')
  root.className='experiment'
  root.dataset.scene=k
  const control=slider
    ?'<span>'+a[0]+'</span><input type="range" min="0" max="1000" step="10"><span>'+a[max]+'</span>'
    :a.map((t,j)=>'<button type="button" data-choice="'+j+'">'+t+'</button>').join('')
  root.innerHTML='<div class="ex-screen"><svg role="img" class="ex-art" viewBox="0 0 320 154"></svg></div><div class="ex-input">'+control+'</div><output aria-live="polite" class="ex-result"></output>'
  const svg=root.querySelector('svg'),screen=svg.parentElement,output=root.querySelector('output'),controls=root.querySelector('.ex-input')
  const range=controls.querySelector('input'),buttons=Array.from(controls.querySelectorAll('button'))
  const controller=new AbortController()
  const listen=(target,name,fn)=>target.addEventListener(name,fn,{signal:controller.signal})
  const isReduced=()=>document.documentElement.classList.contains('simple')
  let s=fresh(),active=null,frame=0,timer=0,start=0,destroyed=false
  const name=p.action||p.title
  svg.setAttribute('aria-label',name)
  if(range)range.setAttribute('aria-label',name)
  if(k==='bits')buttons.forEach((btn,j)=>btn.setAttribute('aria-label','翻转第 '+(j+1)+' 位'))
  if(k==='go'){
    screen.tabIndex=0
    screen.setAttribute('aria-label','九路棋盘，方向键移动，回车落子')
  }
  el.replaceChildren(root)

  // Keep the last 16 committed states. Drag previews and cancelled gestures are never steps.
  const trail=[]
  const snapshot=()=>({...s,flags:[...s.flags],order:[...s.order]})
  const signature=q=>JSON.stringify([q.n,q.v,q.selected,q.flags,q.order,q.count])
  let committed=snapshot()
  let pending=0, prior=null
  const state=(extra={})=>{
    const value=k==='pv'?1-.68*s.v:k==='charge'?[.5,1,.25][s.n]:k==='spiral'?[24,56,96][s.n]/144:clamp(s.v)
    return [value,{slug:id,kind:k,index:s.n,raw:s.v,cell:s.selected,held:s.held,canUndo:!!trail.length,...extra}]
  }
  function signal(live,extra) {
    const [value,meta]=state(extra)
    onChange(value,live,meta)
  }
  function saveInput(){prior=snapshot()}
  function cancelInput(){
    if(!prior)return
    cancelAnimationFrame(frame);cancelAnimationFrame(pending);pending=0
    active=null;s=prior;prior=null
    svg.style.transform=''
    paint(false)
    signal(false,{cancelled:true})
  }
  const reconcile=(node,next)=>{
    if(node.isEqualNode(next))return
    if(node.nodeType===3){node.nodeValue=next.nodeValue;return}
    for(const a of Array.from(node.attributes))if(!next.hasAttribute(a.name))node.removeAttribute(a.name)
    for(const a of next.attributes)if(node.getAttribute(a.name)!==a.value)node.setAttribute(a.name,a.value)
    if(node.childNodes.length!==next.childNodes.length){node.replaceChildren(...next.childNodes);return}
    for(let i=node.childNodes.length-1;i>=0;i--){
      const old=node.childNodes[i],fresh=next.childNodes[i]
      if(old.nodeName===fresh.nodeName)reconcile(old,fresh)
      else old.replaceWith(fresh.cloneNode(true))
    }
  }
  const scratch=svg.cloneNode()
  function paint(notify=true,progress=false){
    if(progress&&slider){
      if(!pending)pending=requestAnimationFrame(()=>{pending=0;draw(notify,true)})
    }else{cancelAnimationFrame(pending);pending=0;draw(notify,progress)}
  }
  function draw(notify,progress){
    if(destroyed)return
    const [drawing,result]=render(s)
    if(progress&&slider&&svg.childElementCount){
      scratch.innerHTML=drawing
      if(scratch.childElementCount===svg.childElementCount){
        for(let i=svg.children.length-1;i>=0;i--){
          const from=svg.children[i],to=scratch.children[i]
          if(from.nodeName===to.nodeName)reconcile(from,to)
          else from.replaceWith(to.cloneNode(true))
        }
      }else svg.replaceChildren(...scratch.childNodes)
    }else svg.innerHTML=drawing
    output.setAttribute('aria-live',progress?'off':'polite')
    if(result!==output.textContent)output.textContent=result
    if(range){
      range.value=String(Math.round(s.v*1000))
      range.setAttribute('aria-valuetext',result)
    }
    buttons.forEach((button,j)=>{
      let picked=checklists.has(k)?s.flags[j]:press?s.held:s.n===j
      if(!['counter','count','score','sort'].includes(k))button.setAttribute('aria-pressed',String(picked))
    })
    if(notify&&!progress&&signature(s)!==signature(committed)){
      trail.push(committed)
      if(trail.length>16)trail.shift()
      committed=snapshot()
    }
    if(notify)signal(progress)
  }
  function move(t,progress=false) {
    s.v=clamp(t)
    s.n=Math.round(max*s.v)
    if(k==='timeline'||k==='wave')s.n=Math.min(max,Math.floor(a.length*s.v))
    if(k==='compare'||k==='receipt')s.n=Number(s.v>=.8)
    if(k==='dial')s.n=Math.round(s.v*max)
    paint(true,progress)
  }
  function choose(j,cell=null){
    if(destroyed||j<0||j>max)return
    s.n=j;s.v=j/(max||1);s.selected=cell
    if(checklists.has(k)){
      s.flags[j]=!s.flags[j]
      s.v=s.flags.filter(Boolean).length/a.length
    }
    if(k==='go'&&cell!==null){s.v=(cell%9)/8;s.n=[34,21,42].indexOf(cell)}
    if(k==='sort'){
      ;[s.order[j],s.order[j+1]]=[s.order[j+1],s.order[j]]
      s.v=s.order.filter((x,n)=>x===c[n]).length/s.order.length
    }
    if(k==='counter'||k==='count'){
      s.count=(s.count+(k==='counter'&&!j?-1:1)+100)%100
      s.v=(s.count%10)/9
    }
    if(k==='chaser'){s.count=(s.count+[1,2,4][j])%8;s.v=s.count/7}
    if(k==='score'){s.count+=[1,2,3][j];s.v=s.count%15/14}
    paint()
  }
  function release(){
    if(!s.held)return
    cancelAnimationFrame(frame)
    s.held=false;prior=null
    if(k==='key')s.v=0
    paint()
  }
  function hold(){
    if(s.held||destroyed)return
    saveInput()
    s.held=true
    if(k==='gate'&&s.v>=.998)s.v=0
    const base=k==='gate'?s.v:0
    start=performance.now()
    s.v=k==='gate'?clamp(base+.06):1
    paint(true,true)
    if(k==='gate'){
      const tick=now=>{
        if(!s.held||destroyed)return
        s.v=clamp(base+.06+(now-start)/1300)
        paint(true,true)
        if(s.v<1)frame=requestAnimationFrame(tick)
      }
      frame=requestAnimationFrame(tick)
    }
  }
  function advance(){
    if(destroyed)return
    if(press){
      if(k==='gate'){s.v=s.v>=1?0:clamp(s.v+.25);paint();return}
      clearTimeout(timer);hold();timer=setTimeout(release,isReduced()?20:210);return
    }
    if(k==='counter'){choose(1);return}
    if(k==='chaser'){choose(s.n);return}
    if(k==='frog'){choose((s.n+max)%(max+1));return}
    if(k==='sort'){choose((s.order[0]===c[0]&&s.order[1]!==c[1])?1:0);return}
    if(checklists.has(k)){choose(s.flags.every(Boolean)||s.flags.every(v=>!v)?0:(s.n+1)%a.length);return}
    if(slider){
      const steps=['wave','timeline','dial','milestone'].includes(k)?max:4
      move(s.v>.998?0:clamp(s.v+1/steps));return
    }
    choose((s.n+1)%(max+1))
  }
  function reset(undo=false){
    if(undo&&!trail.length)return
    clearTimeout(timer);cancelAnimationFrame(frame)
    active=null;prior=null
    s=undo?trail.pop():fresh()
    if(!undo)trail.length=0
    committed=snapshot()
    svg.style.transform=''
    paint(false);signal(false,{initial:true})
  }
  function destroy(){
    destroyed=true;controller.abort();cancelAnimationFrame(pending);clearTimeout(timer);cancelAnimationFrame(frame)
    root.remove()
  }
  function point(e){
    const rect=svg.getBoundingClientRect()
    const scale=Math.min(rect.width/320,rect.height/154)
    return [160+(e.clientX-rect.left-rect.width/2)/scale,77+(e.clientY-rect.top-rect.height/2)/scale]
  }
  function tryGo(x,y){
    const col=Math.round((x-18)/16),row=Math.round((y-12)/16),cell=row*9+col
    if(col<0||row<0||col>8||row>8){advance();return}
    if([22,23,43,56,58,60,20,24,30,31,32,33].includes(cell)){
      output.textContent='这里已有棋子，换一个空的交叉点。';return
    }
    choose(0,cell)
  }
  function land(e){
    let [x,y]=point(e)
    if(k==='go'){tryGo(x,y);return}
    if(k==='chess'&&x<=154&&y>=70&&y<=118){choose(y<93?1:0);return}
    if(k==='xiangqi'&&x<=154&&y>=65){choose(x<38?1:0);return}
    if(k==='cat'){choose(s.n?0:1);return}
    if(k==='cake'){advance();return}
    if(previewClick.has(k)||active?.dragged&&draggable.has(k)){
      if(k==='bracket')choose(Math.min(2,Math.max(0,Math.round((y-30)/45))))
      else if(k==='loop')choose(y<66?0:x<157?1:2)
      else if(k==='frog')choose((s.n+(x<active.x?-1:1)+3)%3)
      else choose(Math.min(max,Math.floor(clamp(x/320)*a.length)))
      return
    }
    advance()
  }
  listen(screen,'pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return
    const [x]=point(e)
    active={pointer:e.pointerId,x,dragged:false}
    screen.setPointerCapture?.(e.pointerId)
    if(press)hold()
    if(slider){saveInput();move((x-25)/270,true)}
  })
  listen(screen,'pointermove',e=>{
    if(!active||active.pointer!==e.pointerId)return
    const [x]=point(e)
    if(Math.abs(active.x-x)>4)active.dragged=true
    if(slider)move((x-25)/270,true)
    else if(draggable.has(k)&&active.dragged&&!isReduced()){
      svg.style.transform='translateX('+Math.max(-6,Math.min(6,(x-active.x)*.09))+'px)'
    }
  })
  listen(screen,'pointerup',e=>{
    if(!active||active.pointer!==e.pointerId)return
    svg.style.transform=''
    if(press)release()
    else if(slider)move((point(e)[0]-25)/270,false)
    else land(e)
    prior=null;active=null
  })
  listen(screen,'pointercancel',()=>{
    svg.style.transform=''
    if(active)cancelInput()
    active=null
  })
  listen(screen,'click',e=>{if(e.detail===0)advance()})
  if(k==='go'){
    let cursor=34
    listen(screen,'keydown',e=>{
      const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key]
      if(d){
        e.preventDefault();e.stopPropagation()
        if(!(d===-1&&cursor%9===0||d===1&&cursor%9===8))cursor=Math.max(0,Math.min(80,cursor+d))
        paint(false)
        output.textContent='第 '+(Math.floor(cursor/9)+1)+' 行，第 '+(cursor%9+1)+' 列，'+([22,23,43,56,58,60,20,24,30,31,32,33].includes(cursor)?'已有棋子':'可以落子')
        svg.insertAdjacentHTML('beforeend',dot(18+cursor%9*16,12+Math.floor(cursor/9)*16,7,'none',R,2))
      }
      if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();tryGo(18+cursor%9*16,12+Math.floor(cursor/9)*16)}
    })
  }
  if(range){
    listen(range,'pointerdown',saveInput)
    listen(range,'pointercancel',cancelInput)
    listen(range,'pointerup',()=>{prior=null})
    listen(range,'input',()=>move(Number(range.value)/1000,true))
    listen(range,'change',()=>move(Number(range.value)/1000,false))
  }
  buttons.forEach((button,j)=>{
    if(!press){listen(button,'click',()=>choose(j));return}
    listen(button,'pointerdown',e=>{if(e.isPrimary&&e.button===0){button.setPointerCapture?.(e.pointerId);hold()}})
    listen(button,'pointerup',release)
    for(const ev of ['pointercancel','blur'])listen(button,ev,cancelInput)
    listen(button,'keydown',e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)hold()}})
    listen(button,'keyup',e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();release()}})
    listen(button,'click',e=>{if(!e.detail&&!s.held)advance()})
  })
  listen(window,'blur',cancelInput)
  paint(false)
  return {advance,reset,destroy,sync:()=>signal(false,{initial:true}),hint:()=>{
    const tips={
      parallax:'盯住照水塔，再慢慢向右拖。哪根廊柱先从塔前经过？',
      divider:'把负载看作和下方电阻并联的一条支路。先猜一猜，换成 1 kΩ 时，电压会不会刚好减半？',
      seabird:'飞到弧线最高处时先停一下。再往前拖，看看石子何时离开鸟喙。',
      carton:'留意左上的角度。侧板立到 90°，盒盖才开始向内转。',
      devices:'先授权，再撤销。观察代表手机的图标，哪一步断开了它与主机的连接？',
      island:'从营地出发，沿虚线分别找到海上的帆船和山顶的信标。',
      pricing:'把九颗和十颗的总价记下来。第二档单价适用于整单，运费只收一次。',
      byte:'从右往左依次是 1、2、4、8……把亮灯的位权加起来，核对下方的十进制读数。',
      formation:'橙色代表你，白色代表搭档。搭档上网后，后场两个角由谁保护？',
      shuttle:'先看羽毛球离网带有多高，再看落点到对面底线的距离。',
      pv:'先别看云。盯紧右边曲线最高的那个点，虚线是晴天留下的位置。',
      spiral:'先点内圈，再点外圈。沿着同一种颜色向外找，相邻两颗灯转过的角度始终一样。',
      charge:'先算傍晚的 10 千瓦时。换到深夜，少付的部分还没有算进设备损耗。',
      go:'试着找两颗黑子之间的空隙。点交叉点，或用方向键和回车试走。',
      chess:'看白兵身后那格。选 d3 和 d4 时，白兵能照顾到的格子有什么变化？',
      xiangqi:'先看红车占住的那条线。挺兵让谁有了路？再换跳马看看。',
      key:'按住星键，留意键帽下沉的距离。松手时看触点什么时候断开。',
      gate:'按住，让光束慢慢打开。松手停在半路，看看还剩多少空间。'
    }
    if(tips[k])return tips[k]
    const q=p.reaction.replace(/[。，！]+$/,'')
    if(slider)return '先留意起点，再拖到中间停一停。试着'+q+'。'
    if(checklists.has(k))return '每次只改一项，观察哪一步影响了结果。再点一次可以撤销。'
    if(k==='sort')return '先把第一个位置排对，再交换下一对。每次只动相邻两项。'
    return '先试「'+a[0]+'」'+(a.length>1?'，再换「'+a[max]+'」':'')+'。'+q+'。'
  }}
}
