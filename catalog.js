export const catalog = [
  {
    "id": 24,
    "title": "协作边界",
    "en": "Agent Work Boundaries",
    "type": "协作工具",
    "kind": "团队协作",
    "slug": "agent-work-boundaries",
    "intro": [
      "换人接手，第一步看哪里？",
      "任务交出去时，最容易丢的是上次试到哪一步，还有谁正在改同一份文件。"
    ],
    "brief": "换人接手，第一步看哪里？",
    "slides": [],
    "story": "任务交出去时，最容易丢的是上次试到哪一步，还有谁正在改同一份文件。",
    "role": "我把项目记录、交接摘要和并行修改范围分开，给独立改动留出单独的工作目录。",
    "result": "接手人能找到待办和验证记录。只读脚本还会预先核对文档是否属于当前项目。",
    "url": "https://github.com/yangwei251003/agent-work-boundaries",
    "repo": "https://github.com/yangwei251003/agent-work-boundaries",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 25,
    "title": "AI 美术流程",
    "en": "AI Art Director",
    "type": "协作工具",
    "kind": "视觉创作工具",
    "slug": "ai-super-image-art-director",
    "intro": [
      "从一句海报需求，找到几条不同的构图思路。",
      "一张海报哪怕足够好看，漏了活动时间也得退回去重做。"
    ],
    "brief": "从一句海报需求，找到几条不同的构图思路。",
    "slides": [
      "离线样例",
      "合成图导出"
    ],
    "story": "一张海报哪怕足够好看，漏了活动时间也得退回去重做。",
    "role": "我让风格推荐读懂用途和约束，保留每次选图、修改和退回的理由。",
    "result": "53 个风格标签可检索。离线样例展示合成图导出，生成新图需要另接绘图工具。",
    "url": "https://yangwei251003.github.io/ai-super-image-art-director/",
    "repo": "https://github.com/yangwei251003/ai-super-image-art-director",
    "tech": "Python",
    "state": "静态导览",
    "art": 2
  },
  {
    "id": 26,
    "title": "素材拆解",
    "en": "Asset Breakdown",
    "type": "协作工具",
    "kind": "创作方法",
    "slug": "asset-reverse-engineer-skill",
    "intro": [
      "参考图里，哪些细节真的看得见？",
      "一张正面照片能说明颜色和轮廓，背面结构却只能推测。"
    ],
    "brief": "参考图里，哪些细节真的看得见？",
    "slides": [],
    "story": "一张正面照片能说明颜色和轮廓，背面结构却只能推测。",
    "role": "我分别记录观察依据、可调整的地方和无法还原的细节，再组织成制作说明。",
    "result": "覆盖图片、视频、网页、文字、音乐和三维参考，保留来源与使用边界。",
    "url": "https://github.com/yangwei251003/asset-reverse-engineer-skill",
    "repo": "https://github.com/yangwei251003/asset-reverse-engineer-skill",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 27,
    "title": "批量文件处理",
    "en": "Batch File Processor",
    "type": "协作工具",
    "kind": "文件工作流",
    "slug": "batch-file-processor",
    "intro": [
      "先看一遍改名清单，再动整批文件。",
      "把几个目录合在一起，同名文件最容易在最后一步打架。"
    ],
    "brief": "先看一遍改名清单，再动整批文件。",
    "slides": [],
    "story": "把几个目录合在一起，同名文件最容易在最后一步打架。",
    "role": "我把筛选范围、转换工具和预期结果列在执行前，事后再核对输出。",
    "result": "可用于改名、转格式和分类。实际读写由安装这套流程的软件完成。",
    "url": "https://github.com/yangwei251003/batch-file-processor",
    "repo": "https://github.com/yangwei251003/batch-file-processor",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 28,
    "title": "CLI 入口适配",
    "en": "CLI Discovery",
    "type": "协作工具",
    "kind": "命令行工具设计",
    "slug": "cli-anything-local",
    "intro": [
      "一个常用动作，值得单独写工具吗？",
      "有些软件早已提供命令行，只是入口藏在文档里。"
    ],
    "brief": "一个常用动作，值得单独写工具吗？",
    "slides": [],
    "story": "有些软件早已提供命令行，只是入口藏在文档里。",
    "role": "我把寻找现成命令与设计新命令分开，先核实可用范围，再确定该补什么。",
    "result": "交付两条可复用的操作路径，所需第三方软件另行安装。",
    "url": "https://github.com/yangwei251003/cli-anything-local",
    "repo": "https://github.com/yangwei251003/cli-anything-local",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 29,
    "title": "电脑操作入口",
    "en": "Computer Operator",
    "type": "协作工具",
    "kind": "桌面协作",
    "slug": "codex-computer-operator",
    "intro": [
      "鼠标交还给人时，自动操作停在哪一步？",
      "切换窗口之后，上一屏里看见的按钮可能已经变了。"
    ],
    "brief": "鼠标交还给人时，自动操作停在哪一步？",
    "slides": [],
    "story": "切换窗口之后，上一屏里看见的按钮可能已经变了。",
    "role": "我给操作加上协作锁、停止标记和检查点，恢复时重新读取画面状态。",
    "result": "本地脚本能记录占用与中断情况，实际控制能力取决于当前会话。",
    "url": "https://github.com/yangwei251003/codex-computer-operator",
    "repo": "https://github.com/yangwei251003/codex-computer-operator",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 30,
    "title": "网页技能适配",
    "en": "Web Skill Adapters",
    "type": "协作工具",
    "kind": "网页交互适配",
    "slug": "codex-web-skill-adapters",
    "intro": [
      "转动一件悬挂的衣服，试试触屏手感。",
      "在电脑上能浏览的服装样板，换个系统也要能构建和检查。"
    ],
    "brief": "转动一件悬挂的衣服，试试触屏手感。",
    "slides": [
      "Amir Mušić · 服装示例"
    ],
    "story": "在电脑上能浏览的服装样板，换个系统也要能构建和检查。",
    "role": "我为 MotionSites 补中英文说明和 Windows 截图适配，整理 Amir Mušić 的服装模板入口。",
    "result": "两个适配包与一套可触摸浏览的服装示例。服装素材和原有交互来自上游模板。",
    "url": "https://yangwei251003.github.io/codex-web-skill-adapters/skills/interactive-garment-starter/assets/starter/",
    "repo": "https://github.com/yangwei251003/codex-web-skill-adapters",
    "tech": "JavaScript / Python",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 31,
    "title": "比赛表格填写",
    "en": "Competition Forms",
    "type": "协作工具",
    "kind": "表单工作流",
    "slug": "competition-form-autofill",
    "intro": [
      "同一位队员，在几份表里都要写对。",
      "报名表和承诺书常问相似的问题，格式和签署要求却各不相同。"
    ],
    "brief": "同一位队员，在几份表里都要写对。",
    "slides": [],
    "story": "报名表和承诺书常问相似的问题，格式和签署要求却各不相同。",
    "role": "我按字段追溯资料来源，保留原模板，把缺少的信息留给本人确认。",
    "result": "工作流可配合文档工具填写比赛材料。公开包不含真实报名资料。",
    "url": "https://github.com/yangwei251003/competition-form-autofill",
    "repo": "https://github.com/yangwei251003/competition-form-autofill",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 32,
    "title": "模型工作台工具",
    "en": "DSH Toolkit",
    "type": "协作工具",
    "kind": "本地工具集",
    "slug": "deepseek-harness-local-toolkit",
    "intro": [
      "换一台电脑，怎样恢复熟悉的工作模式？",
      "启动方式、导入步骤和诊断命令散落在不同地方，很难一起迁移。"
    ],
    "brief": "换一台电脑，怎样恢复熟悉的工作模式？",
    "slides": [],
    "story": "启动方式、导入步骤和诊断命令散落在不同地方，很难一起迁移。",
    "role": "我为 DeepSeek Harness 整理三组脚本，把常用任务另写成九套提示模板。",
    "result": "可用隔离样例检查配置。上游主程序需另装，个人会话和密钥留在本机。",
    "url": "https://github.com/yangwei251003/deepseek-harness-local-toolkit",
    "repo": "https://github.com/yangwei251003/deepseek-harness-local-toolkit",
    "tech": "PowerShell",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 33,
    "title": "多模型兼容分支",
    "en": "DSH Polyglot",
    "type": "协作工具",
    "kind": "插件兼容修订",
    "slug": "dsh-polyglot-compat",
    "intro": [
      "宿主升级了，旧插件还能收到每一步请求吗？",
      "模型选择原本能工作，新版宿主却需要一个额外的调用入口。"
    ],
    "brief": "宿主升级了，旧插件还能收到每一步请求吗？",
    "slides": [],
    "story": "模型选择原本能工作，新版宿主却需要一个额外的调用入口。",
    "role": "我在 Jesse-njx 的插件基础上改动三个源文件，补齐 prepareCall 接口。",
    "result": "保留原有提供商选择与回退逻辑，仓库附本机回环验证和 MIT 归属。",
    "url": "https://github.com/yangwei251003/dsh-polyglot-compat",
    "repo": "https://github.com/yangwei251003/dsh-polyglot-compat",
    "tech": "TypeScript",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 34,
    "title": "界面皮肤定制",
    "en": "DSH Skin",
    "type": "协作工具",
    "kind": "界面主题",
    "slug": "dsh-skin-local",
    "intro": [
      "给同一套工作界面，试九种鲸鱼配色。",
      "把主题色并排摊开，深浅背景下的文字差异就一眼能看出来。"
    ],
    "brief": "给同一套工作界面，试九种鲸鱼配色。",
    "slides": [
      "配色预览"
    ],
    "story": "把主题色并排摊开，深浅背景下的文字差异就一眼能看出来。",
    "role": "我沿用 KinGao294 的皮肤模块，加入九组配色和可选的本地图片入口。",
    "result": "独立预览共展示 16 组色板，其中 7 组与桌宠来自原作。完整界面需安装宿主。",
    "url": "https://yangwei251003.github.io/dsh-skin-local/",
    "repo": "https://github.com/yangwei251003/dsh-skin-local",
    "tech": "TypeScript / SVG",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 35,
    "title": "路由插件",
    "en": "Router Plugin",
    "type": "协作工具",
    "kind": "插件集成",
    "slug": "dynamic-skill-router-plugin",
    "intro": [
      "让工具在新环境里自己说明缺了什么。",
      "同一套技能换台电脑，目录和依赖都可能变。"
    ],
    "brief": "让工具在新环境里自己说明缺了什么。",
    "slides": [],
    "story": "同一套技能换台电脑，目录和依赖都可能变。",
    "role": "我把日常调用与维护拆成两个入口，另写只读检查器，减少诊断时暴露的本机信息。",
    "result": "插件包含便携配置和依赖检查。实际匹配由独立的动态技能路由器完成。",
    "url": "https://github.com/yangwei251003/dynamic-skill-router-plugin",
    "repo": "https://github.com/yangwei251003/dynamic-skill-router-plugin",
    "tech": "Node.js",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 36,
    "title": "动态技能路由器",
    "en": "Dynamic Skill Router",
    "type": "协作工具",
    "kind": "工具推荐服务",
    "slug": "dynamic-skill-router",
    "intro": [
      "手上工具越来越多，接到任务先用哪个？",
      "同一项需求到了查资料、动手和验收阶段，适合的工具会变。"
    ],
    "brief": "手上工具越来越多，接到任务先用哪个？",
    "slides": [],
    "story": "同一项需求到了查资料、动手和验收阶段，适合的工具会变。",
    "role": "我让服务按当前任务检索技能、连接器与插件，并把候选和使用限制一起返回。",
    "result": "V5 提供精简的调用结果，保留早期协议入口。仓库附独立示例和本地通信服务。",
    "url": "https://github.com/yangwei251003/dynamic-skill-router",
    "repo": "https://github.com/yangwei251003/dynamic-skill-router",
    "tech": "Node.js / MCP",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 37,
    "title": "EDA 本地适配",
    "en": "EasyEDA Adapter",
    "type": "协作工具",
    "kind": "工程软件适配",
    "slug": "easyeda-local-mcp-adapter",
    "intro": [
      "画了两块板，指令该送进哪个窗口？",
      "设计软件开着几个工程时，先认清当前连接比立刻执行更重要。"
    ],
    "brief": "画了两块板，指令该送进哪个窗口？",
    "slides": [],
    "story": "设计软件开着几个工程时，先认清当前连接比立刻执行更重要。",
    "role": "我在嘉立创 EDA 官方本地接口与 MCP 客户端之间接入 Python 适配层。",
    "result": "可查桥接状态、列窗口和指定目标。附隔离测试，真实工程需在本机另行核验。",
    "url": "https://github.com/yangwei251003/easyeda-local-mcp-adapter",
    "repo": "https://github.com/yangwei251003/easyeda-local-mcp-adapter",
    "tech": "Python / MCP",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 38,
    "title": "四种动效风格",
    "en": "Motion in Four Styles",
    "type": "协作工具",
    "kind": "代码动画",
    "slug": "four-style-motion-video",
    "intro": [
      "一滴水落下，能讲几种不同的故事？",
      "物体受力适合看形变，两个变量的差距却用刻度讲得更清楚。"
    ],
    "brief": "一滴水落下，能讲几种不同的故事？",
    "slides": [
      "四个演示镜头"
    ],
    "story": "物体受力适合看形变，两个变量的差距却用刻度讲得更清楚。",
    "role": "我分别试了视觉隐喻、物体变化、变量图解和像素剧情，让画面与声音共用事件时间表。",
    "result": "四个原创镜头可作对照，另附画面、运动和声音的分项检查方法。",
    "url": "https://github.com/yangwei251003/four-style-motion-video",
    "repo": "https://github.com/yangwei251003/four-style-motion-video",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 1
  },
  {
    "id": 39,
    "title": "主页工具修订",
    "en": "Homepage Patches",
    "type": "协作工具",
    "kind": "兼容性补丁",
    "slug": "homepage-skill-windows-fixes",
    "intro": [
      "同一份主页模板，为什么换台电脑就报错？",
      "脚本多读了一个换行符，或者路径里恰好有个空格，结果都会偏离预期。"
    ],
    "brief": "同一份主页模板，为什么换台电脑就报错？",
    "slides": [],
    "story": "脚本多读了一个换行符，或者路径里恰好有个空格，结果都会偏离预期。",
    "role": "我在 powerycy 的工具上修正 Windows 换行检查，以及中文和带空格路径的转换。",
    "result": "两份修订文件与完整补丁可以对照查看。沿用上游非商业许可。",
    "url": "https://github.com/yangwei251003/homepage-skill-windows-fixes",
    "repo": "https://github.com/yangwei251003/homepage-skill-windows-fixes",
    "tech": "Node.js / TypeScript",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 40,
    "title": "建模阶段清单",
    "en": "Modeling Checklist",
    "type": "协作工具",
    "kind": "研究流程",
    "slug": "math-modeling-pipeline-master",
    "intro": [
      "从读题到交论文，中间要留哪些证据？",
      "模型已经算出一列数，回头才发现图表和论文用的口径不同。"
    ],
    "brief": "从读题到交论文，中间要留哪些证据？",
    "slides": [],
    "story": "模型已经算出一列数，回头才发现图表和论文用的口径不同。",
    "role": "我按读题、处理数据、建模和验证的顺序整理阶段清单，再对应到出图与写作。",
    "result": "留下一份竞赛流程参考。旧工具清单需按当前环境复核，数据与求解器另备。",
    "url": "https://github.com/yangwei251003/math-modeling-pipeline-master",
    "repo": "https://github.com/yangwei251003/math-modeling-pipeline-master",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 41,
    "title": "数学建模助手",
    "en": "Modeling Assistant",
    "type": "协作工具",
    "kind": "研究辅助工具",
    "slug": "math-modeling-super-brain",
    "intro": [
      "开题之前，先盘点手边能用的方法。",
      "一长串工具名很难直接变成一份研究计划。"
    ],
    "brief": "开题之前，先盘点手边能用的方法。",
    "slides": [],
    "story": "一长串工具名很难直接变成一份研究计划。",
    "role": "我写了一个本地扫描器，按关键词归类指定目录，再把候选工具放回建模阶段。",
    "result": "脚本只依赖 Python 标准库，附独立样例。方法是否适题仍要读资料判断。",
    "url": "https://github.com/yangwei251003/math-modeling-super-brain",
    "repo": "https://github.com/yangwei251003/math-modeling-super-brain",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 42,
    "title": "小说转漫画",
    "en": "Story to Comic",
    "type": "协作工具",
    "kind": "漫画创作流程",
    "slug": "novel-to-comic-pipeline",
    "intro": [
      "一声回水，怎样拆成连续三页漫画？",
      "镜头从两个人的对话切到仪表，再切回来，读者得认得出原来那个人。"
    ],
    "brief": "一声回水，怎样拆成连续三页漫画？",
    "slides": [
      "《回水声》第一页",
      "《回水声》第二页",
      "《回水声》第三页"
    ],
    "story": "镜头从两个人的对话切到仪表，再切回来，读者得认得出原来那个人。",
    "role": "我先整理角色特征和逐格分镜，再按整页生成，逐字核对中文气泡，并记录续作位置。",
    "result": "可翻看《回水声》三页原创样稿。制作流程依赖宿主绘图能力。",
    "url": "https://github.com/yangwei251003/novel-to-comic-pipeline",
    "repo": "https://github.com/yangwei251003/novel-to-comic-pipeline",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 3
  },
  {
    "id": 43,
    "title": "多模态提示设计",
    "en": "Prompt Architect",
    "type": "协作工具",
    "kind": "创意需求整理",
    "slug": "omnimodal-prompt-architect-skill",
    "intro": [
      "一句“再有张力一点”，具体该改哪里？",
      "收到不满意的生成结果时，得先找到它偏离原意的地方。"
    ],
    "brief": "一句“再有张力一点”，具体该改哪里？",
    "slides": [],
    "story": "收到不满意的生成结果时，得先找到它偏离原意的地方。",
    "role": "我把目标、参考输入、限制和验收条件拆开写，让返修指令指向具体差异。",
    "result": "可从空白需求起草、修改已有指令或根据失败样例返修，附多种媒体的参考说明。",
    "url": "https://github.com/yangwei251003/omnimodal-prompt-architect-skill",
    "repo": "https://github.com/yangwei251003/omnimodal-prompt-architect-skill",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 44,
    "title": "工具按需启用",
    "en": "On-Demand Tools",
    "type": "协作工具",
    "kind": "配置管理",
    "slug": "on-demand-tools",
    "intro": [
      "临时打开的工具，用完还能回到原状吗？",
      "如果两个任务同时借用一项能力，先结束的那个可能误关另一个的开关。"
    ],
    "brief": "临时打开的工具，用完还能回到原状吗？",
    "slides": [],
    "story": "如果两个任务同时借用一项能力，先结束的那个可能误关另一个的开关。",
    "role": "我为既有配置保存切换前的状态，并用独占记录协调并发修改。",
    "result": "Windows 隔离样例可检查启用与恢复过程。脚本仅处理现有开关。",
    "url": "https://github.com/yangwei251003/on-demand-tools",
    "repo": "https://github.com/yangwei251003/on-demand-tools",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 45,
    "title": "中文叙事修订",
    "en": "Plainspoken",
    "type": "协作工具",
    "kind": "中文写作工具",
    "slug": "plainspoken-undercurrent",
    "intro": [
      "改一段中文，先听听句子在哪里换气。",
      "有些情绪已经写进动作，再解释一遍反而冲淡了味道。"
    ],
    "brief": "改一段中文，先听听句子在哪里换气。",
    "slides": [],
    "story": "有些情绪已经写进动作，再解释一遍反而冲淡了味道。",
    "role": "我把表层文字检查与人工判断分开，让脚本找线索，改稿时再斟酌节奏和潜台词。",
    "result": "附无额外依赖的分析器与修订流程，要求保留原文事实与作者意图。",
    "url": "https://github.com/yangwei251003/plainspoken-undercurrent",
    "repo": "https://github.com/yangwei251003/plainspoken-undercurrent",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 46,
    "title": "REA 定制入口",
    "en": "REA Workflow",
    "type": "协作工具",
    "kind": "分析流程",
    "slug": "rea-local",
    "intro": [
      "拿到一份程序，先确认能看哪些材料。",
      "源码和已发布的软件包能回答的问题不同，分析前也要分别核对授权。"
    ],
    "brief": "拿到一份程序，先确认能看哪些材料。",
    "slides": [],
    "story": "源码和已发布的软件包能回答的问题不同，分析前也要分别核对授权。",
    "role": "我为 REA 整理任务入口，让源码阅读与授权范围内的程序行为分析各走适用路径。",
    "result": "仓库保存分流规则与调用说明。专业分析能力由外部工具提供。",
    "url": "https://github.com/yangwei251003/rea-local",
    "repo": "https://github.com/yangwei251003/rea-local",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 47,
    "title": "简历排版",
    "en": "ResumeCraft",
    "type": "协作工具",
    "kind": "简历排版",
    "slug": "resumecraft-skill",
    "intro": [
      "简历上的每一行，都找得到对应经历吗？",
      "看到招聘要求时，很容易把想学的能力写得像已经做过。"
    ],
    "brief": "简历上的每一行，都找得到对应经历吗？",
    "slides": [],
    "story": "看到招聘要求时，很容易把想学的能力写得像已经做过。",
    "role": "我先整理可证实的经历，另列能力缺口，再把确定的内容交给 Word 排版脚本。",
    "result": "可用虚构示例生成 Word 简历，并单独查看岗位规则原型。",
    "url": "https://github.com/yangwei251003/resumecraft-skill",
    "repo": "https://github.com/yangwei251003/resumecraft-skill",
    "tech": "Python / Node.js",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 48,
    "title": "乡村振兴统计备忘",
    "en": "Rural Studies",
    "type": "协作工具",
    "kind": "统计研究笔记",
    "slug": "rural-revitalization-analysis",
    "intro": [
      "一列指标算完，下一张表该接哪个字段？",
      "从综合得分走到地区差异分析，最容易忽略的是变量定义有没有变。"
    ],
    "brief": "一列指标算完，下一张表该接哪个字段？",
    "slides": [],
    "story": "从综合得分走到地区差异分析，最容易忽略的是变量定义有没有变。",
    "role": "我记录熵权 TOPSIS、Dagum 基尼分解、固定效应回归与稳健性检验的字段约定。",
    "result": "留下可查阅的分析笔记。原始数据和对应程序未随笔记发布。",
    "url": "https://github.com/yangwei251003/rural-revitalization-analysis",
    "repo": "https://github.com/yangwei251003/rural-revitalization-analysis",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 49,
    "title": "历史技能编排",
    "en": "WorkBuddy Archive",
    "type": "协作工具",
    "kind": "工具编排",
    "slug": "skill-orchestration-brain",
    "intro": [
      "好几类工具都能接手，先交给谁？",
      "报告里一张图的上游可能是数据清洗，下游还有版式检查。"
    ],
    "brief": "好几类工具都能接手，先交给谁？",
    "slides": [],
    "story": "报告里一张图的上游可能是数据清洗，下游还有版式检查。",
    "role": "我按领域整理 WorkBuddy 历史工具目录，为复合任务标出次序和交付检查。",
    "result": "保留一套编排思路，调用前需核对当前可用工具。",
    "url": "https://github.com/yangwei251003/skill-orchestration-brain",
    "repo": "https://github.com/yangwei251003/skill-orchestration-brain",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 50,
    "title": "产品开发流程",
    "en": "Product Director",
    "type": "协作工具",
    "kind": "产品策划",
    "slug": "vibe-product-director-skill",
    "intro": [
      "把一句“想做个网站”问到可以交接。",
      "第一次访谈选了方向，下次讨论却常常想不起当时的依据。"
    ],
    "brief": "把一句“想做个网站”问到可以交接。",
    "slides": [],
    "story": "第一次访谈选了方向，下次讨论却常常想不起当时的依据。",
    "role": "我把选择、证据和未决问题写进同一棵决策树，让访谈可以接着上次继续。",
    "result": "保留 2.0 至 2.2 的各版流程和打包工具，覆盖体验、开发任务与验收。",
    "url": "https://github.com/yangwei251003/vibe-product-director-skill",
    "repo": "https://github.com/yangwei251003/vibe-product-director-skill",
    "tech": "Python / PowerShell",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 51,
    "title": "视频创作流程",
    "en": "Video Director",
    "type": "协作工具",
    "kind": "视频制作工具",
    "slug": "video-creation-director",
    "intro": [
      "第一帧里，观众应该先看见什么？",
      "把字、镜头和音乐同时推到最前面，往往就没人知道该看哪里。"
    ],
    "brief": "第一帧里，观众应该先看见什么？",
    "slides": [
      "设计预览"
    ],
    "story": "把字、镜头和音乐同时推到最前面，往往就没人知道该看哪里。",
    "role": "我从讲述顺序出发，逐段安排素材、字体、运动和声音，再分别检查成片。",
    "result": "公开页可浏览设计研究和素材示例，仓库提供 Remotion 横竖屏案例。",
    "url": "https://yangwei251003.github.io/video-creation-director/",
    "repo": "https://github.com/yangwei251003/video-creation-director",
    "tech": "Python / Remotion",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 52,
    "title": "视频证据读取",
    "en": "Video Link Reader",
    "type": "协作工具",
    "kind": "视频资料整理",
    "slug": "video-link-reader",
    "intro": [
      "这句话出现在视频的第几秒？",
      "字幕写了什么、画面出现过什么，常常是两条不同的证据。"
    ],
    "brief": "这句话出现在视频的第几秒？",
    "slides": [
      "原创演示片第一帧"
    ],
    "story": "字幕写了什么、画面出现过什么，常常是两条不同的证据。",
    "role": "我把字幕、抽帧识别和采样时间放进同一份记录，标出没有覆盖的片段。",
    "result": "可用自带原创短片查看文字识别结果，语音转写按需另接。",
    "url": "https://github.com/yangwei251003/video-link-reader",
    "repo": "https://github.com/yangwei251003/video-link-reader",
    "tech": "Python / OCR",
    "state": "查阅仓库",
    "art": 1
  },
  {
    "id": 53,
    "title": "文章读取工具",
    "en": "Article Reader",
    "type": "协作工具",
    "kind": "阅读辅助",
    "slug": "wechat-article-reader",
    "intro": [
      "读文章之前，先辨认拿到的是不是正文。",
      "一篇文章已经删除时，标题可能还留在分享卡片里。"
    ],
    "brief": "读文章之前，先辨认拿到的是不是正文。",
    "slides": [],
    "story": "一篇文章已经删除时，标题可能还留在分享卡片里。",
    "role": "我让客户端识别失效页与访问提示，取得正文后再进入摘要和翻译流程。",
    "result": "附合成数据传输示例，保留原文链接。实际阅读需连接可用服务。",
    "url": "https://github.com/yangwei251003/wechat-article-reader",
    "repo": "https://github.com/yangwei251003/wechat-article-reader",
    "tech": "Python / MCP",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 54,
    "title": "每周灵感",
    "en": "Weekly Inspiration",
    "type": "协作工具",
    "kind": "创意研究",
    "slug": "weekly-inspiration",
    "intro": [
      "一个旧项目，今天有没有新的做法？",
      "新工具最吸引我的地方，是它可能刚好能补上某次尝试留下的缺口。"
    ],
    "brief": "一个旧项目，今天有没有新的做法？",
    "slides": [],
    "story": "新工具最吸引我的地方，是它可能刚好能补上某次尝试留下的缺口。",
    "role": "我把公开来源与旧项目对照，写下推荐理由，保留过去提过的想法。",
    "result": "每次手动发起可形成带出处的建议，个人项目记录保存在本地。",
    "url": "https://github.com/yangwei251003/weekly-inspiration",
    "repo": "https://github.com/yangwei251003/weekly-inspiration",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 55,
    "title": "微信阅读兼容版",
    "en": "Weixin Reader MCP",
    "type": "协作工具",
    "kind": "阅读服务适配",
    "slug": "weixin-reader-mcp-local",
    "intro": [
      "从一个文章链接到可引用的段落。",
      "阅读工具返回的除了正文，还应该有作者和时间。"
    ],
    "brief": "从一个文章链接到可引用的段落。",
    "slides": [
      "阅读流程图"
    ],
    "story": "阅读工具返回的除了正文，还应该有作者和时间。",
    "role": "我在 Bwkyd 的阅读器上补本地集成与网址校验，接入外部 Markdown 提取工具。",
    "result": "公开导览展示通信流程与 12 项离线样例。在线提取需另装依赖并具备访问权限。",
    "url": "https://yangwei251003.github.io/weixin-reader-mcp-local/",
    "repo": "https://github.com/yangwei251003/weixin-reader-mcp-local",
    "tech": "Python / MCP",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 56,
    "title": "字体审计",
    "en": "Windows Font Audit",
    "type": "协作工具",
    "kind": "系统维护",
    "slug": "windows-font-audit",
    "intro": [
      "删掉一款字体前，先给它留条回来的路。",
      "字体名相似，安装位置和实际文件却未必相同。"
    ],
    "brief": "删掉一款字体前，先给它留条回来的路。",
    "slides": [],
    "story": "字体名相似，安装位置和实际文件却未必相同。",
    "role": "我先为选定文件生成只读报告，再列出变更计划，并核对备份的 SHA-256 摘要。",
    "result": "默认只盘点，支持预览与备份验证。用户保留最后的处理决定。",
    "url": "https://github.com/yangwei251003/windows-font-audit",
    "repo": "https://github.com/yangwei251003/windows-font-audit",
    "tech": "Python / PowerShell",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 57,
    "title": "小智析析定制插件",
    "en": "Dev Guardian",
    "type": "协作工具",
    "kind": "开发插件",
    "slug": "xiaozhixixi-dev-guardian",
    "intro": [
      "换个窗口，项目进度还能接上吗？",
      "一行“完成”很容易写，接手的人需要知道上一步到底查过什么。"
    ],
    "brief": "换个窗口，项目进度还能接上吗？",
    "slides": [
      "离线检查报告"
    ],
    "story": "一行“完成”很容易写，接手的人需要知道上一步到底查过什么。",
    "role": "我整理知微智学原插件的阶段预检和交接逻辑，用合成任务演示命令行调用。",
    "result": "公开报告展示预检、人工记录和交接文件的生成过程，真实业务验收另计。",
    "url": "https://yangwei251003.github.io/xiaozhixixi-dev-guardian/",
    "repo": "https://github.com/yangwei251003/xiaozhixixi-dev-guardian",
    "tech": "Python",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 58,
    "title": "元宝搜索工具",
    "en": "Yuanbao Search",
    "type": "协作工具",
    "kind": "检索辅助",
    "slug": "yuanbao-search-skill",
    "intro": [
      "看到一条消息，先找它最初发布的地方。",
      "同一件事被转载几次后，搜索结果里的日期可能已经偏离事件发生时间。"
    ],
    "brief": "看到一条消息，先找它最初发布的地方。",
    "slides": [
      "搜索示例"
    ],
    "story": "同一件事被转载几次后，搜索结果里的日期可能已经偏离事件发生时间。",
    "role": "我接入腾讯云元宝搜索，增加时间和站点筛选，再要求关键结论回到原始来源。",
    "result": "可查看检索示例。独立工具，实际查询需自行配置服务和额度。",
    "url": "https://github.com/yangwei251003/yuanbao-search-skill",
    "repo": "https://github.com/yangwei251003/yuanbao-search-skill",
    "tech": "Python / SearchPro",
    "state": "查阅仓库",
    "art": 1
  },
  {
    "id": 59,
    "title": "职映建站流程",
    "en": "ZhiYing Site Builder",
    "type": "协作工具",
    "kind": "网站设计流程",
    "slug": "zhiying-site-builder",
    "intro": [
      "从求职者的第一步，倒推页面该放什么。",
      "简历编辑页需要哪些信息，要看前面的经历整理和后面的投递场景。"
    ],
    "brief": "从求职者的第一步，倒推页面该放什么。",
    "slides": [],
    "story": "简历编辑页需要哪些信息，要看前面的经历整理和后面的投递场景。",
    "role": "我为职映整理需求、页面、设计系统与架构的阶段模板，给开发和自检留出检查项。",
    "result": "可单独查阅求职网站的开发流程。另收录 Vite 与 Next.js 两款网站。",
    "url": "https://github.com/yangwei251003/zhiying-site-builder",
    "repo": "https://github.com/yangwei251003/zhiying-site-builder",
    "tech": "Markdown",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 60,
    "title": "职映开发状态机",
    "en": "ZhiYing WebDev",
    "type": "协作工具",
    "kind": "开发流程原型",
    "slug": "zhiying-webdev-skill",
    "intro": [
      "把一次建站拆成六个可切换的阶段。",
      "需求还没理清时，直接跳到部署会漏掉哪些准备工作？"
    ],
    "brief": "把一次建站拆成六个可切换的阶段。",
    "slides": [],
    "story": "需求还没理清时，直接跳到部署会漏掉哪些准备工作？",
    "role": "我把需求、设计、技术、开发、测试和部署写成六个状态，为每步配上指令与模板。",
    "result": "命令行原型可显示阶段并在内存中切换。构建和发布服务尚未接入。",
    "url": "https://github.com/yangwei251003/zhiying-webdev-skill",
    "repo": "https://github.com/yangwei251003/zhiying-webdev-skill",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 61,
    "title": "校园物料工具",
    "en": "Campus Material Toolkit",
    "type": "效率工具",
    "kind": "印刷交付工具",
    "slug": "campus-material-toolkit",
    "intro": [
      "一组海报交给印厂前，先摊成一张总览。",
      "文件名只能告诉我有几张，缩略图才能看出哪张放错了位置。"
    ],
    "brief": "一组海报交给印厂前，先摊成一张总览。",
    "slides": [
      "校园物料展廊",
      "合成 PDF 首页"
    ],
    "story": "文件名只能告诉我有几张，缩略图才能看出哪张放错了位置。",
    "role": "我整理图片校验、总览、压缩打包和排版脚本，换用合成物料演示。",
    "result": "保留 57 份历史程序及版本关系，可查看海报目录与生成的 PDF 样页。",
    "url": "https://yangwei251003.github.io/campus-material-toolkit/",
    "repo": "https://github.com/yangwei251003/campus-material-toolkit",
    "tech": "Python / JavaScript",
    "state": "静态导览",
    "art": 2
  },
  {
    "id": 62,
    "title": "职航 CareerFlow",
    "en": "CareerFlow",
    "type": "效率工具",
    "kind": "求职管理",
    "slug": "careerflow",
    "intro": [
      "从发现一个岗位，到等来一条回复。",
      "同一个机会可能出现在几个平台，投递以后还要记住上次沟通的内容。"
    ],
    "brief": "从发现一个岗位，到等来一条回复。",
    "slides": [
      "工作台概览"
    ],
    "story": "同一个机会可能出现在几个平台，投递以后还要记住上次沟通的内容。",
    "role": "我把个人事实、岗位来源、核验、申请和回应按求职过程串进一个本机工作区。",
    "result": "公开页为只读示例。完整服务需本地配置，跨平台自动投递仍待验证。",
    "url": "https://yangwei251003.github.io/careerflow/",
    "repo": "https://github.com/yangwei251003/careerflow",
    "tech": "Python",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 63,
    "title": "文档制作工具箱",
    "en": "Document Toolkit",
    "type": "效率工具",
    "kind": "文档自动化",
    "slug": "document-production-toolkit",
    "intro": [
      "交付一份表格，也留下重做这份表格的方法。",
      "简历和工作簿经常需要换一批资料重新排，手工很难保持一致。"
    ],
    "brief": "交付一份表格，也留下重做这份表格的方法。",
    "slides": [
      "合成工作簿",
      "文档制作示例"
    ],
    "story": "简历和工作簿经常需要换一批资料重新排，手工很难保持一致。",
    "role": "我保留每轮生成程序，换用合成材料重新检查文字转换、工作簿和简历生成。",
    "result": "归档 55 个脚本版本。可查看实际生成的合成表格，依赖 Office 的流程仍待核实。",
    "url": "https://yangwei251003.github.io/document-production-toolkit/",
    "repo": "https://github.com/yangwei251003/document-production-toolkit",
    "tech": "Python / PowerShell",
    "state": "静态导览",
    "art": 2
  },
  {
    "id": 64,
    "title": "单据版式研究",
    "en": "Document Reconciliation",
    "type": "效率工具",
    "kind": "数据整理",
    "slug": "document-reconciliation-study",
    "intro": [
      "“壹佰零贰”进了表格，能还原成多少？",
      "扫描件换行会拆散数字，中文金额的单位也会影响解析。"
    ],
    "brief": "“壹佰零贰”进了表格，能还原成多少？",
    "slides": [],
    "story": "扫描件换行会拆散数字，中文金额的单位也会影响解析。",
    "role": "我分开保存 PDF 提取、数字识别、版面整理和表格核对程序，移除真实单据。",
    "result": "8 份历史程序保留原有处理思路，中文数字解析可以用独立样例试跑。",
    "url": "https://github.com/yangwei251003/document-reconciliation-study",
    "repo": "https://github.com/yangwei251003/document-reconciliation-study",
    "tech": "Python / OCR",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 65,
    "title": "简作工作台",
    "en": "Jianzuo Workbench",
    "type": "效率工具",
    "kind": "运营工具",
    "slug": "jianzuo-workbench",
    "intro": [
      "一次提交超时，任务能直接重试吗？",
      "商品内容已经送出，界面却没收到回执。重复操作可能让它出现两遍。"
    ],
    "brief": "一次提交超时，任务能直接重试吗？",
    "slides": [
      "运营概览",
      "批量内容面板"
    ],
    "story": "商品内容已经送出，界面却没收到回执。重复操作可能让它出现两遍。",
    "role": "我把方案、内容、审批和制作任务接到持久队列里，单独留存结果未知的任务。",
    "result": "本地工程含网页、接口、模拟站和浏览器扩展。导览展示隔离样例中的任务状态。",
    "url": "https://yangwei251003.github.io/jianzuo-workbench/",
    "repo": "https://github.com/yangwei251003/jianzuo-workbench",
    "tech": "TypeScript / Fastify / SQLite",
    "state": "静态导览",
    "art": 2
  },
  {
    "id": 66,
    "title": "岗位匹配工作台",
    "en": "JobPilot",
    "type": "效率工具",
    "kind": "岗位分析",
    "slug": "jobpilot",
    "intro": [
      "一份岗位描述，能拆成怎样的学习清单？",
      "分数告诉人相差多少，求职者更关心明天该补哪项技能。"
    ],
    "brief": "一份岗位描述，能拆成怎样的学习清单？",
    "slides": [
      "任务面板"
    ],
    "story": "分数告诉人相差多少，求职者更关心明天该补哪项技能。",
    "role": "我把简历解析、中文分词和规则匹配放到本地界面，按岗位列出差距与计划。",
    "result": "附虚构材料与离线工作台。匹配结果反映规则设定，不预测录用。",
    "url": "https://yangwei251003.github.io/jobpilot/",
    "repo": "https://github.com/yangwei251003/jobpilot",
    "tech": "FastAPI / SQLite",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 67,
    "title": "本地配音工作站",
    "en": "Local Voice Studio",
    "type": "效率工具",
    "kind": "语音工作站",
    "slug": "local-voice-workstation",
    "intro": [
      "同一段对白，换个人物就要换一种声音。",
      "给几个角色分别配音时，我希望在本机就能管理每段输出。"
    ],
    "brief": "同一段对白，换个人物就要换一种声音。",
    "slides": [],
    "story": "给几个角色分别配音时，我希望在本机就能管理每段输出。",
    "role": "我为 Voicebox 和 Qwen3-TTS 接上命令行与 MCP，让 Windows 按需启动 CPU 服务。",
    "result": "可导出 WAV 和多角色对白。模型另备，自定义音色只使用获授权的录音。",
    "url": "https://github.com/yangwei251003/local-voice-workstation",
    "repo": "https://github.com/yangwei251003/local-voice-workstation",
    "tech": "Python / Qwen3-TTS",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 68,
    "title": "演示文稿交付",
    "en": "Presentation Toolkit",
    "type": "效率工具",
    "kind": "演示交付工具",
    "slug": "presentation-delivery-toolkit",
    "intro": [
      "演示文稿改到最后，打包进去的是哪一版？",
      "排版之后还有截图复核、文字嵌入和逐页检查，交付时最怕少带一个文件。"
    ],
    "brief": "演示文稿改到最后，打包进去的是哪一版？",
    "slides": [],
    "story": "排版之后还有截图复核、文字嵌入和逐页检查，交付时最怕少带一个文件。",
    "role": "我按修订过程保留制作脚本，另写打包程序，逐项检查压缩包内的文件。",
    "result": "标准库即可运行源码打包与完整性校验。历史答辩材料没有随代码公开。",
    "url": "https://github.com/yangwei251003/presentation-delivery-toolkit",
    "repo": "https://github.com/yangwei251003/presentation-delivery-toolkit",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 69,
    "title": "开口练 SayBridge",
    "en": "SayBridge",
    "type": "效率工具",
    "kind": "语言学习",
    "slug": "saybridge",
    "intro": [
      "先说出自己的英文，再翻开参考答案。",
      "看懂一句话很快，合上答案后能不能自己说出来，才是我想练的。"
    ],
    "brief": "先说出自己的英文，再翻开参考答案。",
    "slides": [
      "句子练习",
      "作答反馈"
    ],
    "story": "看懂一句话很快，合上答案后能不能自己说出来，才是我想练的。",
    "role": "我让练习从中文开始，支持输入法听写、键入或默想，再把易错表达放进复习计划。",
    "result": "352 道分层词句配合语义反馈与间隔复习，网页和安卓端均可练习。",
    "url": "https://saybridge-yangwei.netlify.app/",
    "repo": "https://github.com/yangwei251003/saybridge",
    "tech": "JavaScript / Android",
    "state": "打开原作",
    "art": 2
  },
  {
    "id": 70,
    "title": "维护脚本档案",
    "en": "Maintenance Archive",
    "type": "效率工具",
    "kind": "系统盘点",
    "slug": "windows-maintenance-script-archive",
    "intro": [
      "硬盘空间少了，先看看哪些目录长大了。",
      "旧清理脚本写着当时那台电脑的路径，换个环境就可能指错地方。"
    ],
    "brief": "硬盘空间少了，先看看哪些目录长大了。",
    "slides": [],
    "story": "旧清理脚本写着当时那台电脑的路径，换个环境就可能指错地方。",
    "role": "我把历史脚本保存为文本，移去机器专属参数，再把只读盘点独立出来。",
    "result": "可运行目录统计，另可查阅不同版本的缓存与软件整理思路。",
    "url": "https://github.com/yangwei251003/windows-maintenance-script-archive",
    "repo": "https://github.com/yangwei251003/windows-maintenance-script-archive",
    "tech": "Python / PowerShell",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 71,
    "title": "EviGate",
    "en": "EviGate",
    "type": "数据研究",
    "kind": "研究验证器",
    "slug": "evigate",
    "intro": [
      "论文里的一个数字，能追到哪一次运行？",
      "图表有出处还不够，重跑实验的人也得找到那次使用的材料和版本。"
    ],
    "brief": "论文里的一个数字，能追到哪一次运行？",
    "slides": [],
    "story": "图表有出处还不够，重跑实验的人也得找到那次使用的材料和版本。",
    "role": "我把阶段、来源、运行清单和引用关系写成可检查的数据约定。",
    "result": "只读验证器返回可定位的错误码，便于查找缺失记录。结论仍需专业判断。",
    "url": "https://github.com/yangwei251003/evigate",
    "repo": "https://github.com/yangwei251003/evigate",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 72,
    "title": "PowerLineBench",
    "en": "PowerLineBench",
    "type": "数据研究",
    "kind": "无人机巡检研究",
    "slug": "powerlinebench",
    "intro": [
      "航线飞得短，能保证看清线路吗？",
      "巡检还要考虑风场、电量和遮挡。我先把“看清”拆成距离、视角等条件。"
    ],
    "brief": "航线飞得短，能保证看清线路吗？",
    "slides": [
      "第一阶段 · 研究证据筛选"
    ],
    "story": "巡检还要考虑风场、电量和遮挡。我先把“看清”拆成距离、视角等条件。",
    "role": "我限定单机离线研究场景，整理文献证据和试验协议，编写一致性检查工具。",
    "result": "已完成研究协议和检查器。虚拟试验场与三维规划器仍待实现，尚无实飞结果。",
    "url": "https://github.com/yangwei251003/powerlinebench",
    "repo": "https://github.com/yangwei251003/powerlinebench",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 1
  },
  {
    "id": 73,
    "title": "乡村振兴研究",
    "en": "Rural Revitalization",
    "type": "数据研究",
    "kind": "统计复现",
    "slug": "rural-revitalization-research",
    "intro": [
      "同一套统计程序，怎样把结果重新算一遍？",
      "旧脚本留下了图表，却不一定留下了足够复原数字的运行条件。"
    ],
    "brief": "同一套统计程序，怎样把结果重新算一遍？",
    "slides": [
      "模拟数据图表"
    ],
    "story": "旧脚本留下了图表，却不一定留下了足够复原数字的运行条件。",
    "role": "我按 2015 至 2022 年、31 个省级单元的结构生成固定种子的合成数据，再记录各步输出。",
    "result": "保留 21 个研究脚本。展图来自合成数据，原论文结果尚未完整复原。",
    "url": "https://yangwei251003.github.io/rural-revitalization-research/",
    "repo": "https://github.com/yangwei251003/rural-revitalization-research",
    "tech": "Python",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 74,
    "title": "水质分析练习",
    "en": "Water Quality Study",
    "type": "数据研究",
    "kind": "建模练习",
    "slug": "water-quality-modeling-study",
    "intro": [
      "一条看似平滑的预测曲线，误差藏在哪里？",
      "光看趋势很难发现模型在哪一段偏得最远。"
    ],
    "brief": "一条看似平滑的预测曲线，误差藏在哪里？",
    "slides": [
      "合成输入概览",
      "模型诊断"
    ],
    "story": "光看趋势很难发现模型在哪一段偏得最远。",
    "role": "我用合成数据串起输入、计算与诊断图，保留不同程序版本以便对照。",
    "result": "19 份历史源码配有可运行示例。图表用于练习分析方法，不评价真实水质。",
    "url": "https://github.com/yangwei251003/water-quality-modeling-study",
    "repo": "https://github.com/yangwei251003/water-quality-modeling-study",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 2
  },
  {
    "id": 75,
    "title": "弈研棋室 · 国际象棋",
    "en": "Chess Study Atelier",
    "type": "互动创作",
    "kind": "三维棋谱研读",
    "slug": "chess-study-atelier",
    "intro": [
      "意大利开局走到第四回合，你会怎么应对？",
      "黑马正盯着 e4。试试稳稳守住中心，再退回这一刻，看看主动出击会发生什么。"
    ],
    "brief": "意大利开局走到第四回合，你会怎么应对？",
    "slides": [
      "国际象棋桌面版",
      "棋子动效分解",
      "手机棋盘"
    ],
    "story": "黑马正盯着 e4。试试稳稳守住中心，再退回这一刻，看看主动出击会发生什么。",
    "role": "我让棋手能从同一局面换边、试走和返回分岔，把引擎建议和教材主线分开标注。",
    "result": "8 个开局体系配有离线分析与普通话讲解。可导入个人棋谱，逐着记笔记。",
    "url": "https://yangwei251003.github.io/chess-study-atelier/",
    "repo": "https://github.com/yangwei251003/chess-study-atelier",
    "tech": "JavaScript / Stockfish",
    "state": "打开原作",
    "art": 3
  },
  {
    "id": 76,
    "title": "Framefields 动效",
    "en": "Framefields",
    "type": "互动创作",
    "kind": "程序动效",
    "slug": "framefields-motion-demo",
    "intro": [
      "从一个跳动的圆，到一团有节拍的粒子。",
      "字母有自己的重心，粒子也有聚散的时机。两段短片分别试了这两种节奏。"
    ],
    "brief": "从一个跳动的圆，到一团有节拍的粒子。",
    "slides": [
      "Make It Move 分镜",
      "Beyond 分镜",
      "播放器实景"
    ],
    "story": "字母有自己的重心，粒子也有聚散的时机。两段短片分别试了这两种节奏。",
    "role": "我用代码排定每次入场和重拍，让场景与程序配乐一起推进。",
    "result": "可直接看 10 秒排版短片和 18 秒三维练习，分镜图保留关键变化。",
    "url": "https://yangwei251003.github.io/framefields-motion-demo/",
    "repo": "https://github.com/yangwei251003/framefields-motion-demo",
    "tech": "TypeScript / WebGPU",
    "state": "观看成片",
    "art": 3
  },
  {
    "id": 77,
    "title": "余烬灯塔",
    "en": "Last Beacon",
    "type": "互动创作",
    "kind": "策略游戏改编",
    "slug": "last-beacon-complete",
    "intro": [
      "风暴来了，海岛灯塔还有多少备用电？",
      "主线一断，刚刚花出去的每一份功率都会影响下一波。"
    ],
    "brief": "风暴来了，海岛灯塔还有多少备用电？",
    "slides": [
      "游戏主菜单",
      "关卡暂停画面"
    ],
    "story": "主线一断，刚刚花出去的每一份功率都会影响下一波。",
    "role": "我在 stackloomdev 的开源塔防上加入中文剧情、备用线路、储能和章节存档。",
    "result": "八章战役可离线游玩，沿用上游 MIT 许可。供电规则为游戏简化模型。",
    "url": "https://yangwei251003.github.io/last-beacon-complete/",
    "repo": "https://github.com/yangwei251003/last-beacon-complete",
    "tech": "Canvas 2D",
    "state": "打开原作",
    "art": 2
  },
  {
    "id": 78,
    "title": "PolyForge 派生版",
    "en": "PolyForge",
    "type": "互动创作",
    "kind": "参数化建模",
    "slug": "polyforge-local",
    "intro": [
      "写下一组尺寸，转动屏幕里的壁架。",
      "从描述到模型的路上，本地建模软件要能正确接住每一个参数。"
    ],
    "brief": "写下一组尺寸，转动屏幕里的壁架。",
    "slides": [
      "层架模型",
      "花瓶造型"
    ],
    "story": "从描述到模型的路上，本地建模软件要能正确接住每一个参数。",
    "role": "我在 Muhammad Asad Waseem 的 PolyForge 上修订 Windows 工具调用和导出流程。",
    "result": "可旋转查看真实导出的模型。造型受模板范围限制，建模内核来自上游软件。",
    "url": "https://yangwei251003.github.io/polyforge-local/",
    "repo": "https://github.com/yangwei251003/polyforge-local",
    "tech": "Python / OpenSCAD",
    "state": "打开原作",
    "art": 2
  },
  {
    "id": 79,
    "title": "弈研棋室 · 中国象棋",
    "en": "Xiangqi Study Studio",
    "type": "互动创作",
    "kind": "三维棋谱研读",
    "slug": "xiangqi-study-studio",
    "intro": [
      "中炮过河车，轮到你替红方拿主意。",
      "先挺七兵，再看看对手平炮兑车会怎样。想换个走法，棋局随时能退回原处。"
    ],
    "brief": "中炮过河车，轮到你替红方拿主意。",
    "slides": [
      "中国象棋桌面版",
      "引擎分析视图",
      "音乐面板"
    ],
    "story": "先挺七兵，再看看对手平炮兑车会怎样。想换个走法，棋局随时能退回原处。",
    "role": "我把实战谱、引擎建议与分支试走放在一张棋盘上，让棋手比较不同应法。",
    "result": "217 个专题与棋谱，支持逐着批注和指导试演。讲解尚待专业棋手逐条审订。",
    "url": "https://yangwei251003.github.io/xiangqi-study-studio/",
    "repo": "https://github.com/yangwei251003/xiangqi-study-studio",
    "tech": "TypeScript / Pikafish",
    "state": "打开原作",
    "art": 3
  },
  {
    "id": 80,
    "title": "8051 流水灯",
    "en": "8051 LED Chaser",
    "type": "工程实践",
    "kind": "单片机仿真",
    "slug": "8051-led-chaser",
    "intro": [
      "灯依次亮起时，哪一路电流正在变化？",
      "把看得见的明暗拆成波形，每次切换都有了时间坐标。"
    ],
    "brief": "灯依次亮起时，哪一路电流正在变化？",
    "slides": [
      "Keil 采样与负载模型",
      "电路原理图"
    ],
    "story": "把看得见的明暗拆成波形，每次切换都有了时间坐标。",
    "role": "我分别保留两轮和连续循环的固件，用 Keil 采样驱动负载模型。",
    "result": "可交互回放软件采样，对照原理图和波形。尚未做实板测量。",
    "url": "https://yangwei251003.github.io/8051-led-chaser/simulation/report/",
    "repo": "https://github.com/yangwei251003/8051-led-chaser",
    "tech": "C / Keil / ngspice",
    "state": "回放采样",
    "art": 2
  },
  {
    "id": 81,
    "title": "8051 双位计数",
    "en": "8051 Counter",
    "type": "工程实践",
    "kind": "单片机课程",
    "slug": "8051-two-digit-counter",
    "intro": [
      "数字走到 99，下一次按键会发生什么？",
      "十位与个位各走一个端口，进位时最容易看出配合关系。"
    ],
    "brief": "数字走到 99，下一次按键会发生什么？",
    "slides": [],
    "story": "十位与个位各走一个端口，进位时最容易看出配合关系。",
    "role": "我把递增、循环和清零写进小程序，连同电路工程保留。",
    "result": "可复现编译，计数范围 00 至 99。实板按键和显示仍待验证。",
    "url": "https://github.com/yangwei251003/8051-two-digit-counter",
    "repo": "https://github.com/yangwei251003/8051-two-digit-counter",
    "tech": "C51 / Proteus",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 82,
    "title": "自动化仿真课",
    "en": "Automation Labs",
    "type": "工程实践",
    "kind": "工业教学仿真",
    "slug": "automation-simulation-labs",
    "intro": [
      "看一只水箱，理解一套控制逻辑。",
      "当水位变化，仪表、管道和设备状态应该怎样相互对应？"
    ],
    "brief": "看一只水箱，理解一套控制逻辑。",
    "slides": [
      "水处理仿真"
    ],
    "story": "当水位变化，仪表、管道和设备状态应该怎样相互对应？",
    "role": "我把水处理、交通灯等教学实验和控制程序一起整理，为水系统保留网页仿真。",
    "result": "浏览器可操作教学模型，另附 PLC、HMI 与单片机案例，未接入真实生产设备。",
    "url": "https://yangwei251003.github.io/automation-simulation-labs/plc/water/WaterSimulation.html",
    "repo": "https://github.com/yangwei251003/automation-simulation-labs",
    "tech": "PLC / HMI / C",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 83,
    "title": "嵌入式开发助手",
    "en": "STM32 Bring-Up",
    "type": "工程实践",
    "kind": "嵌入式软件演示",
    "slug": "jlceda-stm32-bringup",
    "intro": [
      "改板后，编译通过就能证明引脚接对了吗？",
      "旧固件可能照样编译，信号却已经接到了另一个管脚。"
    ],
    "brief": "改板后，编译通过就能证明引脚接对了吗？",
    "slides": [
      "软件实操视频封面"
    ],
    "story": "旧固件可能照样编译，信号却已经接到了另一个管脚。",
    "role": "我让助手从两版原理图追到物理脚号，核对复用关系，再生成板级配置和固件。",
    "result": "76 秒演示展示软件实操与 23 项初始化检查。未连接下载器，实板验证待完成。",
    "url": "https://yangwei251003.github.io/jlceda-stm32-bringup/",
    "repo": "https://github.com/yangwei251003/jlceda-stm32-bringup",
    "tech": "Python / C / ARM GCC",
    "state": "观看实操",
    "art": 1
  },
  {
    "id": 84,
    "title": "STM32 课堂例程",
    "en": "STM32F103 Labs",
    "type": "工程实践",
    "kind": "嵌入式课程",
    "slug": "stm32f103-classroom-labs",
    "intro": [
      "一边按键点灯，一边让小屏写出 2026。",
      "两个课堂练习分别从输入和显示入手，最后都落在 GPIO 的变化上。"
    ],
    "brief": "一边按键点灯，一边让小屏写出 2026。",
    "slides": [],
    "story": "两个课堂练习分别从输入和显示入手，最后都落在 GPIO 的变化上。",
    "role": "我保留原始代码，另整理按键消抖和模拟 I²C 驱动 OLED 的最小例程。",
    "result": "两份例程完成编译链接，SDK 另备，实板表现尚待验证。",
    "url": "https://github.com/yangwei251003/stm32f103-classroom-labs",
    "repo": "https://github.com/yangwei251003/stm32f103-classroom-labs",
    "tech": "C / Keil",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 85,
    "title": "TIA 本地适配",
    "en": "TIA Portal V17",
    "type": "工程实践",
    "kind": "工业软件适配",
    "slug": "tia-portal-v17-local",
    "intro": [
      "工程缺少必要样本，能提前告诉使用者吗？",
      "到程序崩溃才发现文件缺失，排查起来很费时间。"
    ],
    "brief": "工程缺少必要样本，能提前告诉使用者吗？",
    "slides": [
      "上游架构图"
    ],
    "story": "到程序崩溃才发现文件缺失，排查起来很费时间。",
    "role": "我在 bulaofen0036-coder 的工具上补 V17 集成脚本、缺件提示与离线检查。",
    "result": "附架构图、安装指南和 HMI 检查说明。实际运行需自备西门子环境。",
    "url": "https://yangwei251003.github.io/tia-portal-v17-local/",
    "repo": "https://github.com/yangwei251003/tia-portal-v17-local",
    "tech": "C# / TIA Portal V17",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 86,
    "title": "AI 演示工作台",
    "en": "AIPPT Studio",
    "type": "交互设计",
    "kind": "演示文稿编辑器",
    "slug": "aippt-studio",
    "intro": [
      "从零散资料，到能逐页调整的演示稿。",
      "讲稿临时改了一句，最好只动对应的文字对象。"
    ],
    "brief": "从零散资料，到能逐页调整的演示稿。",
    "slides": [
      "样例首页",
      "幻灯片编辑器"
    ],
    "story": "讲稿临时改了一句，最好只动对应的文字对象。",
    "role": "我把结构规划、对象编辑、质量检查和导出接到同一项目中，支持保存与恢复。",
    "result": "本地原型含编辑器和后台任务，可复现 PPTX、PDF 与 PNG 导出。公开页为导览。",
    "url": "https://yangwei251003.github.io/aippt-studio/",
    "repo": "https://github.com/yangwei251003/aippt-studio",
    "tech": "TypeScript",
    "state": "静态导览",
    "art": 2
  },
  {
    "id": 87,
    "title": "动物世界杯",
    "en": "Animal World Cup",
    "type": "交互设计",
    "kind": "开源游戏适配",
    "slug": "animal-world-cup",
    "intro": [
      "挑两支动物球队，坐到场边看比赛。",
      "比分和时间跟随场上状态变化，每场开球都有新的阵型。"
    ],
    "brief": "挑两支动物球队，坐到场边看比赛。",
    "slides": [],
    "story": "比分和时间跟随场上状态变化，每场开球都有新的阵型。",
    "role": "我基于 NeoXu954 的开源分支做静态观赛入口，修复子目录下的资源加载。",
    "result": "可观看七人制电脑对赛。原引擎与美术归上游，联机功能另需部署。",
    "url": "https://yangwei251003.github.io/animal-world-cup/",
    "repo": "https://github.com/yangwei251003/animal-world-cup",
    "tech": "JavaScript / Pixi.js",
    "state": "打开原作",
    "art": 0
  },
  {
    "id": 88,
    "title": "BrainBoost · Flutter",
    "en": "BrainBoost Flutter",
    "type": "交互设计",
    "kind": "跨端起步实验",
    "slug": "brainboost-flutter",
    "intro": [
      "按一下加号，确认界面状态跟着改变。",
      "我用一个最小计数器记录跨端工程的起点。"
    ],
    "brief": "按一下加号，确认界面状态跟着改变。",
    "slides": [
      "Flutter 计数器"
    ],
    "story": "我用一个最小计数器记录跨端工程的起点。",
    "role": "我整理 Flutter 初始化模板，保留平台目录和可直接打开的网页预览。",
    "result": "目前仅实现基础计数，脑力小游戏由另一套网页工程提供。",
    "url": "https://yangwei251003.github.io/brainboost-flutter/",
    "repo": "https://github.com/yangwei251003/brainboost-flutter",
    "tech": "Flutter / Dart",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 89,
    "title": "BrainBoost · 网页",
    "en": "BrainBoost Web",
    "type": "交互设计",
    "kind": "浏览器游戏",
    "slug": "brainboost",
    "intro": [
      "看见“蓝”字，先看字义还是墨色？",
      "当文字和颜色不一致，手指很容易抢在判断之前。"
    ],
    "brief": "看见“蓝”字，先看字义还是墨色？",
    "slides": [
      "训练项目",
      "历史记录"
    ],
    "story": "当文字和颜色不一致，手指很容易抢在判断之前。",
    "role": "我把辨色、数字搜索、记忆序列和快速分类做成短练习，统一保留本地记录。",
    "result": "八款小游戏可直接体验，无需账号。成绩只反映游戏表现。",
    "url": "https://yangwei251003.github.io/brainboost/",
    "repo": "https://github.com/yangwei251003/brainboost",
    "tech": "React / Vite",
    "state": "打开原作",
    "art": 2
  },
  {
    "id": 90,
    "title": "碳果派",
    "en": "CarbonPie",
    "type": "交互设计",
    "kind": "低碳生活原型",
    "slug": "carbonpie",
    "intro": [
      "今天的生活记录，能让像素家园长出什么？",
      "一串碳估算数字很抽象，家园里的一点变化更容易被记住。"
    ],
    "brief": "今天的生活记录，能让像素家园长出什么？",
    "slides": [
      "像素家园",
      "成长页面"
    ],
    "story": "一串碳估算数字很抽象，家园里的一点变化更容易被记住。",
    "role": "我把日常记录、估算、科普和成长页面串联，另存独立的小程序原型。",
    "result": "可用游客模式浏览，数据默认留在本机。估算仅作演示。",
    "url": "https://yangwei251003.github.io/carbonpie/",
    "repo": "https://github.com/yangwei251003/carbonpie",
    "tech": "Expo / React Native",
    "state": "打开原作",
    "art": 2
  },
  {
    "id": 91,
    "title": "职业发展工作台",
    "en": "Career Workbench",
    "type": "交互设计",
    "kind": "职业规划",
    "slug": "career-workbench",
    "intro": [
      "一段经历写进简历之前，先找它的依据。",
      "同一项目有好几个版本，介绍时最怕拿错了当时的结果。"
    ],
    "brief": "一段经历写进简历之前，先找它的依据。",
    "slides": [
      "工作台概览",
      "只读手册"
    ],
    "story": "同一项目有好几个版本，介绍时最怕拿错了当时的结果。",
    "role": "我把成果记录、事实核对和选择复盘放在一起，给下一步实践提供项目蓝图。",
    "result": "40 张项目蓝图可筛选。公开入口提供示例手册，个人工作区在本机运行。",
    "url": "https://yangwei251003.github.io/career-workbench/",
    "repo": "https://github.com/yangwei251003/career-workbench",
    "tech": "Python / JavaScript",
    "state": "静态导览",
    "art": 2
  },
  {
    "id": 92,
    "title": "客户资讯工具",
    "en": "Client Intelligence",
    "type": "交互设计",
    "kind": "资讯产品策划",
    "slug": "client-intelligence-platform",
    "intro": [
      "客户每天究竟需要看哪几条变化？",
      "一件事被几家媒体报道，日报里应该能看出它们说的是同一件事。"
    ],
    "brief": "客户每天究竟需要看哪几条变化？",
    "slides": [],
    "story": "一件事被几家媒体报道，日报里应该能看出它们说的是同一件事。",
    "role": "我从客户关注点倒推信息源、事件去重和验收方法，另写资料预检工具。",
    "result": "可初始化交付模板并检查结构。实际网站和采集服务需按项目另建。",
    "url": "https://github.com/yangwei251003/client-intelligence-platform",
    "repo": "https://github.com/yangwei251003/client-intelligence-platform",
    "tech": "Node.js",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 93,
    "title": "画给奶奶的生日信",
    "en": "A Letter to Grandma",
    "type": "交互设计",
    "kind": "互动绘本",
    "slug": "grandma-birthday-album",
    "intro": [
      "拆开一封红信封，陪奶奶过生日。",
      "从一碗长寿面出发，看花、看海，最后等奶奶吹熄蜡烛。"
    ],
    "brief": "拆开一封红信封，陪奶奶过生日。",
    "slides": [
      "原作封面插画"
    ],
    "story": "从一碗长寿面出发，看花、看海，最后等奶奶吹熄蜡烛。",
    "role": "我把手绘插画排成会翻页的信，让浏览器像音乐盒一样奏出生日旋律。",
    "result": "可在线翻阅或下载单文件画册，音乐由网页合成。",
    "url": "https://yangwei251003.github.io/grandma-birthday-album/",
    "repo": "https://github.com/yangwei251003/grandma-birthday-album",
    "tech": "SVG / Web Audio",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 94,
    "title": "Human × AI 模板",
    "en": "Human × AI",
    "type": "交互设计",
    "kind": "个人站模板",
    "slug": "human-ai-open-worlds",
    "intro": [
      "把作品、履历和想法放进七个世界。",
      "入口像一张星图，访客可以直接走向感兴趣的主题。"
    ],
    "brief": "把作品、履历和想法放进七个世界。",
    "slides": [
      "示例模板首页"
    ],
    "story": "入口像一张星图，访客可以直接走向感兴趣的主题。",
    "role": "我用不同视觉场景组织同一份内容，保留模板和迭代记录。",
    "result": "可浏览静态演示，站内身份与履历均为样例。",
    "url": "https://yangwei251003.github.io/human-ai-open-worlds/",
    "repo": "https://github.com/yangwei251003/human-ai-open-worlds",
    "tech": "React / TypeScript",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 95,
    "title": "LinguaLens",
    "en": "LinguaLens",
    "type": "交互设计",
    "kind": "浏览器扩展",
    "slug": "lingualens",
    "intro": [
      "听漏半句话，点字幕就能回到原处。",
      "学英语时最打断思路的，往往是来回拖动进度条。"
    ],
    "brief": "听漏半句话，点字幕就能回到原处。",
    "slides": [
      "模拟服务设置"
    ],
    "story": "学英语时最打断思路的，往往是来回拖动进度条。",
    "role": "我把逐句跳转、循环、双语辅助和词组复习放进播放器旁的侧栏。",
    "result": "提供 Chrome 和 Edge 扩展源码及模拟设置页，外部语音服务需单独配置。",
    "url": "https://github.com/yangwei251003/lingualens",
    "repo": "https://github.com/yangwei251003/lingualens",
    "tech": "JavaScript / MV3",
    "state": "查阅仓库",
    "art": 1
  },
  {
    "id": 96,
    "title": "六祖云游 · 旅行演示",
    "en": "Liuzu Cloud Tour",
    "type": "交互设计",
    "kind": "文化旅行前端",
    "slug": "liuzu-cloud-tour",
    "intro": [
      "顺着一幅青绿山水，走一条文化路线。",
      "听完一个故事，我希望读者能沿着线索找到下一处景点。"
    ],
    "brief": "顺着一幅青绿山水，走一条文化路线。",
    "slides": [
      "旅程首页",
      "地图页"
    ],
    "story": "听完一个故事，我希望读者能沿着线索找到下一处景点。",
    "role": "我把景点巡礼、主题路线和集章收在一张云游地图里，另配本地管理界面。",
    "result": "静态前端可直接操作，真实地图、云端身份和生产数据待接入。",
    "url": "https://yangwei251003.github.io/liuzu-cloud-tour/",
    "repo": "https://github.com/yangwei251003/liuzu-cloud-tour",
    "tech": "React / Vite",
    "state": "打开原作",
    "art": 2
  },
  {
    "id": 97,
    "title": "漫游知识漫画",
    "en": "Manyou Comics",
    "type": "交互设计",
    "kind": "交互式教材原型",
    "slug": "manyou-knowledge-comics",
    "intro": [
      "一根绳子，怎么画出一条椭圆？",
      "让角色先在地上画一次，再回头读公式，两个焦点就有了位置。"
    ],
    "brief": "一根绳子，怎么画出一条椭圆？",
    "slides": [
      "漫游知识 · 首页",
      "漫游知识 · 章回节选"
    ],
    "story": "让角色先在地上画一次，再回头读公式，两个焦点就有了位置。",
    "role": "我按章节组织对话和分镜，把条件、公式与例题放在对应画面旁。",
    "result": "覆盖五科 26 册、114 章和一个工具章，含 115 篇章回故事。教学内容仍待专业审校。",
    "url": "https://yangwei251003.github.io/manyou-knowledge-comics/",
    "repo": "https://github.com/yangwei251003/manyou-knowledge-comics",
    "tech": "JavaScript / ImageGen",
    "state": "打开原作",
    "art": 2
  },
  {
    "id": 98,
    "title": "猫地图 · 本地版",
    "en": "MapCatBox",
    "type": "交互设计",
    "kind": "地图交互原型",
    "slug": "mapcatbox-local",
    "intro": [
      "在一张虚构地图上，认识几只街坊猫。",
      "点进网格里的小猫，可以顺着卡片看故事，再到广场留言。"
    ],
    "brief": "在一张虚构地图上，认识几只街坊猫。",
    "slides": [
      "本地地图",
      "广场动态"
    ],
    "story": "点进网格里的小猫，可以顺着卡片看故事，再到广场留言。",
    "role": "我用数学网格代替真实坐标，把猫咪、人物和评论都做成合成示例。",
    "result": "地图、广场和个人页可切换。新增记录留在浏览器，默认不请求定位。",
    "url": "https://yangwei251003.github.io/mapcatbox-local/",
    "repo": "https://github.com/yangwei251003/mapcatbox-local",
    "tech": "JavaScript",
    "state": "打开原作",
    "art": 2
  },
  {
    "id": 99,
    "title": "企鹅学习联想",
    "en": "Penguin Reflection Lab",
    "type": "交互设计",
    "kind": "学习联想工具",
    "slug": "penguin-reflection-lab",
    "intro": [
      "把一段实验课插曲，变成下一次复习的起点。",
      "遇到调试问题时，很难立即想起它对应哪一门课。"
    ],
    "brief": "把一段实验课插曲，变成下一次复习的起点。",
    "slides": [
      "学习联想首页",
      "模拟结果"
    ],
    "story": "遇到调试问题时，很难立即想起它对应哪一门课。",
    "role": "我整理电气工程课程词表，让本地规则从虚构场景里选出相关练习。",
    "result": "四页原型可体验示例和报告，仅用于学习联想。",
    "url": "https://yangwei251003.github.io/penguin-reflection-lab/",
    "repo": "https://github.com/yangwei251003/penguin-reflection-lab",
    "tech": "HTML / JavaScript",
    "state": "打开原作",
    "art": 2
  },
  {
    "id": 100,
    "title": "个人品牌首页原型",
    "en": "Digital Gallery",
    "type": "交互设计",
    "kind": "个人主页设计",
    "slug": "personal-brand-website",
    "intro": [
      "用一块紫晶和一束金光，为作品开场。",
      "厚重的材质留在右侧，另一边给名字和入口留下阅读空间。"
    ],
    "brief": "用一块紫晶和一束金光，为作品开场。",
    "slides": [],
    "story": "厚重的材质留在右侧，另一边给名字和入口留下阅读空间。",
    "role": "我围绕数字珍藏馆设计长主页，单独管理公开资料和模板字段。",
    "result": "站内留下一次排版试验。拖动分隔线，看看名字与画面各占多少时，第一眼最容易找到入口。",
    "url": "",
    "repo": "",
    "tech": "",
    "state": "站内演示",
    "art": 0
  },
  {
    "id": 101,
    "title": "个人作品导航",
    "en": "Portfolio Lite",
    "type": "交互设计",
    "kind": "轻量个人站",
    "slug": "personal-portfolio-lite",
    "intro": [
      "给第一次到访的人，留三个清楚的入口。",
      "有时访客只有几十秒，只想知道我学什么、做过什么。"
    ],
    "brief": "给第一次到访的人，留三个清楚的入口。",
    "slides": [
      "项目导航"
    ],
    "story": "有时访客只有几十秒，只想知道我学什么、做过什么。",
    "role": "我把简介、实践方向、项目链接和 GitHub 主页收进一张浅色单页。",
    "result": "三个公开项目可直接访问，页面无需框架和本地服务。",
    "url": "https://yangwei251003.github.io/personal-portfolio-lite/",
    "repo": "https://github.com/yangwei251003/personal-portfolio-lite",
    "tech": "HTML / CSS",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 102,
    "title": "项目学习导师",
    "en": "Project Mentor",
    "type": "交互设计",
    "kind": "项目学习流程",
    "slug": "real-world-learning-mentor",
    "intro": [
      "学过一个例子，换个任务还能做出来吗？",
      "能跟着做完和独立排错之间，常常还差一次迁移练习。"
    ],
    "brief": "学过一个例子，换个任务还能做出来吗？",
    "slides": [],
    "story": "能跟着做完和独立排错之间，常常还差一次迁移练习。",
    "role": "我从真实任务倒推必要理论，用渐进提示和本地记录保留每一步的证据。",
    "result": "可跨会话恢复学习进度，仓库提供状态脚本、测试和方法来源。",
    "url": "https://github.com/yangwei251003/real-world-learning-mentor",
    "repo": "https://github.com/yangwei251003/real-world-learning-mentor",
    "tech": "Python",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 103,
    "title": "百折万象模板",
    "en": "Resilience Atlas",
    "type": "交互设计",
    "kind": "个人站模板",
    "slug": "resilience-atlas",
    "intro": [
      "一组折叠的岩层，展开七种视觉场景。",
      "我想把“转折”放进画面，让每个切面引向个人经历的不同部分。"
    ],
    "brief": "一组折叠的岩层，展开七种视觉场景。",
    "slides": [
      "网站首页"
    ],
    "story": "我想把“转折”放进画面，让每个切面引向个人经历的不同部分。",
    "role": "我用分层构图和动态过渡组织作品、文章与履历，保留静态导出方式。",
    "result": "七世界模板可以在线浏览，项目、荣誉和影像均为示例或 AI 概念。",
    "url": "https://yangwei251003.github.io/resilience-atlas/",
    "repo": "https://github.com/yangwei251003/resilience-atlas",
    "tech": "Next.js / Motion",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 104,
    "title": "STM32 学习导师",
    "en": "STM32 AI Mentor",
    "type": "交互设计",
    "kind": "嵌入式教学",
    "slug": "stm32-ai-mentor",
    "intro": [
      "点亮一盏灯之后，怎样确认自己真的会了？",
      "换个接法还能解释原理、找到错误，才算把课堂练习带进新项目。"
    ],
    "brief": "点亮一盏灯之后，怎样确认自己真的会了？",
    "slides": [],
    "story": "换个接法还能解释原理、找到错误，才算把课堂练习带进新项目。",
    "role": "我把准备、动手、排错和迁移练习排成课程，单独保存工程与竞赛进度。",
    "result": "仓库提供教案、状态工具和软件测试，硬件效果需结合具体板卡验证。",
    "url": "https://github.com/yangwei251003/stm32-ai-mentor",
    "repo": "https://github.com/yangwei251003/stm32-ai-mentor",
    "tech": "Python / STM32",
    "state": "查阅仓库",
    "art": 0
  },
  {
    "id": 105,
    "title": "STM32 学习笔记",
    "en": "STM32 Workbench",
    "type": "交互设计",
    "kind": "学习笔记",
    "slug": "stm32-learning-workbench",
    "intro": [
      "隔了一周再接线，还记得上次怎么接吗？",
      "代码收藏和外设接线分散在不同地方，重做实验前得翻好几遍。"
    ],
    "brief": "隔了一周再接线，还记得上次怎么接吗？",
    "slides": [
      "学习界面"
    ],
    "story": "代码收藏和外设接线分散在不同地方，重做实验前得翻好几遍。",
    "role": "我把项目说明、引脚笔记、每日打卡和代码片段放进一个本地页面。",
    "result": "单文件可打开，记录保存在浏览器，支持 JSON 备份与恢复。",
    "url": "https://yangwei251003.github.io/stm32-learning-workbench/",
    "repo": "https://github.com/yangwei251003/stm32-learning-workbench",
    "tech": "HTML / JavaScript",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 106,
    "title": "暮色金工",
    "en": "Twilight Gilded",
    "type": "交互设计",
    "kind": "可编辑作品集",
    "slug": "twilight-gilded-portfolio",
    "intro": [
      "黄铜轨道围着紫晶转，背后还有一间编辑室。",
      "访客看作品，创作者则要经常回来改内容。"
    ],
    "brief": "黄铜轨道围着紫晶转，背后还有一间编辑室。",
    "slides": [],
    "story": "访客看作品，创作者则要经常回来改内容。",
    "role": "我把展览长页和本地编辑界面分开，给内容修改配上持久保存和备份。",
    "result": "这里保留了调光试验。改变亮度，比较金属反光与正文的对比。",
    "url": "",
    "repo": "",
    "tech": "",
    "state": "站内演示",
    "art": 0
  },
  {
    "id": 107,
    "title": "公众号文章设计",
    "en": "Article Designer",
    "type": "交互设计",
    "kind": "内容排版",
    "slug": "wechat-official-article-designer",
    "intro": [
      "从一篇读书分享，看手机里的阅读节奏。",
      "标题和重点段落换到窄屏后，层次仍然要清楚。"
    ],
    "brief": "从一篇读书分享，看手机里的阅读节奏。",
    "slides": [
      "公开文章排版示例"
    ],
    "story": "标题和重点段落换到窄屏后，层次仍然要清楚。",
    "role": "我将文章分成结构化内容，生成微信兼容版式，再检查次序、图片与许可。",
    "result": "公开样例来自虚构文章的实际构建，附本地校验器与来源报告。",
    "url": "https://yangwei251003.github.io/wechat-official-article-designer/",
    "repo": "https://github.com/yangwei251003/wechat-official-article-designer",
    "tech": "Python / HTML",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 108,
    "title": "问芽星图",
    "en": "WenYa StarMap",
    "type": "交互设计",
    "kind": "英语学习系统",
    "slug": "wenya-starmap",
    "intro": [
      "把一次口语练习，留在能回看的星图里。",
      "练过的表达如果只停在对话框里，下次复习很难找到。"
    ],
    "brief": "把一次口语练习，留在能回看的星图里。",
    "slides": [
      "产品原型"
    ],
    "story": "练过的表达如果只停在对话框里，下次复习很难找到。",
    "role": "我用成长星图串起英语对话、写作、单词复习和配音练习。",
    "result": "公开页展示产品导览，完整课程与服务需另行部署。",
    "url": "https://yangwei251003.github.io/wenya-starmap/",
    "repo": "https://github.com/yangwei251003/wenya-starmap",
    "tech": "TypeScript",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 109,
    "title": "星海成长中心",
    "en": "Xinghai Hub",
    "type": "交互设计",
    "kind": "员工成长原型",
    "slug": "xinghai-hub",
    "intro": [
      "参加活动之后，积分去了哪里？",
      "从收到通知到兑换奖励，同一个人可能换好几种设备查看。"
    ],
    "brief": "参加活动之后，积分去了哪里？",
    "slides": [
      "首页概览"
    ],
    "story": "从收到通知到兑换奖励，同一个人可能换好几种设备查看。",
    "role": "我让小程序、H5 与离线轻工具共用业务规则，在各端保留对应入口。",
    "result": "H5 可直接体验，人物、积分与活动均为虚构本地样例。",
    "url": "https://yangwei251003.github.io/xinghai-hub/",
    "repo": "https://github.com/yangwei251003/xinghai-hub",
    "tech": "JavaScript / 微信小程序",
    "state": "打开原作",
    "art": 1
  },
  {
    "id": 110,
    "title": "粤木木积分平台",
    "en": "Yuemumu Rewards",
    "type": "交互设计",
    "kind": "校园实践平台",
    "slug": "yuemumu-rewards-platform",
    "intro": [
      "参加一次实践，怎样变成一笔可核验的积分？",
      "学生关心记录是否生效，教员需要核实过程，运营人员还要确认兑换。"
    ],
    "brief": "参加一次实践，怎样变成一笔可核验的积分？",
    "slides": [],
    "story": "学生关心记录是否生效，教员需要核实过程，运营人员还要确认兑换。",
    "role": "我将报名、实践、独立审核与核销串联，在学生端和管理端分别展示进度。",
    "result": "站内演示用一条虚构的校园实践记录，串起报名、审核和积分变化。",
    "url": "",
    "repo": "",
    "tech": "",
    "state": "站内演示",
    "art": 0
  },
  {
    "id": 111,
    "title": "知微智学",
    "en": "Zhiwei AI Learning",
    "type": "交互设计",
    "kind": "多智能体学习系统",
    "slug": "zhiwei-ai-learning",
    "intro": [
      "从一个问题开始，安排接下来的学习路径。",
      "同一个知识点，有人缺少例题，有人需要先补基础。"
    ],
    "brief": "从一个问题开始，安排接下来的学习路径。",
    "slides": [
      "登录页 · 合成演示"
    ],
    "story": "同一个知识点，有人缺少例题，有人需要先补基础。",
    "role": "我参与整理学习画像、资源生成、路径规划与辅导之间的协作过程。",
    "result": "公开页使用合成案例。仓库包含网页与服务端，模型和知识库由部署者配置。",
    "url": "https://yangwei251003.github.io/zhiwei-ai-learning/",
    "repo": "https://github.com/yangwei251003/zhiwei-ai-learning",
    "tech": "Vue / FastAPI",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 112,
    "title": "智印联创",
    "en": "Zhiyin Lianchuang",
    "type": "交互设计",
    "kind": "印刷协作原型",
    "slug": "zhiyin-lianchuang-web",
    "intro": [
      "一份印刷需求，怎样找到合适的产能？",
      "需求方想知道报价，生产方先要看规格，供应方还关心纸价。"
    ],
    "brief": "一份印刷需求，怎样找到合适的产能？",
    "slides": [
      "团队项目首页 · 文字区"
    ],
    "story": "需求方想知道报价，生产方先要看规格，供应方还关心纸价。",
    "role": "我在团队项目中把供需发布、企业资料与报价放进同一条浏览路径。",
    "result": "静态导览展示协作原型。服务接口需另配后端，演示未接入真实订单。",
    "url": "https://yangwei251003.github.io/zhiyin-lianchuang-web/",
    "repo": "https://github.com/yangwei251003/zhiyin-lianchuang-web",
    "tech": "Next.js / React",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 113,
    "title": "职映 · Vite 版",
    "en": "ZhiYing Vite",
    "type": "交互设计",
    "kind": "职业工具原型",
    "slug": "zhiying-vite-prototype",
    "intro": [
      "用一份虚构简历走一遍求职流程。",
      "先看岗位要求，再回到简历里改一段经历，更容易发现页面之间缺了什么。"
    ],
    "brief": "用一份虚构简历走一遍求职流程。",
    "slides": [
      "交互首页",
      "合成简历",
      "固定反馈样例"
    ],
    "story": "先看岗位要求，再回到简历里改一段经历，更容易发现页面之间缺了什么。",
    "role": "我用蓝橙色界面连接职业知识库、岗位分析、简历编辑和面试练习。",
    "result": "六个页面可直接体验，分数和反馈为固定演示。",
    "url": "https://yangwei251003.github.io/zhiying-vite-prototype/",
    "repo": "https://github.com/yangwei251003/zhiying-vite-prototype",
    "tech": "React / Vite",
    "state": "打开原作",
    "art": 3
  },
  {
    "id": 114,
    "title": "职映 · Next.js 版",
    "en": "ZhiYing Next.js",
    "type": "交互设计",
    "kind": "求职服务原型",
    "slug": "zhiying",
    "intro": [
      "先理清自己做过什么，再决定匹配哪些岗位。",
      "一份经历里，已经验证的能力和还在学习的内容应该能分开看。"
    ],
    "brief": "先理清自己做过什么，再决定匹配哪些岗位。",
    "slides": [
      "原型首页节选"
    ],
    "story": "一份经历里，已经验证的能力和还在学习的内容应该能分开看。",
    "role": "我围绕知识库、个人画像、岗位匹配和简历预览搭建独立的 Next.js 版本。",
    "result": "导览无需账号。后台接口需要私有配置，公开页面不处理真实求职资料。",
    "url": "https://yangwei251003.github.io/zhiying/",
    "repo": "https://github.com/yangwei251003/zhiying",
    "tech": "Next.js",
    "state": "静态导览",
    "art": 1
  },
  {
    "id": 115,
    "title": "BossHunter Next",
    "en": "BossHunter Next",
    "type": "交互设计",
    "kind": "桌面求职助手",
    "slug": "zhiyou",
    "intro": [
      "同一段项目经历，换个岗位该怎么讲？",
      "项目复盘、成绩和证书各自能说明不同的能力。"
    ],
    "brief": "同一段项目经历，换个岗位该怎么讲？",
    "slides": [
      "桌面工作区"
    ],
    "story": "项目复盘、成绩和证书各自能说明不同的能力。",
    "role": "我把事实整理放在岗位匹配之前，让每份简历都能对应到已有证据和待补计划。",
    "result": "Windows 开发版需从源码构建。静态导览展示工作台，不读取个人资料或投递简历。",
    "url": "https://yangwei251003.github.io/zhiyou/",
    "repo": "https://github.com/yangwei251003/zhiyou",
    "tech": "Electron / TypeScript",
    "state": "静态导览",
    "art": 1
  }
];
