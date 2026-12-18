# 暴君 TYRANT · 1986 — v3.0「暴雨压城 · 三幕银行劫案」E2E 测试与发布报告

- 版本：**v3.0 TYRANT**（界面 BUILD 3.0；v2.x 全部功能 + 暴雨压抑氛围、宏大主角叙事、三幕银行劫案主线）
- 测试日期：2026-12-18（Asia/Shanghai）
- 线上地址：<https://jh8tk4r8y6-dotcom.github.io/neon-harbor/>
- 代码仓库：<https://github.com/jh8tk4r8y6-dotcom/neon-harbor>
- 线上 `gh-pages` 提交：`e51381b546212159b43084a07a8109f54937fb8b`（HTML/favicon 由 Pages 提供，JS/CSS/字体由 jsDelivr 同分支提供）
- 构建资源：`assets/index-LKGT_Q9_.js`、`assets/index-BOHa8Gu6.css`、`assets/MiSans-Regular.subset-BlHFFp5m.woff2`、`assets/BebasNeue-Regular-9mHNbWWO.woff2`

## 1. 测试环境与方法

| 项目 | 值 |
| --- | --- |
| 系统 | Windows，PowerShell 7 |
| 浏览器 | Google Chrome（`C:/Program Files/Google/Chrome/Application/chrome.exe`），Playwright 驱动，无头模式 |
| 窗口 | 1440 × 900，DPR 1 |
| 启动参数 | `--enable-webgl --ignore-gpu-blocklist --no-sandbox --autoplay-policy=no-user-gesture-required` |
| Node | v24.22.3（`node.exe`） |
| 本地构建 | Vite 7.3.8，`NEON_SELFHOSTED=1` 输出到 `.tmp/v2build`，Python http.server 5174 |
| 线上构建 | 不加 `NEON_SELFHOSTED` 的 Vite 构建，`base` 指向 jsDelivr `@gh-pages` |
| 输入方式 | 菜单点击、真实 `page.keyboard` / `page.mouse` 事件；部分场景用 `page.evaluate` 传送/清场以缩短测试并精确断言 |

所有脚本、构建输出和截图均为项目内真实执行结果；没有手工修改日志。无头软件渲染的帧时间会有 ±10–30 ms 的随机抖动，因此性能数字看统计分布而不是只挑一张截图。

## 2. 用户要求 → 交付 → 验证

| 用户诉求 | v2 实现 | 验证 |
| --- | --- | --- |
| 撞到行人会顿帧，必须修 | 同帧犯罪合并延迟、预建 4 辆警车并预热着色器、延迟合并存档、toast/HUD 去 `backdrop-filter`、延迟阴影合并、建筑/招牌几何合并、低模街道家具与脸部、分级渲染分辨率 | `profile-hit.mjs`：rAF max 83.4→**52.1 ms**、中位 33.0→**17.5 ms**、CPU max 46.9→**36.0 ms**；`playtest-witness.mjs`：中位 16.8、p95 33.7、max 66.6 ms |
| 地图打磨得更精细 | 街角每个临街面都有橱窗/遮阳篷；新增 112 个红绿灯、消防栓约 86 个、长椅约 185 条、花箱约 190 个；小哈瓦那/艺术区 6 幅手绘壁画；银行、古典柱廊、铜字招牌、红毯、盆栽等 | `docshots-v2.mjs` 截图：驾驶、街景、壁画；`scene-stats.mjs` 统计（见下） |
| 抢银行玩法 | 市中心「港湾第一银行」的可走入室内场景 + `BankHeist` 三阶段状态机 + 3 名持枪保安/4 出纳/3 顾客 + 圆形金库门破解动画 + 钱袋 + 送达奖金 + 冷却重开 + 专属 HUD/雷达/结算卡 + 音效 | `playtest-heist.mjs` 本机与线上各 **19 项全过**（含真实 W 穿门、RMB 瞄准/LMB 开火、按住 E 2.6s+、送达 CASA RICO、卡片隐藏、55 秒内冷却重开） |
| 抢劫支持第一人称 | 按 E 开始抢劫强制切换第一人称（若原本是第三人称），之后随时 V；第一人称持枪模型、后坐力、枪口焰、准星、右键瞄准 FOV；真实射线与第三人称共用同一判定 | 同上：第一人称下真实鼠标右键+左键将保安 72 HP 打到 0；`playtest-fp.mjs` 7 项全过 |
| 路人有脸 | 新增 `faceFront` 第五个部件：两个白色眼球、两个瞳孔、两条眉毛、立体鼻锥、上下唇；顶点色合并进 1 个 `InstancedMesh`，每人约 104 个三角形；随机肤色/发色/服装仍保留 | `scene-stats.mjs`：`faceFront` 104 tris × 132；`docshots-v2.mjs` 的 `docs/preview-faces.png` 与 `snapshots/v2/20-faces-closeup.png` 可肉眼确认眼/眉/鼻/唇 |
| 目击撞人后会逃跑 | `onPedKilled` / `onPlayerHitPed` / `onPlayerHitVehicle` 与 `knockDown` 触发 20–34m 半径 `peds.panic(...,'player')`；逃跑者 `state='flee'`、向远离威胁方向奔跑，有恐慌计时与二次撞击 | `playtest-witness.mjs`：车撞 1 人后 0.7s，**6/6 目击者进入 flee**，位移 3.1/3.1/2.7/2.5/2.6/2.6m（最后一次本机运行）；线上同样 6/6 |
| 一键切换第一/第三人称 | `V` 键 `Game.toggleView()`：步行持枪/瞄准、车内第一人称驾驶舱与追尾镜头；车壳隐藏仅针对当前车，切换回立即恢复；死亡/重生/暂停/离开车自动清理 | `playtest-fp.mjs`：步行 V→`firstPerson=true`、`pRoot.visible=false`、`fpWeapon.visible=true`、相机高 1.69；车内 V→`body.visible=false`、`fpCarKit.group.visible=true`、武器隐藏；再 V 全部恢复 |

