export const projects = [
  {
    title: '动效观察室', en:'Motion Observatory', type:'交互设计', kind:'3D 交互网站', slug:'motion-observatory',
    intro:['键帽落下，指腹知道它弹了回来。','隔着一层屏幕，怎么把这点手感还给你？'],
    brief:'一把虚拟键盘，26 种交互反馈。', slides:['原站首页','夜影款详情','动效索引'],
    story:'我最想留住的，是按键松开后那一下很短的回弹。手指碰不到屏幕里的键帽，就让阴影先沉下去，声音跟上来。顺着这条线，我做了一间能试手感的键盘展厅。',
    role:'我先给按键、旋钮、配色各找一个让手指停下来的理由。后来又把动效编成索引，想拆开看的人，可以单独重放。',
    result:'三款配色、四个观察角度和 26 项可定位的动效。首页橙色键盘是本次展览单独建模的版本，原作中的商品、规格与结算均为演示。'
  },{
    title:'电气实训台', en:'Fieldwork Lab', type:'工程实践', kind:'教学仿真', slug:'dianqi-practice-lab',
    intro:['把电路图上的符号搬到三维工位。','改变光照，跟着曲线寻找光伏组件的最大功率点。'],
    brief:'在三维工位上，看见参数变化的影响。', slides:['光伏曲线实验','工位总览','虚拟操作台'],
    story:'教科书上的曲线已经画好了。我想看看它是怎么走到那个峰顶的。于是，我把阳光做成一个能调的参数，让光伏板和曲线留在同一块屏幕上。',
    role:'我按自己做实验时的顺序布置工位。先找开关和仪表，再改一个参数，最后给记录数据留个地方。',
    result:'8 个方向、48 个虚拟工位。开放 10 项低风险教学仿真，其余 38 项提供预习内容，仍待专业复核。全程使用软件模拟。'
  },{
    title:'泡泡蛙', en:'Pond Skip', type:'视觉叙事', kind:'三维滚动动画', slug:'pond-skip',
    intro:['用滚轮带一只小青蛙走过校园。','反向滚动，动作和镜头也会一同倒放。'],
    brief:'滚轮控制的四章校园漫游。',slides:['第一章 · 初见校园','九个动作片段'],
    story:'一只青蛙刚要挥手，你却停住了。它也停在半空，等下一格滚轮。这个校园小故事的播放速度，交给看它的人。',
    role:'我把敬礼和挥手放在故事的两头，逐段安排镜头和动作，来回拖着看哪里该停得久一点。',
    result:'四章约 26 秒的可逆三维演示。支持鼠标、触屏、空格播放与进度定位，提供可离线运行的单文件版本。'
  },{
    title:'六角雪晶',en:'Snow Crystals', type:'视觉叙事',kind:'科普短片', slug:'snowflake-hexagon-film',
    intro:['为什么雪花总有六个角？','用 54 秒，从分子排列走到冰晶的六条枝臂。'],
    brief:'跟随一粒冰晶，理解六方对称。',slides:['影片封面','分镜与时间码'],
    story:'雪花各有形状，为什么常能找到六重对称？《雪花为什么有六个角》把镜头拉进晶格，再拉远到雪晶表面，展示水汽沉积时枝条生长的过程。',
    role:'我把解说分成两个尺度。近看水分子如何排列，退远了再看六条枝臂。分镜、字幕和声音都跟着这次远近切换走。',
    result:'54 秒、1080p 的中文科普短片，附可编辑 WebGL 画面源、分镜时间码和独立音效轨。晶格和生长过程为教学示意。',
    video:'https://yangwei251003.github.io/science-animation-skill-lab/cases/snowflake-hexagon-film/media/snowflake.mp4'
  },{
    title:'能策 Pilot',en:'Energy Strategy',type:'工程实践',kind:'光储决策工具',slug:'nengce-pilot',
    brief:'沿着一天的负荷曲线，比较 8 种储能策略。',slides:['公开案例回放','本地工作台','费用拆解'],
    story:'同一块电池，什么时候充放电更合适？我希望使用者能一路追到具体时段，看到每一笔费用怎样随策略变化。',
    role:'我把一天拆成 96 格。比完两种方案的总费用，还可以回头看下午那一格，究竟是哪一次充放电拉开了差距。',
    result:'线上提供 8 种策略、96 个 15 分钟时段的只读案例。完整计算在本地运行，采用公开数据和示例电价，未接入真实设备或核算客户收益。'
  },{
    title:'叶序灯',en:'PHYLLO',type:'工程实践',kind:'嵌入式原型',slug:'phyllotaxis',
    brief:'144 颗灯，沿向日葵的叶序点亮声音。',slides:['候选结构渲染','网页设备区'],
    story:'把灯珠按黄金角依次排开，音乐的高低起伏就能形成一圈圈光纹。网页里可以先用合成信号试验，再换成本地音频观察差异。',
    role:'我研究灯珠怎样排、声音怎样拆，把同一套灯效放进网页预演，再去对照固件和结构图。',
    result:'完成 144 灯的数字设计和三种空间灯效演示，仓库包含 STM32F411 候选固件。展图为结构渲染，实板与外壳配合尚未实测。'
  },{
    title:'弈间',en:'Liberty',type:'交互设计',kind:'围棋研习室',slug:'liberty-go-dojo',
    brief:'从九路棋盘上的一次提子开始学围棋。',slides:['整盘带练','第一盘九路棋'],
    story:'新手落子后，最难回答的往往是为什么。棋盘把每一步的方向、候选落点和后续变化放在一起，可以试一条分支，再退回棋谱重新下。',
    role:'我把一句“下错了”拆成三个动作。指出另一处落点，陪你试几手，再把棋谱退回岔路口。',
    result:'12 章、48 节微课和 144 道局面练习，支持人机对弈、SGF 复盘和错题保存，学习进度留在当前浏览器。'
  },{
    title:'算法奇境',en:'Algorithm Wonderland',type:'交互设计',kind:'互动知识展览',slug:'algorithm-wonderland',
    brief:'改一个初始条件，看看算法怎样改变选择。',slides:['主题馆入口','海明码漫画','互动实验'],
    story:'讲纠错码时，先让读者在一串数据里翻转一位，再看校验结果怎样指出错误。这种先动手、再解释的顺序贯穿各个展项。',
    role:'我给每个主题安排了三个入口。想看情境可以翻漫画，想直接试就进实验，需要推导再回来看原理。',
    result:'12 座主题馆、84 个互动展项和 252 张科普漫画。当前为 2.0 审查版，教学内容仍需专业审校。'
  }
].map((project,id)=>({...project,id,url:project.slug==='pond-skip'?'https://yangwei251003.github.io/motion-observatory/frog/':project.slug==='snowflake-hexagon-film'?'https://yangwei251003.github.io/science-animation-skill-lab/cases/snowflake-hexagon-film/':'https://yangwei251003.github.io/'+project.slug+'/',repo:project.slug==='pond-skip'?'https://github.com/yangwei251003/motion-observatory/tree/main/cases/pond-skip':project.slug==='snowflake-hexagon-film'?'https://github.com/yangwei251003/science-animation-skill-lab/tree/main/cases/snowflake-hexagon-film':'https://github.com/yangwei251003/'+project.slug}))

