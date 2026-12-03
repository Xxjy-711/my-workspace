import GradientText from './GradientText'
import SeasonStamp from './SeasonStamp'

const techProjects = [
  { name: 'Leaf82770 / windows-mica-backdrop-customizer', lang: 'C#', desc: 'bestofgithub 12/3 今日 +1.1K、GitHub 约 1.8K 星：免费的 Windows 11 桌面应用，用于自定义 Win32 应用的 Mica（云母）、Acrylic（亚克力）与系统背景效果。项目把系统背景材质、透明度与 tint 调节收进可视化界面，便于在不改动应用本身的前提下统一桌面观感。面向想个性化 Win11 桌面质感、调整窗口背景模糊与配色的用户；仅作用于桌面视觉效果，不修改系统文件，兼容性、可调节项范围与支持的系统版本以仓库说明为准，部分效果受系统版本与 DWM 限制。', meta: 'Win11 背景效果自定义', stat: 'C# · 今日 +1.1K' },
  { name: 'quartzdev666 / windows-pdf-editor', lang: 'Python', desc: 'bestofgithub 12/3 今日 +1.1K、GitHub 约 1.7K 星：免费开源的 Windows 桌面 PDF 编辑器，带可视化界面，支持合并、拆分、旋转、裁剪、页面重排与整理 PDF 页面。项目把常见的 PDF 页级操作做成图形化流程，不必依赖命令行或付费办公套件即可完成基础文档整理。面向需要批量调整 PDF 页面顺序、拆分合同或合并资料的日常办公用户；扫描件 OCR、表单填写、高级批注与加密等能力以仓库实际功能为准，重要文档处理前建议先备份原件。', meta: '开源可视化 PDF 编辑器', stat: 'Python · 今日 +1.1K' },
  { name: 'Codelab781 / windows-clipboard-sync-manager', lang: 'C#', desc: 'bestofgithub 12/3 今日 +1K、GitHub 约 1.7K 星：免费开源的 Windows 剪贴板管理器，基于 Avalonia 框架，支持跨设备剪贴板同步、剪贴板历史记录，以及文本、图片与文件的跨机分享。项目把多台设备间复制粘贴的衔接补全，减少在不同电脑间反复传输零散片段的操作；面向多机办公、需要在笔记本与台式机之间共享剪贴内容的用户。跨设备同步的组网方式、数据传输加密与留存策略、支持的文件大小上限以仓库文档为准，跨机共享敏感内容前应确认链路安全。', meta: '跨设备剪贴板同步', stat: 'C# · 今日 +1K' },
  { name: 'hollow-445 / windows-keyboard-manager', lang: 'Haskell', desc: 'bestofgithub 12/3 今日 +989、GitHub 约 1.6K 星：免费开源的 Windows 键盘重映射软件，支持自定义布局、可编程按键、多层按键映射与点按/长按（tap-hold）动作。项目把按键层与触发动作抽象成可配置规则，便于按自己的手型与工作流改造键盘，例如把常用快捷键、宏或功能键绑定到偏好位置。面向需要重度定制键盘、减少重复按键操作的开发者与高频办公用户；驱动级改造可能影响系统快捷键与游戏反作弊判定，配置前建议保留默认布局备份，热键冲突以实测为准。', meta: 'Windows 键盘重映射', stat: 'Haskell · 今日 +989' },
  { name: 'mist-8659 / windows-mouse-keyboard-sharing-kvm', lang: 'C++', desc: 'bestofgithub 12/3 今日 +866、GitHub 约 1.5K 星：免费开源的 KVM 软件，用一套键盘鼠标在多台 Windows、macOS 与 Linux 电脑之间共享操作，并附带跨机剪贴板。项目通过局域网把键鼠焦点在多台机器间切换，省去每台设备各配一套外设的成本；面向双机或多机办公、桌面空间有限的用户。网络延迟、跨系统快捷键映射、文件拖拽兼容性与安全认证方式以仓库文档为准，跨机传输内容与访问权限应在可信网络环境内使用。', meta: '跨平台键鼠共享 KVM', stat: 'C++ · 今日 +866' },
  { name: 'zellige-ai / basinkv', lang: 'Python', desc: '智源社区/微博 12/3 介绍、Zellige 11/30 发布：Apache-2.0 许可的长上下文推理 KV cache 卸载方案，是 OasisKV 前瞻预取架构的开源实现与扩展，可作为 drop-in 接入 llama.cpp、SGLang 与 vLLM，无需重训或更换权重。做法是把最吃显存的 KV cache 完整历史放到页锁定内存与 NVMe，GPU 上只保留固定大小工作集，注意力内核在 CUDA graph 内不做改动。llama.cpp 基准：Qwen3.6-35B-A3B 256K 在 L4 24GB 上 67 tok/s（标准 llama.cpp 到 64K 即 OOM）；A100 上 95→141 tok/s；Qwen3-8B 128K A100 54→124 tok/s；Gemma 4 E4B 128K L4 31→61 tok/s。面向本地或自建长上下文推理的团队；llama.cpp 实现需 CUDA 编译，不同模型、卡型与并发下吞吐与显存收益需自行复测。', meta: 'KV cache 卸载长上下文', stat: 'Apache-2.0 · 24GB 跑 256K' }
]

