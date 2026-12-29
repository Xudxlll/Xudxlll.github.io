/* ==========================================================================
   Bilingual Content Store (Default: zh | Toggle: en)
   Single proofs jump directly in a new tab; multi-doc packs open a tabbed viewer.
   ========================================================================== */

const POLYU_FINTECH_NEWS_URL =
  "https://www.polyu.edu.hk/ama/news-and-events/news/2026/20261126_msc-students-won-3rd-prize-in-china-fintech-competition/";

const PROOF_URLS = {
  polyuOffer: "assets/proofs/proof-polyu-offer.jpg",
  fintech2026: "assets/proofs/proof-fintech-2026.jpg",
  tarena2026: "assets/proofs/proof-tarena-2026.jpg",
  merit2024: "assets/proofs/proof-merit-2024.jpg",
  enterprise2024: "assets/proofs/proof-enterprise-2024.jpg",
  eastmoney2024: "assets/proofs/proof-eastmoney-2024.jpg",
  ielts: "assets/proofs/proof-ielts.jpg",
  jxnuHonors: "assets/proofs/proof-jxnu-honors.jpg",
  jxnuTranscriptZh: "assets/proofs/jxnu-transcript-zh.pdf",
  jxnuTranscriptEn: "assets/proofs/jxnu-transcript-en.pdf",
  paperFrlPdf: "assets/papers/kang2025-ceo-financialization.pdf",
  paperEsgPdf: "assets/papers/xu2024-digital-transformation-esg.pdf"
};

window.PROOF_GALLERIES = {
  cambridge: {
    redacted: false,
    title: {
      zh: "剑桥大学跨学科暑期学校 · 证书、成绩单与推荐信",
      en: "Cambridge Interdisciplinary Summer School · Certificates & References"
    },
    items: [
      {
        src: "assets/proofs/proof-cambridge-cert.jpg",
        label: { zh: "结业证书", en: "Certificate" }
      },
      {
        src: "assets/proofs/proof-cambridge-grade.jpg",
        label: { zh: "成绩单 (A- / 83)", en: "Grading Report (A-)" }
      },
      {
        src: "assets/proofs/proof-cambridge-rec-individual.jpg",
        label: { zh: "优秀个人推荐信", en: "Individual Reference" }
      },
      {
        src: "assets/proofs/proof-cambridge-rec-team.jpg",
        label: { zh: "优秀小组推荐信", en: "Winning Team Reference" }
      }
    ]
  },
  jxnuDocs: {
    redacted: false,
    title: {
      zh: "江西师范大学 · 学历、学位与学籍证明",
      en: "Jiangxi Normal University · Degree & Verification Certificates"
    },
    itemsByLang: {
      zh: [
        { src: "assets/proofs/proof-jxnu-diploma.jpg", label: "毕业证书" },
        { src: "assets/proofs/proof-jxnu-honors.jpg", label: "荣誉学士学位证" },
        { src: "assets/proofs/proof-jxnu-edu-zh.jpg", label: "学历电子注册备案表" },
        { src: "assets/proofs/proof-jxnu-deg-zh.jpg", label: "学位在线验证报告" },
        { src: "assets/proofs/proof-jxnu-roll-zh.jpg", label: "学籍在线验证报告" }
      ],
      en: [
        { src: "assets/proofs/proof-jxnu-edu-en.jpg", label: "Qualification Verification (EN)" },
        { src: "assets/proofs/proof-jxnu-deg-en.jpg", label: "Degree Verification (EN)" },
        { src: "assets/proofs/proof-jxnu-diploma.jpg", label: "Graduation Certificate" },
        { src: "assets/proofs/proof-jxnu-honors.jpg", label: "Honors Bachelor's Degree" },
        { src: "assets/proofs/proof-jxnu-roll-zh.jpg", label: "Enrollment Verification" }
      ]
    }
  }
};

