import GradientText from './GradientText'
import SeasonStamp from './SeasonStamp'

const techProjects = [
  { name: 'NVIDIA / auto-ontology', lang: 'Python', desc: 'bestofgithub 12/2 今日第 5、GitHub 约 16.9K 星、24h +1.1K：NVIDIA 开源的 Python 框架，用于在数据之上构建语义化、基于图的推理层。它把确定性查询生成、更好的上下文检索与更可解释的 AI 能力接到 LLM 与 Agent 工作流里，减少纯向量检索在多跳关系、实体归属上的歧义；仓库提供 docker compose 一键启动。面向想给知识库、企业检索或 Agent 记忆加一层结构化推理的开发者；图模式的覆盖范围、冷启动数据治理与和现有向量库的配合需结合自有数据评估，框架产出的解释仍需人工复核。', meta: '数据语义图推理层框架', stat: 'Python · 24h +1.1K' },
  { name: 'Nwflower / Reims-Go', lang: 'Go', desc: 'Trendshift 12/2 当日新上榜、今日 +195：一个便携的 GPU 加速 macOS 虚拟机启动器，面向 x86 Windows 平台，目标是在 Windows 上跑起带图形加速的 macOS 虚拟机。项目把镜像准备、虚拟显卡与启动流程收进同一套工具链，降低在非苹果硬件上体验 macOS 桌面环境的门槛。面向需要跨平台测试 macOS 应用、做兼容性验证或本地跑苹果生态工具的开发者；虚拟机镜像与系统授权需自行合法取得，图形加速兼容性、稳定性与硬件要求以仓库文档为准，不建议用于绕过任何平台授权限制。', meta: 'Windows 图形加速 macOS VM', stat: 'Go · 今日 +195' },
  { name: 'huaotem-bot / GeZi-downloader', lang: 'C#', desc: 'Trendshift 12/2 今日 +284、GitRank 84/100、GitHub 约 3.4K 星：鸽子下载，Windows 桌面端多网盘下载器，基于 .NET Framework/WPF，AGPL-3.0 许可，聚合夸克、UC、阿里云盘、迅雷云盘四家。粘贴分享链接即可按域名自动识别网盘、识别带口令链接，支持免转存直链下载、不占网盘空间；下载引擎按文件大小自动分配并发，单文件最高 4096 条连接，四家网盘各有独立连接预算，支持断点续传、限速自适应、三档性能模式与边下边播，另含多账号保存切换。面向常需跨网盘批量下载的用户；仅用于下载自己有权获取的公开或已授权资源，网盘条款与版权归属以各平台规则为准。', meta: '四网盘聚合下载器', stat: 'C# · 今日 +284' },
  { name: 'nihui / h3-ncnn-vulkan', lang: 'C++', desc: 'Trendshift 12/2 当日在榜、今日 +90：ncnn 推理框架作者 nihui 出品，用 ncnn + Vulkan 实现 MiniMax-H3 的本地推理，支持从文本、关键帧或多模态参考生成视频与立体声音频。项目把大模型视频/音频生成能力下沉到通用 GPU 本地推理路径，便于在没有云端推理服务的环境里跑通 demo 与离线原型。面向端侧多媒体生成、本地跑通开源多模态模型的研究者；生成时长、分辨率、音画一致性与显存占用需按目标显卡实测，模型权重与商用许可以对应模型卡为准，仓库本身为推理实现。', meta: 'ncnn 本地视频音频生成', stat: 'C++/Vulkan · 今日 +90' },
  { name: 'VUILabsAI / Luna-Translator', lang: 'TypeScript', desc: 'Trendshift 12/2 今日 +137：自托管的实时语音对语音翻译工具，边说边出实时字幕与翻译后的语音音频，提供 Web 社区版与面向 VUI Labs v3 API 的 Go 快速开始示例。面向会议、跨语言通话、线下交流等需要本地可控翻译链路的场景，自托管意味着音频流不必全部经过第三方云服务。翻译质量、支持语种、延迟与并发取决于接入的语音识别、翻译与合成模型；Web 社区版与 API 版能力边界、数据留存策略以仓库文档为准，正式跨语言沟通前应先做小样试听核对。', meta: '自托管实时语音翻译', stat: 'TypeScript · 今日 +137' },
  { name: 'DeadInternetStudios / 100x-engineer-skill', lang: 'JavaScript', desc: 'bestofgithub 12/2 今日在榜、GitHub 约 1.8K 星、24h +881：由前 Cursor 工程师编写的 Agent 技能（skill），目标是把自然语言提示词转成经过形式化验证、可直接上生产的代码。技能把需求拆解、约束校验、测试与交付检查固化成 Agent 可执行的工作流，可接入 Claude Code、Codex 等编码助手。面向希望减少"能跑但不可靠"代码、把工程规范前置到生成环节的开发者；形式化验证的覆盖范围、可验证语言与框架、以及最终代码的安全性仍需团队评审把关，技能产出不能替代代码审查。', meta: '前 Cursor 工程师代码技能', stat: 'JavaScript · 24h +881' }
]

