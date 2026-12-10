import type { Dictionary } from "../types";

export const viDictionary: Dictionary = {
  seo: {
    title: "Raynix — Trạm chẩn đoán hình ảnh X-quang nha khoa thông minh",
    description:
      "Giải pháp thu nhận, xử lý ảnh X-quang nha khoa 16-bit tức thì, sơ đồ răng FDI, xuất DICOM/PACS và tích hợp phần mềm phòng khám qua raynix://.",
    keywords: [
      "Raynix",
      "X-quang nha khoa",
      "cảm biến X-quang nội nha",
      "phần mềm nha khoa DICOM",
      "dental imaging workstation",
    ],
  },
  nav: {
    imagingLab: "Xử lý 16-bit",
    workflow: "Quy trình",
    sensors: "Cảm biến",
    integration: "Tích hợp",
    faq: "Hỏi đáp",
    cta: "Đăng ký tư vấn",
    menuLabel: "Mở menu điều hướng",
  },
  hero: {
    badge: "Trạm chẩn đoán X-quang nội nha cho Windows",
    title: "Chẩn đoán X-quang nha khoa sắc nét từng chi tiết 16-bit.",
    subtitle:
      "Nhận diện cảm biến USB, kích chụp AED tự động, lọc 16-bit chuyên khoa và xuất DICOM 3.0 trong một quy trình khép kín.",
    primaryCta: "Đặt lịch demo & nhận tư vấn",
    secondaryCta: "Thử bộ lọc 16-bit",
    metrics: [
      { value: "16-bit Raw", label: "Dải động xám 65.536 mức" },
      { value: "0.0185 mm", label: "Độ phân giải điểm ảnh tối đa" },
      { value: "DICOM 3.0", label: "Chuẩn PACS C-ECHO / C-STORE" },
      { value: "VI · EN · 中文", label: "Giao diện 3 ngôn ngữ" },
    ],
    preview: {
      windowTitle: "Raynix · Trạm chẩn đoán 16-bit",
      engineLabel: "Bộ xử lý 16-bit",
      recordsLabel: "3 hồ sơ gần nhất",
      armedLabel: "Sẵn sàng phát tia",
      printReadyLabel: "Sẵn sàng in A4",
      sensorReady: "Raynix 1.5 · Sẵn sàng",
      tabs: ["BỆNH NHÂN", "THU NHẬN", "HIỂN THỊ", "BÁO CÁO"],
      toothLabel: "FDI #46 · Răng hàm lớn dưới phải",
      wlLabel: "WL 28400 / WW 36200",
      gridToggleOn: "Lưới 5 mm: Bật",
      gridToggleOff: "Lưới 5 mm: Tắt",
      measurementLabel: "Chiều dài ống tủy",
      measurementValue: "19.4 mm",
      histogramLabel: "Phổ mức xám 16-bit",
    },
  },
  imagingLab: {
    eyebrow: "XỬ LÝ ẢNH 16-BIT",
    title: "So sánh trực tiếp",
    titleAccent: "4 preset lâm sàng",
    subtitle:
      "Xử lý trực tiếp trên khung hình 16-bit gốc, giữ trọn cấu trúc giải phẫu và thước đo mm.",
    presetHeading: "PRESET CHUYÊN KHOA",
    resolutionHeading: "ĐỘ PHÂN GIẢI HIỂN THỊ (LANCZOS3)",
    resolutionNote:
      "Xuất ảnh hiển thị tới 4K, bảo toàn DICOM 16-bit gốc và sai số mm.",
    invertLabel: "Đảo âm/dương bản",
    holdRawLabel: "Giữ xem ảnh gốc",
    holdRawActive: "Đang hiển thị Raw",
    rawBadge: "Ảnh Raw 16-bit",
    enhancedBadge: "Đã xử lý Raynix",
    autoLabel: "Tự động",
    manualLabel: "Thủ công",
    sliderAriaLabel: "Thanh trượt so sánh ảnh gốc và ảnh đã xử lý",
    sampleNote: "Mô phỏng lâm sàng 16-bit.",
    specs: {
      focusLabel: "Trọng tâm",
      sharpenLabel: "Độ sắc nét",
      contrastLabel: "Tương phản",
      pitchLabel: "Pixel Pitch",
    },
    presets: {
      standard: {
        name: "Tiêu chuẩn",
        shortTag: "Smart Contrast",
        description:
          "Cân bằng tương phản men, ngà và xương quanh chóp cho khám tổng quát.",
        focus: "Tổng quát & sàng lọc",
        sharpen: "Mức 3 / 5",
        contrast: "Cân bằng",
      },
      endo: {
        name: "Nội nha",
        shortTag: "Ống tủy & Chóp",
        description:
          "Làm rõ ống tủy mảnh, đường đi file nội nha và vùng thấu quang chóp.",
        focus: "Ống tủy & chóp răng",
        sharpen: "Mức 5 / 5",
        contrast: "Cao (+35%)",
      },
      perio: {
        name: "Nha chu",
        shortTag: "Mào xương & Dây chằng",
        description:
          "Làm sắc bờ mào xương ổ răng, khoảng dây chằng nha chu và vôi dưới nướu.",
        focus: "Mào xương ổ & nha chu",
        sharpen: "Mức 4 / 5",
        contrast: "Mềm dải trung",
      },
      caries: {
        name: "Sâu răng",
        shortTag: "Men & Ngà răng",
        description:
          "Tăng tách biệt mật độ kẽ răng để phát hiện sớm sâu men và sâu ngà.",
        focus: "Mặt bên & ranh giới men-ngà",
        sharpen: "Mức 4 / 5",
        contrast: "Tương phản cao",
      },
    },
    resolutions: {
      "1x": { label: "Gốc 1×", dimensions: "1000 × 1500 px" },
      "2k": { label: "2K HD", dimensions: "2000 × 3000 px" },
      "3k": { label: "3K", dimensions: "3000 × 4500 px" },
      "4k": { label: "4K Ultra", dimensions: "4000 × 6000 px" },
    },
  },
  workflow: {
    eyebrow: "QUY TRÌNH LÂM SÀNG",
    title: "Bốn phân hệ liền mạch",
    titleAccent: "trên một màn hình",
    subtitle:
      "Chọn bệnh nhân, gắn răng FDI, đo đạc 16-bit và xuất PDF tư vấn ngay tại ghế.",
    tabs: {
      patient: {
        code: "01",
        label: "Bệnh nhân",
        badge: "SQLite & Di trú",
        headline: "Hồ sơ tập trung, tra cứu tức thì",
        description:
          "Tìm theo mã, tên, SĐT trong 7 ngày gần nhất. Hỗ trợ sao lưu và nhập dữ liệu cũ.",
        bullets: [
          "Lọc nhanh 7 ngày gần đây & toàn hồ sơ",
          "Gom nhóm ca chụp theo ngày với ảnh thu nhỏ",
          "Sao lưu – phục hồi & nhập dữ liệu di sản",
        ],
      },
      acquisition: {
        code: "02",
        label: "Thu nhận",
        badge: "FDI · FMS · AED",
        headline: "Sơ đồ FDI & kích chụp AED tự động",
        description:
          "Hỗ trợ 32 răng người lớn, 20 răng sữa, chụp FMS và nhận cảm biến USB tự động.",
        bullets: [
          "Cung hàm Người lớn (32), Trẻ em (20) & FMS",
          "AED DC (1000ms), AED AC (1500ms) & Soft Trigger",
          "Hiệu chuẩn riêng theo từng đầu dò cảm biến",
        ],
      },
      viewer: {
        code: "03",
        label: "Hiển thị",
        badge: "16-bit Diagnostic",
        headline: "Đo đạc chính xác & so sánh đa khung",
        description:
          "Thước đo mm, ống tủy cong, góc, kính lúp 2.5× và lưới 5 mm trực tiếp trên phim 16-bit.",
        bullets: [
          "Biểu đồ 16-bit chỉnh Window/Level thời gian thực",
          "Đo thẳng, ống tủy cong, góc & hiệu chuẩn mm/px",
          "So sánh 1×1, 1×2, 2×1, 2×2 trước và sau điều trị",
        ],
      },
      report: {
        code: "04",
        label: "Báo cáo",
        badge: "PDF Tư vấn",
        headline: "Phiếu tư vấn trực quan cho bệnh nhân",
        description:
          "Tổng hợp phim chú thích, răng FDI và nhận định bác sĩ thành file PDF chuẩn A4.",
        bullets: [
          "Tùy chỉnh tên phòng khám, logo & bác sĩ",
          "Giữ nguyên lớp đo đạc và ghi chú trên phim",
          "Xuất PDF A4 sẵn sàng in hoặc gửi bệnh nhân",
        ],
      },
    },
    patientMock: {
      searchPlaceholder: "Tìm theo mã BN, tên, SĐT...",
      recentFilter: "7 ngày qua",
      importBadge: "Hỗ trợ nhập DB cũ",
      columns: ["Mã BN", "Họ và tên", "Số phim"],
      rows: [
        { id: "BN-2048", name: "Nguyễn Minh Khoa", films: "6 phim", tooth: "FDI #46" },
        { id: "BN-2049", name: "Trần Thảo Vy", films: "4 phim", tooth: "FDI #16" },
        { id: "BN-2052", name: "Lê Quốc Bảo", films: "9 phim", tooth: "FMS" },
      ],
    },
    acquisitionMock: {
      adultLabel: "Người lớn (32)",
      childLabel: "Trẻ em (20)",
      fmsLabel: "FMS",
      triggerLabel: "Kích chụp",
      triggerValue: "AED DC · 1000 ms",
      selectedToothPrefix: "Vị trí đang chọn",
    },
    viewerMock: {
      toolsLabel: "Bộ công cụ đo đạc & quan sát",
      tools: [
        "Đo chiều dài (mm)",
        "Đo ống tủy cong",
        "Đo góc (°)",
        "Kính lúp 2.5×",
        "Lưới tham chiếu 5 mm",
        "Biểu đồ mật độ",
      ],
      layoutLabel: "Bố cục 1×2 / 2×2",
      densityTitle: "Đường cong mật độ mức xám (Density Profile)",
    },
    reportMock: {
      clinicHeader: "PHÒNG KHÁM NHA KHOA RAYNIX",
      reportTitle: "PHIẾU TƯ VẤN CHẨN ĐOÁN X-QUANG",
      patientRow: "BN: Nguyễn Minh Khoa · Mã: BN-2048 · Răng #46",
      toothFinding: "Chiều dài làm việc ước tính: 19.4 mm · Không ghi nhận nứt chân răng",
      doctorNoteLabel: "Nhận định của bác sĩ",
      doctorNoteText:
        "Hình ảnh vùng chóp răng #46 rõ nét, đề xuất điều trị nội nha 3 ống tủy và chụp kiểm tra lại sau trám bít.",
      exportPdfLabel: "Xuất PDF tư vấn",
    },
  },
  sensors: {
    eyebrow: "PHẦN CỨNG TƯƠNG THÍCH",
    title: "Trọn bộ cảm biến",
    titleAccent: "0.0185 – 0.020 mm",
    subtitle:
      "Tự động nhận USB và nạp đúng thư mục hiệu chuẩn cho từng dòng sensor.",
    tableHeaders: {
      model: "Dòng cảm biến",
      size: "Kích cỡ",
      pixelPitch: "Pixel Pitch",
      transport: "Chuẩn giao tiếp",
      application: "Ứng dụng lâm sàng",
    },
    items: [
      {
        id: "raynix-1",
        name: "Raynix 1",
        size: "Size 1",
        pixelPitch: "0.020 mm",
        transport: "FpdSys / iRay",
        application: "Răng cửa, nanh, bệnh nhi & cung hàm nhỏ",
      },
      {
        id: "raynix-15",
        name: "Raynix 1.5",
        size: "Size 1.5",
        pixelPitch: "0.020 mm",
        transport: "FpdSys / iRay",
        application: "Đa dụng cho mọi ca chụp tổng quát",
        badge: "Phổ biến",
      },
      {
        id: "raynix-2",
        name: "Raynix 2",
        size: "Size 2",
        pixelPitch: "0.020 mm",
        transport: "FpdSys / iRay",
        application: "Cánh cắn (Bitewing) & răng hàm lớn",
      },
      {
        id: "raynix-e13",
        name: "Raynix-E 1.3",
        size: "Size 1.3",
        pixelPitch: "0.0185 mm",
        transport: "CyUSB / sensor_io",
        application: "Mật độ điểm ảnh cao cho nội nha & vi kẽ",
      },
    ],
    capabilities: [
      {
        title: "Tự động nhận diện USB",
        description:
          "Nhận thiết bị cắm nóng ngay trên thanh trạng thái và tự nạp calibration.",
      },
      {
        title: "Kiểm tra Driver & Môi trường",
        description:
          "Rà soát VC++ Runtime, driver USB và tệp hiệu chuẩn chỉ với một chạm.",
      },
      {
        title: "Hiệu chuẩn linh hoạt",
        description:
          "Dùng hồ sơ hãng hoặc bộ hiệu chuẩn tùy chỉnh tại phòng khám.",
      },
    ],
  },
  integration: {
    eyebrow: "KẾT NỐI HỆ THỐNG",
    title: "Chuẩn DICOM 16-bit",
    titleAccent: "& tích hợp PMS",
    subtitle:
      "Kết nối máy chủ PACS hoặc mở ca chụp trực tiếp từ phần mềm phòng khám.",
    dicom: {
      badge: "DICOM 3.0 & PACS",
      title: "Lưu trữ & truyền tải DICOM 16-bit",
      description:
        "Giữ nguyên độ sâu màu 16-bit, pixel spacing thực tế và đẩy thẳng lên máy chủ PACS.",
      points: [
        "Kiểm tra kết nối PACS bằng DICOM C-ECHO",
        "Đẩy phim trực tiếp qua DICOM C-STORE",
        "Cấu hình AE Title, Host và Port linh hoạt",
      ],
      aeTitleLabel: "PACS Node Verification",
      aeStatus: "C-ECHO OK · 16-bit Lossless",
    },
    bridge: {
      badge: "PMS / HIS BRIDGE",
      title: "Mở trực tiếp từ PMS qua raynix://",
      description:
        "Bấm chụp trên PMS để tự mở đúng bệnh nhân và vị trí răng FDI qua raynix:// và Named Pipe IPC.",
      points: [
        "Truyền Mã BN, Họ tên, Năm sinh, Bác sĩ & răng FDI",
        "Single-instance Named Pipe không mở trùng cửa sổ",
        "Đăng ký sẵn raynix:// khi cài đặt trên Windows",
      ],
      uriLabel: "Ví dụ lệnh gọi từ PMS / Trình duyệt nội bộ",
      copyLabel: "Sao chép URI",
      copiedLabel: "Đã sao chép",
    },
  },
  faq: {
    eyebrow: "CÂU HỎI THƯỜNG GẶP",
    title: "Giải đáp",
    titleAccent: "triển khai phòng khám",
    subtitle:
      "Thông tin nhanh về cấu hình, cảm biến và chuyển đổi dữ liệu.",
    items: [
      {
        question: "Raynix yêu cầu cấu hình máy tính như thế nào?",
        answer:
          "Chạy mượt trên Windows 10/11 (32-bit & 64-bit), CPU Core i3 trở lên, RAM 4–8 GB và cổng USB 2.0/3.0 cấp nguồn ổn định.",
      },
      {
        question: "Phần mềm hỗ trợ những dòng cảm biến X-quang nào?",
        answer:
          "Hỗ trợ sẵn Raynix 1, 1.5, 2 (FpdSys/iRay, 0.020 mm) và Raynix-E 1.3 (CyUSB, 0.0185 mm) với tự động nhận USB.",
      },
      {
        question: "Phòng khám đang dùng phần mềm cũ có chuyển được dữ liệu không?",
        answer:
          "Có. Raynix tích hợp sẵn Legacy DB Import và cấu trúc SQLite chuẩn để chuyển trọn vẹn danh sách bệnh nhân và phim chụp cũ.",
      },
      {
        question: "Có thể kết nối Raynix với PMS hoặc PACS hiện có không?",
        answer:
          "Có. PMS gọi trực tiếp qua raynix:// hoặc CLI để truyền thông tin bệnh nhân, đồng thời đẩy phim DICOM 16-bit lên PACS qua C-STORE.",
      },
      {
        question: "Bác sĩ đa quốc tịch có dùng chung trên một máy được không?",
        answer:
          "Có. Chuyển đổi trực tiếp Tiếng Việt, English và 中文 (简体) ngay trên menu chính mà không cần cài lại.",
      },
      {
        question: "Quy trình demo và hỗ trợ cài đặt diễn ra ra sao?",
        answer:
          "Sau khi gửi form, kỹ thuật viên sẽ liên hệ demo 1-1 qua TeamViewer/UltraViewer, kiểm tra driver và hiệu chuẩn cảm biến trực tiếp.",
      },
    ],
  },
  consultation: {
    eyebrow: "ĐĂNG KÝ TƯ VẤN",
    title: "Nhận tư vấn cấu hình",
    titleAccent: "cho phòng khám",
    subtitle:
      "Chọn nhu cầu bên dưới, đội ngũ kỹ thuật sẽ phản hồi nhanh qua Zalo, điện thoại và Email.",
    steps: [
      {
        step: "01",
        title: "Tiếp nhận nhu cầu",
        description: "Ghi nhận dòng cảm biến hiện có, số lượng ghế nha và nhu cầu tích hợp PMS/PACS.",
      },
      {
        step: "02",
        title: "Demo trực tiếp 1-1",
        description: "Trải nghiệm thực tế quy trình chụp, 4 preset lọc 16-bit và xuất phiếu tư vấn PDF.",
      },
      {
        step: "03",
        title: "Cài đặt & bàn giao",
        description: "Hỗ trợ cài driver, kiểm tra hiệu chuẩn cảm biến và hướng dẫn đội ngũ sử dụng.",
      },
    ],
    directChannelsTitle: "Kênh liên hệ trực tiếp",
    hotlineLabel: "Hotline kỹ thuật",
    zaloLabel: "Zalo tư vấn",
    emailLabel: "Email hỗ trợ",
    hoursNote: "Thời gian phản hồi: 08:00 – 20:00 (Thứ 2 – Thứ 7)",
    concierge: {
      liveBadge: "Phản hồi kỹ thuật trong 15 phút",
      stepNeedLabel: "1. Chọn giải pháp bạn quan tâm",
      stepDetailsLabel: "2. Thông tin liên hệ nhận demo & tài liệu",
      selectedSummaryPrefix: "Yêu cầu đã chọn",
      interestDescriptions: {
        software_demo: "Trải nghiệm trực tiếp AED, 4 preset 16-bit & báo cáo PDF 1-1.",
        sensor_bundle: "Tư vấn chọn Size 1 / 1.5 / 2 / E 1.3 kèm gói hiệu chuẩn.",
        pacs_pms_integration: "Hướng dẫn kết nối DICOM C-STORE & giao thức raynix://.",
        distributor: "Chính sách giá đại lý, đào tạo kỹ thuật & hỗ trợ triển khai.",
      },
    },
    form: {
      fullNameLabel: "Họ và tên",
      fullNamePlaceholder: "Ví dụ: BS. Trần Hoàng Nam",
      clinicNameLabel: "Tên phòng khám / Đơn vị",
      clinicNamePlaceholder: "Ví dụ: Nha khoa Tâm Đức",
      phoneLabel: "Số điện thoại / Zalo",
      phonePlaceholder: "0901 234 567",
      emailLabel: "Email nhận xác nhận & tài liệu",
      emailPlaceholder: "bacsi@phongkham.vn",
      emailHelper: "Hệ thống sẽ gửi bản xác nhận thông tin về địa chỉ email này.",
      interestLabel: "Nhu cầu quan tâm",
      chairCountLabel: "Quy mô ghế nha",
      chairCountOptional: "Không bắt buộc",
      chairOptions: [
        { value: "", label: "Chọn số lượng ghế..." },
        { value: "1-2", label: "1 – 2 ghế nha" },
        { value: "3-5", label: "3 – 5 ghế nha" },
        { value: "6-10", label: "6 – 10 ghế nha" },
        { value: "10+", label: "Chuỗi / Trên 10 ghế" },
      ],
      messageLabel: "Ghi chú thêm",
      messagePlaceholder:
        "Ví dụ: Đang dùng cảm biến Size 1.5, muốn tích hợp với phần mềm quản lý hiện tại...",
      submitLabel: "Gửi yêu cầu tư vấn",
      submittingLabel: "Đang gửi thông tin...",
      privacyNote:
        "Thông tin của bạn được chuyển trực tiếp tới bộ phận tư vấn kỹ thuật Raynix qua kênh bảo mật.",
      interests: {
        software_demo: "Đăng ký demo phần mềm Raynix",
        sensor_bundle: "Tư vấn phần mềm kèm cảm biến X-quang",
        pacs_pms_integration: "Tích hợp DICOM / PACS / PMS phòng khám",
        distributor: "Hợp tác đại lý & phân phối thiết bị",
      },
      errors: {
        fullName: "Vui lòng nhập họ và tên (tối thiểu 2 ký tự).",
        clinicName: "Vui lòng nhập tên phòng khám hoặc đơn vị.",
        phone: "Vui lòng nhập số điện thoại liên hệ hợp lệ.",
        email: "Vui lòng nhập địa chỉ email hợp lệ.",
        interest: "Vui lòng chọn nhu cầu tư vấn.",
        generic: "Không thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc liên hệ Hotline.",
        rateLimit: "Bạn vừa gửi yêu cầu liên tục. Vui lòng chờ vài phút rồi thử lại.",
      },
      success: {
        title: "Đã tiếp nhận yêu cầu tư vấn",
        description:
          "Thông tin của bạn đã được chuyển ngay tới đội ngũ kỹ thuật Raynix qua hệ thống thông báo. Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.",
        referenceLabel: "Mã tiếp nhận",
        previewNote:
          "Chế độ Preview Local: Form hoạt động bình thường; hãy cấu hình biến SMTP & Telegram trong .env.local để gửi thông báo thật.",
        newRequestBtn: "Gửi thêm yêu cầu khác",
      },
    },
  },
  footer: {
    tagline: "Trạm chẩn đoán X-quang nha khoa 16-bit, chuẩn DICOM & kết nối PMS cho phòng khám hiện đại.",
    navigationTitle: "Điều hướng",
    languagesTitle: "Ngôn ngữ",
    contactTitle: "Liên hệ",
    platformNote: "Windows · DICOM 16-bit · Tích hợp PMS",
    copyright: "© 2026 Raynix Dental Imaging. Đã bảo lưu mọi quyền.",
  },
};
