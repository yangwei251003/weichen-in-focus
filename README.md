# 杨炜晨 · 造物手记

[浏览作品集](https://yangwei251003.github.io/weichen-in-focus/) · [作品索引](https://yangwei251003.github.io/weichen-in-focus/#works) · [荣誉档案](https://yangwei251003.github.io/weichen-in-focus/#honors) · [关于我](https://yangwei251003.github.io/weichen-in-focus/#about)

[完整动效版](https://yangwei251003.github.io/weichen-in-focus/?motion=full) · [手机预览二维码](docs/mobile-preview.png)

![动效观察室首页](docs/desktop.png)

## 观看路线

从黑框眼镜的右镜片穿过，第一件作品是《动效观察室》。暖白、石墨和橙色来自这次独立制作的展览键盘，橙色星芒从镜片、键帽一直延续到人物领针。

- 首页有六件精选作品。点击键盘切换两个渲染视角，点击橙色键帽触发回弹，点击右上声波打开按键音。方向键、缩略图和横向轻扫可切换作品。
- 作品索引收录 24 件，按交互艺术、电气与硬件、动画影像、数据与工具、游戏与棋艺、科普与教学、生活与实践分组，可搜关键词、切换图册与列表。详情中可查真实截图、项目分工、成果边界、仓库和原作。浏览器后退、关闭按钮和 Esc 都可回到原位。
- 荣誉档案共 16 份，可按类别筛选，在展架上左右拖动或展开平铺，点开后可逐张放大。展图中的遮挡和用途水印已固化到像素。个人照片、证书、机构印记仅供本人履历展示。请勿提取或复用。
- 点键盘后面的我或导航里的小头像，即可打开导览。键帽、灯泡和雪晶各自串起三件作品，轻点人物可以换道具，打开项目再回来可以续看。页面末尾和导览共用一个 Three.js 场景。鼠标或触屏左右拖动可转到背面，也可以使用方向键和 Home。模型侧后方为依据正面照做的艺术化推演。

![三个道具的三维实测](docs/curator.png)

[作品索引](docs/index.png) · [荣誉展架](docs/honors.png) · [手机导览](docs/phone-guide.png) · [三维肖像的不同角度](docs/portrait.png)

## 性能与无障碍

首页键盘采用 Blender 预渲染，将 WebGL 留给页面下方的肖像。导览打开或模型接近视口才加载，离屏暂停。低性能设备降低几何精度和像素比，关闭实时阴影。手动开启完整动效会保留人物和道具的动作，软件绘制环境在动作结束后停止空转。WebGL 不可用时显示静态渲染并明确标注。可跳过开场，纵向滚动保持原生行为。

默认跟随设备的减少动态效果设置。页脚可以主动切换并在当前浏览器按站点路径保存偏好。[完整动效](https://yangwei251003.github.io/weichen-in-focus/?motion=full) · [减少动效](https://yangwei251003.github.io/weichen-in-focus/?motion=reduced) · [跟随系统](https://yangwei251003.github.io/weichen-in-focus/?motion=auto)。不改变系统设置。访问原作或播放短片需要联网。

## 本地运行

使用 Node.js 24，在项目目录执行以下命令。

```sh
npm ci
npm run dev
```

生产构建使用 `npm run build`，再用 `npm run preview -- --port 5271` 本地预览。main 保存源码、键盘建模脚本及网页所需资源，gh-pages 只放 dist 构建输出。未收录未处理的个人材料。

- `projects.js` 和 `extra.js` 维护作品，`honors.js` 保存荣誉档案，`main.js` 维护分类、检索词、导览路线和浏览交互。
- `portrait.js` 包含模型、光照、旋转与资源回收。
- `tools/keyboard.py` 是独立建模脚本，在安装相应系统字体的 Windows 和 Blender 5.2 环境制作。例子为 `blender -b -P tools/keyboard.py -- board`，其他参数有 flat、spark、command、shift。网页预置 WebP，无需重建。
- `tools/check_site.py` 需安装 Python Playwright 和 Chromium。在空白测试目录运行 `python <项目路径>/tools/check_site.py http://127.0.0.1:5271/`，会写入测试截图和检查结果。测试模拟桌面和触屏，无法代替真机。
- [手机布局](docs/mobile.png) · [首批 8 项原始版本与许可](CREDITS.md) · [后续 16 项图源与署名](EXTRA-CREDITS.md)

## 素材和许可

站点原创代码采用 [MIT](LICENSE)。作品集署名、本人肖像与学业材料保留个人权利。项目预览沿用对应仓库的许可，雪晶短片按需从原作品站播放。键盘按键音来自《动效观察室》。Three.js 的 MIT 许可在 public/three-license.txt，Geist、Geist Mono、Noto Sans SC、[Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc) 和 [Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng) 的标题字子集的 OFL 许可位于 public/fonts。GitHub 标记用于指向对应账户。

## 更新记录

2026-12-16 · 造物手记版新增 16 个作品、7 类检索与三条三维导览路线，调整中英文标题、文章、手机操作、荣誉展架及证书公开副本。工具目录的 tour.py 覆盖选路线、触屏手势、分类、检索、嵌套详情、返回和展架。运行方式和 check_site.py 一致。

2026-12-16 · 1.0.0 首次展出 8 个公开项目和 16 份脱敏档案，加入可跳过的眼镜开场、作品详情、证书查看器和实时三维人物。

2026-12-16 · 交互复查后更新了[作品详情布局](docs/detail.png)。切换项目时回到详情顶部，关闭后仍保留索引位置。作品截图和证书支持放大后拖动，修正了触屏拖动后的误触。三维人物沿最短路径复位。

可用与 check_site.py 相同的方式运行 tools/drag.py 检查鼠标与触屏拖动、图片还原、详情起始位置和返回位置。tools/viewport.py 检查十种窗口尺寸、本站动效偏好和直达链接。
