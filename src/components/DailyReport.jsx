import GradientText from './GradientText'
import SeasonStamp from './SeasonStamp'

const techProjects = [
  { name: 'morluto / rea', lang: 'TypeScript', desc: 'GitRank 11/29 今日榜第 6、今日约 +1.1K 星：把 Ghidra、Hopper、Kuna 等主流逆向工程工具封装成一套统一 MCP 供 AI Agent 调用，真正打通从应用行为分析到原生二进制逆向的调查链路；面向安全研究、漏洞分析与逆向工程场景，让编码代理在同一个工具面里调度各类反汇编与调试能力，而不是在多个逆向软件之间手工切换。', meta: '逆向工程 Agent MCP', stat: 'TypeScript · 今日 +1.1K' },
  { name: 'jub0t / Concat', lang: 'Rust', desc: 'GitRank 11/29 今日榜新上榜、今日约 +725 星：用 Rust 加 FFmpeg 自研的开源 CapCut 替代品，定位非线性视频编辑器，支持模型上下文协议（MCP）与自由剪辑工作流；面向想用本地开源工具完成短视频粗剪、拼接与导出的创作者。项目仍处早期 0.2.x 阶段，变速、导出与 4K HEVC 等场景可能存在稳定性问题，正式量产前建议自行验证成片质量。', meta: '开源本地视频剪辑', stat: 'Rust · 今日 +725' },
  { name: 'kunkundi / crossdesk', lang: 'C++', desc: 'GitRank 11/29 今日榜、今日约 +626 星：自研 RTP/WebRTC 传输管线搭配 SDL3 渲染的轻量级跨平台远程桌面软件，差异化亮点是提供 Web 客户端访问；面向需要在局域网或跨网环境下远程接入自有设备、又希望保留浏览器即开即用体验的用户。项目当前跨平台输入映射与帧率表现仍在完善，适合自用与方案观察，生产级远程办公场景需另行评估稳定性。', meta: '跨平台 Web 远程桌面', stat: 'C++ · 今日 +626' },
  { name: 'deepseek-ai / deepseek-harness', lang: 'TypeScript', desc: 'GitRank 11/29 今日榜新上榜、今日约 +587 星：DeepSeek 官方推出的 Agent Harness，基于 Cordis 框架构建“一切皆插件”的时空可组合架构，工程规范扎实；面向想搭建可插拔、可复用 Agent 工作流的开发者。仓库仍处开发者预览期，破坏性变更较为频繁，官方提示慎直接用于生产环境，二次开发前建议先跟进其版本路线与兼容性说明。', meta: '官方 Agent 编排框架', stat: 'TypeScript · 今日 +587' },
  { name: 'magnitudedev / magnitude', lang: 'Rust', desc: 'BestOfGitHub 11/29 今日榜、今日约 +477 星：开源分层推理引擎，把模型专家权重从 RAM/SSD 流式加载喂给 GPU，使大模型能在日常 Mac 与 PC 上运行；支持 Apple Silicon、NVIDIA、AMD、Intel 乃至纯 CPU 环境。面向本地部署、显存有限但希望跑较大模型的开发者，思路是用存储分层换取可跑性；实测性能与目录标称可能存在差距，不同硬件上的速度仍需以本地基准测试为准。', meta: '本地分层推理引擎', stat: 'Rust · 今日 +477' },
  { name: 'lemomo-ai / lemo-opuscar', lang: 'JavaScript', desc: 'BestOfGitHub 11/29 今日榜、今日约 +476 星：一套用代码做片的风格工具箱，内置 99 种现成影片风格并支持自定义；每种风格由一段风格提示词加一条完全用代码生成的样片组成，全程不调用视频生成模型。面向想给 AI 编程助手补充视觉风格库、快速产出代码驱动短片样片的创作者与前端开发，风格效果与成片复杂度以项目文档和示例为准。', meta: '代码做片风格工具箱', stat: 'JavaScript · 今日 +476' }
]

