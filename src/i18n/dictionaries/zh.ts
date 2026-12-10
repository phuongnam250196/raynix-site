import type { Dictionary } from "../types";

export const zhDictionary: Dictionary = {
  seo: {
    title: "Raynix — 智能口腔 X 光影像诊断工作站",
    description:
      "支持 16-bit 原始影像增强、FDI 牙位图、DICOM/PACS 传输及 raynix:// 诊所管理系统联动的一体化口腔数字成像平台。",
    keywords: [
      "Raynix",
      "口腔 X 光软件",
      "牙科传感器",
      "16-bit DICOM 阅片",
      "口腔影像工作站",
    ],
  },
  nav: {
    imagingLab: "16-bit 影像",
    workflow: "临床流程",
    sensors: "传感器",
    integration: "系统集成",
    faq: "常见问题",
    cta: "预约咨询",
    menuLabel: "打开导航菜单",
  },
  hero: {
    badge: "Windows 口腔数字 X 光工作站",
    title: "以 16-bit 临床解析度，精准呈现每一处牙体细节。",
    subtitle:
      "USB 传感器自动识别、AED 自动触发采集、16-bit 专科增强与 DICOM 3.0 归档一体化工作流。",
    primaryCta: "预约演示与技术咨询",
    secondaryCta: "体验 16-bit 滤镜",
    metrics: [
      { value: "16-bit Raw", label: "65,536 级灰阶动态范围" },
      { value: "0.0185 mm", label: "高精度像素间距" },
      { value: "DICOM 3.0", label: "支持 PACS C-ECHO / C-STORE" },
      { value: "VI · EN · 中文", label: "三语实时切换界面" },
    ],
    preview: {
      windowTitle: "Raynix · 16-bit 临床影像工作站",
      engineLabel: "16-bit 影像引擎",
      recordsLabel: "3 条近期病历",
      armedLabel: "曝光就绪",
      printReadyLabel: "可打印 A4",
      sensorReady: "Raynix 1.5 · 已就绪",
      tabs: ["患者", "采集", "阅片", "报告"],
      toothLabel: "FDI #46 · 右下第一磨牙",
      wlLabel: "窗位 28400 / 窗宽 36200",
      gridToggleOn: "5 mm 网格: 开",
      gridToggleOff: "5 mm 网格: 关",
      measurementLabel: "根管工作长度",
      measurementValue: "19.4 mm",
      histogramLabel: "16-bit 灰阶直方图",
    },
  },
  imagingLab: {
    eyebrow: "16-BIT 影像增强",
    title: "实时拖动对比",
    titleAccent: "四种专科预设",
    subtitle:
      "直接作用于 16-bit 原始影像数据，保留解剖细节与毫米级标定。",
    presetHeading: "专科滤镜预设",
    resolutionHeading: "显示超分放大 (LANCZOS3)",
    resolutionNote:
      "支持高达 4K 显示与 PNG 导出，无损保留原始 16-bit DICOM。",
    invertLabel: "黑白反相",
    holdRawLabel: "按住查看原图",
    holdRawActive: "正在显示 Raw 原图",
    rawBadge: "16-bit 原图",
    enhancedBadge: "Raynix 增强后",
    autoLabel: "自动",
    manualLabel: "手动",
    sliderAriaLabel: "对比原始影像与增强影像的滑块",
    sampleNote: "16-bit 临床滤镜交互演示。",
    specs: {
      focusLabel: "临床侧重",
      sharpenLabel: "锐化强度",
      contrastLabel: "智能对比度",
      pitchLabel: "像素间距",
    },
    presets: {
      standard: {
        name: "标准",
        shortTag: "Smart Contrast",
        description:
          "平衡牙釉质、牙本质与根尖周骨层次，适用于日常检查。",
        focus: "综合检查与初筛",
        sharpen: "3 / 5 级",
        contrast: "均衡范围",
      },
      endo: {
        name: "牙髓",
        shortTag: "根管与根尖",
        description:
          "突出细微根管走向、根管锉尖端及根尖周低密度透射影。",
        focus: "根管系统与根尖周",
        sharpen: "5 / 5 级",
        contrast: "高对比 (+35%)",
      },
      perio: {
        name: "牙周",
        shortTag: "牙槽嵴与牙周膜",
        description:
          "清晰呈现牙槽骨嵴顶边界、牙周膜间隙及龈下牙石轮廓。",
        focus: "牙槽骨与牙周膜",
        sharpen: "4 / 5 级",
        contrast: "中灰阶优化",
      },
      caries: {
        name: "龋齿",
        shortTag: "釉质与牙本质",
        description:
          "强化邻面釉牙本质交界密度差异，辅助发现早期邻面龋。",
        focus: "邻面与釉牙本质界",
        sharpen: "4 / 5 级",
        contrast: "高密度分离",
      },
    },
    resolutions: {
      "1x": { label: "1× 原生", dimensions: "1000 × 1500 px" },
      "2k": { label: "2K 高清", dimensions: "2000 × 3000 px" },
      "3k": { label: "3K", dimensions: "3000 × 4500 px" },
      "4k": { label: "4K 超清", dimensions: "4000 × 6000 px" },
    },
  },
  workflow: {
    eyebrow: "临床工作流",
    title: "四大核心模块",
    titleAccent: "同屏高效协同",
    subtitle:
      "检索患者、点选 FDI 牙位、测量 16-bit 影像并一键导出 PDF 报告。",
    tabs: {
      patient: {
        code: "01",
        label: "患者",
        badge: "SQLite 与旧库导入",
        headline: "极速检索与稳定存档",
        description:
          "按病历号、姓名、电话检索近 7 天拍片患者，支持备份还原与旧库导入。",
        bullets: [
          "一键筛选近 7 天与全部病历",
          "按就诊日期自动分组展示胶片缩略图",
          "内置全量备份还原与历史数据库迁移",
        ],
      },
      acquisition: {
        code: "02",
        label: "采集",
        badge: "FDI · FMS · AED",
        headline: "FDI 牙位图与 AED 自动采集",
        description:
          "覆盖成人 32、儿童 20 与 FMS 全口序列，支持 USB 热插拔与独立校准。",
        bullets: [
          "成人 (32)、儿童 (20) 与 FMS 全口序列",
          "AED DC (1000ms)、AC (1500ms) 与软件触发",
          "支持原厂与诊所自定义校准文件",
        ],
      },
      viewer: {
        code: "03",
        label: "阅片",
        badge: "16-bit 精准诊断",
        headline: "毫米级测量与多屏对比",
        description:
          "集成长度、弯曲根管、角度测量、2.5× 放大镜与 5 mm 参考网格。",
        bullets: [
          "16-bit 灰阶直方图与窗宽/窗位实时调节",
          "直线、弯曲根管、角度及 mm/px 标定",
          "支持 1×1、1×2、2×1、2×2 术前术后对比",
        ],
      },
      report: {
        code: "04",
        label: "报告",
        badge: "PDF 咨询报告",
        headline: "清晰直观的患者沟通报告",
        description:
          "将带标注的影像、FDI 牙位与医生建议自动排版为标准 A4 PDF。",
        bullets: [
          "自定义诊所抬头、主治医生与患者信息",
          "完整保留测量线条与注释标记",
          "一键导出 A4 打印级 PDF 报告",
        ],
      },
    },
    patientMock: {
      searchPlaceholder: "输入病历号、姓名或手机号...",
      recentFilter: "近 7 天",
      importBadge: "支持旧库导入",
      columns: ["病历号", "患者姓名", "影像数量"],
      rows: [
        { id: "BN-2048", name: "阮明科", films: "6 张", tooth: "FDI #46" },
        { id: "BN-2049", name: "陈草薇", films: "4 张", tooth: "FDI #16" },
        { id: "BN-2052", name: "黎国宝", films: "9 张", tooth: "FMS" },
      ],
    },
    acquisitionMock: {
      adultLabel: "成人 (32)",
      childLabel: "儿童 (20)",
      fmsLabel: "FMS",
      triggerLabel: "触发模式",
      triggerValue: "AED DC · 1000 ms",
      selectedToothPrefix: "当前牙位",
    },
    viewerMock: {
      toolsLabel: "临床测量与阅片工具箱",
      tools: [
        "直线长度 (mm)",
        "弯曲根管 (mm)",
        "角度测量 (°)",
        "2.5× 放大镜",
        "5 mm 参考网格",
        "灰阶密度曲线",
      ],
      layoutLabel: "1×2 / 2×2 多屏对比",
      densityTitle: "16-bit 灰阶密度分布曲线",
    },
    reportMock: {
      clinicHeader: "RAYNIX 口腔影像中心",
      reportTitle: "口腔 X 光影像诊断咨询报告",
      patientRow: "患者: 阮明科 · 病历号: BN-2048 · 牙位 #46",
      toothFinding: "预估根管工作长度: 19.4 mm · 根周未见明显纵裂影像",
      doctorNoteLabel: "医生诊断建议",
      doctorNoteText:
        "右下第一磨牙根尖影像清晰，建议行三根管规范根管治疗并在充填后复查根尖片。",
      exportPdfLabel: "导出 PDF 报告",
    },
  },
  sensors: {
    eyebrow: "兼容口内硬件",
    title: "全面适配 Raynix",
    titleAccent: "0.0185 – 0.020 mm",
    subtitle:
      "USB 热插拔自动识别，按传感器型号独立管理校准目录。",
    tableHeaders: {
      model: "传感器型号",
      size: "尺寸规格",
      pixelPitch: "像素间距",
      transport: "传输架构",
      application: "适用临床场景",
    },
    items: [
      {
        id: "raynix-1",
        name: "Raynix 1",
        size: "Size 1",
        pixelPitch: "0.020 mm",
        transport: "FpdSys / iRay",
        application: "前牙区、尖牙区、儿童及窄牙弓患者",
      },
      {
        id: "raynix-15",
        name: "Raynix 1.5",
        size: "Size 1.5",
        pixelPitch: "0.020 mm",
        transport: "FpdSys / iRay",
        application: "兼顾舒适与视野的全科日常主力型号",
        badge: "主力推荐",
      },
      {
        id: "raynix-2",
        name: "Raynix 2",
        size: "Size 2",
        pixelPitch: "0.020 mm",
        transport: "FpdSys / iRay",
        application: "成人后牙区磨牙及咬合翼片 (Bitewing)",
      },
      {
        id: "raynix-e13",
        name: "Raynix-E 1.3",
        size: "Size 1.3",
        pixelPitch: "0.0185 mm",
        transport: "CyUSB / sensor_io",
        application: "高像素密度，专注细微根管与牙隐裂",
      },
    ],
    capabilities: [
      {
        title: "USB 热插拔识别",
        description:
          "实时监控连接状态，并自动匹配对应型号校准目录。",
      },
      {
        title: "驱动与环境自检",
        description:
          "一键检测 VC++ 运行库、USB 驱动与校准文件完整性。",
      },
      {
        title: "双模式校准管理",
        description:
          "兼顾原厂校准包与诊所端自定义暗场/平场校准。",
      },
    ],
  },
  integration: {
    eyebrow: "系统互联",
    title: "无损 16-bit DICOM",
    titleAccent: "& 一键诊所联动",
    subtitle:
      "无缝接入院内 PACS 或从现有诊所软件直接调起患者窗口。",
    dicom: {
      badge: "DICOM 3.0 & PACS",
      title: "原生 16-bit DICOM 归档与传输",
      description:
        "完整保留 16-bit 灰阶深度与真实像素间距，直接推送至 PACS 服务器。",
      points: [
        "DICOM C-ECHO 一键验证 PACS 连通性",
        "DICOM C-STORE 批量推送至院内归档",
        "支持自定义 AE Title、Host 与端口",
      ],
      aeTitleLabel: "PACS 节点连通状态",
      aeStatus: "C-ECHO 正常 · 16-bit 无损",
    },
    bridge: {
      badge: "PMS / HIS 联动",
      title: "通过 raynix:// 从诊所系统直接调起",
      description:
        "点击拍片自动传递患者信息与 FDI 牙位，并通过 Named Pipe 单实例定位当前窗口。",
      points: [
        "同步病历号、姓名、出生日期、医生与 FDI 牙位",
        "Named Pipe 单实例避免重复打开软件",
        "安装程序自动注册 raynix:// 自定义协议",
      ],
      uriLabel: "PMS / HIS 联动调用示例",
      copyLabel: "复制 URI",
      copiedLabel: "已复制",
    },
  },
  faq: {
    eyebrow: "常见问题",
    title: "诊所部署",
    titleAccent: "与使用解答",
    subtitle:
      "硬件配置、传感器兼容性与历史数据迁移常见说明。",
    items: [
      {
        question: "运行 Raynix 需要什么样的 Windows 电脑配置？",
        answer:
          "支持 Windows 10/11（32 位与 64 位），建议 Intel Core i3+、4–8 GB 内存及稳定供电的 USB 2.0/3.0 接口。",
      },
      {
        question: "支持哪些型号的口腔 X 光传感器？",
        answer:
          "原生支持 Raynix 1、1.5、2（FpdSys/iRay，0.020 mm）及 Raynix-E 1.3（CyUSB，0.0185 mm），自动热插拔识别。",
      },
      {
        question: "原有旧系统里的患者资料和 X 光片可以迁移吗？",
        answer:
          "可以。内置历史数据库导入工具并兼容标准 SQLite 结构，可平稳迁移既往病历与影像。",
      },
      {
        question: "是否可以对接诊所现有的管理软件 (PMS) 或 PACS？",
        answer:
          "可以。PMS 可通过 raynix:// 或命令行直接调起对应患者，影像支持 DICOM C-STORE 推送至 PACS。",
      },
      {
        question: "同一台电脑上可以随时切换中、英、越三种语言吗？",
        answer:
          "可以。在顶部菜单即可实时切换 简体中文、English 与 Tiếng Việt，无需重启软件。",
      },
      {
        question: "提交咨询后如何安排演示和安装支持？",
        answer:
          "提交后技术团队将与您预约 1 对 1 远程演示，协助完成驱动检查与传感器校准。",
      },
    ],
  },
  consultation: {
    eyebrow: "预约演示与咨询",
    title: "定制您的诊所",
    titleAccent: "影像配置方案",
    subtitle:
      "选择以下方案并留联系方式，技术顾问将通过电话、Zalo 与邮件快速响应。",
    steps: [
      {
        step: "01",
        title: "需求沟通",
        description: "了解现有传感器型号、诊所牙椅规模及 PMS/PACS 对接需求。",
      },
      {
        step: "02",
        title: "1 对 1 实机演示",
        description: "现场或远程演示 AED 采片、4 种 16-bit 滤镜及 PDF 咨询报告输出。",
      },
      {
        step: "03",
        title: "部署与校准支持",
        description: "协助完成驱动检测、传感器校准及医护团队上手培训。",
      },
    ],
    directChannelsTitle: "直接联系渠道",
    hotlineLabel: "技术热线",
    zaloLabel: "Zalo 在线咨询",
    emailLabel: "支持邮箱",
    hoursNote: "服务时间：周一至周六 08:00 – 20:00 (GMT+7)",
    concierge: {
      liveBadge: "15 分钟内技术顾问响应",
      stepNeedLabel: "1. 选择您关注的方案",
      stepDetailsLabel: "2. 填写联系方式以预约演示",
      selectedSummaryPrefix: "已选方案",
      interestDescriptions: {
        software_demo: "1 对 1 现场或远程演示 AED 采片、16-bit 滤镜与 PDF 报告。",
        sensor_bundle: "传感器尺寸选型 (1 / 1.5 / 2 / E 1.3) 及校准配置建议。",
        pacs_pms_integration: "DICOM C-STORE 归档与 raynix:// 诊所系统联动方案。",
        distributor: "代理合作政策、技术培训与装机支持。",
      },
    },
    form: {
      fullNameLabel: "您的姓名",
      fullNamePlaceholder: "例如：陈医生",
      clinicNameLabel: "诊所 / 机构名称",
      clinicNamePlaceholder: "例如：瑞尼克斯口腔门诊",
      phoneLabel: "联系电话 / WhatsApp / Zalo",
      phonePlaceholder: "+84 901 234 567",
      emailLabel: "电子邮箱（用于接收确认函）",
      emailPlaceholder: "doctor@clinic.com",
      emailHelper: "系统将自动向此邮箱发送咨询受理确认。",
      interestLabel: "咨询意向",
      chairCountLabel: "诊所牙椅数量",
      chairCountOptional: "选填",
      chairOptions: [
        { value: "", label: "请选择牙椅规模..." },
        { value: "1-2", label: "1 – 2 台牙椅" },
        { value: "3-5", label: "3 – 5 台牙椅" },
        { value: "6-10", label: "6 – 10 台牙椅" },
        { value: "10+", label: "连锁机构 / 10 台以上" },
      ],
      messageLabel: "补充说明",
      messagePlaceholder: "请简述当前使用的传感器型号、诊所软件或希望演示的时间...",
      submitLabel: "提交咨询申请",
      submittingLabel: "正在提交...",
      privacyNote: "您的联系信息仅用于 Raynix 技术支持团队与您对接演示及方案。",
      interests: {
        software_demo: "预约 Raynix 软件演示",
        sensor_bundle: "软件 + 口内传感器整套咨询",
        pacs_pms_integration: "DICOM / PACS / PMS 系统集成",
        distributor: "渠道代理与设备合作",
      },
      errors: {
        fullName: "请输入您的姓名（至少 2 个字符）。",
        clinicName: "请输入诊所或机构名称。",
        phone: "请输入有效的联系电话。",
        email: "请输入有效的电子邮箱地址。",
        interest: "请选择咨询意向。",
        generic: "当前无法提交请求，请稍后重试或直接拨打技术热线。",
        rateLimit: "提交过于频繁，请几分钟后再试。",
      },
      success: {
        title: "已收到您的咨询申请",
        description:
          "您的信息已实时推送至 Raynix 技术顾问团队，我们将尽快与您取得联系。",
        referenceLabel: "受理编号",
        previewNote:
          "本地预览模式：表单校验已通过。请在 .env.local 中配置 SMTP 与 Telegram 参数以启用真实通知。",
        newRequestBtn: "继续提交新咨询",
      },
    },
  },
  footer: {
    tagline: "16-bit 口腔 X 光诊断工作站，原生支持 DICOM、PACS 与诊所管理系统互联。",
    navigationTitle: "页面导航",
    languagesTitle: "语言切换",
    contactTitle: "联系方式",
    platformNote: "Windows · 16-bit DICOM · 诊所系统互联",
    copyright: "© 2026 Raynix Dental Imaging. 保留所有权利。",
  },
};
