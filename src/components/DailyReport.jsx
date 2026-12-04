import GradientText from './GradientText'
import SeasonStamp from './SeasonStamp'

const techProjects = [
  { name: 'Quill400 / windows-image-viewer', lang: 'C++', desc: 'bestofgithub 12/4 今日 +965、GitHub 约 1.6K 星：免费开源的 Windows 图片查看器，支持照片浏览、基础编辑、文件夹管理，并可选择播放视频。项目把常见的看图、选图、简单修图与目录导航收进同一个轻量桌面界面，适合替代系统自带照片应用快速翻找与整理本地图片。面向日常整理截图、照片与素材的办公与设计用户；支持的编辑项、格式覆盖范围与视频解码能力以仓库说明为准，RAW 专业格式、批量水印等进阶功能需实测确认。', meta: '开源 Windows 看图工具', stat: 'C++ · 今日 +965' },
  { name: 'riveran0226 / windows-explorer-blur-mica', lang: 'C++', desc: 'bestofgithub 12/4 今日 +870、GitHub 约 1.5K 星：免费开源的 Windows 10/11 资源管理器外观定制工具，可调整文件夹窗口的 Acrylic（亚克力）、Mica（云母）、透明度与背景模糊效果。项目针对文件资源管理器的标题栏与窗口背景做视觉改造，便于在不更换系统主题的前提下统一桌面质感。面向喜欢个性化 Win11 桌面、希望窗口背景与壁纸呼应的用户；系统视觉改造受 DWM 与系统版本限制，部分效果在更新后可能失效，改动前建议保留默认外观备份。', meta: '资源管理器材质定制', stat: 'C++ · 今日 +870' },
  { name: 'flint63-code / gitdesk-windows', lang: 'C#', desc: 'bestofgithub 12/4 今日 +747、GitHub 约 1.4K 星：免费开源的 Windows Git GUI 客户端，提供可视化提交历史、分支管理、SSH 连接与 Git LFS 等功能。项目把命令行里的分支、提交与远程操作做成图形界面，适合不习惯记忆 Git 命令、又需要在桌面管理本地仓库的开发者与协作者。面向个人项目与小团队的日常版本管理；与 GitHub/GitLab/Gitea 等平台的账号集成、大仓库性能与冲突合并辅助能力以仓库文档为准，正式分支操作前建议先在副本上演练。', meta: '开源 Git 图形客户端', stat: 'C# · 今日 +747' },
  { name: 'nocta1554 / windows-video-downloader-gui', lang: 'C++', desc: 'bestofgithub 12/4 今日 +649、GitHub 约 1.3K 星：免费开源的 Windows 视频下载器图形界面，底层基于 yt-dlp，支持 YouTube 及 1000 余个网站的视频抓取。项目把链接粘贴、清晰度选择、字幕与音频提取等流程做成可视化操作，降低命令行下载工具的使用门槛。面向需要离线保存课程、演示与素材的个人用户；仅可下载自身有权保存或处于公共领域的内容，需遵守各网站条款与版权规定，批量下载速率与站点兼容性受网络与源站限制。', meta: 'yt-dlp 图形化下载器', stat: 'C++ · 今日 +649' },
  { name: 'Loris-593 / notebook-fan-control-windows', lang: 'C#', desc: 'bestofgithub 12/4 今日 +627、GitHub 约 1.2K 星：免费开源的 Windows 笔记本风扇控制软件，支持自定义散热配置文件与笔记本温度管理。项目让用户可以按温度区间设定风扇转速曲线，在安静、平衡与强力散热之间切换，缓解轻薄本高负载下过热降频或风扇噪音偏大的问题。面向游戏本、性能本与长期插电办公的用户；不同品牌与机型的 EC 风扇控制接口开放程度不一，激进转速曲线可能增加噪音与耗电，建议先观察默认曲线与表面温度再调整。', meta: '笔记本风扇散热控制', stat: 'C# · 今日 +627' },
  { name: 'Ash793318 / windows-hardware-monitor', lang: 'C#', desc: 'bestofgithub 12/4 今日 +491、GitHub 约 1.1K 星：免费开源的 Windows 硬件监控应用，可查看 CPU、GPU、内存、SSD 的温度、风扇转速与系统性能指标。项目把传感器读数汇总到一个桌面面板，便于在剪辑、编译、游戏等负载场景下实时观察发热与占用情况，及时发现散热瓶颈或异常进程。面向需要排查笔记本/台式机温度与性能状态的用户；传感器覆盖范围取决于主板与显卡开放接口，部分硬盘温度与转速可能无法读取，读数与原厂工具存在小幅偏差属正常现象。', meta: '硬件温度性能监控', stat: 'C# · 今日 +491' }
]