const aiCompanion = [
  { name: '亚马逊发布首个开源权重 MoE 模型 Ergo：1.1T 总参 / 55B 激活，1M 上下文，主打 Agent 编程与专业工作', desc: 'Amazon FMR / vLLM / SGLang 12/1：在 AWS re:Invent 上，亚马逊 Frontier Model Research 推出开放权重智能体推理模型 Amazon Ergo，面向企业 Agent 与软件工程场景，定位速度快、成本低。架构为 64 层稀疏 MoE（1 层稠密 + 63 层 MoE），总参数约 1.1T、每 token 激活 55B，hidden size 8192，256 个路由专家 top-8 加 1 个共享专家；上下文 1,048,576 token、最大输出 131,072 token，原生带 5 层 DSpark 投机层。官方称在 DeepSWE、AutomationBench-AA、Terminal-Bench Science 0.1 等智能体基准表现靠前，所报 7 项编程基准均列美国开源权重模型第一；内部 AI SWE 基准任务完成率 65.4%，高于 Kimi K3.1 Pro 的 58.6%，低于 Opus 5.5 的 85.3% 与 GPT-6 Astra 的 80.8%；单任务平均 14.3 分钟、成本 1.41 美元，较 K3.1 Pro 的 21.7 分钟 / 1.58 美元快约 50%、成本低约 10%。模型在 Bedrock 上运行于自研 Trainium3，输出超 400 tok/s、Trainium3SR 高速方案可达 2200 tok/s；权重可在 Hugging Face 免费下载、免费许可下修改与商用。基准与成本为官方口径，长程任务与真实工程环境表现建议自测。', meta: '亚马逊开源旗舰 MoE', stat: '1.1T/55B · 1M 上下文' },
  { name: '阶跃星辰发布旗舰 Step 5：600B 总参 / 27B 激活稀疏 MoE，100 万上下文，AA 万亿参数以下全球第一', desc: '澎湃/腾讯/36氪 12/1-12/2：阶跃星辰正式发布新一代旗舰基座模型 Step 5，面向 AI 编程、软件工程与专业知识工作等智能体场景，早期匿名内测名 HungerG。模型延续 9 月 Preview 版稀疏 MoE 架构，总参数约 600B、每 token 激活约 27B，激活率约 4.5%，支持 100 万 Token 上下文与最大 64K 输出，原生支持文本、图像与视频输入，API 端提供五档推理强度调节。Artificial Analysis 综合智能指数得分 40 分，在已知参数规模低于万亿的参评模型中位居全球第一；相较 Preview，整套评测输出 Token 总量减少约 38%，单任务加权平均输出减少 53%，Token Usage 居国产模型第一，单任务加权平均 API 成本降低 36%。Terminal-Bench 4.1 得分 44.4%，FrontierCode-AA 2.0 较 Preview 提升一倍以上，AA-Briefcase v1.1 Elo 由 1421 升至 1479。OpenRouter 上 FP8 版本定价每百万 Token 输入 1 美元、输出 2.7 美元；已上线阶跃开放平台、阿里云百炼、Command Code、OpenRouter、OpenCode、Qoder、千问办公、腾讯云 Token Hub 与 WorkBuddy 等平台。', meta: '国产旗舰稀疏 MoE', stat: '600B/27B · 100 万上下文' },
  { name: '英伟达发布 Nemotron 4 开源模型家族：Ultra / Super / Lightning 三档，主打长时编程与知识工作 Agent', desc: 'NVIDIA 投资者关系/腾讯新闻/头条 12/1-12/2：英伟达在 GTC 期间推出 Nemotron 4 开源前沿多模态模型家族，面向长时间运行的编程智能体与知识工作 Agent，分三个规格对应不同算力需求——Nemotron 4 Ultra 能力最强、运行成本最高，擅长复杂推理与高级任务规划；Nemotron 4 Super 主攻 Coding、企业知识工作与长程 Agent 任务，兼顾能力与推理效率，将率先于明年初正式推出；Nemotron 4 Lightning 成本最低，面向大批量、高频率常规任务。官方称 Super 在相同硬件与服务质量下 Token 生成吞吐量最高提升 5 倍；同期发布 Model Risk Bench 安全评测基准，并推出轻量的 Nemotron 3.5 Decision 模型服务智能体快速决策。英伟达由此从算力硬件向下游延伸到智能体基础模型与安全评估工具。各规格权重许可、基准成绩与上市时间以官方模型卡为准。', meta: '企业级开源模型矩阵', stat: '三档规格 · 吞吐最高 5 倍' },
  { name: 'Google DeepMind 开源 CellGemma：预测细胞对候选治疗的响应，Apache 2.0，单工作站 GPU 可本地跑', desc: 'AIHOT/AI123 12/2：Google DeepMind 发布开源基础模型 CellGemma，用于预测人类细胞对候选治疗的响应，采用 Apache 2.0 许可。模型基于 Gemma 4 E4B 架构，训练超过 5.64 亿个细胞状态，覆盖小分子药物、细胞因子、CRISPR 基因扰动与真实治疗四类干预；可在单张工作站 GPU 上本地运行，面向生物医学研究与药物筛选场景。与通用视觉模型不同，CellGemma 的输入是细胞层面的分子与扰动信号，输出为响应预测；预测结果用于科研假设生成与优先级排序，不能替代临床诊断或实验验证，具体细胞类型覆盖、基准表现与部署要求需查阅模型卡。', meta: '生物医学开源基础模型', stat: 'Apache 2.0 · 5.64 亿细胞状态' },
  { name: 'Ai2 开源 4B 深度研究智能体 DR Tulu 2：10 项基准 9 项开源第一，配套 DR-Anything 模拟训练框架', desc: 'Darius/Extrapolator/Dev48 12/1-12/2：Allen Institute for AI（Ai2）发布真正开源的深度研究智能体 DR Tulu 2，参数量 4B，同时开源用于自动构建、规模化模拟训练环境的框架 DR-Anything。关键做法是在训练阶段用本地模拟搜索环境替代付费搜索 API，降低深度研究 Agent 的训练成本；评测上 DR Tulu 2 在 10 项基准中的 9 项位列开源 Agent 第一，平均领先通义 DeepResearch 约 9.7 分，部分指标接近更大规模闭源基线。面向想自建可离线、可复现调研流程的团队；4B 模型在复杂多跳检索、长报告撰写与事实核验上仍有边界，实际引用准确性需结合自有语料复测，开源权重与训练框架许可以仓库说明为准。', meta: '开源深度研究 Agent', stat: '4B · 9/10 基准开源第一' },
  { name: 'DeepSeek 开源 DeepInfer 昇腾平台生产级推理代码：承接 V4.1 Flash 大规模流量，首字时延 277ms', desc: '中国证券报/网易/微博 12/1-12/2：DeepSeek 在微信公众号宣布正式开源 DeepInfer 在华为昇腾平台上的生产级推理代码。本次开源版本系统性优化了核心算子、通信与内存管理、推理流程与任务调度；基于这些优化，DeepInfer 在昇腾平台上实现全球第一梯队的低延迟与经济性，并已在生产环境承接 DeepSeek V4.1 Flash 的大规模用户流量。官方披露，在平均 98K Tokens 输入长度下，模型 P50 首字时延 277ms，单流输出速度 138 Tokens/s，折合每卡每小时收入 118 元（按闲时价格）。DeepSeek 表示希望通过开源全套源代码，帮助更多团队加速在国产算力上的部署与优化。性能数据为官方生产环境口径，不同卡型、并发与输入长度下表现需自行复测；算子适配与编译环境要求以开源仓库文档为准。', meta: '国产算力推理代码开源', stat: '首字 277ms · 138 tok/s' }
]

