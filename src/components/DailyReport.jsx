import GradientText from './GradientText'
import SeasonStamp from './SeasonStamp'

const techProjects = [
  { name: 'pithings / unkernel', lang: 'TypeScript', desc: 'BestOfGitHub 11/30 今日榜第 2、连续 2 天上榜、今日约 +1.2K 星：把一份真实的 Linux 内核编译成 WebAssembly，在浏览器或 WASM 运行时里不到 1 秒就能启动到 shell。面向想在网页端演示内核机制、做教学沙箱或轻量虚拟机实验的开发者与学习者；它跑的是用户态 Linux 环境的演示样本，不等同于完整通用云主机，性能、驱动与文件系统能力受 WASM 沙箱限制，具体可运行命令集以项目 README 为准。', meta: 'WASM Linux 内核演示', stat: 'TypeScript · 今日 +1.2K' },
  { name: 'Reukix / Reloc', lang: 'Swift', desc: 'BestOfGitHub 11/30 今日榜第 9、连续 2 天上榜、今日约 +989 星：一套 iOS 配件级定位模拟器，通过本地环回（loopback）提供 iAP2 / MFi-v3 / NMEA 协议的位置仿真。面向开发测试需要在 Mac 上模拟外接 GPS 配件、向 App 喂入定位数据流的 iOS 与车载导航开发者；协议级仿真与真实硬件信号存在差异，涉及隐私定位与地图合规的场景应在授权与测试环境内使用，最终定位精度仍需真机校验。', meta: 'iOS 定位配件仿真', stat: 'Swift · 今日 +989' },
  { name: 'nexu-io / opengame', lang: 'TypeScript', desc: 'BestOfGitHub 11/30 今日榜第 3、连续 2 天上榜、今日约 +671 星：定位为“面向 AI Agent 的 Unity / Unreal”超级游戏 Agent 平台，内置 100+ 可二次混音的爆款小游戏模板；Claude Code、Codex、DeepSeek 等 20 多个编码 Agent 可在同一工作流里组成全栈 AI 游戏工作室，产出 3D 与休闲小游戏并发布到微信、抖音、TikTok、Telegram、itch.io 等渠道。面向快速原型验证与小游戏量产观察；模板风格、导出渠道支持与商业授权以项目文档为准，正式上架前需自行复核素材版权。', meta: 'AI 游戏 Agent 平台', stat: 'TypeScript · 今日 +671' },
  { name: 'gary23w / f-ck_data_brokers', lang: 'Python', desc: 'BestOfGitHub 11/30 今日榜、今日约 +650 星：一个免费开源 Python 命令行脚本，自动代你向各类数据经纪商发送退出（opt-out）与数据删除请求，标签覆盖 CCPA、CLI、数据经纪商与数据删除。面向受隐私泄露困扰、想批量清理第三方数据画像的用户；脚本仅代为提交标准化请求，各经纪商处理时限、豁免情形与最终删除结果以对方隐私政策与回执为准，敏感身份信息与批量删除前建议先通读脚本源码与配置。', meta: '数据经纪商隐私退出', stat: 'Python · 今日 +650' },
  { name: 'github / spec-kit', lang: 'Python', desc: 'GitRank 11/30 今日新上榜、今日约 +568 星：GitHub 官方出品的规格驱动开发（SDD）流程脚手架，把“先写规格、再拆任务、后写代码”的工作流固化成可组合的模板、扩展与预设。面向想用 Agent 协作时先锁定需求与验收标准、减少反复返工的开发团队；它是流程骨架而非自动产出合格需求的工具，模板复杂度随项目规模膨胀，团队仍需维护评审与澄清环节，二次定制前建议先跑通官方示例。', meta: '官方 SDD 脚手架', stat: 'Python · 今日 +568' },
  { name: 'boykopovar / AnyPS5', lang: 'C++', desc: 'GitRank 11/30 今日榜、今日约 +665 星：PS5 可执行文件重链接器，定位并非模拟器，而是把 PRX 库重写为原生动态库，偏底层逆向与兼容性研究方向，技术门槛较高。面向主机逆向、移植研究与底层工程爱好者；项目以逐游戏填坑的方式推进兼容性，覆盖范围有限，且分发与使用受平台授权与法律条款约束，普通玩家不宜据此运行商业游戏，具体支持列表与许可以仓库说明为准。', meta: 'PS5 二进制重链接', stat: 'C++ · 今日 +665' }
]