const aiCompanion = [
  { name: 'MiniMax 发布 3T 级开源旗舰 M4：2.74 万亿总参、激活 660 亿，适配昇腾 950DT 与平头哥超节点', desc: '澎湃/科创板日报/腾讯新闻 12/4：MiniMax 于 12 月 3 日发布新一代原生多模态旗舰模型 M4，总参数 2.74 万亿、单 Token 激活 660 亿参数，支持百万 Token 上下文与原生多模态；官方称在编程、ComputerUse、金融与芯片设计等任务处于旗舰领先水平，并在真实软件工程、端到端 Web 开发与模型后训练等评测榜单取得开源模型第一。M4 已在华为昇腾 950DT 与阿里平头哥真武 M890 超节点上完成推理部署与优化：在每位用户生成速度 100 Token/秒条件下，昇腾 950DT 单芯片解码吞吐量达 1589 Token/秒；援引 SemiAnalysis 测试，同 100TPS 口径下其吞吐比英伟达 GB300 上的 Kimi-K3.1 大约 3 倍，而 950DT 的 HBM 容量与算力分别约为 GB300 的 50% 与 13%。开放权重后具备数据与算力条件的企业可在底座上做后训练。受消息带动，12/4 港股 MiniMax 盘中一度涨超 44%、智谱涨超 16%。具体评测口径、开源协议与商用条款以官方模型卡为准。', meta: '开源多模态旗舰', stat: '2.74T 总参 · 660B 激活' },
  { name: 'Cognition 融资逾 30 亿美元、估值 780 亿：Devin 开发商加码团队协作 Agent 与软件安全', desc: 'Reuters/The Star/Unite.AI 12/3：Devin 开发商 Cognition 宣布完成超 30 亿美元融资，估值 780 亿美元，较 2026 年 9 月 E 轮的 480 亿美元提升超 60%；本轮由 Founders Fund、General Catalyst、Lightspeed、Khosla Ventures 与 Avenir 领投。公司称资金将用于打造可作为工程团队一员协作的 AI Agent，并拓展软件安全工具。增长数据方面，自上一轮融资以来每日合并的 Devin 拉取请求数量增长 95%，收入运行率从近 9 亿美元升至逾 14 亿美元；增长最快的产品 Devin Bots 更像长期维护某一软件领域的成员，应用包括让 Android 与 iOS 功能保持同步、把错误报告转化为已发布修复、把 P99 延迟维持在 150 毫秒以下。客户包括英伟达、高盛与奔驰。Agent 自主改动生产代码的边界、安全审核与责任归属仍需企业内部流程把关。', meta: 'AI 编程 Agent 大额融资', stat: '$3B+ · 估值 $78B' },
  { name: '扩散智能开源 Clover-35B-A3B-Preview：MoE 350 亿总参/激活 30 亿，量化版 16GB 显存可跑', desc: '封面新闻/头条 12/4：在广州举行的 2026「读懂中国」国际会议上，扩散智能联合创始人、首席科学家龚珊三透露，自研并开源的扩散语言模型累计下载量已接近 300 万，后续还将推出并开源新款多模态模型。近期推出的 Clover-35B-A3B-Preview 采用混合专家架构，总参数 350 亿、每次推理激活 30 亿参数；团队测试显示量化版本可在 16GB 显存的消费级显卡上运行，生成速度约为同等规模自回归模型的 2 至 3 倍。模型发布后超过七成内测申请来自海外，覆盖葡萄牙、俄罗斯、日本等国；Hugging Face 社区开发者 bartowski 制作了适配 llama.cpp 的 GGUF 量化版，面向苹果芯片的开源项目 Kapitsa 推出可在 Mac 上运行的 4 比特量化版。消费级显卡实测吞吐、长上下文表现与商用许可以模型卡为准。', meta: 'MoE 开源小激活模型', stat: '35B 总参 · 3B 激活' },
  { name: 'Ai2 发布 MolmoWeb 2 视觉网页智能体：4B 至 27B 三档，开源模型权重与训练数据', desc: 'iCreat AI News / Allen Institute for AI Blog 12/3：艾伦人工智能研究所（Ai2）发布 MolmoWeb 2 系列视觉网页智能体，覆盖 4B、中等到 27B 三档尺寸，并开源模型权重与训练数据。该系列面向网页浏览与操作场景，把视觉理解、页面元素识别与任务执行能力纳入端到端智能体；开放训练数据便于研究者复现、微调与对照评测。面向本地或自建网页 Agent 研究者与团队；不同档位的显存需求、浏览器自动化稳定性与可操作站点范围需结合自有场景实测，开源协议与数据使用限制以 Ai2 官方仓库与模型卡为准。', meta: '开源视觉 Web Agent', stat: '4B–27B · 权重+数据开源' },
  { name: 'DeepSeek 上线 AI 系统性风险管理政策：按 L1/L2/L3 分级设定发布与开源策略', desc: '微博/驱动中国 12/3：DeepSeek 官网透明度中心上线《DeepSeek AI 系统性风险管理政策摘要》。文件指出 AI 快速迭代让模型能力持续提升，前沿通用大模型存在产生系统性风险的可能，政策旨在搭建可落地、可迭代的全生命周期风险管控体系，识别、评估并降低相关风险。针对模型高影响力双重用途风险，设置三级管理标准与对应发布策略：L1 级能力弱于同期最强开源权重模型，可正常上线、公开权重；L2 级达到或超过最强开源模型但未到全球前沿水平，发布前需完成红线分析与风险管控并取得审批，开源还需无护栏评测，可考虑分阶段发布；L3 级达到或超过全球前沿水平，必须做红线分析，除非验证留有充足安全余量并留存内部记录，否则不能对外公开模型权重。后续分级名单与执行细则以官方透明度中心更新为准。', meta: '大模型分级安全治理', stat: 'L1/L2/L3 · 全生命周期' },
  { name: 'OpenAI 将 ChatGPT dots 推向全球：Plus/Pro/Business 可用，Enterprise 默认开启并扩至 EEA、英国、瑞士', desc: 'iCreat AI News / OpenAI News 12/3：OpenAI 把 ChatGPT dots（对话中的圆点/任务引导功能）推向全球 Plus、Pro、Business Standard 与 Business Premium 用户，并在 ChatGPT Enterprise 中默认开启，同时扩展到欧洲经济区（EEA）、英国与瑞士市场。dots 用于在对话中引导与承接多步骤任务，帮助用户在同一交互链路内跟踪待办与上下文。面向日常使用 ChatGPT 的付费与企业用户；各档位可用功能、数据处理范围与企业侧关闭/审计选项以 OpenAI 官方说明为准，涉及公司敏感资料时仍应遵守内部数据合规要求。', meta: 'ChatGPT 功能全球开放', stat: 'Plus/Pro/Business · EEA 扩区' }
]