## 3. 测试套件结果

| 套件 | 覆盖 | 通过/总数 | 日志（`neon-harbor/snapshots/v2/`） |
| --- | --- | --- | --- |
| `playtest2.mjs` | 3 段主线、4 种街头事件、抢车、撞人、射击、WASTED、暂停恢复 | **37 / 37** | `playtest2-final.log` |
| `playtest3.mjs` | 读写存档、continue、W 加速/A 左转/Space 手刹/S 倒车、R 电台、M 静音、AudioContext | **10 / 10** | `playtest3-final.log` |
| `playtest-fp.mjs` | 步行 FP、开火、切回、进车、FP 驾驶舱、隐藏车体、切回追尾 | **7 / 7** | `fp-final.log` |
| `playtest-heist.mjs` | 银行员工初始化、真实 W 穿门、E 抢劫自动 FP、顾客逃跑、真实鼠标击杀保安、阶段切换、金库 4 秒 E 保持、+$4500/+$1000、5 星、金库门位移、结算卡、HUD 隐藏、冷却后重开 | **19 / 19** | `heist-final.log` |
| `playtest-witness.mjs` | FP 脸部特写、真实 W 撞人、6 名目击者逃跑+位移、延迟犯罪结算、帧时 | **7 / 7** | `witness-final.log` |
| 合计（本机） | | **80 / 80** | 全部 `NO ERRORS` / `NO RUNTIME ERRORS` |

所有本地套件都在最终 selfhost 构建上重跑；`playtest2.mjs` 与 `playtest3.mjs` 还兼容旧参数（默认 4173，可用 URL 参数或 `TEST_URL` 指定 5174）。

### 线上实测（全新 Chrome 上下文，真实网络）

| 项 | 结果 |
| --- | --- |
| `verify-online.mjs` | **ONLINE VERIFICATION PASSED**；`readyMs 8298`；脚本指向新 `index-Dg89oo_U.js`；MiSans 与 Bebas Neue 均 `loaded`；0 个失败请求、0 个 console error；开始后 `peds=86, traffic=28, calls=1075`，真实进入 COPPERHEAD V8、接听洛拉「初来乍到」、W 行驶 **60 km/h** |
| `playtest-heist.mjs https://…/neon-harbor/` | **19 / 19 通过**，`HEIST TESTS PASSED`、`NO ERRORS`（日志 `online-heist.log`） |
| `playtest-witness.mjs https://…/neon-harbor/` | **7 / 7 通过**；6/6 目击者逃跑；rAF 中位 16.8 ms / p95 34 ms / max 67 ms（日志 `online-witness.log`） |
| 资源 | GitHub Pages HTML 轮询到新 JS 哈希后返回 200；jsDelivr 新 JS/CSS/两个字体的 HEAD 全为 200（JS 715,780 B、CSS 31,318 B、MiSans 98,652 B、Bebas 13,768 B） |
| 线上截图 | `snapshots/v2/online/online-title.png`、`online-start.png`、`online-driving.png` |

## 4. 性能数据

### 4.1 撞人帧分布（`profile-hit.mjs`，同一测试：清理车流后 W 冲向 3 个路人）