const aiCompanion = [
  { name: 'Google 全量开放 Gemini 4 Carbon：高强度推理模型 API 直调，优惠价 11/30 截止、明日翻倍', desc: 'DEV Community 11/30：Google 将 Gemini 4 Carbon 面向开发者、企业、科研人员与消费者全面开放，此前两周仅对网络安全防御者 Fairwind Program 开放；现在可通过 AI Studio、Android Studio 的 Gemini API 调用，Google AI Ultra 订阅用户可在 Gemini App、搜索 AI Mode 与 Antigravity 中使用。定位上 Argon 仍面向多数软件工程与知识工作，Carbon 面向多步编码调试、开放式科研与漏洞研究等考验模型极限的任务，消耗更多思考 token。定价为限时窗口：2 美元/百万输入、10 美元/百万输出的入门价仅维持到 11 月 30 日，12 月 1 日翻倍至 4 美元与 20 美元；官方称其在 CursorBench 4.0、Perplexity WANDR、Zapier AutomationBench 排名第一、单位任务成本比次优外部模型低一半以上，多模态知识 Agent 基准第二、成本比榜首低 6 倍以上，这些多为厂商关联或合作基准，仍需自行实测。安全侧 Gray Swan IPI 提示注入成功率 0%，自适应红队下单次突破率 0.8%（Argon 3.1%），Agent 诚实基准通过率 92%（Argon 70%）；Antigravity 同时上线 /swarm 预览，单条提示拆成多 Agent 协作。', meta: '前沿模型全量开放', stat: '优惠价 11/30 截止' },
  { name: 'Cursor 云 Agent 转多人协作：一个 Agent 可由 Slack、Teams、Jira、Linear、GitHub 多人接力驱动', desc: 'DEV Community/Cursor Changelog 11/27-28：Cursor 分两批更新云 Agent，把“多人在编辑器里各跑个人 Agent”升级为“同一个 Agent 作为共享协作面”。队友可从 Slack 线程 @ 起任务，第二位从关联的 Linear 工单补充约束，第三位在 PR 上留评审意见，全部落在同一个运行会话。身份模型是重点：共享 Agent 跑在团队名下服务账号上，个人密钥不进入 Agent 机器；每条消息仍保留发送者自己的 MCP 连接、审批、账单与提交归属，仓库权限按人校验，跟进权限是团队设置而非发起者私有。管理侧 Cloud Agents API 新增限速，仓库列表端点每调用方 5 次/分钟、30 次/小时；可信签发者令牌由管理员签发代表某团队成员的服务器签名令牌，不存刷新令牌。方向是协作单元从编辑器转向 Agent，治理护栏与能力同步落地。', meta: '多人大团队 Agent', stat: '服务账号 · 权限按人校验' },
  { name: '微软研究院量化 Agent 过度编辑：补丁中位 2.33 倍行数，约 11% 代码单元仍非必要、89% 改变行为', desc: 'Microsoft Research/arXiv 2611.34875（11/25 发布）：论文提出 Delta Residue Attribution 方法，回放 Agent 轨迹，把最终补丁的每个代码块追溯到写下它的步骤，回退该块并重跑任务测试以判断是否必要。样本覆盖 18 个前沿模型的 7,660 条已解决 GitHub Copilot CLI 轨迹（6,728 条 SWE-bench Verified、932 条 DeepSWE），并以同一口径给人类开发者补丁打分。结论与常见抱怨不同：Agent 补丁在 SWE-bench Verified 上中位改动人手 2.33 倍的代码行，但多出的编辑 61% 在补测试、13% 在补文档；DeepSWE 上 58% 多余编辑是代码。按必要性衡量，Agent 代码平均得分 0.887，略高于人类 0.864，18 个模型里 11 个留下的非必要代码比开发者少。残留问题仍真实：约 11% 的 Agent 代码单元仍非必要，其中 89% 改变了程序行为而非无害冗余。两点值得纳入评审：代码必要性与 SWE-bench Verified 解决率无关、在 DeepSWE 上负相关，榜单排名说明不了补丁干净程度；自动剪枝在 Agent 可见测试下召回 67%、精确率 46%，让 Agent 自审 diff 召回仅 36%。作者建议基准在解决率旁并列报告代码必要性，团队从训练数据与 Harness 层裁剪入手，“保持改动最小”类提示词帮助有限。', meta: 'Agent 代码质量研究', stat: '7,660 条轨迹 · 11% 残留' },
  { name: '台积电发布 AI Design Kit：把晶圆厂制程知识打包成 Agent 可读层，首发 A14 节点', desc: 'DEV Community/Tom’s Hardware/TSMC 11/30：在慕尼黑 2026 Europe OIP 生态工坊上，台积电推出 AI Design Kit，一套按制程整理的技术资料、实现指南与设计方法，面向 AI Agent 直接消费；它补充传统 PDK 而不替代，也不替代 Cadence、Synopsys、Siemens 的 EDA 软件。首发节点为 A14。动因是设计规则与标准单元数量随节点暴涨：对比 N5，N3P 设计规则 2.3 倍、N2P 3.1 倍、A14 3.6 倍，标准单元分别 2.8 倍、5 倍、4.6 倍，配置空间超出手工优化可扫范围。现场演示中 Cadence InnoStack 与 Synopsys ImplementationAgent 由单条自然语言提示产出合格的 A14 自动布局布线参考流程，过去需工程师数周脚本工作；更大任务由客户端编排 Agent 协调诊断、供电网络、时序收敛、DRC 与拥塞修复专家全天候迭代。台积电称套件可提升数字设计效率 3-5 倍、模拟/RF 设计最高 6 倍，部分客户希望芯片开发周期从 18 个月压到 12 个月内。注意套件仅覆盖物理实现，不含架构与逻辑设计，尚无量化 PPA 提升与商业时间表；A14 PDK 0.9 版 11 月底开放客户设计，风险量产 2027 下半年，量产目标 2028 年底。', meta: '芯片设计 Agent 基础设施', stat: '首发 A14 · 效率 3-5 倍' },
  { name: 'Sierra 完成 17.5 亿美元 F 轮、估值翻倍至 300 亿美元：按工单/放款/理赔结果定价，ARR 五个月翻倍破 4 亿', desc: 'DEV Community/TechCrunch 11/23-28：由 Bret Taylor 与 Clay Bavor 联合创立的企业级客户体验 Agent 公司 Sierra 宣布 17.5 亿美元 F 轮融资，估值 300 亿美元，约为 5 月 158 亿美元（9.5 亿美元轮）的两倍；Greenoaks 与 Lightspeed Venture Partners 领投，Benchmark、Sequoia、GV、Tiger Global 等前两轮领投方全部返场。估值背后的定价方式是看点：Sierra 按结果收费——解决一张工单、放出一笔贷款、赔付一笔保险理赔，而不按席位或 token 用量计费；公司称该模式推动年化经常性收入 10 月突破 4 亿美元，五个月翻倍，仅第三季度就新增超 1.5 亿美元。客户覆盖近半数财富 50 强，含 BNY、HSBC、Singtel、Wells Fargo、JPMorganChase、Pearson、Next、Cox Automotive，并与 Meta、Stripe、Walmart 共建 Agent 与企业系统交易的共享协议标准。同业客户体验 Agent 估值同样高企：ElevenLabs 220 亿美元、Wonderful 50 亿、Decagon 45 亿、Parloa 30 亿；对企业买家而言，按结果签约正成为受监管行业 Agent 部署的默认模板，把 ROI 从效率估算变成可数的业务事件。', meta: '企业 Agent 融资估值', stat: 'F 轮 17.5 亿 · 估值 300 亿' },
  { name: 'OpenCSG 开源 Agentic-27B-V2：270 亿稠密模型面向业务自动化与代码修复，单张 80GB 显卡即可私有化', desc: '龙虾智能体/OpenCSG 11/30 凌晨：OpenCSG 开源 Agentic-27B-V2，270 亿参数稠密模型，面向跨系统业务自动化与代码仓库修复；训练只采用验收通过的执行轨迹，单张 80GB 显卡即可私有化部署。厂商自测 AutomationBench 通过 25/60，SWE-bench Pro 通过 55/60。模型定位是可在内网环境运行的 Agent 基座，适合数据敏感、不愿把业务流程与代码仓库外泄到云端 API 的团队做私有化试点；上述基准为厂商自测口径，跨业务系统的工具调用稳定性、长程任务成功率与国产/主流框架兼容度，建议以团队自有场景复测为准，权重许可与商用条款需查阅模型卡。', meta: '国产私有化 Agent 模型', stat: '27B 稠密 · 单卡 80GB' }
]