const lifeCards = [
  { name: '数码科技 · 华为 Mate X8 今日 10:08 开售：展开 4.2mm 成华为最薄大折叠，外屏双层 OLED 峰值 12000nits', desc: '新浪财经/微博 12/4：华为 Mate X8 于 12 月 4 日 10:08 正式开售（此前已开启预售）。这代最直观的升级是轻薄：展开状态仅 4.2mm、折叠状态 8.95mm，是华为史上最薄的大折叠。屏幕双线堆料：外屏 6.54 英寸、19.4:9 比例，采用第二代灵珑屏双层 OLED，1% APL 峰值亮度约 12000nits；内屏 8.2 英寸、接近 1:1 方正比例，超透亮折叠内屏峰值约 8000nits。搭载麒麟 9050 Pro 进维芯片，提供紫金锦、苍穹黑等配色；12+512GB 版本 13999 元，典藏版 16GB+2TB 售价 20999 元、12 月 20 日上市。具体供货版本、配色与现货情况以华为官方商城为准，建议下单前核对保修与首发权益。', meta: '旗舰大折叠开售', stat: 'Mate X8 · 4.2mm 展开' },
  { name: '游戏 · HoYoverse《Petit Planet 星布谷地》今日全球上线：PC/手机免费，Switch 2 版 2027；12 月 35 款新游混战', desc: 'UnGeek/GameRant/游戏陀螺 12/4：HoYoverse（米哈游系）休闲生活模拟新作《Petit Planet》（星布谷地）于 12 月 4 日在 Android、iOS 与 PC 全球上线，采用免费游玩，12 月 1 日已开启预载；Switch 2 版本安排在 2027 年。玩家扮演「星球照料者」打理自己的星球，是该工作室少见的家庭向、慢节奏生活模拟品类；跨平台存档与联机策略官方尚未完全公布。行业侧，12 月至少有 35 款手游或 PC 新品上线：腾讯《新三国：荣耀再起》《异人之下》推进中，《异人之下》定档 12 月 17 日全平台公测、预约量突破 4800 万；米哈游《星布谷地》12/4 上线；乐元素《白银之城》12/14；B 站《三国志：王道天下》12/24。各作上线时间、付费模式与配置要求以对应平台商店页为准。', meta: '生活模拟新作首发', stat: 'PC/移动免费 · Switch2 2027' },
  { name: '穿搭美妆 · 冬季节日妆：柔焦波尔多唇 + 酒红睫毛膏，祖母绿首饰与眼影做点缀', desc: 'Who What Wear/Byrdie/微博 12 月号：今年冬日唇妆经典的深酒红、波尔多色走向更柔和的柔焦画法——不必勾锐利唇线，用指腹把口红点拍上唇、晕开边缘，形成「刚咬过」的染色唇（just-bitten stain），从白天通勤到夜晚聚会都更好驾驭。睫毛膏是本季小亮点：酒红或梅子色比纯黑更显眼睛明亮温暖，尤其适合棕瞳，可直接替换黑色，或叠在黑色上做柔和层次。色彩侧，祖母绿成为节日配饰与眼妆的高辨识度点缀，可叠戴绿调首饰，或用一点绿色眼影呼应；另有「雪天使」闪片路线，用白色、银色、香槟色珠光眼影与唇釉营造晶莹感。暖黄皮优先暖调波尔多与金棕，冷白皮可试偏冷梅子与银闪；今日白天 16-19℃，口罩摩擦后优先补涂染唇液或唇釉。', meta: '冬日节日妆容参考', stat: '柔焦红唇 · 酒红睫毛' },
  { name: '理财职场 · 12/4 集体高开：量子科技、电子身份证、数字货币领涨，网络安全与量子概念抢眼，沪指盘中翻红', desc: '上证报/每经/腾讯新闻/Wind 12/4 盘中：A 股四大股指集体高开，沪指涨 0.59%、深成指涨 0.50%、创业板指涨 0.79%、科创综指涨 1.44%；集合竞价约 2902 只个股上涨、1742 只下跌。板块方面，量子科技涨 3.26%、电子身份证涨 2.90%、数字货币涨 1.98%、EDR 概念、贵金属、数据安全、移动支付均涨约 1.8%，半导体涨 1.65%；网络安全、量子科技概念表现抢眼，格尔软件、吉大正元 5 天 4 板，神州信息、电科网安、大唐电信涨停；教育、环氧丙烷、兵装重组、丙烯酸、供销社等跌幅居前。截至 10:06 左右，上证指数报 3672.8 点、涨 0.24%，盘中今开 3685.62、最高 3685.62、最低 3665.73，成交约 2855 亿元。以上为盘中口径，收盘点位与板块表现以晚间收评为准；题材轮动较快，理财安排应结合自身风险承受能力与投资周期，不宜依据单日盘面追涨。', meta: '盘中行情结构', stat: '高开分化 · 量子网安领涨' },
  { name: '健康 · 今早有雾、湿度偏大体感暖湿，午后转晴风缓；双休冲高 25-27℃，下周初转小雨降温', desc: '上海发布/上海市天气/墨迹 12/4：今天多云到阴，局部地区阴有短时小雨，早晨局部有雾；南到东南风 3-4 级（气象台预报东南风 4-5 级），全天气温 13℃-21℃（气象台 15-21℃、墨迹 15-19℃），早晨 09:45 实时雾 16℃、体感 16℃、相对湿度 79%，午后转晴到多云、约 19℃，夜间湿度回升到 90% 上下。明后两天云系变化，双休日最高仍可达 25℃-27℃，12/7 起转小雨、气温下台阶。今早能见度偏低，开车通勤注意车速车距，呼吸道敏感者外出佩戴口罩；湿度大、室内注意通风，衣物分层穿、午间回暖减衣；短时降水随身带伞，出现持续咳嗽、咽痛或关节不适及时就医。', meta: '健康与生活气象', stat: '13~21℃ · 有雾偏暖湿' }
]