window.SITE_CONTENT = {
  zh: {
    meta: {
      htmlLang: "zh-CN",
      title: "徐嘉皓 (Jiahao Xu) - 个人学术主页",
      brand: "徐嘉皓",
      copiedEmail: "已复制邮箱：13044955627@163.com",
      paperBtn: "论文原文 (DOI)",
      pdfBtn: "查看 PDF",
      modalOpenNewTab: "新标签页打开",
      modalRedacted: "仅证件号后四位脱敏",
      footerLeft: "© 2026 徐嘉皓 (Jiahao Xu)",
      footerRight: "托管于 GitHub Pages · 中英双语学术主页"
    },
    nav: [
      { id: "about-me", label: "个人简介" },
      { id: "news", label: "最新动态" },
      { id: "publications", label: "论文成果" },
      { id: "projects", label: "核心项目" },
      { id: "internships", label: "实习经历" },
      { id: "education", label: "教育背景" },
      { id: "honors", label: "荣誉奖项" }
    ],
    sidebar: {
      name: "徐嘉皓",
      subname: "Jiahao Xu",
      bio: "香港理工大学 · 量化金融与金融科技硕士在读",
      location: "香港 · 深圳",
      emailLabel: "13044955627@163.com",
      emailTitle: "点击复制邮箱",
      platformLabel: "QuantWork 平台"
    },
    headings: {
      about: "个人简介",
      news: "🔥 最新动态",
      publications: "📝 论文成果",
      projects: "🧩 核心项目",
      internships: "💻 实习经历",
      education: "📖 教育背景",
      honors: "🏅 荣誉奖项与技能"
    },
    aboutParagraphs: [
      `我是<strong>徐嘉皓（Jiahao Xu）</strong>，目前就读于 <a class="org-chip org-chip--polyu" href="https://www.polyu.edu.hk/ama/" target="_blank" rel="noopener noreferrer"><img class="org-chip__logo" src="assets/images/logo-polyu.png" alt="PolyU">香港理工大学</a> 计算机及数学科学学院应用数学系，攻读<a href="${PROOF_URLS.polyuOffer}" target="_blank" rel="noopener noreferrer"><strong>量化金融与金融科技（Quantitative Finance &amp; FinTech）</strong></a>硕士学位（预计 2027 年 3 月毕业，GPA <strong>4.0/4.3</strong>，年级 <strong>Top 5%</strong>）。`,
      `此前，我于 2025 年本科毕业于 <a class="org-chip org-chip--jxnu" href="https://www.jxnu.edu.cn/" target="_blank" rel="noopener noreferrer"><img class="org-chip__logo" src="assets/images/logo-jxnu.png" alt="JXNU">江西师范大学</a> 财政金融学院国际会计学（ISEC）专业（年级 <strong>Top 10%</strong>），获<button type="button" class="inline-proof-link" data-proof-open="jxnuDocs"><strong>荣誉学士学位</strong></button>、优秀毕业生与优秀毕业论文；2024 年暑期赴英国<button type="button" class="inline-proof-link" data-proof-open="cambridge"><strong>剑桥大学跨学科夏校</strong></button>并获优秀个人及优秀小组双封推荐信。我也曾在<strong>深圳市德远投资有限公司</strong>与<strong>东北证券</strong>数字金融部实习，兼具财务分析功底与量化建模经验。`,
      `<strong>研究与实践方向：</strong>关注<strong>量化研究与多因子建模</strong>、<strong>衍生品波动率与风控</strong>，以及 <strong>AI 辅助投研工具</strong>。近期我独立开发并上线了个人量化投研平台 <a href="https://quantwork.space" target="_blank" rel="noopener noreferrer"><strong>QuantWork</strong></a>，将行情财务数据、策略回测与 AI 研报辅助整合到同一工作台，方便自己和个人研究者更高效地验证想法。`,
      `<strong>交流与机会：</strong>长期欢迎关于量化研究、金融市场与数据应用的交流探讨；目前意向在<strong>深圳</strong>发展，重点关注<strong>量化金融</strong>、<strong>券商方向</strong>、<strong>商业分析与数据分析</strong>，以及<strong>运营或产品</strong>相关机会，欢迎通过 <a href="mailto:13044955627@163.com">邮件联系</a>。`
    ],
    news: [
      {
        date: "2026.10",
        html: `🏆 获<a href="${POLYU_FINTECH_NEWS_URL}" target="_blank" rel="noopener noreferrer"><strong>第五届中国研究生金融科技创新大赛全国三等奖</strong></a>（商品期权风险监控与预警原型，获港理工应用数学系官网报道）。`
      },
      {
        date: "2026.09",
        html: `💼 加入<strong>深圳市德远投资有限公司</strong>担任量化研究实习生，开展股指期货（IF）跨期与股指期权（IO）波动率择时研究。`
      },
      {
        date: "2026.09",
        html: `🎖️ 获颁<strong>香港理工大学应用数学系优秀授课型研究生奖学金</strong>。`
      },
      {
        date: "2026.07",
        html: `🥈 独立搭建的金融研究 AI 工作流（百度千帆 + 广发证券财经 MCP）获 <a href="${PROOF_URLS.tarena2026}" target="_blank" rel="noopener noreferrer"><strong>AIDTN2605 全国项目峰会第二名</strong></a>。`
      },
      {
        date: "2026.01",
        html: `🚀 独立开发并上线个人量化投研平台 <a href="https://quantwork.space" target="_blank" rel="noopener noreferrer"><strong>QuantWork</strong></a>，整合行情数据、回测引擎与 AI 辅助研报流程。`
      },
      {
        date: "2025.09",
        html: `🎓 入学<a href="${PROOF_URLS.polyuOffer}" target="_blank" rel="noopener noreferrer"><strong>香港理工大学</strong></a>应用数学系，攻读量化金融与金融科技硕士学位。`
      },
      {
        date: "2025.06",
        html: `💼 加入<strong>东北证券</strong>数字金融部担任宏观及策略研究员（实习生），参与宏观指标库维护与股债阶段复盘。`
      },
      {
        date: "2025.06",
        html: `🎓 毕业于<strong>江西师范大学</strong>，获<button type="button" class="inline-proof-link" data-proof-open="jxnuDocs"><strong>荣誉学士学位</strong></button>、优秀毕业生及优秀毕业论文。`
      },
      {
        date: "2025.01",
        html: `📄 合作论文 <a href="${PROOF_URLS.paperFrlPdf}" target="_blank" rel="noopener noreferrer"><em>CEO financial background and corporate financialization</em></a> 正式发表于 <strong>Finance Research Letters</strong>（SSCI 二区 / Q1）。`
      },
      {
        date: "2024.08",
        html: `🏛️ 赴英国<button type="button" class="inline-proof-link" data-proof-open="cambridge"><strong>剑桥大学（Murray Edwards College）跨学科暑期学校</strong></button>，总评 <strong>A-（Excellent）</strong>，获优秀个人与优秀小组双封教授推荐信。`
      },
      {
        date: "2024.08",
        html: `📄 独立一作论文发表于 <a href="${PROOF_URLS.paperEsgPdf}" target="_blank" rel="noopener noreferrer"><strong>AEDMR 2024</strong></a>（EI 检索）。`
      },
      {
        date: "2024.06",
        html: `🏆 带队获 <a href="${PROOF_URLS.enterprise2024}" target="_blank" rel="noopener noreferrer"><strong>2024 年全国企业竞争模拟大赛全国一等奖</strong></a>（数智沙盘赛道）。`
      }
    ],
    publications: [
      {
        badge: "FRL 2025 · SSCI",
        image: "assets/images/paper-frl-2025.svg",
        imageAlt: "CEO financial background and corporate financialization 机制图",
        title: "CEO financial background and corporate financialization",
        authorsHtml: `Dan Kang, <span class="me">Jiahao Xu</span>, Qiye Tong, Jiayan Li*`,
        venueHtml: `<em>Finance Research Letters</em>, Vol. 71, 106382, Jan 2025`,
        summary: "基于 2008–2022 年中国 A 股上市公司面板数据，采用固定效应回归、稳健性与异质性检验，实证揭示具有金融背景的 CEO 通过提升管理者过度自信与缓解企业融资约束显著促进企业金融化，且该效应在非国有企业和低现金流企业中更为突出。",
        doi: "https://doi.org/10.1016/j.frl.2024.106382",
        pdfUrl: PROOF_URLS.paperFrlPdf,
        roleTag: "SSCI Q1 · 二作"
      },
      {
        badge: "AEDMR 2024 · EI",
        image: "assets/images/paper-esg-2024.svg",
        imageAlt: "企业数字化转型与 ESG 表现门槛效应研究图",
        title: "Exploring the Mechanisms of Corporate Digital Transformation's Impact on ESG Performance in the Context of Dual Carbon Goals: Evidence from China",
        authorsHtml: `<span class="me">Jiahao Xu</span>*`,
        venueHtml: `<em>Advances in Economic Development and Management Research (AEDMR)</em>, Vol. 3(1), pp. 58–63, Aug 2024`,
        summary: "基于 2015–2021 年 24,643 个中国 A 股样本，结合年报文本数字化指标、华证 ESG 评级与财务治理变量，通过多元回归、分位数回归、Bootstrap 重抽样与共线性诊断，证实企业数字化转型对 ESG 表现存在显著正向促进与门槛放大效应。",
        doi: "https://doi.org/10.61935/aedmr.3.1.2024.p58",
        pdfUrl: PROOF_URLS.paperEsgPdf,
        roleTag: "EI · 独立一作"
      }
    ],
    projects: [
      {
        featured: true,
        image: "assets/images/proj-quantwork.jpg",
        category: "QUANT WORKBENCH",
        period: "2026.01 – 至今",
        title: "QuantWork 个人量化投研平台",
        titleUrl: "https://quantwork.space",
        highlight: "🚀 独立全栈上线 · 产品定义与开发",
        desc: "从 0 到 1 独立开发并上线的 Web 量化投研工作台。整合行情与财务看板、自定义因子库及单因子分层/多因子/信号策略三类贴近实盘约束的回测流程，同时集成 AI 投研助手，将本地数据查询、联网资讯检索与结构化研报生成串联起来，提升日常研究效率。",
        tags: ["Python", "SQL", "Backtesting", "AI Workflow"],
        linkUrl: "https://quantwork.space",
        linkLabel: "quantwork.space (内测)"
      },
      {
        featured: false,
        image: "assets/images/proj-options-risk.svg",
        category: "DERIVATIVES RISK CONTROL",
        period: "2026.07 – 2026.08",
        title: "商品期权风险监控与预警原型",
        titleUrl: PROOF_URLS.fintech2026,
        highlight: "🏆 第五届中国研究生金融科技创新大赛 全国三等奖",
        desc: "面向期货公司商品期权风控场景，开发覆盖 35 个商品品种的量化监控原型。清洗 15 分钟频报价，基于总方差框架拟合隐含波动率曲面与网格化 Greeks 风险曲面，提取期限结构、报价约束与 Greeks 集中度等 12 项证据，结合分位阈值与状态机输出 0–3 级可追溯预警。",
        tags: ["Python", "IV Surface", "Greeks", "Risk Control"],
        linkUrl: POLYU_FINTECH_NEWS_URL,
        linkLabel: "港理工官网报道"
      },
      {
        featured: false,
        image: "assets/images/proj-csi1000.svg",
        category: "QUANTITATIVE RESEARCH",
        period: "2026.09 – 2026.11",
        title: "中证 1000 多因子选股研究",
        titleUrl: "https://github.com/Xudxlll/csi1000-multifactor-research",
        highlight: "📈 RankICIR 年化 17.07% · 累计收益 35.52%",
        desc: "基于中证 1000 历史成分股日线构建候选因子库，对比 RankICIR 与 Elastic Net 滚动特征筛选（每年最多选 8 因子）。在含整手、佣金、印花税、滑点与 ST 约束的回测中（2024.11–2026.11，持股 50 只、20 日调仓）：RankICIR 最大回撤 16.64%；Elastic Net 年化 11.58%、最大回撤 13.97%。",
        tags: ["Multi-Factor", "RankICIR", "Elastic Net", "A-Share"],
        linkUrl: "https://github.com/Xudxlll/csi1000-multifactor-research",
        linkLabel: "GitHub 开源仓库"
      },
      {
        featured: false,
        image: "assets/images/proj-ai-workflow.svg",
        category: "AI WORKFLOW · MCP",
        period: "2026.06 – 2026.07",
        title: "金融研究 AI 工作流（百度千帆 + MCP）",
        titleUrl: PROOF_URLS.tarena2026,
        highlight: "🥈 AIDTN2605 全国项目峰会 第二名",
        desc: "面向金融信息检索与研报生成需求，独立完成场景梳理、意图识别分支路由与百度千帆工作流搭建。接入百度搜索与广发证券财经 MCP，实现从自然语言提问、外部财经工具调用到结构化深度研究报告生成的自动化闭环。",
        tags: ["Baidu Qianfan", "MCP", "Intent Routing", "Report Gen"]
      },
      {
        featured: false,
        image: "assets/images/proj-yolo-kline.svg",
        category: "COMPUTER VISION · CHARTS",
        period: "2026.05 – 2026.06",
        title: "基于 YOLOv8 的 K 线价格形态检测系统",
        highlight: "🎯 6 类经典技术形态自动定位与视频流可视化",
        desc: "基于开源项目完成预训练模型部署、推理与解析，支持头肩顶/底、双顶/底、三角形等六类图表形态的截图及视频检测标注；跨多图表样式、缩放比例与时间周期开展置信度及 IoU 阈值消融测试，系统评估模型误检与漏检边界。",
        tags: ["YOLOv8", "PyTorch", "OpenCV", "Technical Patterns"]
      },
      {
        featured: false,
        image: "assets/images/proj-portfolio.svg",
        category: "PORTFOLIO OPTIMIZATION",
        period: "2025.10 – 2025.11",
        title: "多资产组合优化与滚动回测研究",
        titleUrl: "https://github.com/Xudxlll/multi-asset-portfolio-backtest",
        highlight: "📊 955 交易日 · 5 档成本与协方差收缩对照",
        desc: "使用 Python 搭建 6 资产不做空、满仓及权重上限约束研究流程，对比等权、最小方差与最大夏普策略；实现 126 日滚动估计与月度再平衡，精细处理信号成交时序与持仓漂移，以夏普、最大回撤、VaR/CVaR 和换手率全面评估稳健性。",
        tags: ["Mean-Variance", "Covariance Shrinkage", "VaR/CVaR", "Python"],
        linkUrl: "https://github.com/Xudxlll/multi-asset-portfolio-backtest",
        linkLabel: "GitHub 开源仓库"
      }
    ],
    internships: [
      {
        org: "深圳市德远投资有限公司",
        role: "量化研究实习生",
        meta: "2026.09 – 2026.12 · 深圳",
        bullets: [
          "<strong>股指期货跨期策略研究：</strong>整理沪深 300 股指期货（IF）多源行情及成分股分红数据，修正跨期贴水率口径；搭建含手续费、滑点及盘口流动性的回测框架，检验多合约配对样本内外套利表现，并将信号延伸至空头套保动态移仓以降低换月成本。",
          "<strong>股指期权隐含信息择时研究：</strong>基于沪深 300 股指期权（IO）日线构建波动率曲面，提取偏斜度与期限结构等隐含特征，通过实盘口径合约换月回测与稳健性检验识别信号边界，输出可复现代码与实证报告。"
        ]
      },
      {
        org: "东北证券 · 数字金融部",
        role: "宏观及策略研究员（实习生）",
        meta: "2025.06 – 2025.08 · 上海",
        bullets: [
          "<strong>宏观指标库维护与数据跟踪：</strong>搜集整理宏观经济及股债行情数据，统一口径并按发布日期对齐，维护团队宏观指标跟踪库及常规可视化图表，支持月度宏观数据点评更新。",
          "<strong>市场阶段复盘与报告支持：</strong>围绕增长、通胀与流动性主线梳理不同阶段股债表现统计特征，协助完成专题报告文献整理、数据校对及资料归档。"
        ]
      },
      {
        org: "佛山市瑞志会计师事务所 · 审计部",
        role: "审计助理",
        meta: "2024.12 – 2025.01 · 佛山",
        bullets: [
          "协助开展凭证抽查、银行函证核对及存货、固定资产科目审计底稿整理，参与审计报告附注编制；使用 Excel 完成账龄分析及固定资产、无形资产折旧摊销测算。"
        ]
      },
      {
        org: "中国农业银行 · 深圳龙华支行",
        role: "实习生",
        meta: "2023.06 – 2023.08 · 深圳",
        bullets: [
          "在个人贷款部门协助客户经理开展贷款审批、客户沟通及线下资产查验，同时承担网点大堂业务咨询与日常服务支持。"
        ]
      }
    ],
    education: [
      {
        logo: "assets/images/logo-polyu.png",
        logoAlt: "香港理工大学校徽",
        schoolHtml: `<a href="${PROOF_URLS.polyuOffer}" target="_blank" rel="noopener noreferrer">香港理工大学 (The Hong Kong Polytechnic University)</a>`,
        period: "2025.09 – 2027.03（预计）",
        degreeHtml: `计算机及数学科学学院 · 应用数学系 · <a href="${PROOF_URLS.polyuOffer}" target="_blank" rel="noopener noreferrer">量化金融与金融科技（全日制硕士）</a>`,
        badges: [
          { text: "GPA 4.0 / 4.3" },
          { text: "年级 TOP 5%" },
          { text: "优秀授课型研究生奖学金", amber: true }
        ],
        detail: "核心课程：衍生品定价、投资组合管理、算法交易、固定收益与信用风险、时间序列分析与机器学习/深度学习金融建模。"
      },
      {
        logo: "assets/images/logo-jxnu.png",
        logoAlt: "江西师范大学校徽",
        schoolHtml: `<button type="button" class="inline-proof-link" data-proof-open="jxnuDocs">江西师范大学 (Jiangxi Normal University)</button>`,
        period: "2021.09 – 2025.06",
        degreeHtml: `财政金融学院 · <button type="button" class="inline-proof-link" data-proof-open="jxnuDocs">国际会计学 (ISEC) · 管理学学士（全日制）</button>`,
        badges: [
          { text: "GPA 3.65 / 4.0", href: PROOF_URLS.jxnuTranscriptZh },
          { text: "年级 TOP 10%" },
          { text: "荣誉学士学位", amber: true, proofId: "jxnuDocs" },
          { text: "优秀毕业生 & 优秀论文", amber: true }
        ],
        detail: `本科毕业论文：《“双碳”背景下社会责任履行对企业绿色创新的影响研究——来自重污染行业 A 股上市公司的经验证据》；附<a href="${PROOF_URLS.jxnuTranscriptZh}" target="_blank" rel="noopener noreferrer">官方成绩验证报告</a>及<button type="button" class="inline-proof-link" data-proof-open="jxnuDocs">毕业证、学位证与学信网验证材料</button>。`
      },
      {
        logo: "assets/images/logo-cambridge.png",
        logoAlt: "剑桥暑期夏校徽章",
        schoolHtml: `<button type="button" class="inline-proof-link" data-proof-open="cambridge">剑桥大学跨学科暑期学校 (Murray Edwards College, Cambridge)</button>`,
        period: "2024.08",
        degreeHtml: `商业、经济与管理方向 · <button type="button" class="inline-proof-link" data-proof-open="cambridge">暑期学术交流项目（全英文授课）</button>`,
        badges: [
          { text: "总评 A- (83 / 4.50 · Excellent)", proofId: "cambridge" },
          { text: "优秀个人推荐信", amber: true, proofId: "cambridge" },
          { text: "优秀小组冠军推荐信", amber: true, proofId: "cambridge" }
        ],
        detail: "修读金融经济学与博弈论等剑桥学者专题课程，并在结业商业案例（Tesla 锂矿业务评估）汇报中作为获胜团队核心成员获得剑桥大学西德尼·苏塞克斯学院 Dr. Charles Roddie 签发的两封推荐信。"
      }
    ],
    honors: [
      {
        date: "2026.10",
        text: `<a href="${PROOF_URLS.fintech2026}" target="_blank" rel="noopener noreferrer"><strong>第五届中国研究生金融科技创新大赛 全国三等奖</strong></a>（商品期权风险监控与预警）`,
        level: "国家级"
      },
      {
        date: "2026.09",
        text: "<strong>香港理工大学应用数学系优秀授课型研究生奖学金</strong>",
        level: "校级"
      },
      {
        date: "2026.07",
        text: `<a href="${PROOF_URLS.tarena2026}" target="_blank" rel="noopener noreferrer"><strong>AIDTN2605 全国项目峰会 第二名</strong></a>（金融研究 AI 工作流项目）`,
        level: "全国赛"
      },
      {
        date: "2025.06",
        text: `江西师范大学 <a href="${PROOF_URLS.jxnuHonors}" target="_blank" rel="noopener noreferrer"><strong>荣誉学士学位</strong></a>、<strong>优秀毕业生、优秀毕业论文</strong>`,
        level: "校级"
      },
      {
        date: "2025.05",
        text: "<strong>江西师范大学 大四一等奖学金</strong>",
        level: "校级"
      },
      {
        date: "2024.10",
        text: `<a href="${PROOF_URLS.merit2024}" target="_blank" rel="noopener noreferrer"><strong>江西师范大学 2023–2024 学年度“三好学生”</strong></a>`,
        level: "校级"
      },
      {
        date: "2024.08",
        text: `<button type="button" class="inline-proof-link" data-proof-open="cambridge"><strong>剑桥大学跨学科暑期学校 优秀个人 &amp; 优秀小组</strong></button>（总评 A-，获剑桥教授双封推荐信）`,
        level: "国际交流"
      },
      {
        date: "2024.06",
        text: `<a href="${PROOF_URLS.enterprise2024}" target="_blank" rel="noopener noreferrer"><strong>2024 年全国企业竞争模拟大赛 全国一等奖</strong></a>（数智沙盘赛道）`,
        level: "国家级"
      },
      {
        date: "2024.05",
        text: "<strong>江西师范大学 大三一等奖学金</strong>",
        level: "校级"
      },
      {
        date: "2024.05",
        text: `<a href="${PROOF_URLS.eastmoney2024}" target="_blank" rel="noopener noreferrer"><strong>第九届“东方财富杯”全国大学生金融挑战赛 省赛一等奖</strong></a>`,
        level: "省级"
      }
    ],
    skills: [
      {
        label: "编程与量化建模",
        value: "Python（熟练）、SQL、Excel，熟练使用 Tushare、天勤量化等量化数据与交易 API 接口，具备因子构建、策略回测及机器学习/深度学习金融建模经验"
      },
      {
        label: "AI 工具与工作流",
        value: "AI 工作流编排，日常使用 Codex / Antigravity 等 AI 工具协作开发与投研辅助"
      },
      {
        label: "语言能力",
        value: `中文（母语）、英语（<a href="${PROOF_URLS.ielts}" target="_blank" rel="noopener noreferrer"><strong>雅思 7.0</strong></a>，可熟练开展英文文献阅读与工作交流）`
      }
    ]
  },

  en: {
    meta: {
      htmlLang: "en",
      title: "Jiahao Xu (徐嘉皓) - Academic Homepage",
      brand: "Jiahao Xu",
      copiedEmail: "Email copied: 13044955627@163.com",
      paperBtn: "Paper (DOI)",
      pdfBtn: "View PDF",
      modalOpenNewTab: "Open in New Tab",
      modalRedacted: "ID Last 4 Digits Redacted",
      footerLeft: "© 2026 Jiahao Xu (徐嘉皓)",
      footerRight: "Hosted on GitHub Pages · Bilingual Academic Homepage"
    },
    nav: [
      { id: "about-me", label: "About Me" },
      { id: "news", label: "News" },
      { id: "publications", label: "Publications" },
      { id: "projects", label: "Projects" },
      { id: "internships", label: "Internships" },
      { id: "education", label: "Education" },
      { id: "honors", label: "Honors" }
    ],
    sidebar: {
      name: "Jiahao Xu",
      subname: "徐嘉皓",
      bio: "MSc Student in Quantitative Finance & FinTech, PolyU",
      location: "Hong Kong · Shenzhen",
      emailLabel: "13044955627@163.com",
      emailTitle: "Click to copy email",
      platformLabel: "QuantWork Platform"
    },
    headings: {
      about: "About Me",
      news: "🔥 News",
      publications: "📝 Publications",
      projects: "🧩 Selected Projects",
      internships: "💻 Internships",
      education: "📖 Education",
      honors: "🏅 Honors, Awards & Skills"
    },
    aboutParagraphs: [
      `My name is <strong>Jiahao Xu (徐嘉皓)</strong>. I am currently pursuing an MSc degree in <a href="${PROOF_URLS.polyuOffer}" target="_blank" rel="noopener noreferrer"><strong>Quantitative Finance &amp; FinTech</strong></a> in the Department of Applied Mathematics at <a class="org-chip org-chip--polyu" href="https://www.polyu.edu.hk/ama/" target="_blank" rel="noopener noreferrer"><img class="org-chip__logo" src="assets/images/logo-polyu.png" alt="PolyU">The Hong Kong Polytechnic University</a> (expected graduation: March 2027; GPA <strong>4.0/4.3</strong>, <strong>Top 5%</strong>).`,
      `Previously, I earned my B.Mgt. in International Accounting (ISEC) from the School of Finance at <a class="org-chip org-chip--jxnu" href="https://www.jxnu.edu.cn/" target="_blank" rel="noopener noreferrer"><img class="org-chip__logo" src="assets/images/logo-jxnu.png" alt="JXNU">Jiangxi Normal University</a> in 2025 (<strong>Top 10%</strong>) with an <button type="button" class="inline-proof-link" data-proof-open="jxnuDocs"><strong>Honors Bachelor's Degree</strong></button>, Outstanding Graduate, and Outstanding Thesis honors. In Summer 2024, I attended the <button type="button" class="inline-proof-link" data-proof-open="cambridge"><strong>Interdisciplinary Summer School at Cambridge</strong></button>, earning both Outstanding Individual and Winning Team recommendation letters. I have also interned at <strong>Shenzhen Deyuan Investment</strong> and <strong>Northeast Securities</strong>.`,
      `<strong>Research &amp; Practice:</strong> My interests center on <strong>quantitative research &amp; multi-factor modeling</strong>, <strong>derivatives volatility &amp; risk control</strong>, and <strong>AI-assisted research tools</strong>. Recently, I independently built and launched <a href="https://quantwork.space" target="_blank" rel="noopener noreferrer"><strong>QuantWork</strong></a>, a personal quantitative research workbench that integrates market and financial data, strategy backtesting, and AI-assisted research workflows into one streamlined platform.`,
      `<strong>Collaboration &amp; Opportunities:</strong> Always glad to connect on quantitative finance, financial markets, and data analytics. I am open to opportunities in <strong>Shenzhen</strong> across <strong>quantitative finance</strong>, <strong>securities &amp; brokerage research</strong>, <strong>business &amp; data analytics</strong>, as well as <strong>operations or product</strong> roles—please feel free to <a href="mailto:13044955627@163.com">contact me via email</a>.`
    ],
    news: [
      {
        date: "2026.10",
        html: `🏆 Awarded <a href="${POLYU_FINTECH_NEWS_URL}" target="_blank" rel="noopener noreferrer"><strong>National Third Prize in the 5th China Graduate FinTech Innovation Competition</strong></a> (featured by PolyU Dept. of Applied Mathematics).`
      },
      {
        date: "2026.09",
        html: `💼 Joined <strong>Shenzhen Deyuan Investment</strong> as a Quantitative Research Intern, focusing on CSI 300 futures calendar spreads (IF) and index option volatility timing (IO).`
      },
      {
        date: "2026.09",
        html: `🎖️ Awarded the <strong>PolyU AMA Outstanding Taught Postgraduate Scholarship</strong>.`
      },
      {
        date: "2026.07",
        html: `🥈 Won <a href="${PROOF_URLS.tarena2026}" target="_blank" rel="noopener noreferrer"><strong>2nd Place at the AIDTN2605 National Project Summit</strong></a> for my Financial Research AI Workflow (Baidu Qianfan + GF Finance MCP).`
      },
      {
        date: "2026.01",
        html: `🚀 Independently built and launched <a href="https://quantwork.space" target="_blank" rel="noopener noreferrer"><strong>QuantWork</strong></a>, a personal quant workbench combining market data, backtesting, and AI-assisted research.`
      },
      {
        date: "2025.09",
        html: `🎓 Started my MSc in Quantitative Finance &amp; FinTech at <a href="${PROOF_URLS.polyuOffer}" target="_blank" rel="noopener noreferrer"><strong>The Hong Kong Polytechnic University</strong></a>.`
      },
      {
        date: "2025.06",
        html: `💼 Joined <strong>Northeast Securities</strong> (Digital Finance Dept.) as a Macro &amp; Strategy Research Intern, maintaining macro datasets and market regime studies.`
      },
      {
        date: "2025.06",
        html: `🎓 Graduated from <strong>Jiangxi Normal University</strong> with an <button type="button" class="inline-proof-link" data-proof-open="jxnuDocs"><strong>Honors Bachelor's Degree</strong></button>, Outstanding Graduate, and Outstanding Thesis honors.`
      },
      {
        date: "2025.01",
        html: `📄 Our co-authored paper <a href="${PROOF_URLS.paperFrlPdf}" target="_blank" rel="noopener noreferrer"><em>CEO financial background and corporate financialization</em></a> was published in <strong>Finance Research Letters</strong> (SSCI Q1).`
      },
      {
        date: "2024.08",
        html: `🏛️ Completed the <button type="button" class="inline-proof-link" data-proof-open="cambridge"><strong>Interdisciplinary Summer School at Murray Edwards College, Cambridge</strong></button> with Grade <strong>A- (Excellent)</strong>, earning Outstanding Individual and Winning Team recommendation letters.`
      },
      {
        date: "2024.08",
        html: `📄 Published my sole-author paper in <a href="${PROOF_URLS.paperEsgPdf}" target="_blank" rel="noopener noreferrer"><strong>AEDMR 2024</strong></a> (EI indexed).`
      },
      {
        date: "2024.06",
        html: `🏆 Led our team to <a href="${PROOF_URLS.enterprise2024}" target="_blank" rel="noopener noreferrer"><strong>National First Prize</strong></a> in the 2024 National Enterprise Competition Simulation.`
      }
    ],
    publications: [
      {
        badge: "FRL 2025 · SSCI",
        image: "assets/images/paper-frl-2025.svg",
        imageAlt: "Conceptual framework of CEO financial background and corporate financialization",
        title: "CEO financial background and corporate financialization",
        authorsHtml: `Dan Kang, <span class="me">Jiahao Xu</span>, Qiye Tong, Jiayan Li*`,
        venueHtml: `<em>Finance Research Letters</em>, Vol. 71, 106382, Jan 2025`,
        summary: "Using panel data of Chinese A-share listed firms from 2008 to 2022, we apply fixed-effects regression, robustness checks, and heterogeneity analysis to show that CEOs with financial backgrounds significantly increase corporate financialization via managerial overconfidence and alleviated financing constraints—especially in non-SOEs and low-cash-flow firms.",
        doi: "https://doi.org/10.1016/j.frl.2024.106382",
        pdfUrl: PROOF_URLS.paperFrlPdf,
        roleTag: "SSCI Q1 · 2nd Author"
      },
      {
        badge: "AEDMR 2024 · EI",
        image: "assets/images/paper-esg-2024.svg",
        imageAlt: "Threshold effect diagram of corporate digital transformation on ESG performance",
        title: "Exploring the Mechanisms of Corporate Digital Transformation's Impact on ESG Performance in the Context of Dual Carbon Goals: Evidence from China",
        authorsHtml: `<span class="me">Jiahao Xu</span>*`,
        venueHtml: `<em>Advances in Economic Development and Management Research (AEDMR)</em>, Vol. 3(1), pp. 58–63, Aug 2024`,
        summary: "Examines 24,643 Chinese A-share firm-year observations (2015–2021) by pairing text-mined annual-report digital transformation indices with Huazheng ESG ratings. Multiple regression, quantile regression, and Bootstrap resampling confirm a significant positive impact with a pronounced threshold amplification effect.",
        doi: "https://doi.org/10.61935/aedmr.3.1.2024.p58",
        pdfUrl: PROOF_URLS.paperEsgPdf,
        roleTag: "EI · Sole Author"
      }
    ],
    projects: [
      {
        featured: true,
        image: "assets/images/proj-quantwork.jpg",
        category: "QUANT WORKBENCH",
        period: "Jan 2026 – Present",
        title: "QuantWork: Personal Quantitative Research Platform",
        titleUrl: "https://quantwork.space",
        highlight: "🚀 Solo Full-Stack Launch · Product & Development",
        desc: "Independently built and deployed a web-based quantitative research workbench combining market and financial dashboards, custom factor libraries, and three practical backtesting modes (single-factor deciles, multi-factor, and signal strategies) with realistic trading constraints alongside an AI research assistant for data lookup and report drafting.",
        tags: ["Python", "SQL", "Backtesting", "AI Workflow"],
        linkUrl: "https://quantwork.space",
        linkLabel: "quantwork.space (Beta)"
      },
      {
        featured: false,
        image: "assets/images/proj-options-risk.svg",
        category: "DERIVATIVES RISK CONTROL",
        period: "Jul – Aug 2026",
        title: "Commodity Options Risk Monitoring & Alert Prototype",
        titleUrl: PROOF_URLS.fintech2026,
        highlight: "🏆 National 3rd Prize · 5th China Graduate FinTech Competition",
        desc: "Built a quantitative risk prototype covering 35 commodity option underlyings on cleaned 15-minute quotes. Constructed total-variance implied volatility surfaces and gridded Greeks surfaces, extracting 12 structural risk signals fed into a percentile-threshold state machine generating traceable Level 0–3 alerts.",
        tags: ["Python", "IV Surface", "Greeks", "Risk Control"],
        linkUrl: POLYU_FINTECH_NEWS_URL,
        linkLabel: "PolyU AMA News"
      },
      {
        featured: false,
        image: "assets/images/proj-csi1000.svg",
        category: "QUANTITATIVE RESEARCH",
        period: "Sep – Nov 2026",
        title: "CSI 1000 Multi-Factor Equity Selection Study",
        titleUrl: "https://github.com/Xudxlll/csi1000-multifactor-research",
        highlight: "📈 RankICIR 17.07% Ann. Return · 35.52% Cumulative",
        desc: "Constructed a factor library on historical CSI 1000 constituents comparing rolling RankICIR vs. Elastic Net selection (up to 8 factors/year). Under lot-size, commission, stamp duty, slippage, and ST filters (2024.11–2026.11, 50 stocks, 20-day rebalance): RankICIR achieved 16.64% MDD; Elastic Net achieved 11.58% ann. return with 13.97% MDD.",
        tags: ["Multi-Factor", "RankICIR", "Elastic Net", "A-Share"],
        linkUrl: "https://github.com/Xudxlll/csi1000-multifactor-research",
        linkLabel: "GitHub Repository"
      },
      {
        featured: false,
        image: "assets/images/proj-ai-workflow.svg",
        category: "AI WORKFLOW · MCP",
        period: "Jun – Jul 2026",
        title: "Financial Research AI Workflow (Qianfan + MCP)",
        titleUrl: PROOF_URLS.tarena2026,
        highlight: "🥈 2nd Place · AIDTN2605 National Project Summit",
        desc: "Independently built an automated financial research workflow on Baidu Qianfan with intent classification and conditional branching, integrating Baidu Search and GF Securities Finance MCP to connect natural-language queries, live market tool calls, and structured research report generation.",
        tags: ["Baidu Qianfan", "MCP", "Intent Routing", "Report Gen"]
      },
      {
        featured: false,
        image: "assets/images/proj-yolo-kline.svg",
        category: "COMPUTER VISION · CHARTS",
        period: "May – Jun 2026",
        title: "YOLOv8 Stock Chart Pattern Detection System",
        highlight: "🎯 6 Classical Chart Patterns · Image & Video Pipeline",
        desc: "Deployed and evaluated a pretrained YOLOv8 chart detector locating six technical formations (Head & Shoulders Top/Bottom, Double Top/Bottom, Triangles) across candlestick screenshots and video streams, benchmarking precision/recall boundaries across chart styles, zoom levels, confidence, and IoU thresholds.",
        tags: ["YOLOv8", "PyTorch", "OpenCV", "Technical Patterns"]
      },
      {
        featured: false,
        image: "assets/images/proj-portfolio.svg",
        category: "PORTFOLIO OPTIMIZATION",
        period: "Oct – Nov 2025",
        title: "Multi-Asset Portfolio Optimization & Rolling Backtest",
        titleUrl: "https://github.com/Xudxlll/multi-asset-portfolio-backtest",
        highlight: "📊 955 Trading Days · 5 Cost Tiers & Shrinkage Study",
        desc: "Implemented a 6-asset long-only, weight-capped Python research pipeline comparing Equal-Weight, Min-Variance, and Max-Sharpe strategies with 126-day rolling estimation and monthly rebalancing. Evaluated stability and implementation drag via Sharpe, MDD, VaR/CVaR, turnover, and covariance shrinkage.",
        tags: ["Mean-Variance", "Covariance Shrinkage", "VaR/CVaR", "Python"],
        linkUrl: "https://github.com/Xudxlll/multi-asset-portfolio-backtest",
        linkLabel: "GitHub Repository"
      }
    ],
    internships: [
      {
        org: "Shenzhen Deyuan Investment Co., Ltd.",
        role: "Quantitative Research Intern",
        meta: "Sep 2026 – Dec 2026 · Shenzhen",
        bullets: [
          "<strong>Index Futures Calendar Spread Research:</strong> Curated multi-source CSI 300 futures (IF) and constituent dividend data to refine inter-month basis metrics; built a backtesting framework with fees, slippage, and order-book liquidity, extending spread signals to dynamic short-hedge rolling to lower roll costs.",
          "<strong>Index Options Implied-Information Timing:</strong> Constructed implied volatility surfaces from daily CSI 300 index options (IO) to extract skew and term-structure features; validated short-term timing efficacy and out-of-sample boundaries via live-style contract rolling backtests."
        ]
      },
      {
        org: "Northeast Securities · Digital Finance Dept.",
        role: "Macro & Strategy Research Intern",
        meta: "Jun 2025 – Aug 2025 · Shanghai",
        bullets: [
          "<strong>Macro Indicator Tracking & Alignment:</strong> Collected and harmonized macroeconomic and equity/bond datasets aligned strictly by release date; maintained team tracking databases, visual dashboards, and monthly macro commentary charts.",
          "<strong>Market Regime Reviews:</strong> Analyzed historical equity-bond statistical regimes across growth, inflation, and liquidity cycles, supporting thematic research reports with literature review and data verification."
        ]
      },
      {
        org: "Foshan Ruizhi CPA · Audit Dept.",
        role: "Audit Assistant Intern",
        meta: "Dec 2024 – Jan 2025 · Foshan",
        bullets: [
          "Supported voucher sampling, bank confirmation checks, working papers for inventory and fixed assets, financial statement footnote drafting, and Excel-based aging and depreciation/amortization schedules."
        ]
      },
      {
        org: "Agricultural Bank of China · Shenzhen Longhua Branch",
        role: "Banking Intern",
        meta: "Jun 2023 – Aug 2023 · Shenzhen",
        bullets: [
          "Assisted relationship managers in the personal loan department with credit approval preparation, client communications, and on-site asset checks alongside retail branch client support."
        ]
      }
    ],
    education: [
      {
        logo: "assets/images/logo-polyu.png",
        logoAlt: "PolyU Emblem",
        schoolHtml: `<a href="${PROOF_URLS.polyuOffer}" target="_blank" rel="noopener noreferrer">The Hong Kong Polytechnic University</a>`,
        period: "Sep 2025 – Mar 2027 (Expected)",
        degreeHtml: `<a href="${PROOF_URLS.polyuOffer}" target="_blank" rel="noopener noreferrer">MSc in Quantitative Finance &amp; FinTech</a> · Department of Applied Mathematics (Full-time)`,
        badges: [
          { text: "GPA 4.0 / 4.3" },
          { text: "Top 5%" },
          { text: "AMA Outstanding Postgraduate Scholarship", amber: true }
        ],
        detail: "Core coursework: Derivatives Pricing, Portfolio Management, Algorithmic Trading, Fixed Income & Credit Risk, Time Series Analysis, and Machine Learning / Deep Learning for Finance."
      },
      {
        logo: "assets/images/logo-jxnu.png",
        logoAlt: "JXNU Emblem",
        schoolHtml: `<button type="button" class="inline-proof-link" data-proof-open="jxnuDocs">Jiangxi Normal University</button>`,
        period: "Sep 2021 – Jun 2025",
        degreeHtml: `<button type="button" class="inline-proof-link" data-proof-open="jxnuDocs">B.Mgt. in International Accounting (ISEC)</button> · School of Finance (Full-time)`,
        badges: [
          { text: "GPA 3.65 / 4.0", href: PROOF_URLS.jxnuTranscriptEn },
          { text: "Top 10%" },
          { text: "Honors Bachelor's Degree", amber: true, proofId: "jxnuDocs" },
          { text: "Outstanding Graduate & Thesis", amber: true }
        ],
        detail: `Undergraduate Thesis: Impact of Corporate Social Responsibility on Green Innovation under Dual Carbon Goals; accompanied by <a href="${PROOF_URLS.jxnuTranscriptEn}" target="_blank" rel="noopener noreferrer">CHSI Official English Transcript</a> and <button type="button" class="inline-proof-link" data-proof-open="jxnuDocs">degree &amp; qualification verification reports</button>.`
      },
      {
        logo: "assets/images/logo-cambridge.png",
        logoAlt: "Cambridge Summer School Emblem",
        schoolHtml: `<button type="button" class="inline-proof-link" data-proof-open="cambridge">Interdisciplinary Summer School · Murray Edwards College, Cambridge</button>`,
        period: "Aug 2024",
        degreeHtml: `<button type="button" class="inline-proof-link" data-proof-open="cambridge">Business, Economics and Management Track</button> · Summer Academic Programme`,
        badges: [
          { text: "Grade A- (83 / 4.50 · Excellent)", proofId: "cambridge" },
          { text: "Outstanding Individual Ref.", amber: true, proofId: "cambridge" },
          { text: "Winning Team Ref.", amber: true, proofId: "cambridge" }
        ],
        detail: "Completed Cambridge seminars in Financial Economics and Game Theory; contributed to the winning final project presentation (Tesla Lithium Mining Analysis) and received two recommendation letters from Dr. Charles Roddie (Sidney Sussex College, University of Cambridge)."
      }
    ],
    honors: [
      {
        date: "2026.10",
        text: `<a href="${PROOF_URLS.fintech2026}" target="_blank" rel="noopener noreferrer"><strong>National Third Prize</strong>, 5th China Graduate FinTech Innovation Competition</a>`,
        level: "National"
      },
      {
        date: "2026.09",
        text: "<strong>Outstanding Taught Postgraduate Scholarship</strong>, Dept. of Applied Mathematics, PolyU",
        level: "University"
      },
      {
        date: "2026.07",
        text: `<a href="${PROOF_URLS.tarena2026}" target="_blank" rel="noopener noreferrer"><strong>Second Place</strong>, AIDTN2605 National Project Summit</a> (Financial Research AI Workflow)`,
        level: "National"
      },
      {
        date: "2025.06",
        text: `<a href="${PROOF_URLS.jxnuHonors}" target="_blank" rel="noopener noreferrer"><strong>Honors Bachelor's Degree</strong></a>, <strong>Outstanding Graduate &amp; Outstanding Thesis</strong>, JXNU`,
        level: "University"
      },
      {
        date: "2025.05",
        text: "<strong>First-Class Academic Scholarship (Senior Year)</strong>, Jiangxi Normal University",
        level: "University"
      },
      {
        date: "2024.10",
        text: `<a href="${PROOF_URLS.merit2024}" target="_blank" rel="noopener noreferrer"><strong>Merit Student (2023–2024 Academic Year)</strong></a>, Jiangxi Normal University`,
        level: "University"
      },
      {
        date: "2024.08",
        text: `<button type="button" class="inline-proof-link" data-proof-open="cambridge"><strong>Outstanding Individual &amp; Winning Team</strong>, Cambridge Interdisciplinary Summer School</button> (Grade A-, 2 Reference Letters)`,
        level: "International"
      },
      {
        date: "2024.06",
        text: `<a href="${PROOF_URLS.enterprise2024}" target="_blank" rel="noopener noreferrer"><strong>National First Prize</strong>, 2024 National Enterprise Competition Simulation</a>`,
        level: "National"
      },
      {
        date: "2024.05",
        text: "<strong>First-Class Academic Scholarship (Junior Year)</strong>, Jiangxi Normal University",
        level: "University"
      },
      {
        date: "2024.05",
        text: `<a href="${PROOF_URLS.eastmoney2024}" target="_blank" rel="noopener noreferrer"><strong>Provincial First Prize</strong>, 9th EastMoney Cup National College Financial Challenge</a>`,
        level: "Provincial"
      }
    ],
    skills: [
      {
        label: "Quant & Data",
        value: "Python (Proficient), SQL, Excel; proficient with Tushare and Tianqin (TqSdk) quantitative APIs; factor modeling, strategy backtesting, and machine learning / deep learning"
      },
      {
        label: "AI Tools & Workflows",
        value: "AI workflow orchestration; daily use of Codex, Antigravity, and other AI tools for development and research assistance"
      },
      {
        label: "Languages",
        value: `Chinese (Native), English (<a href="${PROOF_URLS.ielts}" target="_blank" rel="noopener noreferrer"><strong>IELTS 7.0</strong></a>, fluent academic reading & professional communication)`
      }
    ]
  }
};
