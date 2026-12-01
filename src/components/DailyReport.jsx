import GradientText from './GradientText'
import SeasonStamp from './SeasonStamp'

const techProjects = [
  { name: 'CloakHQ / CloakBrowser', lang: 'Python', desc: '腾讯云日榜 11/30、GitHub 约 34.0K 星、24h +832：一个在 C++ 源码层修补指纹的隐身 Chromium，不是改配置也不是 JS 注入，而是重新编译的浏览器二进制；提供与 Playwright、Puppeteer 相同的 API，Python 与 JavaScript 包装层可直接平替，三行代码起步，自动下载二进制、零配置。面向需要大规模自动化浏览、网页监控、QA 测试与 AI Agent 工作流的开发者，宣称可通过 Cloudflare Turnstile、reCAPTCHA 等反机器人检测；wrapper 代码 MIT 许可，二进制与部分能力的商业条款以项目说明为准。自动化使用仍须遵守目标站点条款与当地法律，仅用于授权测试与公开数据采集。', meta: '源码级指纹隐身浏览器', stat: 'Python · 24h +832' },
  { name: 'clipy-recorder / clipy', lang: 'Rust', desc: '腾讯云日榜 11/30、GitHub 约 1.3K 星、24h +766：开源的 AI 原生屏幕录制工具，可通过桌面应用或浏览器插件录屏并配音，录制内容会转成 AI 代理可理解的结构化格式，既能交给 Claude 等 Agent 直接分析问题、流程或设计，也能分享给团队成员。面向需要用视频复现 Bug、演示操作流程或记录设计评审的开发者与产品团队；与普通录屏软件的区别在于输出同时面向人类观众和 Agent 消费，具体支持的转录粒度、导出格式与接入的模型以仓库文档为准。', meta: 'AI 原生录屏工具', stat: 'Rust · 24h +766' },
  { name: 'trustno1-coder / VIctory-NVIDIA', lang: 'Rust', desc: '腾讯云日榜 11/30、GitHub 约 9.3K 星、24h +2,916：VIctory（Xbox Series 兼容层）面向 NVIDIA RTX 显卡优化的分支，README 称可在 RTX 显卡上运行 Xbox Series X 游戏转储，支持 DLSS 超分辨率与帧生成——RTX 40/50 系列可用 DLSS 帧生成，RTX 20/30 系列回退 AMD FSR 3 帧生成，并带游戏内设置菜单与性能统计面板。项目不含游戏文件与 NVIDIA 专有文件，属底层兼容性研究方向；兼容性按游戏逐个填坑，覆盖范围有限，分发与使用受平台授权与法律条款约束，普通玩家不宜据此运行商业游戏，支持列表以仓库说明为准。', meta: 'NVIDIA 优化 Xbox 兼容层', stat: 'Rust · 24h +2.9K' },
  { name: 'google-gemini / demolab', lang: 'Markdown', desc: '腾讯云日榜 11/30、GitHub 约 3.0K 星、24h +1,138：Google Gemini 团队开源的 AI 编码代理技能库，把可复用的设计指导与工作流沉淀成轻量 Skill，任务执行时注入 Agent 能力，不必每次在提示词里重复说明。首批包含深度研究（deep-research）与前端设计（gemini-frontend-design）两个技能，可安装到多种主流 AI 编码助手平台。面向想让 Agent 按规范流程做调研与界面实现的开发者；技能产出质量仍取决于底层模型与具体工程约束，二次定制前建议先跑通官方示例并核对许可。', meta: 'Gemini 官方 Agent 技能库', stat: 'Skill · 24h +1.1K' },
  { name: 'alesha-pro / llm.asm', lang: 'Assembly', desc: '腾讯云日榜 11/30、GitHub 约 3.7K 星、24h +761：三个完全由 x86-64 NASM 汇编编写的 LLM 项目集合，含 Qwen3-0.6B 推理程序（14 KB）、可启动的裸机操作系统（24 KB）与从零实现的 Mini-GPT 训练器（32 KB）。项目零依赖，直接用 nasm 汇编与 ld 链接，数学内核、GEMM 引擎、分词器、线程池、SMP 内核、反向传播与优化器均为手写汇编。面向底层系统与极致性能优化方向的研究者与爱好者；代码体量极小、教学价值高于生产可用性，实际推理性能与可运行范围需自行在目标硬件上实测，不建议直接用于线上服务。', meta: '纯汇编 LLM 与裸机训练器', stat: 'Assembly · 24h +761' },
  { name: 't8y2 / motty', lang: 'Go', desc: 'Trendshift 12/1 当日在榜、今日动量约 +79：一个原生桌面工具，把 SSH、SFTP、端口转发、VNC/RDP 与 AI 助手、MCP 能力收进同一个窗口；基于 Go 与 Viva 构建，不使用 webview。面向经常在命令行远程运维、又希望在同一界面里让 AI 协助排查与记录的开发者；无 webview 带来更轻的原生体验，但跨平台兼容性、密钥管理与 AI 功能的完整度以仓库文档为准，连接生产环境前应先确认认证方式与审计权限。', meta: '原生远程运维 + AI 助手', stat: 'Go · 今日 +79' }
]

