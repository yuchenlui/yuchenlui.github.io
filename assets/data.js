/* ---------------------------------------------------------------
   站点内容都在这里改，改完刷新即可（无需构建）
   --------------------------------------------------------------- */
window.SITE = {
  profile: {
    nameZh: "刘玉琛",
    nameEn: "Yuchen Liu",
    monogram: "YL",
    role: "计算生物学 · 单细胞转录组 · 感染与免疫",
    tagline: "用单细胞组学与可解释的模型，读解感染和疾病中的转录程序。",
    intro: [
      "我关注感染与疾病状态下，细胞状态是如何被重新编程的。研究以单细胞转录组为主，结合转录因子调控网络、细胞通讯推断，以及带严格验证的机器学习，想把「某个基因升高了」落到「哪个细胞、哪条程序、由谁驱动」。",
      "同时，我把分析过程做成可复现、可审计、可复用的开源工具——数据表进得去，发表级结果出得来。"
    ],
    keywords: ["单细胞转录组", "细胞通讯推断", "转录因子调控网络", "凝血与干扰素", "机器学习", "可复现分析", "R · Python"]
  },

  links: {
    email: "yuchenray@gmail.com",
    researchgate: "https://www.researchgate.net/profile/Yuchen-Liu-58",
    scholar: "https://scholar.google.com/citations?view_op=search_authors&mauthors=yuchenray",
    github: "https://github.com/yuchenlui",
    orcid: ""
  },

  /* ---------------- 正在研究的课题 ---------------- */
  topics: [
    {
      index: "01",
      title: "埃博拉病毒感染中的凝血程序",
      en: "The coagulation program in Ebola virus infection",
      status: "稿件撰写中",
      statusType: "active",
      summary: "凝血障碍是埃博拉病毒病（EVD）的主要致命环节，但凝血程序是病毒直接诱导、还是炎症下游的附产品，一直没有定论。基于恒河猴感染模型的单细胞图谱，加上人肝细胞的因子实验，检验这个问题。",
      points: [
        "数据：45,891 个 PBMC，26 份样本，16 只恒河猴（GSE158442）；pseudobulk + DESeq2，CellChat v2 细胞通讯，DoRothEA 转录因子活性",
        "结论一：凝血程序可被病毒直接诱导，且在肝细胞中与干扰素应答可分离——凝血酶单独不诱导，PAR1 敲除不改变应答（交互作用 P = 0.906）",
        "结论二：凝血通路的细胞载体是血小板，干扰素程序集中在单核细胞；轨迹上两条程序方向相反",
        "结论三：凝血轴评分可跨系统迁移到人内皮、肝细胞与 iPSC 来源肝样细胞，但迁移的是方向而非基因集合（53 个基因中仅 10 个同向）",
        "方法学：以动物为分组的交叉验证 + 平衡抽样，75 次拟合的稳定性选择确定共识基因，避免伪重复"
      ],
      tags: ["单细胞 RNA-seq", "细胞通讯", "稳定性选择", "GSE158442", "GSE210189", "HepG2"]
    },
    {
      index: "02",
      title: "泛癌单基因分析：CDC25C",
      en: "Pan-cancer single-gene analysis of CDC25C",
      status: "进行中",
      statusType: "active",
      summary: "把单基因的泛癌分析写成一份可复现的单文件流程：从表达到预后，再到免疫微环境与药物敏感性，一条命令跑到底。",
      points: [
        "差异表达 → 生存（OS / DSS / DFI / PFI）→ TMB / MSI → 免疫微环境（ESTIMATE / CIBERSORT / TIMER2）",
        "Hallmark GSVA 通路打分 → 共表达与 GSEA → pRRophetic 药敏 → IMvigor210 免疫治疗应答",
        "输入统一来自 UCSC Xena Toil 重计算 TPM 矩阵，样本注释与生存表在流程内自动派生"
      ],
      tags: ["R", "TCGA", "GTEx", "泛癌", "免疫微环境"]
    },
    {
      index: "03",
      title: "染色体外 DNA（ecDNA）分析",
      en: "Extrachromosomal DNA analysis",
      status: "进行中",
      statusType: "active",
      summary: "围绕测序数据中染色体外环状 DNA 的识别、定量与注释建立分析脚本，用于肿瘤基因组扩增与异质性的刻画。",
      points: [
        "从重测序 / 外显子数据的拆分读段识别 ecDNA 候选，做结构注释与基因含量评估",
        "脚本化、可复跑，便于在多样本队列上批量统计"
      ],
      tags: ["R", "ecDNA", "基因组结构变异"]
    },
    {
      index: "04",
      title: "组学筛选的可审计流水线",
      en: "Auditable pipeline for omics candidate screening",
      status: "持续迭代",
      statusType: "dev",
      summary: "「多数据集耐药候选基因筛选」这类任务，常常跑完就散。目标是把它做成确定性流水线 + 监督门控 + 可选 LLM 判读的 agent harness，让每一步都能写进论文方法学。",
      points: [
        "每阶段脚本 / 输入 / 产物的三方哈希落盘，重跑自动判定是否需要重算",
        "失败分四类（transient / schema / logic / budget）各配恢复策略；产物列的契约写进 pipeline.yaml",
        "内置负对照：置换检验 + 模式经验 p 值，回答「随机能筛出几个」",
        "LLM 只在语义层（新颖性、归因、critic）介入，不配置则全程规则模式"
      ],
      tags: ["Python", "负对照", "断点续跑", "agent"]
    }
  ],

  /* ---------------- 正在进行的开源项目 ---------------- */
  projects: [
    {
      name: "RedBookR",
      url: "https://github.com/yuchenlui/RedBookR",
      lang: "R",
      langColor: "#276DC3",
      badge: "147 charts",
      desc: "给一张表（Excel / CSV / 直接粘贴），自动判读列语义、匹配图表候选并迭代版式，直到图对。147 个图表模板均有真实渲染校验，覆盖火山图、热图、箱线图、桑基图、雷达图等。",
      meta: "Table in, publication figure out"
    },
    {
      name: "AI4OmicsAnalysis",
      url: "https://github.com/yuchenlui/AI4OmicsAnalysis",
      lang: "Python",
      langColor: "#3572A5",
      badge: "pipeline + agent",
      desc: "确定性流水线 + 监督门控 + 可选 LLM 判读的组学筛选 harness：状态落盘、哈希判定重跑、失败分类恢复、产物契约校验、置换负对照，并支持 execution: ssh 一键切到服务器执行。",
      meta: "可审计、可断点续跑、可写进方法学"
    },
    {
      name: "ArticleInspection",
      url: "https://github.com/yuchenlui/ArticleInspection",
      lang: "Python",
      langColor: "#3572A5",
      badge: "PDF → figures + captions",
      desc: "从科学论文 PDF 中抽取图与图注，并验证抽取本身是否成功：诊断 → 抽取 → 裁切 → 校验 → QC，输出图片与 JSON 报告（全文、图注清单、裁切参数、数量对账）。",
      meta: "只读：不改写、不排版、不翻译"
    },
    {
      name: "CDC25Canalysis",
      url: "https://github.com/yuchenlui/CDC25Canalysis",
      lang: "R",
      langColor: "#276DC3",
      badge: "single-file pipeline",
      desc: "CDC25C 泛癌分析的单文件 R 流程：差异表达、四种生存终点、TMB/MSI、免疫微环境、Hallmark GSVA、共表达与 GSEA、药敏与免疫治疗应答。配套 UCSC Xena 数据下载说明。",
      meta: "Rscript CDC25C.pancancer.analysis.R"
    },
    {
      name: "EccDNA-Analysis-Script",
      url: "https://github.com/yuchenlui/EccDNA-Analysis-Script",
      lang: "R",
      langColor: "#276DC3",
      badge: "scripts",
      desc: "染色体外 DNA（eccDNA）分析所用脚本，记录从测序数据到候选 ecDNA 识别与注释的处理步骤。",
      meta: "scripts used in eccDNA analysis"
    }
  ],

  /* ---------------- 已发表文章 ----------------
     有文章就往 publications 里加对象：
     { year:"2026", title:"...", authors:"Liu Y, ...", journal:"Journal Name",
       detail:"2026;12(3):e0000", doi:"10.xxxx/xxxxx", url:"https://doi.org/...", tags:["SCI"] }
     status 留空即为已发表；写成 "Under review" / "In preparation" 会显示为预印状态标签
  ------------------------------------------------- */
  publications: [],

  publicationsNote: "论文清单整理中。完整列表可查看 ResearchGate 与 Google Scholar，或直接来信索取全文与预印本。"
};