const localCards = [
  { name: '上海天气 · 12月4日', desc: '多云到阴，局部地区阴有短时小雨，13~21℃（上海发布/气象台口径；气象台 15~21℃；墨迹 15~19℃；09:45 实时雾 16℃、体感 16℃）。南到东南风 3-4 级（气象台东南风 4-5 级），午后转南风 2-3 级；相对湿度 67%-93%，气压 1023hPa，能见度约 4.7 公里；空气质量 AQI 54 良（白天 54-82 良，首要污染物 PM2.5/PM10）。日出06:37，日落16:51。早晨局部有雾，白天体感暖湿、午后转晴。明天 12/5 多云 19~25℃、南风 4 级、湿度 80%、AQI 65 良；12/6 多云 16~25℃、东北风 2 级、湿度 82%、AQI 70 良、降水概率 80% 约 3mm；12/7 起转小雨、气温回落。', meta: '今日天气', stat: '13~21℃ 多云到阴' },
  { name: '本地要闻', desc: '①展览与光影：「红色印迹·光影永恒」摄影展 12/3-12/5 在上海世博展览馆举行，结合长征胜利 90 周年主题，21 幅获奖作品入选；第四届「闪亮·上海」静安国际光影节在苏河湾亲水平台（浙江路桥与北苏州路交叉口）常态化周周演，像素游戏、花海与童趣乐园光影装置周末可逛；震旦博物馆今日 19:00 举办「文化星期五·博物馆奇妙夜」，免费限 15 组家庭、需小程序预约；普陀区文化馆《集戏·莎盒》戏剧科普系列展今日（12/4）闭幕。②演出排期：荔枝超级演唱会 12/5 19:00 虹口足球场；威神V 12/12 梅奔文化中心；虞书欣 U&S 心迹巡回演唱会 12/18-19 东方体育中心，HENRY 刘宪华 12/18-20 梅奔；张震岳「跟着感觉走」12/24-26 东体；「情以载物」塞弗尔御窑瓷展 12/10-2/28。今日上午有雾、局部短时小雨，热门展览与演出建议提前预约、错峰前往。', meta: '上海资讯', stat: '摄影展周末收尾 · 光影节周周演' }
]