const lifeCards = [
  { name: '数码科技 · 英特尔确认第四代酷睿 Ultra「Nova Lake」即将登场；vivo S70 系列 12 月预约，人像套装下放中端', desc: 'IT之家/36氪 12/2：英特尔北京时间今日凌晨正式确认，代号 Nova Lake 的第四代酷睿 Ultra 处理器「即将推出」，预计明年 1 月初 CES 2027 上发布，主板厂商微星已先行启动新品预热；具体制程、核心规格与功耗档位待官方发布会披露。手机侧，vivo S70 系列已在官网与电商平台开启预约、定档 12 月发布，含 S70 与 S70 旗舰版两款，主打人像旗舰，并有光遇联名款；据数码闲聊站爆料，全系适配可选的闪光人像专业套装，专攻暗光人像与 Live 实况图布光，旗舰版给到 6400 万像素 LYT-610 潜望长焦，并支持 200mm 外接增距镜。芯片路线图与手机配置、定价均为官方确认或爆料口径，以正式发布为准。', meta: '处理器与新机预告', stat: 'Nova Lake · vivo S70 12 月' },
  { name: '游戏 · XGP 12/2 入库《天外世界2》等三款；王者世界 S2 与李白 12/3 上线；《浣熊模拟器》今日登 Steam', desc: '二柄APP/游侠网/KRAFTON 12/2：订阅侧，12 月 2 日《崩溃小队》《一家小店，故事多多》《天外世界2》加入 XGP（云端/Xbox Series/掌机/PC）；12/3《自由足球 2》上线，12/4《掘地求财：铲友齐上阵》首发入库，12/8《圣诞怪杰2：拯救圣诞节》《The Precinct》、12/9《There Are No Ghosts at the Grand》预览版、12/15《心跳文学俱乐部 Plus》《月之深渊》陆续加入。国产侧，《王者荣耀世界》S2 赛季「剑心不灭」12/3 正式服上线，新英雄李白同日登场。Steam 今日发售沙雕物理冒险《浣熊模拟器 Dumpster Gang》，至多 4 人联机翻垃圾桶、顺零食整活；赛博朋克动作射击 RPG《The Ascent》今日登陆 Switch 2 终极版，含本体与全部三款 DLC，定价 29.99 美元，原作累计超 1200 万玩家。具体解锁时间、联机规则与定价以各平台商店页为准。', meta: '订阅入库与新作档期', stat: '天外世界2 入库 · 王者世界 S2' },
  { name: '穿搭美妆 · 今冬「可可系」棕调走红：多层暖棕加低饱和灰调柔雾感；70/20/10 配色，亮色只占一到两成', desc: '今日头条/微博/新浪穿搭趋势 12/2：央视网时尚频道点名的「可可系」成为今冬穿搭核心趋势，以巧克力棕、奶咖、栗子棕等多层次温暖棕调为核心，辅以小面积彩色点睛，结合麂皮、针织等自然肌理。与早年美拉德风相比，可可系把对比度调低、融入低饱和灰调与柔雾质感，更温润包容、松弛轻盈，不再靠强烈色彩冲击制造记忆点。配色沿用主色 70% + 辅色 20% + 点缀 10%：米白配焦糖棕最省事、黄皮不显脏；炭灰配藏蓝通勤一冬不出错；纯黑偏硬，换燕麦色整个人更柔和；深咖配墨绿复古显质感。亮色只占全身一到两成，交给围巾、包袋或短靴提起视线；暖黄皮优先暖调低饱和，冷白皮更适合冷调深灰。今日白天 20℃ 上下，大衣内搭针织或高领衫分层最实用。', meta: '可可系棕调配色指南', stat: '暖棕柔雾 · 70/20/10' },
  { name: '理财职场 · 12/2 早盘高开后回落：午间沪指 3651.21 点跌 0.63%，房地产领涨、半导体与贵金属承压', desc: '中新网/证券时报/新浪财经 12/2 盘中与午间：A 股三大指数集体高开，沪指开盘涨 0.06% 报 3655.25 点，深成指涨 0.41% 报 11046.89 点，创业板指涨 0.68% 报 2485.80 点，超 2900 只个股上涨，CPO 概念、通信设备、半导体涨幅居前，贵金属、生物科技开盘偏弱。开盘后市场震荡回落，截至午间收盘，上证指数 3651.21 点、跌 0.63%，深成指 11021.22 点、跌 1.19%，创业板指 2484.04 点、跌 2.29%，科创综指跌 2.47%、北证50 跌 3.05%；全市半日成交额约 1.25 万亿元，超 3900 只个股下跌。结构上房地产领涨，海运、石油天然气、港口、煤炭、电信上涨，白酒、水电、航运概念活跃；通信设备、半导体、文化传媒、券商、零售、贵金属下跌，物理 AI、水产、AI 短剧等概念下挫。以上为午间口径，收盘点位与成交额以晚间收评为准；板块轮动较快，理财安排应按自身风险承受能力与投资周期配置，不宜依据单日波动追涨。', meta: '盘中行情结构', stat: '高开回落 · 房地产领涨' },
  { name: '健康 · 今日多云到阴、中午短时小雨、上午局部有雾；白天偏暖湿，双休冲 26-27℃，周日下午起冷空气转折', desc: '上海发布/上海市天气/墨迹 12/2：今天多云到阴，中午转阴到多云有短时小雨，上午以前局部地区有雾，南到东南风 4-5 级，夜里起西南风 3-4 级，全天气温 16℃-22℃，相对湿度 50%-95%，体感偏暖湿。周四到双休日总体云系较多、伴有弱降雨，气温居高不下，双休日最高可达 26℃-27℃；暖湿气流影响下夜间至凌晨多发大雾，出行注意道路交通安全。周日下午起天气转折，受冷空气影响将出现明显大风、降温，降雨同时还可能伴有雷电，这在 12 月较为少见，后期预报仍有不确定性。穿衣沿用分层：内层保暖、中间针织、外层防风大衣，午间回暖减衣、早晚添衣；上午雾天外出佩戴口罩，呼吸道敏感者多喝温水、室内注意加湿；出门随身带伞，出现持续咳嗽、咽痛或关节不适及时就医。', meta: '健康与生活气象', stat: '16~22℃ · 暖湿有雾' }
]