const aiCompanion = [
  { name: '中国电信开源千亿模型 Xing4.1-Preview：8192 张昇腾 910C 训完，2850 亿参数百万上下文，32 页训练手册全公开', desc: '量子位/凤凰网科技 11/29：继 9 月开源端侧模型 Xing4.0-29B-A4B 后，中国电信星尘 AGI Lab 放出千亿级主力开源模型 Xing4.1-Preview。模型采用 MoE 架构，总参数 2850 亿、单 token 激活 170 亿，支持百万 token 上下文，主打代码编程与长程复杂 Agent 任务；全程由 8192 张昇腾 910C 配合昇思 MindSpore 训练完成。团队同时公开 32 页技术报告，把架构选型、八千卡集群训练方案与 Agent 后训练方法一并开源，除原生 MindSpore 格式外还提供转换好的 PyTorch 权重。第三方 SuperCLUE 2026 年 11 月评测智能体场景拿到 96.2 分、并列第三，距榜首 0.4 分。', meta: '国产算力千亿开源', stat: '285B MoE · 百万上下文' },
  { name: 'OpenAI 联手 Cisco 开源 Shirudo：给 AI Agent 套上 eBPF 动态“防弹衣”，漏洞空窗期免停机防护', desc: 'AIbase 11/24-29 汇总：OpenAI 与思科合作推出开源项目 Shirudo，定位为 Linux 环境下 AI Agent 的全天候运行时防护层。核心思路是允许 AI Agent 编写动态 eBPF 保护规则，借助 eBPF 在不修改内核的前提下实现运行时安全，从而在漏洞披露到补丁部署之间的空窗期避免系统裸奔或被迫下线；面向运行大量自动化 Agent、需要缩短应急响应时间的团队。项目为开源 Linux 运行时环境，具体规则能力、适用发行版与生产加固建议以官方仓库文档为准。', meta: 'Agent 运行时安全', stat: 'OpenAI × Cisco · eBPF' },
  { name: 'OpenAI 反诉苹果：指控其挖人并窃取硬件机密、挤压供应商，双方对簿公堂至 2027 年 7 月', desc: 'DEV Community/9to5Mac 11/29：11 月 27 日，OpenAI 及其硬件子公司 io Products 与两名前苹果工程师在加州圣何塞联邦法院提交反诉，回应苹果 7 月提起的商业秘密诉讼并否认全部指控。反诉将指控反转，称苹果在夏季反向索取 OpenAI 机密；核心人物为代号 Employee X 的运营岗员工，2025 年 12 月从苹果加入 OpenAI、2026 年 6 月返回苹果，OpenAI 指其约半年内在硬件团队把上百份机密文件发至个人账户，含未发布设备图片、工程制造数据、供应商信息与长期硬件路线图。诉讼还涉及供应商被要求披露合作项目与人员背景等争议；苹果同日声明否认全部指控，称反诉是转移视线。双方援引数据称约 400 名前苹果员工现就职 OpenAI，庭审定于 2027 年 7 月。', meta: '硬件商业秘密诉讼', stat: '反诉立案 · 2027/7 开庭' },
  { name: '马斯克称谷歌有意再向 SpaceX 扩租 AI 算力：已签约 11 万张 GPU、总额约 300 亿美元，Anthropic 仍是更大客户', desc: 'DEV Community/Reuters 11/29：马斯克 11 月 28 日在 X 上发帖称，谷歌已表达向 SpaceX 租用更多 AI 算力的意向，并提到大客户之间谁买得更多尚难判断。监管文件显示，谷歌已签署覆盖约 11 万张 Nvidia GPU 及配套 CPU、内存与基础设施的协议，期限 2026 年 10 月至 2029 年 6 月，月租金约 9.2 亿美元、总额约 300 亿美元，任一方提前 90 天通知可退出。Anthropic 是更大客户：文件与其 IPO 招股书显示，全部产能在 2026 年 12 月交付后合同价值最高约 1205 亿美元、月均约 31 亿美元。SpaceX 已将 AI 基础设施部门更名为 SpaceXSI，6 月上市后该部门贡献公司过半收入；公司同时在德州、亚利桑那投入超 740 亿美元新建数据中心园区。', meta: '算力租赁市场', stat: '11 万 GPU · 约 300 亿美元' },
  { name: '肯尼亚出台 Agent 支付新规：AI 代理转账、转交个人数据须留痕人工审批，配套英国 FCA 可共用同一套管控', desc: 'DEV Community/Wired 11/29：肯尼亚数据保护专员办公室发布 AI 指南终稿，这份 56 页文件在 7 月 36 页草稿基础上经 8 月公开意见征询后定稿。引发全球关注的条款直指代理式商业：AI Agent 在执行金融交易、转账、向第三方共享个人数据或停用用户账号前，必须有记录在案的人工审批，审批本身要留痕而不只是“做过”。Agent 运营方承担六项具体义务，涵盖行为权限边界、暂停与回滚控制、防篡改日志、提示注入测试与指定责任人；受监管的 AI 用途从草稿的四类扩到七类，附件十二类用途中八类须强制风险评估，推荐系统须披露个性化、说明依据并提供反对与非个性化选项，明令禁止对儿童做行为广告画像。该文件目前是指南而非法律、无罚则与执法起始日期；方向上与英国 FCA 11 月 24 日要求登记每个 AI Agent 并可快速停止的规则相互呼应。', meta: 'Agent 监管规则', stat: '人工审批留痕 · 六项义务' },
  { name: 'JetBrains 调查近 2.9 万名开发者：96% 已在工作中使用 AI 工具，46% 感到代码所有权下降，Agent 处理约六成任务', desc: 'AIbase 11/29 汇总 JetBrains 2026 开发者生态报告：在 28,945 名受访者中，在职开发者 96% 已在工作中使用 AI 工具，55% 认为创作感有所提升，46% 报告对自己写出代码的所有权感减弱；Agent 已承担约 60% 的任务，工具格局随 Claude Code 升温而趋于碎片化。不同经验年限开发者在项目上下文与准则文件、规范驱动开发、模块化技能、MCP 集成等采用率上存在差异。报告呈现的是行业调研样本下的主观感受与使用习惯，不代表个体开发效率的因果结论；对团队而言，AI 编码普及后的代码评审、归属与知识沉淀机制正在成为配套课题。', meta: '开发者生态调查', stat: '28,945 人 · 96% 用 AI' }
]