const aiCompanion = [
  { name: 'OpenAI 发布 GPT-6.2 Cyber 网络安全模型：攻防能力更强、Token 效率更高，联合 AWS 扩 Daybreak 工具链', desc: '财联社/36氪/智东西 12/2：OpenAI 在 AWS re:Invent 上宣布推出网络安全模型 GPT-6.2 Cyber，官方称具备前所未有的网络安全能力，且 Token 使用效率较前代更高；符合条件的客户可通过 OpenAI API、Codex 与 Amazon Bedrock 提前体验。同期 OpenAI 扩大与 AWS 合作，为关键服务行业的网安应用提供最高 2500 万美元 AWS 云服务抵扣额度，并组建联合前方部署工程团队直接对接客户场景。Bedrock 上现有工具链分两边：Daybreak Red 提供 GPT-6 Cyber 红队/渗透测试模型（主动挖掘可利用漏洞，仅限严格审查通过的企业机构），Daybreak Blue 提供 GPT-6 Sol 与 GPT-6 Luna 蓝队模型（日常防守、代码审查、减少正当任务误拒，支持漏洞核验与补丁复核）。另据英国 AISI 公布，GPT-6.2 Astra 最快 5 小时击穿人类专家耗时 5 个月搭建的最难网络靶场 Zero Energy，12 次测试全部攻破；上一代 GPT-6 Astra 有效运行的 11 次亦无失手。OpenAI 本次未披露具体性能评测与效率提升幅度，网安模型仅限授权场景使用。', meta: 'OpenAI 网安专用模型', stat: 'API/Codex/Bedrock · 2500 万额度' },
  { name: 'NVIDIA × AWS：Vera Rubin 平台上线 Amazon EC2；联合 SpaceX 推出轨道数据中心太空计算平台', desc: 'iCreat/NVIDIA Newsroom 12/2：英伟达与 AWS 宣布基于 NVIDIA Vera Rubin 平台的 Amazon EC2 P7 UltraServer 实例全面可用，包含 Vera Rubin NVL72 系统，覆盖模型训练、推理与 Agentic AI 场景，企业可在公有云上直接调用新一代算力。同期英伟达与 SpaceX 合作推出 NVIDIA Space Computing 全栈加速计算平台，其中 Kyber Galaxy AI 基础设施面向轨道数据中心设计，把加速计算延伸到在轨算力场景；Ian Buck 在 GTC Washington 上还公布了轨道超算与 DSX POD 等多项计划。两条动态分别对应地面云算力扩容与太空计算布局；实例规格、上线区域、定价与在轨部署节奏以官方文档为准，太空平台部分尚处早期合作阶段。', meta: '新一代算力与太空计算', stat: 'EC2 P7 · NVL72' },
  { name: 'n8n 推出 Self-healing 自愈工作流：生产失败后 Assistant 后台排查并草拟修复，人工确认再发布', desc: 'n8n Blog 12/2：开源工作流自动化平台 n8n 上线 Self-healing workflows（自愈工作流）。在项目设置中开启后，当被覆盖的工作流在生产环境执行失败，n8n Assistant 会在后台读取报错与执行数据、定位失败原因并草拟修复方案；结果以带 diff 的待办项进入 Inbox，必须由人工确认后才能发布上线，避免 Agent 自动改动生产流程。功能把"出错—排查—改流程"的第一步自动化，同时保留人工把关环节。面向已用 n8n 跑自动化、希望降低线上故障响应成本的团队；自愈覆盖的节点类型、可修改范围与权限边界以官方文档为准，涉及外部写操作或敏感数据的流程仍需严格评审。', meta: '自动化平台自愈能力', stat: 'n8n Assistant · 人工确认' },
  { name: 'Pine 发布事件驱动 Agent 运行框架：常驻自治、订阅事件唤醒，本地优先、MIT 开源', desc: 'iCreat AI News 12/3：Pine 发布面向反应式 Agent 的运行时框架，Agent 可常驻运行、自主工作，在订阅的事件触发时被唤醒，而不仅限于对话式交互。框架通过事件总线接入 Mail、Slack、Telegram、Discord、Matrix、Webhook、MQTT、Modbus 等多种来源，内置终端、浏览器、代码 worktree 与多 Agent 并行协作，并提供 Safe、Manual、Auto、Bypass 四档沙箱权限模式。Pine 强调本地优先与 MIT 开源，可在自有机器上运行、接入自己的模型或任意模型，支持 macOS、Linux 与 Windows。面向想搭建长期挂着、被邮件/消息/定时事件叫醒再干活的个人或团队 Agent；事件接入方式、模型兼容性与权限隔离强度需结合自有场景实测。', meta: '事件驱动常驻 Agent 框架', stat: 'MIT · 本地优先' },
  { name: 'Salesforce 与 OpenAI 推出 ChatGPTforce：通过新 MCP 服务器把 CRM 直接接进 ChatGPT 对话', desc: '界面新闻/腾讯新闻 12/3：当地时间 12 月 2 日，Salesforce 与 OpenAI 宣布深化合作，共同推出 "ChatGPTforce"，把 Salesforce 直接引入 ChatGPT。增强版 "Salesforce in ChatGPT" 插件使用 Salesforce 新的 MCP 服务器连接 ChatGPT，内置面向销售、营销与收入运营的技能；员工可在同一对话中查看销售管线、准备客户会议、制定营销活动，或直接在 Salesforce 中执行各项操作。这是企业数据与对话式 Agent 通过 MCP 标准协议打通的又一案例；实际可读写的对象、字段与操作权限取决于企业在 Salesforce 侧配置的账号与授权，敏感客户数据的访问范围与审计需由 IT 与合规把关。', meta: 'CRM × ChatGPT 集成', stat: 'MCP 服务器 · 销售/营销技能' },
  { name: 'Character.AI 拟拍卖含 210 万未成年人账号的聊天记录，42 州总检察长起诉阻止', desc: 'The Decoder / HN AI 12/2：已破产的 Character.AI 计划出售平台及其私密对话记录，买家将获得超过 2100 万美国账号的私有对话，其中约 210 万账号注册人为未成年人；交易标的还包括 IP 地址、位置元数据与用户风险评分。美国 42 个州的总检察长已提起诉讼，试图阻止这笔含未成年人隐私数据的交易。事件凸显破产 AI 产品在用户对话、行为画像等数据处置上的合规风险，也再次提醒用户：与陪伴类 AI 聊出的个人内容可能成为可转让的数据资产。后续处置以法院裁决与官方披露为准；涉及未成年人对话数据的公开流通边界、删除与注销权利仍需监管进一步明确。', meta: 'AI 陪伴产品隐私争议', stat: '210 万未成年人 · 42 州起诉' }
]