const localCards = [
  { name: '上海天气 · 12月2日', desc: '多云到阴，16~22℃（上海发布/气象台口径；墨迹 15~22℃；10:05 实时阴 18℃、体感 20℃）。南到东南风 4-5 级，夜里起西南风 3-4 级，相对湿度 50%-95%，气压 1023hPa，能见度约 14.6 公里；空气质量实时 AQI 57 良。日出06:36，日落16:51。上午局部地区有雾，中午转阴到多云有短时小雨，白天体感偏暖湿。周四到双休云系较多伴弱降雨，双休日最高可达 26℃-27℃；周日下午起受冷空气影响明显大风降温、降雨或伴雷电。明天 12/3 阴 12~21℃、东北风 3 级、湿度 73%、AQI 100 良；12/4 多云 16~20℃、东南风 3 级、湿度 80%、AQI 55 良、降水概率 70% 约 3mm；12/5 多云 20~25℃；12/6 小雨 18~27℃。', meta: '今日天气', stat: '16~22℃ 多云到阴' },
  { name: '本地要闻', desc: '①免费演出抢票：2026 上海城市草坪音乐会「冬之乐」12/5 登陆城市草坪音乐广场（延安东路 523 号），当晚 20:00 起在微信端「黄浦最上海」免费预约、凭票入场；当日 9:45 摇摆冬日爵士音乐会，11:15 凯迪拉克·上海音乐厅银杏音乐会·金叶爵响。②本周展演：德语原版音乐剧《路德维希二世：国王归来》12/2-12/9 上海文化广场；话剧《惊梦》12/3-12/6 西岸大剧院；舞台剧《长恨歌》上海话版 12/4-12/13 上海话剧艺术中心；柏林剧团《萨拉》12/4-12/6；《罗密欧与朱丽叶》12/5 大宁剧院。③市集与主题展延续：BFC 外滩金融中心小羊肖恩「咩好假期」至 2027/1/10；静安嘉里中心狂想马戏城至 2027/1/3；外滩源暖冬嘉年华至 12/27；乐高乐园乐满冬日假期；海昌海洋公园极地奇遇季 12/5-1/31；震旦博物馆「文化星期五·博物馆奇妙夜」12/4 19:00 免费、限 15 组家庭小程序预约。今日中午前后有短时小雨、上午有雾，热门演出与市集建议提前预约、错峰前往。', meta: '上海资讯', stat: '草坪音乐会 · 本周展演' }
]