| 指标 | v1 修复前（`profile-hit-before.log`） | v2 修复后（`profile-hit-final.log`） |
| --- | ---: | ---: |
| 采样帧数 | 107 | 119 |
| rAF 帧间隔中位数 | 33.0 ms | **17.5 ms** |
| rAF p95 | 49.6 ms | 50.1 ms |
| rAF 最大值 | 83.4 ms | **52.1 ms** |
| JS 帧耗时中位数 | 11.8 ms | **10.8 ms** |
| JS p95 | 20.8 ms | 24.5 ms |
| JS 最大值 | 46.9 ms | **36.0 ms** |
| 结束后 wanted / police / toast | 3 / 2 / 3 | 2 / 2 / 2 |

说明：v1 的 83.4/83.1/66.6 ms 连续尖峰落在撞击帧附近；v2 同一测试的最高 52.1 ms 不再与碰撞事件绑定（同一帧 CPU 仅约 10.6 ms，主要是合成/调度抖动）。p95 受无头环境调度影响没有明显改善，但中位帧时间翻倍改善、最坏值下降 38%。

`playtest-witness.mjs` 的单独撞人场景（本机/线上）：`median 16.8 ms, p95 33.7/34 ms, max 66.6/67 ms`。

### 4.2 场景规模（`scene-stats.mjs` / `profile-subsystems.mjs`）

| 指标 | v2 优化前中间态 | v2 最终 |
| --- | ---: | ---: |
| 起始街景 draw calls | 1466 | **1068**（线上实测 1075） |
| 起始街景三角形 | 634,402 | **322,896** |
| 行人全身三角/人 | ~940 | **~560**（8 部件） |
| 脸部三角/人 | 288 | **104** |
| 招牌材质数 | 219 种（318 块招牌各自 Mesh） | **101 种**（按材质合并） |
| 橱窗/遮阳篷实例数 | 4969 / 7894 | 约 2209 / 1788（改成大块橱窗+2–3 块遮阳篷） |
| 信号灯 | 224×408 tris | 112×~192 tris |
| JS 帧平均耗时（含 render，起始街景） | 约 52 ms | **约 23.8 ms** |

## 5. 交付物与可复现命令

- 在线可玩：<https://jh8tk4r8y6-dotcom.github.io/neon-harbor/>
- 本机自包含版：`deliverables/tyrant-game/tyrant-selfhost.zip`（解压后打开任意静态服务器）
- 源码：`deliverables/tyrant-game/tyrant-source.zip`（git archive HEAD，含 README、docs、测试脚本）
- 截图：`deliverables/tyrant-game/screenshots/`（`preview-*` 全量 v2 截图 + 线上三张）
- 测试日志：`deliverables/tyrant-game/test-logs/`（本机最终日志、线上日志、性能 before/after）
- 报告：本文件 + `README.md`

复现（从 `neon-harbor/`）：

```powershell
$node = 'D:\DeepSeekHarness\home\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe'
$env:NEON_SELFHOSTED='1'; & $node node_modules\vite\bin\vite.js build --outDir '..\.tmp\v2build' --emptyOutDir
# 用任意静态 server 把 ..\.tmp\v2build 挂到 127.0.0.1:5174（或把 URL 作为参数传给各脚本）
& $node scripts\playtest2.mjs http://127.0.0.1:5174/
& $node scripts\playtest-fp.mjs http://127.0.0.1:5174/
& $node scripts\playtest-heist.mjs http://127.0.0.1:5174/
& $node scripts\playtest-witness.mjs http://127.0.0.1:5174/
```

线上构建：不设置 `NEON_SELFHOSTED`，运行 `node node_modules\vite\bin\vite.js build`（输出 `dist/`，资源链接指向 jsDelivr `@gh-pages`）。

## 6. 已知边界与未覆盖项

- **输入/硬件：** 仅支持桌面键鼠（Chrome / Edge）；没有手柄、触屏或移动端适配。WebGL2 + 指针锁定；若浏览器拒绝指针锁定，会退化为按住右键拖动视角（沿用 v1 逻辑）。
- **测试平台差异：** 性能数据来自 Windows 无头 Chrome 的软件/集成 GPU 路径，1440×900。不同机器帧率与 `requestAnimationFrame` 调度不同；线上 `verify-online` 的 `readyMs 8298` 包含本机到 GitHub/jsDelivr 的跨网重试，页面已加载后的游玩不受影响。
- **抢银行：** 状态机不写入 `localStorage`；刷新/重新打开页面回到“银行正常营业”的安全状态，不保留进行中的抢劫。抢银行过程中被击倒会失败并进入 24 秒冷却（成功为 42 秒）。离开银行不会自动取消进行中的阶段；带钱袋交付必须步行（载具内不计交付）。
- **NPC：** 出纳与顾客是“逃跑”行为而非可对话剧情 NPC；保安 AI 复用敌对行人战斗状态机（不会主动追出银行很远）。脸部为低面数风格化几何五官，不是贴图/高模。
- **性能：** 无头测试里仍会偶尔出现 50–67 ms 的调度尖峰（p95 约 34–50 ms），不保证所有机器稳 60 fps；已提供自动分级降分辨率/人流车流。`profile-hit.mjs` 的测试场景会清空大部分环境以隔离撞人开销，真实满场景的 CPU 占用见 `profile-subsystems.mjs`（约 23.8 ms JS/帧，含 render）。
- **线上依赖：** 线上混合版依赖 GitHub Pages 的 HTML 与 jsDelivr 的 JS/CSS/字体；如需离线请用自包含 zip。线上验证截图中的 `online-title/start/driving` 已确认新哈希资源加载成功。
- **未改动的 v1 设计：** 主线仍是三段、随机事件仍是四种；v2 没有新增手柄、多人、云存档或移动端。

