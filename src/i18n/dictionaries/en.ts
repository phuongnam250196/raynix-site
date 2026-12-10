import type { Dictionary } from "../types";

export const enDictionary: Dictionary = {
  seo: {
    title: "Raynix — Smart Dental X-Ray Imaging Workstation",
    description:
      "16-bit intraoral X-ray acquisition, specialty image enhancement presets, FDI charting, DICOM/PACS networking, and PMS bridge via raynix://.",
    keywords: [
      "Raynix",
      "dental x-ray software",
      "intraoral sensor",
      "16-bit DICOM viewer",
      "dental imaging workstation",
    ],
  },
  nav: {
    imagingLab: "16-bit Lab",
    workflow: "Workflow",
    sensors: "Sensors",
    integration: "Integration",
    faq: "FAQ",
    cta: "Request Consultation",
    menuLabel: "Open navigation menu",
  },
  hero: {
    badge: "Windows Intraoral Imaging Workstation",
    title: "Diagnostic dental X-ray clarity down to 16-bit detail.",
    subtitle:
      "USB sensor auto-detection, AED acquisition, specialty 16-bit filters, and DICOM 3.0 in one chairside workflow.",
    primaryCta: "Book a Demo & Consultation",
    secondaryCta: "Try 16-bit Filters",
    metrics: [
      { value: "16-bit Raw", label: "65,536 grayscale dynamic levels" },
      { value: "0.0185 mm", label: "Fine sensor pixel pitch" },
      { value: "DICOM 3.0", label: "PACS C-ECHO / C-STORE ready" },
      { value: "VI · EN · 中文", label: "Native trilingual interface" },
    ],
    preview: {
      windowTitle: "Raynix · 16-bit Clinical Workstation",
      engineLabel: "16-bit Engine",
      recordsLabel: "3 recent records",
      armedLabel: "Exposure ready",
      printReadyLabel: "Ready to print",
      sensorReady: "Raynix 1.5 · Ready",
      tabs: ["PATIENT", "ACQUISITION", "VIEWER", "REPORT"],
      toothLabel: "FDI #46 · Lower Right First Molar",
      wlLabel: "WL 28400 / WW 36200",
      gridToggleOn: "5 mm Grid: On",
      gridToggleOff: "5 mm Grid: Off",
      measurementLabel: "Working Length",
      measurementValue: "19.4 mm",
      histogramLabel: "16-bit Grayscale Histogram",
    },
  },
  imagingLab: {
    eyebrow: "16-BIT IMAGING LAB",
    title: "Compare four",
    titleAccent: "clinical presets live",
    subtitle:
      "Multi-stage filters process 16-bit raw frames while keeping millimeter calibration intact.",
    presetHeading: "SPECIALTY PRESETS",
    resolutionHeading: "DISPLAY UPSCALING (LANCZOS3)",
    resolutionNote:
      "Upscale display and PNG exports up to 4K while preserving lossless 16-bit DICOM files.",
    invertLabel: "Invert Polarity",
    holdRawLabel: "Hold for Raw",
    holdRawActive: "Viewing Raw Frame",
    rawBadge: "Raw 16-bit",
    enhancedBadge: "Raynix Enhanced",
    autoLabel: "Auto",
    manualLabel: "Manual",
    sliderAriaLabel: "Compare raw and enhanced dental radiograph",
    sampleNote: "Interactive 16-bit clinical simulation.",
    specs: {
      focusLabel: "Clinical Focus",
      sharpenLabel: "Sharpening",
      contrastLabel: "Contrast",
      pitchLabel: "Pixel Pitch",
    },
    presets: {
      standard: {
        name: "Standard",
        shortTag: "Smart Contrast",
        description:
          "Balances dynamic range across enamel, dentin, and bone for routine exams.",
        focus: "General diagnostics",
        sharpen: "Level 3 / 5",
        contrast: "Balanced",
      },
      endo: {
        name: "Endo",
        shortTag: "Canal & Apex",
        description:
          "Highlights fine root canals, endodontic files, and periapical lesions.",
        focus: "Root canals & apex",
        sharpen: "Level 5 / 5",
        contrast: "High (+35%)",
      },
      perio: {
        name: "Perio",
        shortTag: "Alveolar Crest",
        description:
          "Sharpens alveolar crest margins, PDL space, and subgingival calculus.",
        focus: "Alveolar bone & PDL",
        sharpen: "Level 4 / 5",
        contrast: "Soft Mid-tone",
      },
      caries: {
        name: "Caries",
        shortTag: "Enamel & Dentin",
        description:
          "Separates interproximal density to spot early enamel and dentin caries.",
        focus: "Interproximal DEJ",
        sharpen: "Level 4 / 5",
        contrast: "High Separation",
      },
    },
    resolutions: {
      "1x": { label: "1× Native", dimensions: "1000 × 1500 px" },
      "2k": { label: "2K HD", dimensions: "2000 × 3000 px" },
      "3k": { label: "3K", dimensions: "3000 × 4500 px" },
      "4k": { label: "4K Ultra", dimensions: "4000 × 6000 px" },
    },
  },
  workflow: {
    eyebrow: "CLINICAL WORKFLOW",
    title: "Four modules connected",
    titleAccent: "in one window",
    subtitle:
      "Locate patients, chart FDI teeth, measure 16-bit films, and export PDFs chairside.",
    tabs: {
      patient: {
        code: "01",
        label: "Patient",
        badge: "SQLite & Legacy Import",
        headline: "Instant lookup & resilient archives",
        description:
          "Search by ID, name, or phone, filter 7-day exposures, and import legacy records.",
        bullets: [
          "One-click Recent 7 Days & All Records filters",
          "Date-grouped filmstrip thumbnails for quick review",
          "Built-in backup/restore & legacy DB import tool",
        ],
      },
      acquisition: {
        code: "02",
        label: "Acquisition",
        badge: "FDI · FMS · AED",
        headline: "FDI charting & auto AED capture",
        description:
          "Switch Adult (32), Pediatric (20), and FMS layouts with USB hot-plug & calibration.",
        bullets: [
          "Adult 32, Child 20, and Full-Mouth Series (FMS)",
          "AED DC (1000ms), AED AC (1500ms) & Soft Trigger",
          "Guided vendor & custom sensor calibration",
        ],
      },
      viewer: {
        code: "03",
        label: "Viewer",
        badge: "16-bit Diagnostic",
        headline: "Precision measurements & multi-frame view",
        description:
          "Measure length, curved canals, and angles with 2.5× magnifier and 5 mm grid on 16-bit films.",
        bullets: [
          "Real-time 16-bit Window/Level histogram",
          "Length, curved canal, angle & mm/px calibration",
          "1×1, 1×2, 2×1, and 2×2 pre/post comparisons",
        ],
      },
      report: {
        code: "04",
        label: "Report",
        badge: "PDF Consultation",
        headline: "Print-ready patient reports",
        description:
          "Combine annotated X-rays, FDI teeth, and notes into a crisp A4 PDF report.",
        bullets: [
          "Custom clinic branding, doctor & patient details",
          "Annotated X-ray snapshots kept intact",
          "Print-ready A4 PDF export in one click",
        ],
      },
    },
    patientMock: {
      searchPlaceholder: "Search by ID, name, phone...",
      recentFilter: "Last 7 days",
      importBadge: "Legacy DB Import",
      columns: ["Patient ID", "Full Name", "Studies"],
      rows: [
        { id: "BN-2048", name: "Minh Khoa Nguyen", films: "6 films", tooth: "FDI #46" },
        { id: "BN-2049", name: "Thao Vy Tran", films: "4 films", tooth: "FDI #16" },
        { id: "BN-2052", name: "Quoc Bao Le", films: "9 films", tooth: "FMS" },
      ],
    },
    acquisitionMock: {
      adultLabel: "Adult (32)",
      childLabel: "Child (20)",
      fmsLabel: "FMS",
      triggerLabel: "Trigger",
      triggerValue: "AED DC · 1000 ms",
      selectedToothPrefix: "Active Tooth",
    },
    viewerMock: {
      toolsLabel: "Clinical measurement & inspection suite",
      tools: [
        "Length (mm)",
        "Curved Canal (mm)",
        "Angle (°)",
        "2.5× Magnifier",
        "5 mm Calibration Grid",
        "Density Profile",
      ],
      layoutLabel: "1×2 / 2×2 Layouts",
      densityTitle: "16-bit Grayscale Density Profile",
    },
    reportMock: {
      clinicHeader: "RAYNIX DENTAL CLINIC",
      reportTitle: "RADIOGRAPHIC CONSULTATION REPORT",
      patientRow: "Patient: Minh Khoa Nguyen · ID: BN-2048 · Tooth #46",
      toothFinding: "Estimated working length: 19.4 mm · No vertical root fracture detected",
      doctorNoteLabel: "Clinical Note",
      doctorNoteText:
        "Periapical boundaries around #46 are clearly delineated. Recommended 3-canal endodontic therapy with post-obturation verification.",
      exportPdfLabel: "Export Consultation PDF",
    },
  },
  sensors: {
    eyebrow: "INTRAORAL HARDWARE",
    title: "Full Raynix sensor lineup",
    titleAccent: "0.0185 – 0.020 mm",
    subtitle:
      "USB hot-plug detection and per-sensor calibration keep every size chairside-ready.",
    tableHeaders: {
      model: "Sensor Model",
      size: "Size",
      pixelPitch: "Pixel Pitch",
      transport: "Transport SDK",
      application: "Clinical Use Case",
    },
    items: [
      {
        id: "raynix-1",
        name: "Raynix 1",
        size: "Size 1",
        pixelPitch: "0.020 mm",
        transport: "FpdSys / iRay",
        application: "Anterior teeth, canines, pediatric & narrow arches",
      },
      {
        id: "raynix-15",
        name: "Raynix 1.5",
        size: "Size 1.5",
        pixelPitch: "0.020 mm",
        transport: "FpdSys / iRay",
        application: "Universal sensor for everyday general practice",
        badge: "Most Popular",
      },
      {
        id: "raynix-2",
        name: "Raynix 2",
        size: "Size 2",
        pixelPitch: "0.020 mm",
        transport: "FpdSys / iRay",
        application: "Adult molars and horizontal/vertical bitewings",
      },
      {
        id: "raynix-e13",
        name: "Raynix-E 1.3",
        size: "Size 1.3",
        pixelPitch: "0.0185 mm",
        transport: "CyUSB / sensor_io",
        application: "High resolution for endodontics & micro-cracks",
      },
    ],
    capabilities: [
      {
        title: "USB Hot-Plug Detection",
        description:
          "Status badge detects hardware and switches calibration folders automatically.",
      },
      {
        title: "Driver Pre-Check",
        description:
          "Verifies VC++ runtime, USB drivers, and calibration files in one click.",
      },
      {
        title: "Flexible Calibration",
        description:
          "Supports vendor calibration alongside custom dark/flat-field workflows.",
      },
    ],
  },
  integration: {
    eyebrow: "CLINIC CONNECTIVITY",
    title: "16-bit DICOM &",
    titleAccent: "one-click PMS bridge",
    subtitle:
      "Push studies to PACS or open patient charts directly from your clinic software.",
    dicom: {
      badge: "DICOM 3.0 & PACS",
      title: "Native 16-bit DICOM archive & PACS",
      description:
        "Preserve 16-bit grayscale fidelity, pixel spacing, and direct PACS transfers.",
      points: [
        "Verify PACS reachability with DICOM C-ECHO",
        "Push studies to archives via DICOM C-STORE",
        "Configurable AE Title, Host, and Port",
      ],
      aeTitleLabel: "PACS Node Verification",
      aeStatus: "C-ECHO OK · 16-bit Lossless",
    },
    bridge: {
      badge: "PMS / HIS BRIDGE",
      title: "Launch from PMS via raynix://",
      description:
        "Click acquire in your PMS to open the exact patient and FDI tooth via Named Pipe IPC.",
      points: [
        "Passes ID, name, birthdate, doctor & FDI tooth",
        "Single-instance Named Pipe prevents duplicate windows",
        "Auto-registers raynix:// protocol during install",
      ],
      uriLabel: "Sample URI launch from PMS / Clinic Portal",
      copyLabel: "Copy URI",
      copiedLabel: "Copied",
    },
  },
  faq: {
    eyebrow: "FAQ",
    title: "Practical clinic",
    titleAccent: "deployment answers",
    subtitle:
      "Quick specs on hardware requirements, sensors, and data migration.",
    items: [
      {
        question: "What Windows specifications does Raynix require?",
        answer:
          "Runs on Windows 10/11 (32-bit & 64-bit). Recommended: Intel Core i3+, 4–8 GB RAM, and a powered USB 2.0/3.0 port.",
      },
      {
        question: "Which intraoral X-ray sensors are supported?",
        answer:
          "Supports Raynix 1, 1.5, 2 (FpdSys/iRay, 0.020 mm) and Raynix-E 1.3 (CyUSB, 0.0185 mm) with auto USB detection.",
      },
      {
        question: "Can we migrate existing patient records and radiographs?",
        answer:
          "Yes. Includes Legacy DB Import and standard SQLite Patient/Study schemas to preserve existing histories.",
      },
      {
        question: "Does Raynix integrate with our existing PMS or PACS?",
        answer:
          "Yes. PMS systems invoke Raynix via raynix:// URI or CLI, and 16-bit studies push to PACS via DICOM C-STORE.",
      },
      {
        question: "Can doctors switch UI languages on the same workstation?",
        answer:
          "Yes. Toggle instantly between Vietnamese, English, and Simplified Chinese from the top menu without restarting.",
      },
      {
        question: "How does onboarding and technical support work?",
        answer:
          "Submit the form below and our engineers will schedule a 1-on-1 demo, verify drivers, and calibrate your sensors.",
      },
    ],
  },
  consultation: {
    eyebrow: "CONSULTATION & DEMO",
    title: "Get tailored imaging",
    titleAccent: "for your clinic",
    subtitle:
      "Select what you need below—our team replies promptly via Phone, Zalo, and Email.",
    steps: [
      {
        step: "01",
        title: "Requirements Review",
        description: "Assess your sensor hardware, chair count, and PMS/PACS workflow.",
      },
      {
        step: "02",
        title: "Live 1-on-1 Demo",
        description: "Walk through AED capture, 4 specialty 16-bit presets, and PDF reporting.",
      },
      {
        step: "03",
        title: "Deployment & Calibration",
        description: "Guided driver setup, sensor calibration verification, and staff training.",
      },
    ],
    directChannelsTitle: "Direct Contact Channels",
    hotlineLabel: "Technical Hotline",
    zaloLabel: "Zalo Support",
    emailLabel: "Support Email",
    hoursNote: "Response hours: 08:00 – 20:00 (Mon – Sat, GMT+7)",
    concierge: {
      liveBadge: "Technical reply within 15 min",
      stepNeedLabel: "1. Select what you need",
      stepDetailsLabel: "2. Contact details for demo & specs",
      selectedSummaryPrefix: "Selected request",
      interestDescriptions: {
        software_demo: "1-on-1 live walkthrough of AED capture, 16-bit presets & PDF export.",
        sensor_bundle: "Hardware sizing (Size 1 / 1.5 / 2 / E 1.3) & calibration setup.",
        pacs_pms_integration: "Technical spec for DICOM C-STORE & raynix:// PMS launch.",
        distributor: "Partner pricing, technical training & clinic deployment support.",
      },
    },
    form: {
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "e.g. Dr. Kevin Tran",
      clinicNameLabel: "Clinic / Organization",
      clinicNamePlaceholder: "e.g. Horizon Dental Studio",
      phoneLabel: "Phone / WhatsApp / Zalo",
      phonePlaceholder: "+84 901 234 567",
      emailLabel: "Email for confirmation & specs",
      emailPlaceholder: "doctor@clinic.com",
      emailHelper: "We will send a confirmation summary to this email address.",
      interestLabel: "Primary Interest",
      chairCountLabel: "Dental Chairs",
      chairCountOptional: "Optional",
      chairOptions: [
        { value: "", label: "Select chair count..." },
        { value: "1-2", label: "1 – 2 chairs" },
        { value: "3-5", label: "3 – 5 chairs" },
        { value: "6-10", label: "6 – 10 chairs" },
        { value: "10+", label: "Multi-branch / 10+ chairs" },
      ],
      messageLabel: "Additional Notes",
      messagePlaceholder:
        "Tell us about your current X-ray sensor, PMS software, or target timeline...",
      submitLabel: "Send Consultation Request",
      submittingLabel: "Sending request...",
      privacyNote:
        "Your details are transmitted securely to the Raynix technical consultation team.",
      interests: {
        software_demo: "Book a Raynix software demo",
        sensor_bundle: "Software + Intraoral X-ray sensor bundle",
        pacs_pms_integration: "DICOM / PACS / PMS integration",
        distributor: "Dealer & distribution partnership",
      },
      errors: {
        fullName: "Please enter your full name (at least 2 characters).",
        clinicName: "Please enter your clinic or organization name.",
        phone: "Please enter a valid contact phone number.",
        email: "Please enter a valid email address.",
        interest: "Please select your area of interest.",
        generic: "Unable to send your request right now. Please try again or call our hotline.",
        rateLimit: "Too many submissions in a short window. Please wait a few minutes and try again.",
      },
      success: {
        title: "Consultation Request Received",
        description:
          "Your request has been dispatched to our Raynix technical team. We will contact you shortly via your preferred channel.",
        referenceLabel: "Reference ID",
        previewNote:
          "Local Preview Mode: Form validation succeeded. Add SMTP & Telegram credentials in .env.local for live delivery.",
        newRequestBtn: "Submit another request",
      },
    },
  },
  footer: {
    tagline: "16-bit dental X-ray workstation with native DICOM, PACS, and clinic PMS connectivity.",
    navigationTitle: "Navigation",
    languagesTitle: "Language",
    contactTitle: "Contact",
    platformNote: "Windows · 16-bit DICOM · PMS Bridge",
    copyright: "© 2026 Raynix Dental Imaging. All rights reserved.",
  },
};