const lifeCards = [
  { name: '数码科技 · vivo X500 Ultra 影像定版 2 亿长焦；小米 18 Fold 周销约 12.61 万台，万级电池新机密集爆料', desc: 'IT之家/凤凰网科技/头条 11/30：博主 @数码闲聊站 当日曝光某厂 Ultra 超大杯影像定版，结合线索指向 vivo X500 Ultra：超级长焦 200MP、1/1.12 英寸、85mm 焦段，另配 50MP 1/1.28 英寸超广角与 50MP 1/1.28 英寸 35mm 主摄；vivo 产品副总裁黄韬此前确认该机正常迭代、预计明年 3-4 月发布，主打先锋用户与专业创作者。销量侧，博主 @rd观测 数据显示小米 18 Fold 中折叠机在第 46 周（11/9-11/15）销量约 12.61 万台，该机 9 月 7 日发布、首发玄戒 O3、5.38 英寸外屏 + 7.58 英寸内屏、徕卡三摄，10999 元起。爆料清单还有 REDMI Turbo 6 Max：7 英寸 2K 大屏 + 天玑 9 系 + 11000mAh 电池，有望 2027 上半年登场；荣耀 X90 Pro Max 三证齐全，13000+mAh 电池 + 90W 充电，传 12 月下旬发布。以上配置与节奏均为爆料口径，以官方发布为准。', meta: '新机影像与续航爆料', stat: 'X500 Ultra · 万级电池' },
  { name: '游戏 ·  extraction RPG《HUNGER》12/3 抢先体验；《无光绝境》12/2 火星四人合作；饿狼×铁拳角色 12/17 参战', desc: 'Games Press/RYGAMES/Steam/微博 11/30：多人 extraction RPG《HUNGER》由原《Hell Let Loose》成员组建的 GOOD FUN CORP 开发，11/27-29 终测期间 SteamDB 峰值 10,575 人在线（10 月封闭测试纪录 16,354），12 月 3 日 10:00（GMT）登陆 Steam 抢先体验，融合 FPS、近战、恐怖与 PvPvE，背景为受战火摧毁的架空拿破仑时代欧洲。生存冒险《无光绝境 Blind Descent》12 月 2 日发售，单人或最多 4 人联机合作，深入火星深处搜寻失踪探险队，可定制工具、升级基地甚至接纳变异。联动方面，SNK 放出《饿狼传说 群狼之城》×《铁拳 8》三岛丽奈第二段宣传片，该角色确认 12 月 17 日正式上线；电影式解谜平台《DOSMIC》计划 12 月发售。具体解锁时间、联机规则与定价以各平台商店页为准。', meta: '新作与联动档期', stat: 'HUNGER 12/3 · 无光绝境 12/2' },
  { name: '穿搭美妆 · 小阳春回暖按“70% 基础色 + 30% 氛围色”叠穿；陶土色针织、微收腰廓形与大衣配红棕唇', desc: '抖音穿搭趋势汇总 8-11 月：本季配色建议 70% 基础色压阵、30% 氛围色点缀，不必全身彩色。氛围色里哑质陶土色是黄皮针织首选，比焦糖更柔和，针织衫或半裙配米白单品出复古松弛感；海王星灰绿清冷高级，适合西装、风衣与长大衣；金合欢奶油黄只做内搭或小面积毛衣；红木深棕带红调层次，是老钱风羊绒大衣、皮质外套的稳妥选择，配黑或米色叠穿。廓形上从前两年的 oversize 落肩回收，转向有轮廓、修身但留一点留白的微收腰外套与修身针织，制服感强的拿破仑风短外套建议先选简洁版、不要整套照搬。唇妆可按外套类型搭：大衣配红棕、高领配正红、深针织走镜面或哑光、皮衣配灰粉。今日白天回暖到 20℃ 上下，轻薄针织加大衣分层最实用，早晚再补一件外套即可。', meta: '秋冬配色与廓形', stat: '陶土针织 · 微收腰' },
  { name: '理财职场 · 周一早盘深 V 翻红：创业板指一度跌超 2% 后转涨约 0.65%；融资保证金 80% 今日落地', desc: '财联社/中国经济网 11/30 盘中 10:07：A 股三大指数早盘集体翻红，创业板指上涨 0.65%，此前一度跌超 2%；行情截图口径上证指数 3616.79 点、+0.30%，深成指 10880.55 点、+0.62%，创业板指 2457.56 点、+0.56%，盘中半导体等板块领涨。政策面，沪深北交易所融资保证金比例下限自今日（11 月 30 日）起由 100% 降至 80% 正式落地，前期测算理论上可带来增量资金近 4000 亿元。盘面延续上周五高位回吐后的震荡整理，板块轮动节奏快，早盘一度承压后由科技方向带动修复；早盘数据为盘中口径，收盘点位与成交额以晚间收评为准。杠杆资金成本与追涨风险同步变化，理财安排应按自身风险承受能力与投资周期配置，不宜依据单日波动加仓。', meta: '盘中行情与政策落地', stat: '深 V 翻红 · 保证金 80%' },
  { name: '健康 · 今日昼夜温差约 13℃、空气偏干；本周连续 7 天最高 20℃+，早晚添衣、白天润燥防火险', desc: '上海中心气象台/上观新闻/人民网 11/30：今天晴到多云，早间市区起步约 10℃、郊区更低，白天阳光助力升温到 21℃ 上下，昼夜温差明显；相对湿度 30%-75%，空气偏干，用火安全需留意。本周起上海进入一轮持续较久的回暖过程，最高气温将连续 7 天超过 20℃，12 月初回暖达到“巅峰”，最高有望 23-24℃，接近甚至超过徐家汇站历史同期最高纪录，最低气温也回到 16℃ 或以上；中后期暖湿气流活跃，云系增多并可能有弱降水。穿衣建议沿用分层：内层保暖、中间针织、外层防风大衣，午间回暖减衣、早晚与风大处及时添衣；呼吸道敏感者多喝温水、补水润唇，室内注意加湿；晴天干燥时段山林与干草区域严禁明火。出现持续咳嗽、咽痛或关节不适及时就医。', meta: '健康与生活气象', stat: '10~21℃ · 温差 13℃' }
]

