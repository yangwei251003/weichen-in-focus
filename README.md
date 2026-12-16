# 杨炜晨 · 造物手记

[进入展览](https://yangwei251003.github.io/weichen-in-focus/)　[完整动效](https://yangwei251003.github.io/weichen-in-focus/?motion=full)　[作品目录](https://yangwei251003.github.io/weichen-in-focus/#works)　[荣誉](https://yangwei251003.github.io/weichen-in-focus/#honors)　[关于我](https://yangwei251003.github.io/weichen-in-focus/#about)　[手机扫码](docs/mobile-preview.png)

![作品放映台](docs/desktop.png)

## 可以先试一手棋

[中国象棋](https://yangwei251003.github.io/weichen-in-focus/?motion=full#play-xiangqi-study-studio)里，黑马刚跳出来。你想先挺七兵，还是跳边马？换到[国际象棋](https://yangwei251003.github.io/weichen-in-focus/?motion=full#play-chess-study-atelier)，可以看看白兵走 d3 和 d4 后，棋盘中央有什么不同。想自己找个落点，也可以从[弈间的第 13 手](https://yangwei251003.github.io/weichen-in-focus/?motion=full#play-liberty-go-dojo)接着下。

![在中国象棋的分岔口](docs/curator.png)

## 浏览与分享

四项工具和开发技能分别链接到[技能合集](https://github.com/yangwei251003/yangwei-skills)的独立目录。已下线的旧编排、计数器和轻量主页退出目录。

- 113 项作品、工具、研究和开发记录按 12 个主题交错展出。使用缩略图、方向键和横向轻扫切换作品，任意详情都能移到首屏。每次仅为当前互动创建演示场景。
- 搜索作品或技术关键词。按主题、网页、仓库和站内演示筛选，切换图册与列表或一次平铺全部条目。点击卡片下的加号即可按选择顺序串讲，移除后重新添加会排到末尾。串讲名单和最近浏览记录只存在当前浏览器。
- 点「一起试试」，手动操作示意图、按「演示一步」，或触碰 3D 人物和道具。左右拖动旋转，方向键和 Home 可用于调整视角和复位。道具与当前项目对应，表情与视线随操作变化。背面依据正面照片作艺术化推演。
- 67 项提供外部网页，43 项提供仓库入口。个人品牌首页原型、暮色金工、粤木木积分平台的原站已下线，保留 3 项站内演示。站内小实验是独立制作的交互示意，数据为教学或演示用途。工具类项目不读取访客的本机文件。项目的分工、上游许可和可运行范围见对应说明及仓库。
- 页内链接支持 `#work-仓库名`、`#play-仓库名` 与 `#record-序号`。在作品和导览间往返时保留浏览位置。16 份荣誉可按分类平铺、点开放大、捏合与拖动，证书用途水印与隐私保护直接保存在展图中。

[完整索引画面](docs/index.png) · [手机首页](docs/mobile.png) · [手机交互](docs/phone-guide.png) · [电气实训台](docs/pv-mobile.png) · [荣誉展架](docs/honors.png)

## 性能、声音与操作

首屏键盘由 Blender 渲染。三维人物使用 Three.js，进入导览或接近人物时再下载，在屏幕外暂停渲染。低性能环境降低几何精度与像素比，WebGL 不可用时保留静态肖像、可重试按钮和站内实验。桌面与手机使用同一套交互。

键帽、纸张、刻度、落子等反馈由 Web Audio 合成，默认静音。点声波开启，切换项目停止前一段声音。页面默认跟随系统减少动态效果的设置，[完整动效](https://yangwei251003.github.io/weichen-in-focus/?motion=full)、[减少动效](https://yangwei251003.github.io/weichen-in-focus/?motion=reduced)和[跟随系统](https://yangwei251003.github.io/weichen-in-focus/?motion=auto)只影响本站。原作和外部短片需联网。

## 开发

```sh
npm ci
npm run dev
npm run build
npm run preview -- --port 5271
```

main 保存源代码及公开展示资源。gh-pages 仅含 dist 构建输出及 .nojekyll。

- projects.js、extra.js、catalog.js 维护作品。scenes.js 提供按仓库名关联的主题与互动，experiments.js 实现站内实验，print.js 绘制无界面作品的封面，foley.js 负责声音。
- portrait.js 与 portrait-props.js 控制模型、17 种道具、灯光、旋转及资源回收。tools/keyboard.py 是 Blender 5.2 建模脚本。网页预置键盘渲染图，无需重建。
- 在安装了 Python Playwright 与 Chromium 的环境中，从测试输出目录分别运行以下脚本。参数为站点根地址。

```sh
python <项目目录>/tools/check_site.py http://127.0.0.1:5271/
python <项目目录>/tools/tour.py http://127.0.0.1:5271/
python <项目目录>/tools/viewport.py http://127.0.0.1:5271/
python <项目目录>/tools/drag.py http://127.0.0.1:5271/
```

分别覆盖全量项目与证书、鼠标和模拟触屏浏览、多种屏幕尺寸及动效偏好、图像缩放拖动及位置恢复。

## 来源和许可

[初始 8 项](CREDITS.md) · [延展 16 项](EXTRA-CREDITS.md) · [本次补充 92 项](CATALOG-CREDITS.md)

本站原创代码使用 [MIT](LICENSE)。个人照片、肖像、姓名与荣誉档案保留个人权利。各项目预览沿用原项目许可。Three.js 的许可见 [three-license.txt](public/three-license.txt)，Geist、Geist Mono、Noto Sans SC、Noto Serif SC、Ma Shan Zheng 的许可保留在 [fonts](public/fonts/) 目录。

## 展览记录

- 第三版补齐公开项目目录，加入 116 套互动、可选串讲、17 种三维道具和动作音效。
- 第二版扩展到 24 项作品及 3 条导览，加入移动展架和主题检索。
- 第一版收录 8 件作品与 16 份荣誉，制作键盘、镜片开场和可旋转肖像。
