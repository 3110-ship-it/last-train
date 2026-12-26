# 最后一班地铁 · Last Train

**[▶ 在线试玩 · Play Last Train](https://3110-ship-it.github.io/last-train/)**　·　6 站　·　12 种异常　·　浏览器游戏

> 23:47，犀浦。六站之后，车上的人还会和现在一样吗？

一款像素风观察游戏。记住始发站的车厢，留意每一站的细微变化。车窗外的灯光会流动，吊环会摇摆，猫会甩尾巴。这些都很正常。

### 怎么玩

用浏览器打开 `index.html`，不需要安装依赖。手机推荐横屏。

| 操作 | 键盘 |
| --- | --- |
| 正常，留在车上 | ← |
| 异常，下车换乘 | → |
| 开始或继续 | 空格 |
| 查看原貌 | 揭晓后点击按钮 |

每站至多一处异常。每次发车从 12 种异常中随机抽取 3 到 5 种，其余为正常站。累计判错三次会进入未命名站，抵达终点时零失误可获得完美评价。

站名取材于成都。07 夜行线、站序设定与时刻为游戏创作，请勿用于出行。

### Last Train

A short pixel-art observation game set on a fictional night train in Chengdu. Memorize the starting carriage. At each of six stops, compare the scene with your original memory. Press **Left** to stay if everything looks normal or **Right** to transfer if something has changed. Three mistakes send you to an unnamed station. Sound is optional and the interface is in Chinese.

### 项目结构与发布

- `index.html` 包含画面、交互和声音。Canvas 2D 逐帧绘制 480 × 232 的场景，Web Audio 合成提示音，无外部资源或网络请求。
- `changes` 定义异常提示，`cabin()` 绘制基准车厢与变化，`begin()` 生成每局线路，`decide()` 判定结果。
- 发布到 GitHub Pages 时，将解压后的文件放在仓库根目录，以 main 分支根目录作为站点来源。无需构建。
- 维护者可在已安装 Node.js、Playwright 和 Edge 的环境下运行 `node test.cjs`，检查通关、失败、重玩与对照流程。