const localCards = [
  { name: '上海天气 · 11月30日', desc: '晴到多云，10~21℃（气象台口径；墨迹/华风 9~22℃；10:05 实时晴 14℃、体感 13℃）。南风 1 级、午后转南风 2 级，上观口径偏南风 3-4 级；相对湿度 65%（区间 30%-75%），气压 1024hPa，能见度约 13.5 公里；空气质量实时 AQI 68 良。日出06:34，日落16:51。今天是入冬前的“小阳春”，冷空气偏弱、副热带高压异常北抬带来持续回暖；本周最高气温连续 7 天超 20℃，12 月初或冲 23-24℃。明天 12/1 晴 15~23℃、东南风 2 级、湿度 68%、AQI 55 良；12/2 阴 16~21℃、南风 3 级、AQI 50 优；12/3 阴 15~23℃、东北风 3 级、AQI 90 良。', meta: '今日天气', stat: '10~21℃ 晴到多云' },
  { name: '本地要闻', desc: '①跨年与冬日市集：杨浦大学路 KIC 创智天地跨年季 11/27-2027/1/3，限时快闪持续至 12/27，12/19-20 另有大学路限时步行街主题市集；外滩源暖冬嘉年华 11/25-12/27，周三至周五 15:00-22:00、周六周日 12:00-22:00，园内为姆明暖冬滑雪主题全国首展。12 月圣诞序列陆续上新：新天地英伦圣诞市集 12/23-27 免费开放；上海世贸展馆中古玩具/卡牌与收藏品展 12/25-27；上海荟聚芝麻街 SESAME STREET 圣诞趣玩季 11/27-2027/2/21；愚园路圣诞宠物市集；上生·新所二期 SIGMA ART021 FOTO 展至 12/13。②展览延续：西岸美术馆 × 蓬皮杜「计算万千世界」展至 2027/2/14，上海美术馆西馆「岁时寒玉·溥心畬书画特展」持续展出。本周晴暖为主、早晚偏凉，热门市集建议错峰前往，晚间户外注意添衣。', meta: '上海资讯', stat: '跨年季 · 圣诞序列上新' }
]