export default function DailyReport() {
  return (
    <div className="daily-report">
      {/* 头部 */}
      <header className="report-header">
        <div className="greeting">周三早安，今天多云到阴 16~22℃，中午前后有短时小雨、上午局部有雾，南到东南风 4-5 级，白天偏暖湿，出门记得带伞；本周小阳春继续，双休气温冲到 26-27℃，周日下午起冷空气大风降温，趁这两天把周末演出和市集安排起来 ♡</div>
        <h1 className="report-title">
          <GradientText>每日早报</GradientText>
        </h1>
        <div className="dateline">
          <span className="date">2026年12月2日 星期三</span>
          <span>第 089 期</span>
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
          <h3>亚马逊开源 1.1T/55B MoE 模型 Ergo 主打 Agent 编程；阶跃星辰 Step 5 以 600B/27B 拿下万亿参数以下 AA 第一；英伟达 Nemotron 4 三档开源家族面向长程 Agent；DeepMind 开源 CellGemma 细胞响应模型；Ai2 开源 4B 深度研究 Agent DR Tulu 2；DeepSeek 开源昇腾生产级推理代码</h3>
          <p>模型与产业侧，亚马逊 re:Invent 发布开放权重 MoE Ergo，1.1T 总参 / 55B 激活、1M 上下文，7 项编程基准列美国开源第一，权重可在 HF 免费下载商用；阶跃星辰 Step 5 稀疏 MoE 600B/27B，100 万上下文，Artificial Analysis 智能指数 40 分、万亿参数以下全球第一，Token 用量与成本较 Preview 大幅下降；英伟达 Nemotron 4 分 Ultra/Super/Lightning 三档，Super 主打长程编程与企业知识工作 Agent、吞吐最高 5 倍，并同步 Model Risk Bench 安全基准；Google DeepMind 开源生物医学模型 CellGemma，Apache 2.0、单工作站 GPU 可跑；Ai2 开源 4B 深度研究智能体 DR Tulu 2 与 DR-Anything 模拟训练框架，10 项基准 9 项开源第一；DeepSeek 开源 DeepInfer 昇腾生产级推理代码，已承接 V4.1 Flash 大规模流量。GitHub 日榜 NVIDIA 数据语义图框架、Windows 图形加速 macOS 虚拟机、四网盘下载器、ncnn 本地视频音频生成、自托管实时语音翻译与前 Cursor 工程师代码技能走热。</p>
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
        <span>我的工作台 · 每日早报 · VOL.089</span>
      </footer>
    </div>
  )
}