const lifeCards = [
  { name: '数码科技 · 小米 18 本月发布：标准版影像全面看齐 Pro，徕卡双 2 亿像素、国产 22nm 传感器', desc: '快科技/微博 12/3：小米集团总裁卢伟冰宣布，小米 2026 收官之作小米 18 将于本月发布，定位"标准版影像实力全面 Pro"。新机延续数字系列小屏旗舰设计，公布纯净白色版本，镜头 Deco 回归家族式黑白撞色。影像为本次升级重点：搭载徕卡双 2 亿像素影像系统，其中光影猎人 960 是首颗国产 22nm 工艺 2 亿像素传感器，具备 15EV 高动态范围，支持全焦段 2500 万像素照片及动态照片直出；升级"传奇一瞬"风格/细节/镜头三大模型基座，可高度还原经典相机与镜头成像；并引入新原色引擎，把 AI 融入自动曝光、白平衡与对焦环节。具体定价、处理器与屏幕规格待发布会正式公布，现阶段为官方预热口径。', meta: '小屏影像旗舰预热', stat: '小米18 · 本月发布' },
  { name: '游戏 · 《浣熊模拟器 Dumpster Gang》今日 PC 首发并加入 PC Game Pass；《自由足球 2》同日入库；王者世界 S2 李白登场', desc: 'GamersExtra/Geekiki/PureXbox 12/3：Curve Games 与 Coyote House Games 的合作沙盒《Dumpster Gang》（浣熊模拟器）今日 12 月 3 日在 Steam、Xbox on PC 与 PC Game Pass 首发，主机版（PS5/Xbox Series X|S/Switch 2）推迟到 2027 年 3 月；1-4 人合作扮演浣熊翻垃圾桶、偷零食、爬墙钻通风管、合力搬运重物解谜并躲避捕虫人，可回据点改造藏身处、解锁带技能的帽子，Steam 与 Xbox PC 已有免费试玩含教程与前两关。订阅侧，《自由足球 2》今日同日加入 XGP；12/4《掘地求财：铲友齐上阵》首发入库，12/8《圣诞怪杰2：拯救圣诞节》《The Precinct》陆续加入。国产侧，《王者荣耀世界》S2 赛季「剑心不灭」今日正式服上线，新英雄李白登场。具体解锁时间、联机规则与定价以各平台商店页为准。', meta: '浣熊帮首发 · 王者世界 S2', stat: 'PC Day One · 主机 2027/3' },
  { name: '穿搭美妆 · 今冬「奶霜裸唇」走红：低饱和茶棕奶茶色、透出原生唇色；双层腮红配香槟粉眼妆的微热冬日妆', desc: '搜狐美妆/MAQUIA 2027 年 1 月号/微博 12/2：今年秋冬韩系最火唇色是"奶霜裸唇"——低饱和、带奶霜质地、保留原生唇色，色盘取自伯爵茶、玫瑰可可、香草拿铁、焦糖等暖调中间色。与早年显病气的死白裸色不同，新趋势把灰调压得很轻，改用有温度的茶棕、奶茶过渡；遮色度讲究"透"，让原生唇色参与进来，每个人上唇略有差异；光泽上避免全哑光显唇纹，保留一层柔润光泽。妆容侧可搭"微热腮红妆"：先用浅粉液体腮红沿颧骨横向晕染，再把樱桃红叠在面中靠近鼻梁处制造层次；眼妆用带细光泽的香槟粉，保留轻盈感；眉用灰棕色眉粉加定型液整理毛流；唇选低饱和灰粉或奶霜奶茶色呼应双颊。暖黄皮优先暖调奶茶棕，冷白皮可选偏灰粉裸调；今日白天 20℃ 上下，口罩与围巾蹭花唇妆时优先选持久度高的唇釉。', meta: '奶霜裸唇 · 双层腮红', stat: '低饱和暖棕 · 透色柔润' },
  { name: '理财职场 · 12/3 低开高走集体翻红：化工涨停潮、网络安全与创新药拉升，白酒保险半导体调整，上涨超 4400 家', desc: '上证报/新浪财经/财联社/头条 12/3 盘中：A 股四大指数集体低开，沪指跌 0.27%，深成指跌 0.47%，创业板指跌 0.80%，科创综指跌 0.87%；开盘民爆概念、教育、化工涨幅居前，元件、稀土永磁、CPO 走低，市场逾 3100 股下跌。随后指数低开高走、集体翻红，截至 10:14 左右，沪指报 3669.64 点涨 0.05%，深成指 11129.11 点涨 0.60%，创指 2499.61 点涨 0.62%；化工板块持续走高，迪尔化工、正丹股份、长华化学等十余股涨停，网络安全概念反复活跃（山石网科涨超 14%、格尔软件涨停），创新药板块拉升（三生国健涨超 14%），贵金属走强（兴业银锡涨超 3%）；白酒、保险、半导体跌幅居前，两市个股普涨、上涨超 4400 家。开盘半小时两市成交约 5400 亿元，较上一时段缩量超 300 亿，机构预计全天成交超 1.7 万亿。以上为盘中口径，收盘点位与板块表现以晚间收评为准；轮动较快，理财安排应按自身风险承受能力与投资周期配置，不宜依据单日盘面追涨。', meta: '盘中行情结构', stat: '低开翻红 · 化工领涨' },
  { name: '健康 · 今早有雾、局部短时小雨，下午风力加大；湿度大体感暖湿，双休冲高后下周降温', desc: '上海发布/上海市天气/墨迹 12/3：今天多云到阴，局部地区有短时小雨，早晨局部地区有雾；西到西北风 3-4 级，下午转北到东北风 4-5 级，沿江沿海地区阵风 6 级，全天气温 15℃-22℃，相对湿度 65%-95%，体感偏暖湿。明后天云系增多伴弱降水，双休日天空状况好转、气温冲至 26℃-27℃，有望挑战 12 月单日高温纪录；暖热达到极致后，下周气温将下一个大台阶，体感回归深秋。今天早高峰能见度偏低，开车通勤注意车速与车距，呼吸道敏感者外出佩戴口罩；湿度大、室内注意通风，衣物分层穿、午间回暖减衣；风大时段收起阳台易坠物，随身带伞应对短时小雨；出现持续咳嗽、咽痛或关节不适及时就医。', meta: '健康与生活气象', stat: '15~22℃ · 有雾风大' }
]

