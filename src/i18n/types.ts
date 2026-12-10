export type PresetKey = "standard" | "endo" | "perio" | "caries";
export type ResolutionKey = "1x" | "2k" | "3k" | "4k";
export type WorkflowTabKey = "patient" | "acquisition" | "viewer" | "report";
export type InterestKey =
  | "software_demo"
  | "sensor_bundle"
  | "pacs_pms_integration"
  | "distributor";

export interface Dictionary {
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    imagingLab: string;
    workflow: string;
    sensors: string;
    integration: string;
    faq: string;
    cta: string;
    menuLabel: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: Array<{
      value: string;
      label: string;
    }>;
    preview: {
      windowTitle: string;
      engineLabel: string;
      recordsLabel: string;
      armedLabel: string;
      printReadyLabel: string;
      sensorReady: string;
      tabs: [string, string, string, string];
      toothLabel: string;
      wlLabel: string;
      gridToggleOn: string;
      gridToggleOff: string;
      measurementLabel: string;
      measurementValue: string;
      histogramLabel: string;
    };
  };
  imagingLab: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    presetHeading: string;
    resolutionHeading: string;
    resolutionNote: string;
    invertLabel: string;
    holdRawLabel: string;
    holdRawActive: string;
    rawBadge: string;
    enhancedBadge: string;
    autoLabel: string;
    manualLabel: string;
    sliderAriaLabel: string;
    sampleNote: string;
    specs: {
      focusLabel: string;
      sharpenLabel: string;
      contrastLabel: string;
      pitchLabel: string;
    };
    presets: Record<
      PresetKey,
      {
        name: string;
        shortTag: string;
        description: string;
        focus: string;
        sharpen: string;
        contrast: string;
      }
    >;
    resolutions: Record<
      ResolutionKey,
      {
        label: string;
        dimensions: string;
      }
    >;
  };
  workflow: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    tabs: Record<
      WorkflowTabKey,
      {
        code: string;
        label: string;
        headline: string;
        description: string;
        bullets: string[];
        badge: string;
      }
    >;
    patientMock: {
      searchPlaceholder: string;
      recentFilter: string;
      importBadge: string;
      columns: [string, string, string];
      rows: Array<{ id: string; name: string; films: string; tooth: string }>;
    };
    acquisitionMock: {
      adultLabel: string;
      childLabel: string;
      fmsLabel: string;
      triggerLabel: string;
      triggerValue: string;
      selectedToothPrefix: string;
    };
    viewerMock: {
      toolsLabel: string;
      tools: string[];
      layoutLabel: string;
      densityTitle: string;
    };
    reportMock: {
      clinicHeader: string;
      reportTitle: string;
      patientRow: string;
      toothFinding: string;
      doctorNoteLabel: string;
      doctorNoteText: string;
      exportPdfLabel: string;
    };
  };
  sensors: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    tableHeaders: {
      model: string;
      size: string;
      pixelPitch: string;
      transport: string;
      application: string;
    };
    items: Array<{
      id: string;
      name: string;
      size: string;
      pixelPitch: string;
      transport: string;
      application: string;
      badge?: string;
    }>;
    capabilities: Array<{
      title: string;
      description: string;
    }>;
  };
  integration: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    dicom: {
      badge: string;
      title: string;
      description: string;
      points: string[];
      aeTitleLabel: string;
      aeStatus: string;
    };
    bridge: {
      badge: string;
      title: string;
      description: string;
      points: string[];
      uriLabel: string;
      copyLabel: string;
      copiedLabel: string;
    };
  };
  faq: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  consultation: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    steps: Array<{
      step: string;
      title: string;
      description: string;
    }>;
    directChannelsTitle: string;
    hotlineLabel: string;
    zaloLabel: string;
    emailLabel: string;
    hoursNote: string;
    concierge: {
      liveBadge: string;
      stepNeedLabel: string;
      stepDetailsLabel: string;
      selectedSummaryPrefix: string;
      interestDescriptions: Record<InterestKey, string>;
    };
    form: {
      fullNameLabel: string;
      fullNamePlaceholder: string;
      clinicNameLabel: string;
      clinicNamePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailHelper: string;
      interestLabel: string;
      chairCountLabel: string;
      chairCountOptional: string;
      chairOptions: Array<{ value: string; label: string }>;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      privacyNote: string;
      interests: Record<InterestKey, string>;
      errors: {
        fullName: string;
        clinicName: string;
        phone: string;
        email: string;
        interest: string;
        generic: string;
        rateLimit: string;
      };
      success: {
        title: string;
        description: string;
        referenceLabel: string;
        previewNote: string;
        newRequestBtn: string;
      };
    };
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    languagesTitle: string;
    contactTitle: string;
    platformNote: string;
    copyright: string;
  };
}