const lifeCards = [
  { name: '数码科技 · 标准版 iPhone 传或推迟至 2027 春季；特斯拉新 FSD 画面被曝由车机端约 1B 扩散模型实时生成', desc: 'RadarAI 11/29 聚合：据当日科技快讯，苹果正酝酿把标准版 iPhone 推迟到 2027 年春季发布，以应对 AI Agent 时代软硬件协同带来的设计与节奏挑战；另一侧，特斯拉新版 FSD 显示画面被曝由车机端约 10 亿参数的扩散模型实时生成，被视为端侧 AI 视频渲染进入量产阶段的信号。两条均属行业传闻与爆料口径，发布节奏、参数规模与上车配置以官方正式发布为准；换机与购车决策仍建议等待官方参数、定价与实测续航/流畅度对比，不宜仅凭传闻下单。', meta: '终端 AI 动态', stat: 'iPhone 传闻 · FSD 端侧渲染' },
  { name: '游戏 · 《空洞骑士丝之歌》免费 DLC「悲恸之海」定档 12/11；NBA 2K27 联动 GTA6 赛季已上线', desc: '新浪游戏/17173/3DM 11/27-28：《空洞骑士：丝之歌》免费 DLC「SEA OF SORROW（悲恸之海）」官宣将于 12 月 11 日上线。《NBA 2K27》放出 GTA6 风格海报官宣联动，第三赛季以罪恶都市为主题，阿德巴约与 Vice City 专属场景 11 月 27 日上线，活动持续至 2027 年 1 月 15 日共七周。其他新作方面，《影之刃零》发售后 Steam 在线峰值超 77 万；米哈游种田模拟新作《星布谷地》定档 12 月 4 日公测；日本独立团队《只管拔草》11 月 27 日登陆 Steam，最多 6 人联机拔除杂草。具体解锁时间、联机规则与定价以各平台商店页为准。', meta: '新作与联动动态', stat: '丝之歌 DLC · NBA2K27×GTA6' },
  { name: '穿搭美妆 · AW26 唇妆主打 oxblood 酒红褐紫，巧克力棕走哑光麂皮羊绒质感；同色系叠穿最稳妥', desc: '时尚芭莎/Lipseek/MOJEH/The Handbook 10-11 月趋势汇总：本季唇妆的主角是 oxblood（牛血红/酒红褐紫），深红红棕紫调在 Elie Saab、Saint Laurent、Carven 等秀场集中出现，哑光、亮面或唇线加润唇膏叠涂都成立；Ulta 秋冬指南同样把酒红与 oxblood 列为本季 defining shade。服装端巧克力棕被视为新的黑色，重点是加倍浓郁、略带微苦，麂皮、羊绒、针织等哑光材质更能把深巧的醇厚锁住；搭配上酒红配巧克力棕是最易上手的暖调同色系，巧克力棕配钴蓝是本季最强对比，橄榄绿配酒红则偏安静利落。日常建议一次只取一个趋势色或材质，与衣柜基础款混用，避免全身高饱和。', meta: '秋冬唇妆与配色', stat: 'Oxblood 唇 · 哑光棕调' },
  { name: '理财职场 · 11/27 放量大涨后 28 日高位回吐：创业板指收跌约 3.96%、成交缩至 1.67 万亿；融资保证金比例 30 日起降至 80%', desc: 'GMT EIGHT 收评/环球时报/每日经济新闻 11/28-29：11 月 27 日双创板块历史级大涨后，28 日 A 股高位震荡回吐，海外财经快讯口径上证指数跌约 1.1%、深成指跌约 2.57%、创业板指跌约 3.96%、科创 50 跌约 2.6%；两市成交约 1.67 万亿元，较上一交易日缩量约 4635 亿元，全市场超 4700 只个股下跌。板块上种植林业、公路铁路运输、电力、粮食概念与银行逆势领涨，元件、CPO、电子化学品、PCB、光纤等前一日热门赛道回调。政策面，经证监会批准，沪深北交易所融资保证金比例下限自 11 月 30 日起由 100% 降至 80%，测算理论上可带来增量资金近 4000 亿元。短期板块轮动与情绪波动明显，杠杆与追涨风险同步上升，理财安排应按自身风险承受能力与投资周期配置。', meta: '市场行情与政策', stat: '成交 1.67 万亿 · 保证金 80%' },
  { name: '健康 · 今日昼夜温差超 9℃、上午局部有雾，火险 4 级偏干燥；晨晚保暖润燥，通勤留意能见度', desc: '上海中心气象台/上海市天气 11/29 发布：今天晴到多云，上午以前局部地区有雾，西北风 3-4 级、上午转东南风 3-4 级，沿江沿海 4-5 级；早间市区起步约 7℃、郊区 0~3℃，白天最高约 16℃，昼夜温差大。全天相对湿度 30%-75%，空气偏干，火险等级气象指数 4 级、易燃。外出建议沿用“内层保暖 + 中间层 + 防风外套”的分层穿法，午间回暖可减衣、早晚与沿江风大处及时添衣；呼吸道敏感者注意补水润唇、多喝温水；晨雾时段驾车骑行留意能见度、放慢车速；室内外注意用电用火安全，山林与干草区域严禁明火。出现持续咳嗽、咽痛或关节不适及时就医。', meta: '健康与生活气象', stat: '7~16℃ · 雾 · 火险 4 级' }
]