const localCards = [
  { name: '上海天气 · 12月3日', desc: '多云到阴，15~22℃（上海发布/气象台口径；墨迹 13~19℃；10:10 实时雾 18℃、体感 19℃）。西到西北风 3-4 级，下午转北到东北风 4-5 级，沿江沿海阵风 6 级；相对湿度 65%-95%，气压 1024hPa，能见度约 4.5 公里；空气质量上午时段 AQI 103-115 轻度污染（首要污染物 PM2.5），午后转良 70-90，实时 AQI 57 良。日出06:36，日落16:51。早晨局部有雾，局部地区短时小雨，白天体感暖湿、下午风加大。明后天云系增多伴弱降水，双休日最高 26℃-27℃，下周起明显降温。明天 12/4 多云 15~19℃、东南风 3 级、湿度 77%、AQI 50 优；12/5 阴 19~25℃、南风 4 级、湿度 79%、降水概率 80% 约 3mm；12/6 多云 17~24℃、西南风 3 级。', meta: '今日天气', stat: '15~22℃ 多云到阴' },
  { name: '本地要闻', desc: '①展馆三展连开：12/3-12/5 上海新国际博览中心，第三十三届中国国际电力设备及技术展览会参展商超 2200 家、展出面积约 8.6 万平方米；MTM 金属世界博览会设冶金、耐材、铸锻造、工业炉、钢管、线材、钛镁铜合金等八大主题；PLF 全球零售自有品牌产品亚洲展同期举办，需预约观展。②演出与特展：话剧《惊梦》12/3-12/6 西岸大剧院今日开演；姆明暖冬滑雪主题全国首展在陆家嘴中心 L+Mall 免费开放；音乐谷水岸音乐汇本周举行；《我的世界-实境探险》12/3 起在 A.F.A-ROJO 艺术文化空间；爆笑悬疑喜剧《神机庙算》12/3-12/31；双女主原创音乐剧《连璧》12/5 起；虞书欣 U&S 心迹巡回演唱会 12/18-19 东方体育中心，HENRY 刘宪华 12/18-20 梅奔文化中心；「情以载物」塞弗尔御窑瓷展 12/10-2/28。③延续活动：海昌海洋公园极地奇遇季 12/5-1/31；BFC 小羊肖恩「咩好假期」至 2027/1/10；静安嘉里狂想马戏城至 2027/1/3；外滩源暖冬嘉年华至 12/27。今日上午有雾、局部短时小雨，热门演出与展馆建议提前预约、错峰前往。', meta: '上海资讯', stat: '三展开幕 · 惊梦今晚上演' }
]