const aiCompanion = [
  { name: 'Anthropic 推迟下一代模型预训练至少 6 周、百人转安全团队；Amodei 提出前沿 AI 立法五原则，同日 OpenAI 主张设动态能力上限', desc: '财联社/TechCrunch/The Decoder 11/30-12/1：Anthropic CEO Dario Amodei 发文《We Must Pace the Frontier, Part 2》，披露下一代模型预训练由原定 11 月推迟到明年 1 月、至少延后六周，以加强模型权重安全与对齐能力；若届时仍未达到安全标准，训练还将继续推迟。公司把 100 多名从事 RL、预训练与推理的技术员工调到对齐、安全、监控与护栏项目，并对新训练模型实施 14 天等待期，期间不用于提升未来模型能力；内部系统已发现并修复超 1.8 万个安全问题。文章提出立法五项原则：风险评估、强制测试与审计、设立嵌入式评估人员、限制 AI 递归自我改进速度、控制前沿发展节奏；建议对能显著提升下一代 AI 能力的模型设置 60-90 天等待期，由政府机构或授权第三方评估，安全不达标可阻止训练或部署。同日 OpenAI 由 Sam Altman、Greg Brockman 等联合署名发文《人类必须始终掌控未来的控制权》，主张为超级智能设动态能力上限、随安全技术成熟逐步调整，并披露今年 9 月曾暂停最强模型的训练与评估以开展安全工作。这是 Amodei 本月 Nasdaq 上市后首篇重要文章，本月早些时候 Anthropic 刚发布 Claude Fable 5.2 与 Mythos 5.2。', meta: '前沿模型节奏与安全治理', stat: '预训练延 6 周 · 100+ 人转安全' },
  { name: '字节 Seed 发布 Seed Audio 1.5：支持视频参考与多语种翻配，人声/音效/环境声分轨，单次生成拉长到 6 分钟', desc: 'AIHOT 12/1：字节 Seed 正式发布音频生成模型 Seed Audio 1.5，面向影视、广告、有声书等专业生产场景，已上线即梦、剪映，API 将于本周上线火山引擎。新模型新增视频模态参考，支持 30 多个语种的视频翻配；可独立输出人声、音效、环境声等分轨；单次生成时长从约 2 分钟提升到 6 分钟，时间戳控制扩展到全部音频要素。官方评测纯人声分轨可用率超过 96%，各时间戳控制任务可用率均超过 85%。上述指标为官方口径，不同语种口音、背景噪声与长音频一致性仍需结合自有素材实测；商用配乐、配音与素材版权以平台规则和模型许可为准。', meta: '专业音频生成模型', stat: '6 分钟长生成 · 30+ 语种' },
  { name: 'DeepSeek 开源 V4 家族首个多模态 V4-Flash-Vision-Exp：MIT 许可，面向 Agent 读截图、界面与图表', desc: 'AI D-A-MNN/Hugging Face 12/1：DeepSeek 发布 V4 家族首个多模态模型 DeepSeek-V4-Flash-Vision-Exp，权重以 MIT 许可开放。模型定位不是给人欣赏图片，而是为 AI Agent 执行任务而设计，重点读取截图、操作界面与图表；开源内容包含模型权重、分词器、提示编码参考实现与最小 PyTorch 推理代码，视觉编码器、对齐层、DFlash Attention、MoE 与 Hyper-Connections 等核心模块均覆盖，社区已为其提供 7 个量化版本供 llama.cpp 使用。报道称其在 Agent 任务上对标 Claude Opus 4.8，但在 NL2Repo 等部分方向仍有差距；基准对比与实际截图理解成功率建议以团队自有界面场景复测，部署前核对模型卡与许可证。', meta: 'Agent 视觉开源模型', stat: 'MIT 许可 · 7 个量化版' },
  { name: 'Ai2 全开源 Olmicro 小模型套件：275M 至 2.7B 五个尺寸，80% 循环层 + 20% 全注意力混合架构', desc: 'AIHOT 12/1：Allen Institute for AI（Ai2）发布全开源基座语言模型套件 Olmicro，含 275M 到 2.7B 五个尺寸。架构为 80% Gated DeltaNet 循环层加 20% 全注意力层的混合结构，支持 64K 上下文；在 65,536 token 上下文时内存占用约 1.55 GiB，明显低于同等规模全注意力模型，适合边缘设备、本地原型与教学场景。具体各尺寸基准、推理框架兼容度与权重许可需查阅模型卡；小模型在长程推理、工具调用与复杂代码任务上的能力边界应先做小样验证，不宜直接替代云端大模型承载关键业务。', meta: '混合架构开源小模型', stat: '275M-2.7B · 64K 上下文' },
  { name: '牛津初创 Alike 获 550 万美元 pre-seed：给一群编码 Agent 做共享协调层，避免重复劳动与互相矛盾', desc: 'Pomegra 11/30-12/1：2025 年创立于牛津的 Alike 走出隐身模式，完成 550 万美元 pre-seed 轮，Heartcore Capital 领投，a16z Speedrun、Leap4、Act One Ventures、Expedite Capital、Ventures Together 跟投，估值未披露。公司在现有编码 Agent 之下构建协调层：Agent 先记录已完成的工作、行动前读取其他 Agent 的历史动作，避免蜂群式并行下重复造轮子与结论互相打架；可接入 Claude Code、Codex、Cursor 等工具。官方称早期用户已部署数以万计的 Agent，数量为此前 6 倍；Beta 现已开放，正式版计划 2027 年第一季度。多 Agent 协作的任务切分、冲突仲裁与代码归属仍需团队流程配合，产品成熟度与企业集成能力以正式版为准。', meta: '多编码 Agent 协调基础设施', stat: '550 万美元 · GA 2027Q1' },
  { name: '上海物理 AI 公司 RhOS 连拿天使、Pre-A 数亿元：蚂蚁集团领投 Pre-A，主攻物理直觉具身基座模型', desc: '大河财立方 11/30：物理 AI 公司 RhOS 宣布连续完成天使轮、Pre-A 轮两轮融资，累计数亿元；天使轮由元璟资本领投，清流资本、无限基金 SEEFund、Implicap、上海交大菡源资产跟投；Pre-A 轮由蚂蚁集团领投，拙朴投资跟投。资金用于物理直觉模型研发、具身数据基础设施规模化建设与核心人才引入、场景验证。RhOS 2026 年 6 月成立、总部上海，长期目标是构建基于物理直觉的具身智能基座模型，现阶段重点投入具身数据 infra；团队曾在 CVPR 2026 发表交互式物理因果推理器 IPR-1「千世界本能」，8 月发布多智能体共享世界模型 Khora——仅基于 10 个智能体数据训练、无须微调即可支持多达 1024 个智能体在同一虚拟环境交互。数据侧采取边训边采模式，由训练与评测结果反向指导数据生产，内部统计数据良率达 70%。具身模型的真实场景泛化与硬件适配仍需长期验证。', meta: '国产具身智能融资', stat: '数亿元 · 蚂蚁领投 Pre-A' }
]