const localCards = [
  { name: '上海天气 · 11月29日', desc: '晴到多云，7~16℃（墨迹口径 7~17℃；09:50 实时晴 10℃、体感 8℃）。西北风 3-4 级上午转东南风 3-4 级，沿江沿海地区 4-5 级；相对湿度 47%（区间 30%-75%），气压 1032hPa，能见度约 19.3 公里；空气质量实时 AQI 60 良，下午（12-20 时）35-55 首要污染物 PM10、优到良，夜间（20 时-次日 06 时）45-65 首要污染物 PM10、优到良。日出06:33，日落16:51。上午以前局部地区有雾，火险等级 4 级易燃。明天 11/30 晴 11~22℃、南风 2 级、湿度 61%、AQI 50 优；12/1 多云 16~23℃、东南风 2 级、AQI 55 良。', meta: '今日天气', stat: '7~16℃ 晴到多云' },
  { name: '本地要闻', desc: '①周末市集与快闪（今日多为本周末场）：杨浦大学路 KIC 创智天地跨年季 11/27-2027/1/3，纽赛「新雪期，新气象」限时快闪持续至 12/27，12/19-20 另有大学路限时步行街主题市集；外滩源暖冬嘉年华 11/25-12/27，周日 12:00-22:00 开放，园内为姆明暖冬滑雪主题全国首展；长宁来福士圣诞巡游市集与冬日发酵市集 11/27-29 11:00-20:00 今日收官；浦东尚悦湾 GALA MARKET 暖冬市集 11/28-29 13:00-19:00 今日末场；八号桥艺术空间 1908 粮仓茸茸宠物市集 11/28-29 11:00-20:00 今日收官；静安嘉里中心小羊肖恩主题装置 11/28 起在 JAKC 南广场免费展出。②展览与演出：中文原创音乐剧《海上钢琴师》11/27-29 上海文化广场今日末场；西岸美术馆 × 蓬皮杜「计算万千世界」展至 2027/2/14，上海美术馆西馆「岁时寒玉·溥心畬书画特展」持续展出；金山三百里田园综合体 11/28-29 免费入园。周末出行注意晨雾与早晚降温，热门市集建议错峰前往。', meta: '上海资讯', stat: '暖冬市集末场 · 跨年季' }
]