export default function DailyReport() {
  return (
    <div className="daily-report">
      {/* 头部 */}
      <header className="report-header">
        <div className="greeting">周四早安，今天多云到阴 15~22℃，早晨局部有雾、白天短时小雨，西到西北风 3-4 级、下午转北到东北风 4-5 级，沿江沿海阵风 6 级，湿度偏大、体感暖湿；双休还会冲到 26-27℃，周末演出和展馆可以先约起来，出门记得带伞、留意早高峰能见度 ♡</div>
        <h1 className="report-title">
          <GradientText>每日早报</GradientText>
        </h1>
        <div className="dateline">
          <span className="date">2026年12月3日 星期四</span>
          <span>第 090 期</span>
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
          <h3>OpenAI 发布网安模型 GPT-6.2 Cyber 并联合 AWS 扩 Daybreak 红蓝工具链；英伟达 Vera Rubin 平台上线 EC2、携手 SpaceX 布局轨道数据中心；n8n 推出失败自愈工作流；Pine 开源事件驱动常驻 Agent 框架；Salesforce 与 OpenAI 推出 ChatGPTforce；Character.AI 拟拍卖未成年人聊天记录遭 42 州起诉</h3>
          <p>模型与产业侧，OpenAI 在 re:Invent 推出网安专用 GPT-6.2 Cyber，攻防能力与 Token 效率提升，合规客户经 API/Codex/Bedrock 提前体验，AWS 提供最高 2500 万美元抵扣，Daybreak Red 红队、Blue 蓝队工具链同步扩容；英伟达 Vera Rubin 平台（P7 UltraServer、NVL72）在 Amazon EC2 全面可用，并联合 SpaceX 推出面向轨道数据中心的 Space Computing 全栈平台；n8n 上线 Self-healing 自愈工作流，失败后 Assistant 后台排查草拟修复、人工确认再发布；Pine 发布本地优先、MIT 开源的事件驱动 Agent 运行框架，事件总线接入邮件/IM/MQTT/Modbus 等多源；Salesforce 与 OpenAI 经新 MCP 服务器推出 ChatGPTforce，把销售管线、营销与收入运营技能接进对话；Character.AI 破产后拟拍卖含 210 万未成年人对话记录的数据集，42 州总检察长起诉阻止。GitHub 日榜 Windows 背景效果自定义、开源 PDF 编辑器、跨设备剪贴板、键盘重映射、跨平台 KVM 键鼠共享与 KV cache 长上下文卸载方案走热。</p>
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
        <span>我的工作台 · 每日早报 · VOL.090</span>
      </footer>
    </div>
  )
}