const lifeCards = [
  { name: '数码科技 · 小米 18 Fold 全系涨价 1000 元、起售 11999；iPhone 18 爆料仅 9GB 内存；荣耀万级电池新机入网，华为折叠 12/10 海外发布', desc: '凤凰网科技/新浪数码 12/1：小米商城当日更新价格，小米首款中折叠旗舰小米 18 Fold 全系上调 1000 元，调价后 12+256GB 11999 元、12+512GB 12999 元、16+512GB 13999 元、16+1TB 15999 元；该机 9 月 7 日发布、9 月 10 日开售，首发玄戒 O3，发布前雷军曾表示内存成本偏高。爆料侧，博主称明年上半年登场的 iPhone 18 将独家配 9GB 内存，由 6 颗 1.5GB DRAM 拼成，较 iPhone 17 的 8GB 仅增 1GB；荣耀 X90 Pro Max 三证齐全，13300mAh 电池 + 90W 快充 + 7 英寸大屏，传 12 月到来；华为 Pura X Max 折叠屏定于 12 月 10 日在伊斯坦布尔发布，机身 229g、厚 5.2mm，提供勃艮第红、星际蓝、零度白三色。内存规格、定价与节奏均为爆料或厂商更新口径，以官方发布为准。', meta: '新机价格与爆料汇总', stat: '18 Fold 11999 起 · Pura X Max 12/10' },
  { name: '游戏 · 《Last Spin: Survive》《Slide Soldiers》12/1 登 Steam；XGP 12 月 5 款首日入库；《inZOI》免费 DLC 12/2 上线', desc: 'Steam/3DM/COGconnected 12/1：封闭地堡第一人称 roguelite《Last Spin: Survive》今日发售，玩家收集神器、把赔付推到极限、解锁永久升级，存活 12 天等待撤离，含 108 件物品与两条进度树。独立解谜《Slide Soldiers》同日登陆 Steam，滑步、挥砍与冲刺清掉棋盘上所有敌人，5000 个预设关卡，另设含诱饵敌人的硬核模式与限制视野的冒险模式，手绘风且开发者称未使用 AI。订阅侧，微软 12 月为 XGP 加入 5 款首发当日可玩作品，其中《Hela：鼠鼠奇旅》12/1 首发 Xbox Series 与 PC，街机足球《自由足球 2》12/3 上线；生活模拟《inZOI》免费 DLC「迈向星途」12/2 上线，抢先体验期间可在 Steam 免费领取。动作 RPG《仁王 3》DLC 第二弹「天草大乱」定档 12/17，新舞台岛原。具体解锁时间、联机规则与定价以各平台商店页为准。', meta: '新作档期与订阅入库', stat: '12/1 双作 · inZOI DLC 12/2' },
  { name: '穿搭美妆 · 冬日「淡人穿搭」走低饱和中性色；小个子选短款/H 型收腰；清冷初雪妆低饱和粉灰调按肤色选号', desc: '搜狐/抖音穿搭与美妆趋势 11 月底-12/1：今年冬季「淡人穿搭」取代部分高对比强装饰造型，用雾棕、浅驼、烟灰、燕麦、奶茶等低饱和色搭配松而不垮的版型，安静温暖无攻击性，通勤、约会、散步都能穿。配色最稳是浅深两种中性色做层次，相近色温求柔和、明度差出层次；第三色控制在约 20%，如酒红小包、墨绿围巾或黑色短靴把视线提起；暖皮更适合浅驼、燕麦，冷皮更适合烟灰、雾棕。小个子显高优先短款、H 型剪裁与收腰腰带款，长度盖臀配西装裤或半裙都利落。妆容侧，清冷初雪妆走低饱和粉灰：水光雪肌 + 烟灰粉眼妆 + 鼻尖微醺，银闪点眼皮中央与卧蚕提亮；眼影、腮红、唇色按冷白皮/黄一白/黄二白/黄红皮分别选冷粉、芋泥粉棕、奶灰棕、燕麦大地等色号，灰粉调少量叠加，下手过重易显脏。今日白天回暖到 20℃ 上下，轻薄针织加大衣分层最实用。', meta: '低饱和穿搭与初雪妆', stat: '雾棕燕麦 · 粉灰调' },
  { name: '理财职场 · 12/1 早盘四大股指低开后回升：10:14 上证 3657.9 点跌 0.45%，医药接棒、贵金属与半导体承压', desc: '上海证券报/新浪财经/财联社/Wind 12/1 盘中：A 股四大股指集体低开，沪指开盘跌 0.82% 报 3644.20 点，深成指跌 1.07% 报 11034.14 点，创业板指跌 1.87% 报 2494.69 点，科创50 跌 2.24% 报 1390.12 点；开盘后自低位回升，9:37 沪指收窄至跌 0.63%、深成指跌 0.74%、创业板指跌 1.25%、科创50 跌 1.94%。截至 10:14，上证指数 3657.9 点、跌 0.45%，成交额约 3816 亿元。结构上医药方向高开接棒，生物制品涨约 2.43%，化学制药、能源金属、房地产服务、肿瘤疫苗、量子计算、覆铜板等涨幅居前；贵金属、消费电子、半导体、电池、算力硬件、机器人与物理 AI 概念跌幅居前，开盘时三市下跌个股近 4100 只。以上为盘中口径，收盘点位与成交额以晚间收评为准；板块轮动快，理财安排应按自身风险承受能力与投资周期配置，不宜依据单日波动追涨。', meta: '盘中行情结构', stat: '低开回升 · 医药接棒' },
  { name: '健康 · 今日晴暖温差仍超 10℃、上午局部有雾；周三起转阴雨偏暖湿，分层穿衣、雾天外出做好防护', desc: '上海市气象局/乐游上海/墨迹 12/1：今天晴到多云，早间市区起步约 13℃，白天回升到 23℃ 附近，昼夜温差仍超 10℃；上午以前局部地区有雾，南到东南风 3-4 级，相对湿度 80% 降到 40%，午间偏干。本周上海经历一轮罕见大回暖，最高气温连续多日超 20℃，双休日极端最高或达 26℃、有望冲击 12 月历史同期极值；随暖湿气流北抬，周三起多阴雨天气，中后期体感偏暖湿。穿衣沿用分层：内层保暖、中间针织、外层防风大衣，午间回暖减衣、早晚与风大处添衣；雾天外出可佩戴口罩，呼吸道敏感者多喝温水、补水润唇，室内注意加湿。出现持续咳嗽、咽痛或关节不适及时就医，干燥与晴好时段山林干草区域严禁明火。', meta: '健康与生活气象', stat: '13~23℃ · 温差超 10℃' }
]