export default function DailyReport() {
  return (
    <div className="daily-report">
      {/* 头部 */}
      <header className="report-header">
        <div className="greeting">周日早安，今天晴到多云 7~16℃，上午局部有雾、西北风转东南风 3-4 级，白天回暖到 16℃，早晚只有 7℃ 上下、郊区更冷；空气偏干、火险 4 级，出门记得分层保暖、随身带件厚外套，晴好天气适合逛市集看展 ♡</div>
        <h1 className="report-title">
          <GradientText>每日早报</GradientText>
        </h1>
        <div className="dateline">
          <span className="date">2026年11月29日 星期日</span>
          <span>第 086 期</span>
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
          <h3>中国电信 8192 张昇腾训出 285B 开源模型 Xing4.1-Preview；OpenAI 联手 Cisco 开源 Agent 运行时防护 Shirudo；OpenAI 反诉苹果窃取硬件机密；谷歌已向 SpaceX 租约 11 万张 GPU、总额约 300 亿美元；肯尼亚立规矩 Agent 转账须人工审批留痕；JetBrains 调查 96% 开发者已用 AI 工具</h3>
          <p>产业与开源侧，中国电信星尘 AGI Lab 放出千亿级开源模型 Xing4.1-Preview，2850 亿总参/170 亿激活、百万上下文，全程由 8192 张昇腾 910C 加 MindSpore 训练，权重与 32 页训练手册一并公开；OpenAI 与思科合作开源 Shirudo，用 eBPF 动态规则为 Linux 上的 Agent 提供漏洞空窗期免停机防护。商业与监管侧，OpenAI 在圣何塞联邦法院反诉苹果挖人并索取硬件机密，庭审定于 2027 年 7 月；马斯克称谷歌有意再向 SpaceX 扩租算力，现有协议约 11 万张 GPU、总额约 300 亿美元，Anthropic 仍是更大客户；肯尼亚 ODPC 终稿要求 Agent 转账、转交个人数据前须留痕人工审批。开发者生态侧，JetBrains 调研近 2.9 万人，96% 在职开发者已用 AI 工具、46% 代码所有权感下降、Agent 承担约六成任务。GitHub 日榜逆向 MCP、Rust 视频剪辑、Web 远程桌面、官方 Agent Harness、本地分层推理引擎与代码做片风格工具箱等项目走热。</p>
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
        <span>我的工作台 · 每日早报 · VOL.086</span>
      </footer>
    </div>
  )
}
