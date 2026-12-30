/* ---------------------------------------------------------------
   站点内容都在这里改，改完刷新即可（无需构建）

   ── 后续更新文章（publications）──
   在 publications 数组里加一条对象即可，字段说明：
     year    : "年份"                    例 "2026"
     authors : "作者（PubMed 格式）"     例 "Liu Y, Wang X, ..."
     title   : "标题"
     journal : "期刊名"                  例 "Molecular Cancer"
     detail  : "卷期页"                 例 "24(1):260"（也可以只写文章号）
     doi     : "10.xxxx/xxxxx"          用于生成 DOI 链接
     pmid    : "41094656"               有 PubMed 编号时优先显示 PubMed 链接
     url     : ""                       无 PMID 时可改用期刊官网链接（不填则用 DOI 链接）
     status  : ""                       可选，如 "In press" / "Under review"
   每条文章末尾会自动附 PubMed 链接（无 PMID 则附期刊官网 / DOI 链接）。
   --------------------------------------------------------------- */
window.SITE = {
  profile: {
    nameZh: "AI4S lab",
    nameEn: "AI for Science \u00b7 Computational Biology",
    brandEn: "AI for Science",
    monogram: "AI4S",
    role: "计算生物学 · 单细胞转录组 · 感染与免疫",
    tagline: "用单细胞组学与可解释的模型，读解感染和疾病中的转录程序。",
    intro: [
      "我们关注感染与疾病状态下，细胞状态是如何被重新编程的。研究以单细胞转录组为主，结合转录因子调控网络、细胞通讯推断，以及带严格验证的机器学习，想把「某个基因升高了」落到「哪个细胞、哪条程序、由谁驱动」。",
      "同时，我们把分析过程做成可复现、可审计、可复用的开源工具——数据表进得去，发表级结果出得来。"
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
      status: "稿件撑写中",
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
      title: "多组学候选基因筛选的可审计计算流程",
      en: "Auditable computational workflows for multi-omics candidate screening",
      status: "持续迭代",
      statusType: "dev"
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

  /* ---------------- 已发表文章（按年份倒序，简文本列表） ---------------- */
  publications: [
    { year: "2025", authors: "Wang J, Tian Q, Liu Y, Cai CY, Fu S, Li J, Guan Y, Liao X, Su D, Sun T, Zhang Y, Lin R, Xu Y, Pang J, Zeng L, Pan Y.",
      title: "Targeting metalloptosis in tumor therapy: from molecular mechanisms to application of metal nanoparticles",
      journal: "Molecular Cancer", detail: "24(1):260",
      doi: "10.1186/s12943-025-02414-7", pmid: "41094656" },
    { year: "2025", authors: "Tian Q, Wang J, Li Q, Liu Y, Chen Y, Feng J, Lei ZN, Patel H, Cai CY, Xu Y, Quan C, Fei L, Xiao Z, Fang S, Lin T, Chen ZS, Liu Y, Zeng L, Pan Y.",
      title: "Branched-Chain α Keto-Acid Dehydrogenase Kinase-Mediated AKT Phosphorylation Promotes RCC Tumorigenesis and Drug Resistance",
      journal: "Advanced Science", detail: "12(40):e11081",
      doi: "10.1002/advs.202411081", pmid: "40789057" },
    { year: "2025", authors: "Liu Y, Li B, Ke L, Luo T, Wu H, Lin J, Deng Y, Huang X, Xu L, Liu Y, Qi J.",
      title: "Comprehensive Bioinformatics Analyses and Experimental Validation of the Cell Cycle Related Protein SAPCD2 as a New Biomarker and Potential Therapeutic Target in Pancreatic Cancer",
      journal: "Journal of Inflammation Research", detail: "18:2855-2877",
      doi: "10.2147/jir.s501850", pmid: "40034688" },
    { year: "2024", authors: "Lei ZN, Teng QX, Koya J, Liu Y, Chen Z, Zeng L, Chen ZS, Fang S, Wang J, Liu Y, Pan Y.",
      title: "The correlation between cancer stem cells and epithelial-mesenchymal transition: molecular mechanisms and significance in cancer theragnosis",
      journal: "Frontiers in Immunology", detail: "15:1417201",
      doi: "10.3389/fimmu.2024.1417201", pmid: "39403386" },
    { year: "2024", authors: "Dai H, Liu M, Pan Y, Li T, Pan Y, Chen ZS, Li J, Liu Y, Fang S.",
      title: "CK2B is a Prognostic Biomarker and a Potential Drug Target for Hepatocellular Carcinoma",
      journal: "Recent Patents on Anti-Cancer Drug Discovery", detail: "19(5):622-634",
      doi: "10.2174/0115748928262221230925090120", pmid: "37779404" },
    { year: "2024", authors: "He Q, Xia B, Yang M, Lu K, Fan D, Li W, Liu Y, Pan Y, Yuan J.",
      title: "Alterations in gut microbiota and bile acids by proton-pump inhibitor use and possible mediating effects on elevated glucose levels and insulin resistance",
      journal: "FASEB Journal", detail: "38(6):e23541",
      doi: "10.1096/fj.202302558r", pmid: "38498341" },
    { year: "2023", authors: "Gong X, Zheng C, Jia H, Liu Y, Yang R, Chen Z, Pan Y, Li X, Liu Y.",
      title: "A pan-cancer analysis revealing the role of LFNG, MFNG and RFNG in tumor prognosis and microenvironment",
      journal: "BMC Cancer", detail: "23(1):1065",
      doi: "10.1186/s12885-023-11545-3", pmid: "37932706" },
    { year: "2023", authors: "Xu S, Chen X, Fang J, Chu H, Fang S, Zeng L, Ma H, Zhang T, Chen Y, Wang T, Zhang X, Shen T, Zheng Y, Xu D, Lu Z, Pan Y, Liu Y.",
      title: "Comprehensive analysis of 33 human cancers reveals clinical implications and immunotherapeutic value of the solute carrier family 35 member A2",
      journal: "Frontiers in Immunology", detail: "14:1155182",
      doi: "10.3389/fimmu.2023.1155182", pmid: "37275857" },
    { year: "2023", authors: "He Q, Wu S, Zhou Y, Liu Y, Xia B, Li W, Zhao J, Mi N, Xie P, Qin X, Yuan J, Pan Y.",
      title: "Genetic factors, adherence to healthy lifestyle behaviors, and risk of bladder cancer",
      journal: "BMC Cancer", detail: "23(1):965",
      doi: "10.1186/s12885-023-11455-4", pmid: "37828430" },
    { year: "2023", authors: "Zou H, Luo J, Guo Y, Tong T, Liu Y, Chen Y, Xiao Y, Ye L, Zhu C, Deng L, Wang B, Pan Y, Li P.",
      title: "Tyrosine kinase SRC-induced YAP1-KLF5 module regulates cancer stemness and metastasis in triple-negative breast cancer",
      journal: "Cellular and Molecular Life Sciences", detail: "80(2):41",
      doi: "10.1007/s00018-023-04688-w", pmid: "36633714" },
    { year: "2022", authors: "Fang S, Liu Y, Dai H, Gao T, Zeng L, Sun R, Zheng Z, Yuan J, Xia B, Pan Y.",
      title: "Association of metabolic syndrome and the risk of bladder cancer: A prospective cohort study",
      journal: "Frontiers in Oncology", detail: "12:996440",
      doi: "10.3389/fonc.2022.996440", pmid: "36263231" },
    { year: "2022", authors: "Guo R, Dai H, Liu F, Liu M, Li X, Li T, Liao J, Chen ZS, Liu Y, Fang S.",
      title: "The Prognostic and Drug-targeting Value of Lymphoid Enhancer-binding Factor-1 in Hepatocellular Carcinoma",
      journal: "Recent Patents on Anti-Cancer Drug Discovery", detail: "18(2):211-223",
      doi: "10.2174/1574892817666220831122226", pmid: "36045537" },
    { year: "2022", authors: "Li T, Liu M, Dai H, Li X, Liao J, Zheng Z, Pan Y, Liu Y, Fang S.",
      title: "Value of Cytokine Expression in Early Diagnosis and Prognosis of Tumor Metastasis",
      journal: "Journal of Oncology", detail: "2022:8112190",
      doi: "10.1155/2022/8112190", pmid: "36157224" },
    { year: "2022", authors: "Xu S, Liu Y, Ma H, Fang S, Wei S, Li X, Lu Z, Zheng Y, Liu T, Zhu X, Xu D, Pan Y.",
      title: "A Novel Signature Integrated of Immunoglobulin, Glycosylation and Anti-Viral Genes to Predict Prognosis for Breast Cancer",
      journal: "Frontiers in Genetics", detail: "13:834731",
      doi: "10.3389/fgene.2022.834731", pmid: "35432482" },
    { year: "2022", authors: "Gong X, Liu Y, Zheng C, Tian P, Peng M, Pan Y, Li X.",
      title: "Establishment of a 4-miRNA Prognostic Model for Risk Stratification of Patients With Pancreatic Adenocarcinoma",
      journal: "Frontiers in Oncology", detail: "12:827259",
      doi: "10.3389/fonc.2022.827259", pmid: "35186758" },
    { year: "2022", authors: "Xu Y, Liu SY, Zeng L, Ma H, Zhang Y, Yang H, Liu Y, Fang S, Zhao J, Xu Y, Ashby CR, He Y, Dai Z, Pan Y.",
      title: "An Enzyme-Engineered Nonporous Copper(I) Coordination Polymer Nanoplatform for Cuproptosis-Based Synergistic Cancer Therapy",
      journal: "Advanced Materials", detail: "34(43):e2204733",
      doi: "10.1002/adma.202204733", pmid: "36054475" },
    { year: "2021", authors: "You L, Li F, Sun Y, Luo L, Qin J, Wang T, Liu Y, Lai R, Li R, Guo X, Mai Q, Pan Y, Xu J, Li N",
      title: "Extract of Acalypha australis L. inhibits lipid accumulation and ameliorates HFD-induced obesity in mice through regulating adipose differentiation by decreasing PPARγ and CEBP/α expression",
      journal: "Food & Nutrition Research", detail: "65:4246",
      doi: "10.29219/fnr.v65.4246", pmid: "33776618" },
    { year: "2018", authors: "Liu Y, Lei Y, Liu W, Weng L, Lei MJ, Hu XH, Dong Z, Luo D, Yang J",
      title: "LjCOCH interplays with LjAPP1 to maintain the nodule development in Lotus japonicus",
      journal: "Plant Growth Regulation", detail: "85(2):267-279",
      doi: "10.1007/s10725-018-0392-6", pmid: "" },

  ],

  publicationsNote: "论文清单持续更新中。"
};