const localCards = [
  { name: '上海天气 · 12月1日', desc: '晴到多云，13~23℃（气象台/乐游上海口径；墨迹 11~23℃；09:50 实时晴 14℃、体感 14℃）。南到东南风 3-4 级，相对湿度 80%-40%，气压 1025hPa，能见度约 11.1 公里；空气质量实时 AQI 68 良。日出06:35，日落16:51。上午以前局部地区有雾，昼夜温差超 10℃。本周罕见大回暖，双休极端最高或达 26℃、有望突破 12 月历史同期极值；周三起暖湿气流活跃，多阴雨、体感偏暖湿。明天 12/2 小雨 16~21℃、南风 3 级、湿度 78%、AQI 50 优、降水概率 70% 约 6mm；12/3 阴 14~22℃、东北风 3 级、湿度 78%、AQI 95 良。', meta: '今日天气', stat: '13~23℃ 晴到多云' },
  { name: '本地要闻', desc: '①本周市集与嘉年华：12/4-12/6 上海世博展览馆 3 号馆，阿福de市集 × 魔都手帐集市集结 340+ 摊位，为上海年末大型手帐市集；同期 EKA·天物 有潮汕英歌舞巡游、首届海上文创潮玩嘉年华与非遗鱼灯夜间巡游。②圣诞序列陆续开放：静安嘉里中心「狂想马戏城」市集 12/4 起免费入场，复古马戏城堡主题配默剧、杂技巡游；北外滩宝莱纳圣诞市集 12/4-12/27 免费，露台直面陆家嘴三件套，周末有乐队与唱诗班；蟠龙新天地星愿江南跨年季持续至明年 1/3，免费逛江南水岸、水上星愿树与户外冰场；外滩源暖冬嘉年华 11/25-12/27，新天地英伦圣诞市集 12/23-27。迪士尼奇幻冬日季 11/19-2027/2/20，12/1 起米奇魔法圣诞树亮灯礼。③展览延续：西岸美术馆 × 蓬皮杜「计算万千世界」展至 2027/2/14，上海美术馆西馆溥心畬书画特展持续展出。本周晴暖为主、早晚偏凉，热门市集建议错峰前往，周三起出门记得带伞。', meta: '上海资讯', stat: '手帐市集 · 圣诞序列开放' }
]