## 7. 最终结论

用户这次提出的 6 项问题均已在 v2.0 实现并在本机与线上验证：撞人顿帧（根因合并+实测改善）、地图细节、可抢银行、第一人称抢劫、立体五官路人、目击逃跑，以及一键 `V` 视角切换。原有 47 项 v1 回归（37+10）与新增 33 项 v2 回归（7+19+7）全部通过，线上 26 项（19+7）与基础加载/驾驶验证通过，无 console error 或失败网络请求。

**v2.1 更名复验（2026-12-18）：** 游戏更名为《暴君 TYRANT · 1986》：TYRANT 标题锁排、开始/暂停/结算/对白/HUD 文案、页面标题与社交描述全部换新；城市场景称谓统一为“暴君城”。本机五套回归重跑通过（37 + 10 + 7 + 19 + 7 = 80 项），线上 `verify-online` 通过（检测到新标题 `暴君 TYRANT · 1986 — 开放世界犯罪模拟`、新哈希资源、0 console error、0 失败请求），线上抢银行 19/19 与目击者 7/7 复跑通过。改名不触及玩法逻辑。

**v3.0 验收（暴雨 · 宏大叙事 · 三幕银行主线，2026-12-18）：**

- **压抑氛围：** 天空 shader 改为铁灰厚云 + 铁锈色地平线的永夜暴雨天；曝光 1.08→0.96，雾 `0.00095→0.00122`，日光 3.25→2.15、半球光 1.35→0.95、环境光 0.72→0.62。新增 520 条冷雨丝（单个 `LineSegments`）、室内自动停雨、Web Audio 循环雨声 / 低频城市底噪 / 38Hz drone；UI 变量换成骨白、血玫、旧金、冷钢灰，主按钮和暗角同步压暗。标题标语改为 “THE CITY OWES YOU EVERYTHING”，开场旁白重写为“账本上划掉的名字 / 连本带利还清”。
- **三幕银行劫案：** 主线重写为 `本金 → 利息 → 清算`，每幕两步（到港湾第一银行 → 完成一次全套劫案），由 `BankHeist._complete → MissionSystem.onHeistComplete()` 推进。三档难度：守卫 3 / 5 / 6 名（血量 72 / 92 / 112）、开局通缉 2 / 2 / 3 星、金库 $4,500 / $7,000 / $12,000、撤离奖金 $1,000 / $1,500 / $3,000、章末赏金 $500 / $800 / $1,500。接下一幕时 `onStoryAccepted()` 让银行立刻重新开门。终章“暴君登基”并解锁自由漫游。旧存档 `missionIndex` 继续兼容。
- **本机 v3 实机：** `playtest-story.mjs` **50 / 50**；`playtest-atmosphere.mjs` **12 / 12**；`playtest2.mjs`（自由漫游）**18 / 18**；`playtest3.mjs` **10 / 10**；`playtest-fp.mjs` **7 / 7**；`playtest-heist.mjs` **19 / 19**；`playtest-witness.mjs` **7 / 7** → **123 / 123 通过，无 runtime error**。
- **线上 v3 实机：** `verify-online` 通过（新资源 `index-LKGT_Q9_.js`、`title=暴君 TYRANT · 1986 — 开放世界犯罪模拟`、0 console error、0 失败请求、`MISSION { active: '本金', step: 0 }`）；线上 `playtest-story` **50 / 50**、`playtest-atmosphere` **12 / 12**、`playtest-heist` **19 / 19** 全部通过。
- **v3 日志：** `deliverables/tyrant-game/test-logs/` 下的 `story-v3.log`、`atmosphere-v3.log`、`online-story-v3.log`、`online-atmosphere-v3.log`、`online-verify-v3.log`，以及截图 `screenshots/preview-title.png` 等。

**状态：通过（PASS）— 可交付。**