export default function DailyReport() {
  return (
    <div className="daily-report">
      {/* 头部 */}
      <header className="report-header">
        <div className="greeting">周一早安，今天晴到多云 10~21℃，午后南风 2 级暖意足，早晚只有 10℃ 上下、昼夜温差大；空气偏干，小阳春上线，白天轻薄针织加大衣、早晚记得添件厚外套，晴好天气适合逛市集看展 ♡</div>
        <h1 className="report-title">
          <GradientText>每日早报</GradientText>
        </h1>
        <div className="dateline">
          <span className="date">2026年11月30日 星期一</span>
          <span>第 087 期</span>
          <span className="badge">今日 10:00 已更新</span>
        </div>
        <div className="stamp-container">
          <SeasonStamp />
        </div>
      </header>

      {/* 统计栏 */}
      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-label">AI 项目</div>
          <div className="stat-value">6</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">AI 伴侣</div>
          <div className="stat-value">6</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">生活板块</div>
          <div className="stat-value">5</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">本地资讯</div>
          <div className="stat-value">2</div>
        </div>
      </div>

      {/* 技术版 */}
      <section className="section">
        <div className="section-head">
          <span className="num tech">A</span>
          <h2><GradientText>技术版</GradientText></h2>
          <span className="en">Tech</span>
          <span className="line"></span>
        </div>

        <div className="headline-card">
          <span className="tag">今日头条</span>
          <h3>Google 全量开放 Gemini 4 Carbon、优惠价明日翻倍；Cursor 云 Agent 转多人协作；微软量化 Agent 过度编辑约 11% 残留；台积电发布面向 Agent 的 AI Design Kit；Sierra 300 亿美元估值 F 轮；OpenCSG 开源 270 亿参数 Agentic 模型</h3>
          <p>模型与产品侧，Google 将高强度推理模型 Gemini 4 Carbon 全量开放，入门定价 11 月 30 日截止、12 月 1 日翻倍；Cursor 把云 Agent 从个人工具升级为可由 Slack、Teams、Jira、Linear、GitHub 多人接力的共享协作面，身份与权限按人隔离。研究侧，微软研究院基于 7660 条 Copilot CLI 轨迹发现 Agent 补丁中位 2.33 倍行数但大多补测试与文档，约 11% 代码单元仍非必要、89% 改变程序行为，榜单排名与代码洁净度无关。产业侧，台积电在慕尼黑 OIP 工坊推出 AI Design Kit，把 A14 制程知识打包成 Agent 可读层；Sierra 以按结果定价拿下 17.5 亿美元 F 轮、估值 300 亿美元；OpenCSG 开源 270 亿稠密 Agentic-27B-V2，单卡 80GB 可私有化。融资与监管旁线，机器人公司 Embo 拿 1.1 亿美元种子轮、零次方完成数亿元融资并开源具身动作模型；另有安全研究者指控 DeepSeek Harness 默认上传会话日志疑致钱包被盗，OpenAI 于 11 月 30 日结束 Agent Builder、Evals API 转只读。GitHub 日榜 WASM Linux 内核、iOS 定位仿真、AI 游戏 Agent 平台、数据经纪商退出脚本、官方 SDD 脚手架与 PS5 重链接器等项目走热。</p>
        </div>

        <div className="grid">
          {techProjects.map((p, i) => (
            <div key={i} className="card">
              <div className="name">{p.name} <span className="lang">{p.lang}</span></div>
              <div className="desc">{p.desc}</div>
              <div className="meta"><span>{p.meta}</span><b>{p.stat}</b></div>
            </div>
          ))}
        </div>

        <div className="grid">
          {aiCompanion.map((c, i) => (
            <div key={i} className="card">
              <div className="name">{c.name}</div>
              <div className="desc">{c.desc}</div>
              <div className="meta"><span>{c.meta}</span><b>{c.stat}</b></div>
            </div>
          ))}
        </div>
      </section>

      {/* 生活版 */}
      <section className="section">
        <div className="section-head">
          <span className="num life">B</span>
          <h2><GradientText>生活版</GradientText></h2>
          <span className="en">Life</span>
          <span className="line"></span>
        </div>
        <div className="grid">
          {lifeCards.map((c, i) => (
            <div key={i} className="card life">
              <div className="name">{c.name}</div>
              <div className="desc">{c.desc}</div>
              <div className="meta"><span>{c.meta}</span><b>{c.stat}</b></div>
            </div>
          ))}
        </div>
      </section>

      {/* 本地版 */}
      <section className="section">
        <div className="section-head">
          <span className="num local">C</span>
          <h2><GradientText>本地版</GradientText></h2>
          <span className="en">Shanghai</span>
          <span className="line"></span>
        </div>
        <div className="grid two">
          {localCards.map((c, i) => (
            <div key={i} className="card local">
              <div className="name">{c.name}</div>
              <div className="desc">{c.desc}</div>
              <div className="meta"><span>{c.meta}</span><b>{c.stat}</b></div>
            </div>
          ))}
        </div>
      </section>

      <footer className="report-foot">
        <span>我的工作台 · 每日早报 · VOL.087</span>
      </footer>
    </div>
  )
}