export default function DailyReport() {
  return (
    <div className="daily-report">
      {/* 头部 */}
      <header className="report-header">
        <div className="greeting">周二早安，今天晴到多云 13~23℃，上午局部有雾、南到东南风 3-4 级，白天一路回暖到 20℃ 上下，早晚仍只有 13℃ 左右、温差超 10℃；本周小阳春继续，周三起转阴雨，白天轻薄针织加大衣、雾天外出戴好口罩，周末回暖冲 26℃ 前先把周末市集逛起来 ♡</div>
        <h1 className="report-title">
          <GradientText>每日早报</GradientText>
        </h1>
        <div className="dateline">
          <span className="date">2026年12月1日 星期二</span>
          <span>第 088 期</span>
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
          <h3>Anthropic 推迟下一代模型预训练至少 6 周、百人转安全团队并提立法五原则；字节 Seed Audio 1.5 上线；DeepSeek 开源 V4 首个视觉模型；Ai2 开源 275M-2.7B 混合架构小模型套件；编码 Agent 协调层 Alike 获 550 万美元种子轮；蚂蚁领投物理 AI 公司 RhOS 数亿元</h3>
          <p>安全与产业侧，Anthropic 11 月 30 日发文把下一代模型预训练从 11 月推到明年 1 月、至少延后六周，100 多名 RL、预训练与推理员工转对齐与安全项目，Amodei 提出风险评估、强制测试审计、嵌入式评估人员、限制递归自我改进、控制发展节奏五项立法原则；同日 OpenAI 主张为超级智能设动态能力上限，披露 9 月曾暂停最强模型训练。模型侧，字节 Seed Audio 1.5 支持视频参考与 30 多语种翻配、人声音效环境声分轨、单次 6 分钟生成；DeepSeek 发布 V4 家族首个多模态 V4-Flash-Vision-Exp，MIT 许可、面向 Agent 读截图与界面；Ai2 开源 Olmicro 五个尺寸混合架构小模型，Mistral 开源 1.24B 多模态嵌入 Clipstral。融资侧，牛津 Alike 拿 550 万美元 pre-seed 做编码 Agent 共享协调层；上海物理 AI 公司 RhOS 连续两轮数亿元、蚂蚁集团领投 Pre-A。产品与研究旁线，SpaceXSI 将 Cursor 并入 Grok Build 品牌，GitHub Copilot 代码评审重构 Lite/Balanced/Max 三档，Claude projects 上 Team/Enterprise 公测，Decido 开源可笔记本本地跑的决策模型，Fireworks 分析 1259 个任务发现未完成项约五分之四由开源模型补上。GitHub 日榜隐身 Chromium、AI 原生录屏、NVIDIA 优化 Xbox 兼容层、Gemini 官方技能库、纯汇编 LLM 集合与原生远程桌面工具走热。</p>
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
        <span>我的工作台 · 每日早报 · VOL.088</span>
      </footer>
    </div>
  )
}