export default function DailyReport() {
  return (
    <div className="daily-report">
      {/* 头部 */}
      <header className="report-header">
        <div className="greeting">周五早安，今天多云到阴 13~21℃，早晨局部有雾、局部短时小雨，南到东南风 3-4 级，湿度偏大、体感暖湿，午后转晴；双休还能冲到 25-27℃，周末展览和演唱会可以先约起来，出门带把伞、留意早高峰能见度 ♡</div>
        <h1 className="report-title">
          <GradientText>每日早报</GradientText>
        </h1>
        <div className="dateline">
          <span className="date">2026年12月4日 星期五</span>
          <span>第 091 期</span>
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
          <h3>MiniMax 发布 3T 级开源旗舰 M4 并完成昇腾与平头哥超节点适配；Cognition 融资逾 30 亿美元、估值 780 亿加码协作 Agent；扩散智能开源 Clover-35B-A3B；Ai2 开源 MolmoWeb 2 视觉 Web Agent；DeepSeek 上线 L1/L2/L3 分级风险管理政策；OpenAI 将 ChatGPT dots 推向全球并扩至 EEA、英国、瑞士</h3>
          <p>模型与产业侧，MiniMax M4 以 2.74 万亿总参、660 亿激活支持百万 Token 原生多模态，已在华为昇腾 950DT 与平头哥真武 M890 超节点推理部署，开放权重；Cognition 以 780 亿美元估值融资超 30 亿美元，Devin Bots 长期维护软件领域并拓展安全业务；扩散智能 Clover-35B-A3B-Preview 量化版可在 16GB 显存消费级显卡运行；Ai2 MolmoWeb 2 覆盖 4B-27B 三档并开源权重与训练数据；DeepSeek 按 L1/L2/L3 分级设定模型发布与开源策略；OpenAI ChatGPT dots 全球开放并扩展至欧洲经济区、英国与瑞士。GitHub 日榜 Windows 看图工具、资源管理器材质定制、开源 Git GUI、yt-dlp 下载器、笔记本风扇控制与硬件监控面板走热。</p>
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
        <span>我的工作台 · 每日早报 · VOL.091</span>
      </footer>
    </div>
  )
}
