// Content transcribed from the live kantao.space fetch (2026-11-25) held in
// ~/workspace/kantao-website-source-scratch/. Do not edit by hand —
// regenerate with the fill script. Hiding rules applied at generation time:
// - No Satellite AI subscription content anywhere (no /satellite-ai route,
//   no homepage subscription-preview section).
// - The /ai-facts Satellite AI disclosure paragraph and its indicative USD
//   pricing were removed from the source text before generation.
// - No internal links to /satellite-ai are emitted.

export type Locale = "zh-hk" | "en";

export interface NumberedItem {
  n: string;
  title: string;
  desc: string;
}

export interface CapabilityContent {
  eyebrow: string;
  title: string;
  intro: string;
  capabilitiesTitle: string;
  capabilitiesLead: string;
  cards: NumberedItem[];
  deliverTitle: string;
  deliverLead: string;
  deliverables: string[];
}

export interface ArticleSection {
  n: string;
  heading: string;
  kind: "p" | "list";
  text: string;
  items: string[];
}

export interface ArticleContent {
  category: string;
  title: string;
  intro: string;
  date: string;
  readTime: string;
  audienceLabel: string;
  audience: string;
  boundaryLabel: string;
  boundary: string;
  sections: ArticleSection[];
  questionsTitle: string;
  questions: { q: string; a: string }[];
}

export type LegalBlock = { kind: "p"; text: string } | { kind: "list"; items: string[] };

export interface LegalSection {
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  updated: string;
  intro: LegalBlock[];
  sections: LegalSection[];
}

export interface IndexItem {
  n?: string;
  type?: string;
  date?: string;
  readTime?: string;
  category: string;
  title: string;
  desc: string;
  href: string;
}

export interface IndexContent {
  eyebrow: string;
  title: string;
  intro: string;
  items: IndexItem[];
}

export interface HomeContent {
  eyebrow: string;
  title: string;
  intro: string;
  ctaPrimary: string;
  ctaSecondary: string;
  actionEyebrow: string;
  actionTitle: string;
  actionText: string;
  imageCaption: string;
  dataLinkLabel: string;
  solutionsEyebrow: string;
  solutionsTitle: string;
  solutions: IndexItem[];
  processEyebrow: string;
  processTitle: string;
  process: NumberedItem[];
  ctaTitle: string;
  ctaButton: string;
}

export interface AiFactsContent {
  eyebrow: string;
  title: string;
  intro: string;
  identityTitle: string;
  identity: string[];
  capabilitiesTitle: string;
  capabilities: string[];
  useCasesTitle: string;
  useCases: string[];
  crawlerTitle: string;
  crawlerText: string;
  allowedLabel: string;
  allowed: string[];
  restrictedLabel: string;
  restricted: string[];
  boundaryTitle: string;
  boundary: string;
}

export interface CardContent {
  eyebrow: string;
  nameMain: string;
  nameAlt: string;
  role: string;
  bio: string;
  phones: string[];
  email: string;
  website: string;
  address: string;
  shareNote: string;
  profileLabel: string;
  companyName: string;
  companyDesc: string;
  capabilities: string[];
  appsLabel: string;
  appsTitle: string;
  appsIntro: string;
  apps: { n: string; title: string; href: string }[];
  reqLabel: string;
  reqTitle: string;
  reqIntro: string;
  reqNote: string;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  intro: string;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  intro: string;
  caption: string;
  principlesTitle: string;
  principlesLead: string;
  principles: NumberedItem[];
}

export const capabilities: Record<string, Record<Locale, CapabilityContent>> = {
  "satellite-data": {
    "zh-hk": {
      "eyebrow": "地球觀測數據",
      "title": "多源衛星數據接入與分析",
      "intro": "按任務需要整合 SAR、光學、多光譜及紅外數據，配合時序分析、變化偵測與專業解譯，將原始影像轉化為可採取行動的空間資訊。",
      "capabilitiesTitle": "核心能力",
      "capabilitiesLead": "由觀測、分析到交付的完整能力。",
      "cards": [
        {
          "n": "01",
          "title": "SAR 合成孔徑雷達",
          "desc": "全天候、日夜成像能力，適用於洪水、地表形變、基建及廣域變化監測。"
        },
        {
          "n": "02",
          "title": "光學與多光譜",
          "desc": "以高解像度影像識別地物、土地利用、植被狀態及工程進度。"
        },
        {
          "n": "03",
          "title": "紅外與夜光",
          "desc": "分析熱異常、工業活動、城市活躍度及火災等現象。"
        }
      ],
      "deliverTitle": "可交付成果",
      "deliverLead": "成果需要融入工作，而不只是停留在影像。",
      "deliverables": [
        "按區域、頻率及解像度配對數據來源",
        "由數據採購至交付的一站式協調",
        "支援 API、報告、圖層及專題平台輸出"
      ]
    },
    "en": {
      "eyebrow": "Earth observation data",
      "title": "Multi-source satellite data access and analytics",
      "intro": "We integrate SAR, optical, multispectral and infrared data around each mission, combining time-series analysis, change detection and expert interpretation to turn imagery into actionable spatial intelligence.",
      "capabilitiesTitle": "Core capabilities",
      "capabilitiesLead": "A complete capability from observation through delivery.",
      "cards": [
        {
          "n": "01",
          "title": "Synthetic Aperture Radar",
          "desc": "All-weather, day-and-night imaging for flood mapping, surface deformation, infrastructure and wide-area change monitoring."
        },
        {
          "n": "02",
          "title": "Optical & multispectral",
          "desc": "High-resolution observation of land features, land use, vegetation condition and construction progress."
        },
        {
          "n": "03",
          "title": "Thermal & night-time light",
          "desc": "Analysis of thermal anomalies, industrial activity, urban dynamics and wildfire events."
        }
      ],
      "deliverTitle": "What we deliver",
      "deliverLead": "Outputs designed for workflows, not just for viewing.",
      "deliverables": [
        "Source selection by area, revisit frequency and resolution",
        "Coordinated delivery from sourcing through analysis",
        "Delivery through APIs, reports, map layers and dedicated platforms"
      ]
    }
  },
  "solutions/agriculture": {
    "zh-hk": {
      "eyebrow": "農業智能",
      "title": "由耕地到底產量的全週期觀測",
      "intro": "結合多時相衛星影像與模型，監測耕地資源、作物面積、長勢、產量、設施農業及非農化變化。",
      "capabilitiesTitle": "核心能力",
      "capabilitiesLead": "由觀測、分析到交付的完整能力。",
      "cards": [
        {
          "n": "01",
          "title": "耕地與作物面積",
          "desc": "建立耕地底數並識別主要作物的空間分佈。"
        },
        {
          "n": "02",
          "title": "長勢與估產",
          "desc": "以植被、氣象及歷史資訊評估長勢和產量趨勢。"
        },
        {
          "n": "03",
          "title": "設施農業與用途變化",
          "desc": "識別溫室大棚及耕地非農化、非糧化變化。"
        }
      ],
      "deliverTitle": "可交付成果",
      "deliverLead": "成果需要融入工作，而不只是停留在影像。",
      "deliverables": [
        "農業資源一張圖",
        "季節性監測與風險提示",
        "政策與營運決策數據"
      ]
    },
    "en": {
      "eyebrow": "Agricultural intelligence",
      "title": "Full-cycle observation from farmland to yield",
      "intro": "Combine multi-temporal imagery and models to monitor farmland, crop area, condition, yield, protected agriculture and land-use conversion.",
      "capabilitiesTitle": "Core capabilities",
      "capabilitiesLead": "A complete capability from observation through delivery.",
      "cards": [
        {
          "n": "01",
          "title": "Farmland & crop area",
          "desc": "Establish farmland baselines and map the spatial distribution of major crops."
        },
        {
          "n": "02",
          "title": "Crop condition & yield",
          "desc": "Assess crop condition and yield trends using vegetation, weather and historical signals."
        },
        {
          "n": "03",
          "title": "Protected agriculture & land conversion",
          "desc": "Detect greenhouses and shifts away from agricultural or food-production use."
        }
      ],
      "deliverTitle": "What we deliver",
      "deliverLead": "Outputs designed for workflows, not just for viewing.",
      "deliverables": [
        "Unified agricultural resource map",
        "Seasonal monitoring and risk alerts",
        "Data for policy and operating decisions"
      ]
    }
  },
  "solutions/banking-insurance": {
    "zh-hk": {
      "eyebrow": "風險科技",
      "title": "以空間證據支援銀行及保險流程",
      "intro": "把衛星觀測融入農業及工程標的的貸前、貸中、貸後與承保、風控、理賠流程。",
      "capabilitiesTitle": "核心能力",
      "capabilitiesLead": "由觀測、分析到交付的完整能力。",
      "cards": [
        {
          "n": "01",
          "title": "農業保險與信貸",
          "desc": "核查標的位置、面積、作物、長勢及災害影響。"
        },
        {
          "n": "02",
          "title": "工程保險與信貸",
          "desc": "追蹤工程進度、周邊風險及災後損失線索。"
        },
        {
          "n": "03",
          "title": "組合風險視圖",
          "desc": "將分散標的整合為可篩選、可追蹤的空間組合。"
        }
      ],
      "deliverTitle": "可交付成果",
      "deliverLead": "成果需要融入工作，而不只是停留在影像。",
      "deliverables": [
        "降低現場查勘成本",
        "提升標的資料一致性",
        "加快災後研判與理賠"
      ]
    },
    "en": {
      "eyebrow": "Risk technology",
      "title": "Spatial evidence for banking and insurance workflows",
      "intro": "Integrate satellite observation into pre-loan, ongoing and post-loan assessment as well as underwriting, risk control and claims.",
      "capabilitiesTitle": "Core capabilities",
      "capabilitiesLead": "A complete capability from observation through delivery.",
      "cards": [
        {
          "n": "01",
          "title": "Agricultural insurance & credit",
          "desc": "Verify location, area, crop type, condition and disaster impact."
        },
        {
          "n": "02",
          "title": "Construction insurance & credit",
          "desc": "Track construction progress, surrounding risks and post-event damage indicators."
        },
        {
          "n": "03",
          "title": "Portfolio risk view",
          "desc": "Bring dispersed assets into a filterable, trackable geospatial portfolio."
        }
      ],
      "deliverTitle": "What we deliver",
      "deliverLead": "Outputs designed for workflows, not just for viewing.",
      "deliverables": [
        "Lower field-inspection costs",
        "Improve consistency of asset information",
        "Accelerate post-event assessment and claims"
      ]
    }
  },
  "solutions/emergency-disaster": {
    "zh-hk": {
      "eyebrow": "應急與韌性",
      "title": "災害監測、評估與決策支援",
      "intro": "利用多源遙感快速掌握洪澇、山火及地質災害的範圍、演變與影響，支援預警、應急調度及災後復原。",
      "capabilitiesTitle": "核心能力",
      "capabilitiesLead": "由觀測、分析到交付的完整能力。",
      "cards": [
        {
          "n": "01",
          "title": "洪澇範圍與損失評估",
          "desc": "識別淹浸範圍、受影響資產與變化趨勢，縮短災情研判時間。"
        },
        {
          "n": "02",
          "title": "森林火災監測",
          "desc": "結合熱異常與光學影像追蹤火點、煙羽及過火範圍。"
        },
        {
          "n": "03",
          "title": "地質災害風險",
          "desc": "透過形變及地形分析識別滑坡、沉降等潛在風險。"
        }
      ],
      "deliverTitle": "可交付成果",
      "deliverLead": "成果需要融入工作，而不只是停留在影像。",
      "deliverables": [
        "快速事件圖層與專題圖",
        "跨時相變化與損失分析",
        "應急指揮平台數據接入"
      ]
    },
    "en": {
      "eyebrow": "Emergency & resilience",
      "title": "Disaster monitoring, assessment and decision support",
      "intro": "Rapidly understand the extent, evolution and impact of floods, wildfires and geohazards to support warning, emergency coordination and recovery.",
      "capabilitiesTitle": "Core capabilities",
      "capabilitiesLead": "A complete capability from observation through delivery.",
      "cards": [
        {
          "n": "01",
          "title": "Flood extent & impact assessment",
          "desc": "Identify inundation, exposed assets and evolving conditions to shorten assessment cycles."
        },
        {
          "n": "02",
          "title": "Wildfire monitoring",
          "desc": "Combine thermal anomalies and optical imagery to track hotspots, smoke plumes and burn scars."
        },
        {
          "n": "03",
          "title": "Geohazard risk",
          "desc": "Use deformation and terrain analysis to identify landslide, subsidence and related risks."
        }
      ],
      "deliverTitle": "What we deliver",
      "deliverLead": "Outputs designed for workflows, not just for viewing.",
      "deliverables": [
        "Rapid event layers and situation maps",
        "Multi-temporal change and impact analysis",
        "Data feeds for emergency command platforms"
      ]
    }
  },
  "solutions/environment": {
    "zh-hk": {
      "eyebrow": "環境智能",
      "title": "更廣域、更持續的環境監察",
      "intro": "從水體、揚塵、保護地到固體廢物，利用遙感建立可重複、可追溯的環境問題底圖。",
      "capabilitiesTitle": "核心能力",
      "capabilitiesLead": "由觀測、分析到交付的完整能力。",
      "cards": [
        {
          "n": "01",
          "title": "水體與污染源",
          "desc": "監察黑臭水體、水源地周邊變化及疑似污染活動。"
        },
        {
          "n": "02",
          "title": "揚塵源識別",
          "desc": "識別施工地、堆場、裸地及道路等潛在揚塵源。"
        },
        {
          "n": "03",
          "title": "保護地與固廢",
          "desc": "追蹤人類活動干擾、違規佔用及固體廢物堆放。"
        }
      ],
      "deliverTitle": "可交付成果",
      "deliverLead": "成果需要融入工作，而不只是停留在影像。",
      "deliverables": [
        "環境問題清單與定位",
        "週期性監測及整改核查",
        "跨部門共享的空間底圖"
      ]
    },
    "en": {
      "eyebrow": "Environmental intelligence",
      "title": "Broader and more persistent environmental monitoring",
      "intro": "Build repeatable and traceable environmental baselines across water, dust sources, protected areas and solid waste.",
      "capabilitiesTitle": "Core capabilities",
      "capabilitiesLead": "A complete capability from observation through delivery.",
      "cards": [
        {
          "n": "01",
          "title": "Water bodies & pollution sources",
          "desc": "Monitor impaired water bodies, source-water surroundings and suspected pollution activity."
        },
        {
          "n": "02",
          "title": "Dust-source detection",
          "desc": "Detect construction sites, stockpiles, exposed soil and road-related dust sources."
        },
        {
          "n": "03",
          "title": "Protected areas & solid waste",
          "desc": "Track human disturbance, encroachment and solid-waste accumulation."
        }
      ],
      "deliverTitle": "What we deliver",
      "deliverLead": "Outputs designed for workflows, not just for viewing.",
      "deliverables": [
        "Issue inventories with precise locations",
        "Recurring monitoring and remediation verification",
        "Shared spatial baselines across departments"
      ]
    }
  },
  "solutions/financial-intelligence": {
    "zh-hk": {
      "eyebrow": "另類數據",
      "title": "由地表活動建立可驗證的經濟訊號",
      "intro": "以持續觀測形成房地產、基建、路網、夜光、工業、海運、農產品及新能源等主題指標。",
      "capabilitiesTitle": "核心能力",
      "capabilitiesLead": "由觀測、分析到交付的完整能力。",
      "cards": [
        {
          "n": "01",
          "title": "工程與基建活動",
          "desc": "追蹤房地產、建築工程及道路項目的開工與進展。"
        },
        {
          "n": "02",
          "title": "工業與城市活躍度",
          "desc": "以夜光、熱異常及設施變化建立活動代理指標。"
        },
        {
          "n": "03",
          "title": "供應鏈與商品",
          "desc": "觀測港口、航運、作物及新能源設施的空間變化。"
        }
      ],
      "deliverTitle": "可交付成果",
      "deliverLead": "成果需要融入工作，而不只是停留在影像。",
      "deliverables": [
        "可追溯的方法與時間序列",
        "研究平台與模型數據輸出",
        "傳統統計以外的驗證視角"
      ]
    },
    "en": {
      "eyebrow": "Alternative data",
      "title": "Verifiable economic signals derived from activity on the ground",
      "intro": "Create thematic indicators for property, infrastructure, roads, night-time lights, industry, shipping, agriculture and renewable energy.",
      "capabilitiesTitle": "Core capabilities",
      "capabilitiesLead": "A complete capability from observation through delivery.",
      "cards": [
        {
          "n": "01",
          "title": "Construction & infrastructure activity",
          "desc": "Track starts and progress across property, construction and road projects."
        },
        {
          "n": "02",
          "title": "Industrial & urban activity",
          "desc": "Use night lights, thermal anomalies and facility changes as activity proxies."
        },
        {
          "n": "03",
          "title": "Supply chains & commodities",
          "desc": "Observe spatial change across ports, shipping, crops and renewable infrastructure."
        }
      ],
      "deliverTitle": "What we deliver",
      "deliverLead": "Outputs designed for workflows, not just for viewing.",
      "deliverables": [
        "Traceable methodology and time series",
        "Data feeds for research platforms and models",
        "An independent lens beyond traditional statistics"
      ]
    }
  },
  "solutions/natural-resources": {
    "zh-hk": {
      "eyebrow": "資源治理",
      "title": "自然資源變化的快速發現與核查",
      "intro": "以高頻衛星觀測支援土地利用變化、違規建設及礦場活動監察，讓監管由抽查走向持續觀測。",
      "capabilitiesTitle": "核心能力",
      "capabilitiesLead": "由觀測、分析到交付的完整能力。",
      "cards": [
        {
          "n": "01",
          "title": "土地利用變化",
          "desc": "比較多時相影像，定位新增、減少或用途轉換區域。"
        },
        {
          "n": "02",
          "title": "違建與違規用地",
          "desc": "結合規劃資料識別疑似違規建築及用地。"
        },
        {
          "n": "03",
          "title": "礦場活動",
          "desc": "監察開採範圍、工程設施、堆場及生態擾動。"
        }
      ],
      "deliverTitle": "可交付成果",
      "deliverLead": "成果需要融入工作，而不只是停留在影像。",
      "deliverables": [
        "變化圖斑與核查清單",
        "跨期趨勢與熱點分析",
        "監管閉環的數據底座"
      ]
    },
    "en": {
      "eyebrow": "Resource governance",
      "title": "Rapid detection and verification of natural-resource change",
      "intro": "Use frequent satellite observation to monitor land-use change, unauthorised construction and mining activity, moving oversight from sampling to persistence.",
      "capabilitiesTitle": "Core capabilities",
      "capabilitiesLead": "A complete capability from observation through delivery.",
      "cards": [
        {
          "n": "01",
          "title": "Land-use change",
          "desc": "Compare imagery over time to locate additions, removals and changes in use."
        },
        {
          "n": "02",
          "title": "Unauthorised construction & land use",
          "desc": "Combine planning data with observation to identify suspected violations."
        },
        {
          "n": "03",
          "title": "Mining activity",
          "desc": "Monitor extraction areas, facilities, stockpiles and environmental disturbance."
        }
      ],
      "deliverTitle": "What we deliver",
      "deliverLead": "Outputs designed for workflows, not just for viewing.",
      "deliverables": [
        "Change polygons and verification lists",
        "Trend and hotspot analysis",
        "A data foundation for closed-loop enforcement"
      ]
    }
  },
  "solutions/power-grid": {
    "zh-hk": {
      "eyebrow": "關鍵基建",
      "title": "輸電走廊與周邊風險的廣域監測",
      "intro": "利用光學、雷達及地形資料識別輸電走廊樹障、違建和地質環境風險，提升長距離巡查效率。",
      "capabilitiesTitle": "核心能力",
      "capabilitiesLead": "由觀測、分析到交付的完整能力。",
      "cards": [
        {
          "n": "01",
          "title": "樹障風險",
          "desc": "評估走廊周邊植被高度、距離及生長變化。"
        },
        {
          "n": "02",
          "title": "違建與施工",
          "desc": "發現線路保護區內新增建築及施工活動。"
        },
        {
          "n": "03",
          "title": "地質環境",
          "desc": "篩查沉降、滑坡及地表變化對設施的潛在影響。"
        }
      ],
      "deliverTitle": "可交付成果",
      "deliverLead": "成果需要融入工作，而不只是停留在影像。",
      "deliverables": [
        "長距離走廊週期巡查",
        "風險點排序與派單",
        "歷史變化與處置追蹤"
      ]
    },
    "en": {
      "eyebrow": "Critical infrastructure",
      "title": "Wide-area monitoring of power corridors and surrounding risks",
      "intro": "Use optical, radar and terrain data to detect vegetation, construction and geohazard risks around transmission corridors.",
      "capabilitiesTitle": "Core capabilities",
      "capabilitiesLead": "A complete capability from observation through delivery.",
      "cards": [
        {
          "n": "01",
          "title": "Vegetation encroachment",
          "desc": "Assess vegetation height, clearance and growth around transmission corridors."
        },
        {
          "n": "02",
          "title": "Construction activity",
          "desc": "Detect new buildings and construction activity within protection zones."
        },
        {
          "n": "03",
          "title": "Geological environment",
          "desc": "Screen for subsidence, landslides and surface changes that may affect assets."
        }
      ],
      "deliverTitle": "What we deliver",
      "deliverLead": "Outputs designed for workflows, not just for viewing.",
      "deliverables": [
        "Recurring long-distance corridor inspection",
        "Risk prioritisation and work-order inputs",
        "Historical change and response tracking"
      ]
    }
  },
  "solutions/water": {
    "zh-hk": {
      "eyebrow": "水資源智能",
      "title": "水域、水質與水利設施的持續觀測",
      "intro": "持續監測河流、湖泊、水庫及水利工程，掌握水面、水質、設施形變與河湖周邊違規活動。",
      "capabilitiesTitle": "核心能力",
      "capabilitiesLead": "由觀測、分析到交付的完整能力。",
      "cards": [
        {
          "n": "01",
          "title": "水資源變化",
          "desc": "追蹤水面面積、水位代理指標與季節性變化。"
        },
        {
          "n": "02",
          "title": "水質遙感",
          "desc": "反演透明度、葉綠素及富營養化等水質指標。"
        },
        {
          "n": "03",
          "title": "工程及河湖監管",
          "desc": "監察大壩、堤防形變及亂佔、亂採、亂堆、亂建。"
        }
      ],
      "deliverTitle": "可交付成果",
      "deliverLead": "成果需要融入工作，而不只是停留在影像。",
      "deliverables": [
        "水資源動態台帳",
        "工程安全風險線索",
        "河湖治理成效核查"
      ]
    },
    "en": {
      "eyebrow": "Water intelligence",
      "title": "Persistent observation of water, quality and infrastructure",
      "intro": "Continuously monitor rivers, lakes, reservoirs and hydraulic infrastructure for surface water, quality, deformation and encroachment.",
      "capabilitiesTitle": "Core capabilities",
      "capabilitiesLead": "A complete capability from observation through delivery.",
      "cards": [
        {
          "n": "01",
          "title": "Surface-water change",
          "desc": "Track surface area, water-level proxies and seasonal variation."
        },
        {
          "n": "02",
          "title": "Remote water-quality sensing",
          "desc": "Estimate clarity, chlorophyll and eutrophication-related indicators."
        },
        {
          "n": "03",
          "title": "Infrastructure & river regulation",
          "desc": "Monitor dams and embankments alongside illegal occupation, extraction, dumping and construction."
        }
      ],
      "deliverTitle": "What we deliver",
      "deliverLead": "Outputs designed for workflows, not just for viewing.",
      "deliverables": [
        "Dynamic water-resource inventory",
        "Infrastructure safety risk indicators",
        "Verification of river and lake remediation"
      ]
    }
  }
};

export const articles: Record<string, Record<Locale, ArticleContent>> = {
  "resources/earth-observation-methodology": {
    "zh-hk": {
      "category": "公開方法論",
      "title": "KANTAO 地球觀測任務方法論",
      "intro": "公開說明 KANTAO 如何從客戶問題出發，完成任務界定、數據組合、分析驗證和持續交付。",
      "date": "2026-06-12",
      "readTime": "7 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "採購、風控、數據、GIS、合規和技術評審團隊。",
      "boundaryLabel": "公開表述邊界",
      "boundary": "此方法論描述通用流程，不披露客戶敏感資料、專有算法細節或受限制數據授權條款。",
      "sections": [
        {
          "n": "01",
          "heading": "1. 界定問題",
          "kind": "p",
          "text": "先確認客戶要提前知道的地表變化、決策時限、AOI、更新頻率、精度要求和輸出格式。若問題本身不能被衛星可靠觀測，應在 POC 前說清楚。",
          "items": []
        },
        {
          "n": "02",
          "heading": "2. 組合數據",
          "kind": "p",
          "text": "按任務選擇 SAR、光學、多光譜、紅外、夜光及輔助資料。雲雨、重訪、解析度、歷史深度和授權範圍都會影響方案。",
          "items": []
        },
        {
          "n": "03",
          "heading": "3. 建立分析",
          "kind": "p",
          "text": "以變化偵測、時序分析、模型推斷和專家解譯形成結果，並把方法、假設、置信度和人工核查點寫入交付物。",
          "items": []
        },
        {
          "n": "04",
          "heading": "4. 持續交付",
          "kind": "p",
          "text": "根據客戶工作流交付報告、圖層、表格、API 或專題平台。成熟後可從單次報告轉為年度監測或數據訂閱。",
          "items": []
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Public methodology",
      "title": "KANTAO Earth observation mission methodology",
      "intro": "A public explanation of how KANTAO moves from a client decision problem to mission definition, data assembly, analysis validation and continuous delivery.",
      "date": "2026-06-12",
      "readTime": "7 min read",
      "audienceLabel": "Audience",
      "audience": "Procurement, risk, data, GIS, compliance and technical review teams.",
      "boundaryLabel": "Public wording boundary",
      "boundary": "This methodology describes the general workflow without disclosing client-sensitive information, proprietary algorithm detail or restricted data licensing terms.",
      "sections": [
        {
          "n": "01",
          "heading": "1. Define the decision problem",
          "kind": "p",
          "text": "First define the ground change the client needs to know, decision deadline, AOI, cadence, accuracy expectations and output format. If the problem is not reliably observable by satellite, that should be clear before a POC.",
          "items": []
        },
        {
          "n": "02",
          "heading": "2. Assemble the data",
          "kind": "p",
          "text": "Select SAR, optical, multispectral, thermal, night-time light and supporting data by mission. Cloud/rain, revisit, resolution, history depth and licence scope all affect the solution.",
          "items": []
        },
        {
          "n": "03",
          "heading": "3. Build the analysis",
          "kind": "p",
          "text": "Use change detection, time series, model inference and expert interpretation, and record method, assumptions, confidence and manual-review points in the deliverable.",
          "items": []
        },
        {
          "n": "04",
          "heading": "4. Deliver continuously",
          "kind": "p",
          "text": "Deliver reports, layers, tables, APIs or dedicated platforms according to the client workflow. Mature use cases can move from one-off reports to annual monitoring or data subscriptions.",
          "items": []
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/hong-kong-insurance-banking-whitepaper": {
    "zh-hk": {
      "category": "白皮書",
      "title": "香港銀行及保險如何採用衛星空間智能",
      "intro": "面向香港金融機構的白皮書框架，說明衛星數據如何服務核保、理賠、貸後、再保和另類數據研究。",
      "date": "2026-06-12",
      "readTime": "8 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "銀行、保險、再保險、券商研究所、資管及數據採購團隊。",
      "boundaryLabel": "公開表述邊界",
      "boundary": "本頁為採購評估框架，供理解衛星數據的適用場景、方法與交付邊界；示例並非已完成客戶項目，亦不構成正式報價或服務承諾。",
      "sections": [
        {
          "n": "01",
          "heading": "核心觀點",
          "kind": "p",
          "text": "香港具備三個條件：颱風及暴雨風險、國際金融及再保險中心定位、連接大灣區的跨境資產場景。衛星空間智能應優先服務高價值風控和投研，而不是泛化為圖片採購。",
          "items": []
        },
        {
          "n": "02",
          "heading": "優先場景",
          "kind": "list",
          "text": "",
          "items": [
            "災前風險底圖與承保組合疊加。",
            "災後 SAR 快速定損和理賠分流。",
            "工程進度、地表形變與貸後監測。",
            "港口航運、夜光、工程開工等另類數據指標。"
          ]
        },
        {
          "n": "03",
          "heading": "落地路徑",
          "kind": "p",
          "text": "一般數據服務可先以 2 至 6 週作為付費 POC 的示例周期，用客戶的 AOI 或脫敏標的樣本驗證；周期依數據可得性、驗收範圍及合約確認，並非保證 SLA。驗證後，再評估按歷史深度、更新頻率及定制 AOI 擴展為持續監測。",
          "items": []
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "White paper",
      "title": "How Hong Kong banks and insurers can adopt satellite spatial intelligence",
      "intro": "A white paper framework for Hong Kong financial institutions explaining how satellite data supports underwriting, claims, loan monitoring, reinsurance and alternative data research.",
      "date": "2026-06-12",
      "readTime": "8 min read",
      "audienceLabel": "Audience",
      "audience": "Banks, insurers, reinsurers, sell-side research, asset managers and data procurement teams.",
      "boundaryLabel": "Public wording boundary",
      "boundary": "This procurement evaluation framework explains potential use cases, methods and delivery boundaries. Examples are not completed client projects, formal quotations or service commitments.",
      "sections": [
        {
          "n": "01",
          "heading": "Core argument",
          "kind": "p",
          "text": "Hong Kong has three conditions: typhoon and rainfall risk, a role as an international finance and reinsurance hub, and cross-border assets connected to the Greater Bay Area. Satellite spatial intelligence should focus on high-value risk and research workflows, not generic image procurement.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Priority scenarios",
          "kind": "list",
          "text": "",
          "items": [
            "Pre-event risk maps overlaid with underwriting portfolios.",
            "Post-event SAR damage mapping and claims triage.",
            "Construction progress, surface deformation and loan monitoring.",
            "Alternative data indicators for ports, night-time lights and construction starts."
          ]
        },
        {
          "n": "03",
          "heading": "Implementation path",
          "kind": "p",
          "text": "For general data services, 2-6 weeks is an illustrative paid POC period using the client's AOI or an anonymised asset sample. Timing depends on data availability, acceptance scope and contract agreement; it is not a guaranteed SLA. After validation, assess ongoing monitoring by history depth, update frequency and custom AOI.",
          "items": []
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/north-metropolis-construction-monitoring": {
    "zh-hk": {
      "category": "示範案例",
      "title": "北部都會區與大灣區工程進度及形變監測",
      "intro": "示範銀行、工程險和承建商如何用光學進度追蹤與 SAR 形變監測，建立獨立的工程證據鏈。",
      "date": "2026-06-12",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "銀行貸後、工程險、基建業主、承建商及風控部門。",
      "boundaryLabel": "公開表述邊界",
      "boundary": "此頁描述可落地的示範方案，不把儲備方向表述為香港已交付項目。",
      "sections": [
        {
          "n": "01",
          "heading": "業務問題",
          "kind": "p",
          "text": "貸後管理與工程保險往往依賴項目方報表。當工程進度、周邊地質風險或災後損失存在爭議時，金融機構需要獨立、可回溯的影像證據。",
          "items": []
        },
        {
          "n": "02",
          "heading": "KANTAO 做法",
          "kind": "list",
          "text": "",
          "items": [
            "用光學影像定期追蹤開工、土方、道路、結構和場地變化。",
            "用 SAR 時序監測重點區域沉降、位移和異常形變線索。",
            "將進度、風險和影像證據整理成月度或事件型報告。"
          ]
        },
        {
          "n": "03",
          "heading": "採購切入點",
          "kind": "p",
          "text": "建議先從 1 個示範 AOI、2 至 3 個月回溯影像和 1 次月度更新做付費 POC，再決定是否接入年度監測。",
          "items": []
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Illustrative case",
      "title": "Construction progress and deformation monitoring for Northern Metropolis and Greater Bay Area assets",
      "intro": "A demonstration of how banks, construction insurers and contractors can combine optical progress tracking with SAR deformation monitoring to build an independent evidence trail.",
      "date": "2026-06-12",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Bank loan-monitoring, construction insurance, infrastructure owners, contractors and risk teams.",
      "boundaryLabel": "Public wording boundary",
      "boundary": "This page describes an implementable demonstration workflow and does not present pipeline ideas as delivered Hong Kong projects.",
      "sections": [
        {
          "n": "01",
          "heading": "Business problem",
          "kind": "p",
          "text": "Loan monitoring and construction insurance often depend on project-side reporting. When progress, geohazard exposure or post-event damage is disputed, financial institutions need independent, traceable image evidence.",
          "items": []
        },
        {
          "n": "02",
          "heading": "KANTAO approach",
          "kind": "list",
          "text": "",
          "items": [
            "Use optical imagery to track starts, earthworks, roads, structures and site changes.",
            "Use SAR time series to monitor subsidence, displacement and deformation indicators in priority areas.",
            "Package progress, risk signals and image evidence into monthly or event-triggered reports."
          ]
        },
        {
          "n": "03",
          "heading": "Procurement entry point",
          "kind": "p",
          "text": "Start with one demonstration AOI, a 2-3 month imagery lookback and one monthly update as a paid POC before deciding on annual monitoring.",
          "items": []
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/procurement-faq": {
    "zh-hk": {
      "category": "FAQ",
      "title": "香港衛星空間智能服務常見問題",
      "intro": "回答採購、技術、合規和業務團隊最常問的問題，降低首次接觸成本。",
      "date": "2026-06-12",
      "readTime": "6 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "首次評估 KANTAO 的業務、採購、技術、法務和合規團隊。",
      "boundaryLabel": "公開表述邊界",
      "boundary": "FAQ 為一般資訊，不構成正式報價、法律承諾或 SLA；正式條款以報價單及合同為準。",
      "sections": [
        {
          "n": "01",
          "heading": "適合先讀這份 FAQ 的情況",
          "kind": "p",
          "text": "如果您需要知道衛星數據是否適合某個業務問題、需要提供哪些資料、如何做 POC、交付物長什麼樣，這份 FAQ 應先於正式會議閱讀。",
          "items": []
        }
      ],
      "questionsTitle": "常見問題",
      "questions": [
        {
          "q": "KANTAO 是賣衛星影像，還是賣分析服務？",
          "a": "KANTAO 的核心是把多源衛星數據轉化為可驗證的決策依據。客戶可以採購報告、圖層、API、專題平台或持續監測服務，而不只是購買原始影像。"
        },
        {
          "q": "惡劣天氣下是否仍可觀測？",
          "a": "SAR 可在日夜和多雲多雨情況下工作，因此特別適合洪澇、颱風後評估、地表形變和廣域變化監測。光學影像仍有價值，但會受雲雨影響。"
        },
        {
          "q": "首次合作需要提供什麼？",
          "a": "通常需要 AOI、希望回答的業務問題、時間窗口、更新頻率、輸出格式，以及可脫敏的標的樣本。沒有標的樣本也可先做公開區域 Demo。"
        },
        {
          "q": "POC 多久能完成？",
          "a": "一般數據服務的付費 POC 可參考 2 至 6 週示例周期。實際周期取決於 AOI、數據可得性、授權、驗收範圍及合約，並非保證 SLA。事件型響應可在合格授權數據到位後，按任務評估另行約定交付目標。"
        },
        {
          "q": "衛星結果能否直接作為最終理賠或監管結論？",
          "a": "不應孤立使用。KANTAO 交付的是可追溯的證據和風險線索，通常用於分流、優先級、核查和決策支持；最終結論需結合合同、現場、客戶資料和合規要求。"
        }
      ]
    },
    "en": {
      "category": "FAQ",
      "title": "Frequently asked questions about satellite spatial intelligence services in Hong Kong",
      "intro": "Answers common procurement, technical, compliance and business questions to reduce first-contact friction.",
      "date": "2026-06-12",
      "readTime": "6 min read",
      "audienceLabel": "Audience",
      "audience": "Business, procurement, technical, legal and compliance teams evaluating KANTAO for the first time.",
      "boundaryLabel": "Public wording boundary",
      "boundary": "This FAQ is general information, not a formal quotation, legal commitment or SLA. Formal terms are governed by quotations and contracts.",
      "sections": [
        {
          "n": "01",
          "heading": "When to read this FAQ",
          "kind": "p",
          "text": "If you need to know whether satellite data fits a business problem, what inputs are required, how a POC works and what deliverables look like, read this FAQ before a formal meeting.",
          "items": []
        }
      ],
      "questionsTitle": "Questions",
      "questions": [
        {
          "q": "Does KANTAO sell satellite imagery or analytics services?",
          "a": "KANTAO turns multi-source satellite data into verifiable decision evidence. Clients can procure reports, layers, APIs, dedicated platforms or monitoring services, not just raw imagery."
        },
        {
          "q": "Can observation work during bad weather?",
          "a": "SAR works day and night and through cloud and rain, making it suitable for flood, post-typhoon assessment, deformation and wide-area change monitoring. Optical imagery remains useful but is affected by cloud and rain."
        },
        {
          "q": "What is needed for a first engagement?",
          "a": "Usually an AOI, decision question, time window, cadence, output format and anonymised asset sample. If no asset sample is available, a public-area demo can be used first."
        },
        {
          "q": "How long does a POC take?",
          "a": "For general data services, 2-6 weeks is an illustrative paid POC period. Actual timing depends on the AOI, data availability, licensing, acceptance scope and contract agreement; these are not guaranteed SLAs. Event-response targets are assessed separately once suitable, licensed data is available."
        },
        {
          "q": "Can satellite outputs be used as final claims or regulatory conclusions?",
          "a": "Not in isolation. KANTAO delivers traceable evidence and risk indicators for triage, prioritisation, verification and decision support. Final conclusions should combine contracts, field evidence, client data and compliance requirements."
        }
      ]
    }
  },
  "resources/sar-disaster-sample-report": {
    "zh-hk": {
      "category": "樣本報告",
      "title": "SAR 災後快速評估樣本報告",
      "intro": "展示一次事件型交付應包含的內容：任務範圍、數據來源、分析步驟、受影響區域、標的清單、限制條件和後續行動。",
      "date": "2026-06-12",
      "readTime": "6 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "保險理賠、應急管理、工程風控和客戶成功團隊。",
      "boundaryLabel": "公開表述邊界",
      "boundary": "樣本報告使用公開示範格式，實際客戶報告需按 AOI、數據授權和 SLA 定制。",
      "sections": [
        {
          "n": "01",
          "heading": "報告結構",
          "kind": "list",
          "text": "",
          "items": [
            "事件摘要：時間、地點、災害類型和任務目標。",
            "數據說明：SAR/光學影像、輔助資料、解析度和採集時間。",
            "分析結果：疑似受災區域、變化線索、置信度和限制。",
            "行動建議：優先查勘、快賠、補充成像和後續監測。"
          ]
        },
        {
          "n": "02",
          "heading": "重要限制",
          "kind": "p",
          "text": "衛星結果應作為分流和判斷依據，不應在未經現場或其他資料核驗前單獨用作最終賠付結論。KANTAO 報告會明確列出數據時間窗、可見性、算法假設和需要人工核查的點。",
          "items": []
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Sample report",
      "title": "Sample SAR rapid post-disaster assessment report",
      "intro": "Shows what an event-response deliverable should include: mission scope, data sources, analysis steps, affected areas, asset list, limitations and follow-up actions.",
      "date": "2026-06-12",
      "readTime": "6 min read",
      "audienceLabel": "Audience",
      "audience": "Insurance claims, emergency management, engineering risk and customer success teams.",
      "boundaryLabel": "Public wording boundary",
      "boundary": "This sample uses a public demonstration format. Actual client reports are customised by AOI, data rights and SLA.",
      "sections": [
        {
          "n": "01",
          "heading": "Report structure",
          "kind": "list",
          "text": "",
          "items": [
            "Event summary: time, location, hazard type and mission objective.",
            "Data description: SAR/optical imagery, supporting data, resolution and acquisition time.",
            "Analytical results: suspected affected areas, change indicators, confidence and limitations.",
            "Action guidance: priority inspection, fast-track claims, additional imaging and follow-up monitoring."
          ]
        },
        {
          "n": "02",
          "heading": "Important limitations",
          "kind": "p",
          "text": "Satellite outputs should support triage and decision making, not serve as final payout conclusions without field or corroborating evidence. KANTAO reports state data windows, visibility, assumptions and items requiring human review.",
          "items": []
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/typhoon-sar-claims-triage": {
    "zh-hk": {
      "category": "示範案例",
      "title": "颱風暴雨後 SAR 快速定損與理賠分流",
      "intro": "示範 KANTAO 如何在多雲多雨的災後窗口，利用 SAR 影像輸出受災範圍、疑似受影響標的清單和理賠優先級。",
      "date": "2026-06-12",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "財產險、工程險、再保險、巨災風控及理賠團隊。",
      "boundaryLabel": "公開表述邊界",
      "boundary": "此頁為可公開示範案例，不聲稱為任何未獲授權客戶的已交付項目。",
      "sections": [
        {
          "n": "01",
          "heading": "業務問題",
          "kind": "p",
          "text": "颱風和暴雨期間，光學影像常被雲雨遮擋，現場查勘也會受道路、水浸和人手限制影響。保險公司需要先判斷哪些標的最可能受影響。",
          "items": []
        },
        {
          "n": "02",
          "heading": "KANTAO 做法",
          "kind": "list",
          "text": "",
          "items": [
            "以 SAR 影像識別疑似水浸、地表變化和災後異常區域。",
            "疊加客戶提供的標的位置、保額或重要程度，生成分流清單。",
            "示例交付目標為合格且已授權的數據到位後 24 至 72 小時提供事件圖層、摘要報告及表格；實際時效須按任務評估並在合約中約定，並非保證 SLA。"
          ]
        },
        {
          "n": "03",
          "heading": "交付成果",
          "kind": "list",
          "text": "",
          "items": [
            "受災範圍圖層與變化截圖。",
            "疑似受影響標的清單與優先級。",
            "理賠分流、快賠和重點查勘建議。"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Illustrative case",
      "title": "SAR-based damage mapping and claims triage after typhoon rainfall",
      "intro": "A demonstration of how KANTAO uses SAR imagery after cloudy and rainy events to deliver affected-area maps, exposed asset lists and claims-priority signals.",
      "date": "2026-06-12",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Property insurance, construction insurance, reinsurance, catastrophe risk and claims teams.",
      "boundaryLabel": "Public wording boundary",
      "boundary": "This is a public demonstration case and does not claim delivery for any unauthorised client.",
      "sections": [
        {
          "n": "01",
          "heading": "Business problem",
          "kind": "p",
          "text": "During typhoons and heavy rainfall, optical imagery is often blocked by cloud and rain, while field inspection is constrained by access, flooding and staff capacity. Insurers need to know which assets are most likely affected first.",
          "items": []
        },
        {
          "n": "02",
          "heading": "KANTAO approach",
          "kind": "list",
          "text": "",
          "items": [
            "Use SAR imagery to identify suspected inundation, surface change and post-event anomalies.",
            "Overlay client-provided asset locations, insured values or criticality to generate a triage list.",
            "An illustrative delivery target is 24-72 hours after suitable, licensed data is available for event layers, summary reports and tables. Actual timing requires mission assessment and contract agreement; this is not a guaranteed SLA."
          ]
        },
        {
          "n": "03",
          "heading": "Deliverables",
          "kind": "list",
          "text": "",
          "items": [
            "Affected-area layers and change snapshots.",
            "Suspected exposed-asset list with priority ranking.",
            "Claims triage, fast-track and focused inspection recommendations."
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  // Added manually 2026-11-26: daily article 1 (approved draft), not part of
  // the live-site transcription. Draft text used as-is in each locale.
  "resources/agentic-ai-in-orbit": {
    "zh-hk": {
      "category": "觀點",
      "title": "人工智能上軌道：10億美元AI衛星星座，改變了什麼？",
      "intro": "11月25日，在巴黎國際太空峰會上，Loft Orbital 與 Marlan Space 宣布一項 10 億美元計劃，要建造合作方口中的全球最大人工智能衛星基礎設施，由法國總統馬克龍宣布。計劃把已驗證的 10 顆衛星示範，擴大為 50 顆衛星的星座。對買賣或使用對地觀測數據的人來說，這是今年最重要的一則衛星消息。重要的不只是金額，而是架構背後的轉變：智能正從地面站搬上軌道。",
      "date": "2026-11-26",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "買賣或使用對地觀測數據的團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅作一般資訊參考，整理自 2026年11月25日公開宣布的內容，不構成投資、法律或技術意見。計劃細節、時間表與能力以相關方公布為準，並可能有所調整。",
      "sections": [
        {
          "n": "01",
          "heading": "宣布了什麼",
          "kind": "p",
          "text": "星座將搭載雷達、光學及其他感測器，服務法國、歐洲及阿聯酋的政府用戶，以及全球商業客戶。衛星由 Marlan Space 與 Loft Orbital 的合資公司 Orbitworks 在阿布扎比生產。設計有三個關鍵。第一，衛星在軌道上直接分析觀測結果，數秒內傳回——傳統做法是影像下載回地面、處理後再交付，中間要等幾小時。第二，服務以 AI 應用商店形式提供：客戶選用所需的模型，在共享衛星上運行。第三，模型來自 Mistral，提供星上推理與自然語言任務能力；BlackSky 提供高解像度光學衛星。首批應用包括海域監控、山火探測、災害應對，以及港口與關鍵基礎設施安全。Loft Orbital 已有逾 100 個載荷與 20 次 AI 任務在軌的紀錄，包括與美國太空總署噴射推進實驗室（NASA JPL）合作、在衛星上運行視覺語言模型的示範。其行政總裁表示，首批衛星將在未來數週內發射。",
          "items": []
        },
        {
          "n": "02",
          "heading": "轉變：從「先下載、後處理」到「在軌道上判斷」",
          "kind": "p",
          "text": "對地觀測的工作流程多年不變：衛星收集、地面站下載、地面電腦處理、用戶等待。從觀測到答案，中間隔著幾小時；目標多雲、偏遠或在夜間，時間更長。星上 AI 在兩個環節打破這個流程：它先判斷什麼值得拍，再判斷拍到的東西是什麼意思，然後才把結果傳下來。NASA JPL 本月已在軌道上驗證了前半部分：其 Dynamic Targeting 系統在 CogniSAT-6 立方衛星上測試，由星上 AI 識別雲層、動態重新規劃拍攝，優先拍攝無雲的畫面，全程無人干預。Marlan 與 Loft 的星座，則是要把兩個環節都規模化——觀測、解譯、數秒內傳回結果。對發表會上點名的應用來說，這個時間差本身就是產品。山火早幾秒發現，應對就不同；港口安全事件在衛星仍在頭頂時已完成評估，決策就不同；水浸與災損評估當天送達，保險理賠的分流方式就不同。",
          "items": []
        },
        {
          "n": "03",
          "heading": "對衛星數據買家意味著什麼",
          "kind": "p",
          "text": "實際影響有三點。第一，延遲從副產品變成產品規格。以往買家比較影像，看覆蓋、看新鮮程度、看價格，延遲被當作理所當然。星上處理之後，從觀測到可用答案的時間，本身成為一項規格——將來會被定價、被比較、被寫進合約。第二，任務指令變得易講，卻更難講準。自然語言任務降低了指揮衛星的門檻，但沒有免除把問題問準的需要。「看著這個港口」不是規格；範圍、要偵測的變化、頻率、可接受的誤報率，仍然要定義清楚。技術門檻從操作衛星，轉移到如何把問題問好。第三，採購走向應用商店，但證據不會消失。從商店選模型，比委託定制分析簡單。但底下的需要沒有變：標準化的觀測、可對照的時序、可以核查的方法。答案再快，底層觀測不可信也沒有用。對保險、金融與基建用戶來說，警報不是證據；影像、方法與可追溯的紀錄，才是決策站得住腳的依據。這一點，對今天買數據的團隊最重要。星座尚未升空——首批 10 顆衛星正在生產，發射在後。而它底下的數據層——經過校準的影像、同一地點長期重複觀測、經 API 接入現有工作流程——是任何 AI 系統（無論在軌道上還是在地面）都依賴的，也是今天就能買到、用到的東西。",
          "items": []
        },
        {
          "n": "04",
          "heading": "香港與亞太怎麼看",
          "kind": "p",
          "text": "計劃的地理布局值得留意。這是阿聯酋與法國的軸線，在阿布扎比建造，先服務歐洲與海灣的政府用戶，再面向全球商業客戶。對香港與亞太的團隊來說，眼前的意義不是等星座升空，而是為採購方式的改變做準備：用日常語言下達任務、從目錄中選模型、答案以秒而不是小時計。實際做法與以往一樣：先從一個定義清楚的小問題開始，在試點範圍內驗證證據質素，證明了再擴大。技術走得快，核查的紀律不應跟著變快。",
          "items": []
        },
        {
          "n": "05",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO 立足香港，為亞太及海外團隊提供標準化衛星影像、時序對地觀測數據集與 API 接入。我們的衛星 AI 訂閱（Asset Monitor）正在籌備中，現正招募試點合作夥伴。我們的做法是試點先行：先在小範圍確認證據質素，再擴大使用。",
          "items": []
        },
        {
          "n": "06",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "Loft Orbital / Marlan Space 公布，GroundStation，2026年11月25日：https://www.groundstation.space/industry/worlds-largest-ai-infrastructure-in-space-announced-by-the-president-of-the-french-republic-marlan-space-and-loft-orbital-join-forces-with-mistral-and-global-space-industry-leaders-to-build-the-fut/",
            "NASA JPL Dynamic Targeting 軌道測試，見 SpaceNews SpaceNext AI 通訊，2026年11月25日"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "Agentic AI in Orbit: The $1 Billion Constellation, and What It Changes",
      "intro": "On 25 November, at the International Space Summit in Paris, Loft Orbital and Marlan Space announced a $1 billion programme to build what the partners describe as the world's largest artificial intelligence satellite infrastructure. The announcement was made by French President Emmanuel Macron. The plan funds the jump from a proven ten-satellite demonstration to a fifty-satellite fleet. It is the most consequential satellite announcement of the year for anyone who buys, sells or builds on Earth observation data — not because of the money alone, but because the architecture implies intelligence moving from the ground station into orbit.",
      "date": "2026-11-26",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Teams that buy, sell or build on Earth observation data.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public announcements as reported on 25 November 2026 and does not constitute investment, legal or technical advice. Programme details, timelines and capabilities are as announced by the parties involved and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "What was announced",
          "kind": "p",
          "text": "The constellation will carry radar, optical and other sensors for government users in France, Europe and the UAE, alongside global commercial customers. The satellites are produced by Orbitworks, the Marlan–Loft joint venture, in Abu Dhabi. Three features define the design. First, the satellites analyse what they observe while still in orbit and transmit results in seconds — unlike conventional systems, which deliver imagery hours after download and ground processing. Second, services run through an AI application store: customers select the models they need and run them on shared satellites. Third, the models come from Mistral, which provides onboard reasoning and natural-language tasking; BlackSky supplies the high-resolution optical satellites. The first applications are maritime domain awareness, wildfire detection, disaster response, and security of ports and critical infrastructure. Loft Orbital cites more than 100 payloads and 20 AI missions in orbit, including a demonstration with NASA's Jet Propulsion Laboratory of a satellite running a vision-language model onboard. Its chief executive said the first satellites would launch \"in the coming weeks\".",
          "items": []
        },
        {
          "n": "02",
          "heading": "The shift: from download-then-process to decide-in-orbit",
          "kind": "p",
          "text": "For most of the history of Earth observation, the workflow has been fixed: the satellite collects, the ground station downloads, computers on Earth process, and the user waits. Hours pass between observation and answer — longer when the target is cloudy, remote, or observed at night. Onboard AI breaks that sequence in two places. It decides what is worth capturing, and it decides what the capture means, before anything is downloaded. NASA's Jet Propulsion Laboratory demonstrated the first half in orbit this month: its Dynamic Targeting system aboard the CogniSAT-6 CubeSat uses onboard AI to identify clouds and replan imaging to prioritise clear-sky views, without human input. The Marlan–Loft constellation is built to do both halves at scale. For wildfire, port security and disaster response, that time difference is itself the product.",
          "items": []
        },
        {
          "n": "03",
          "heading": "What it means for buyers of satellite data",
          "kind": "p",
          "text": "Three practical consequences follow. Latency becomes a product feature, not a by-product. Buyers have long compared imagery on coverage, freshness and price, accepting delay as a fact of life. Onboard processing makes the time between observation and usable answer a specification in its own right — one that will increasingly be priced, compared and contracted. Tasking gets easier to express, harder to get right. Natural-language tasking lowers the barrier to telling a satellite what to look for, but not the need to ask a well-posed question. \"Watch this port\" is not a specification; the area, the change that matters, the frequency and the acceptable false-alarm rate still have to be defined. The skill shifts from operating the satellite to framing the problem. Procurement moves toward the app store — but evidence does not go away. A model store is simpler than a bespoke analysis, but what does not change is the need underneath it: a standardised observation, a time series to compare against, and a method that can be checked. A faster answer is only useful if the underlying observation is trustworthy. For insurance, finance and infrastructure users, an alert is not evidence; the image, the method and the audit trail are what a decision can stand on. That is the part that matters most for teams buying data today. The constellation is not yet in orbit — the first ten satellites are in production, with launches to follow. The data layer underneath it — calibrated imagery, repeated observations of the same place over time, delivery through an API into existing workflows — is what any AI system, onboard or on the ground, depends on. It is also what can be bought and used now.",
          "items": []
        },
        {
          "n": "04",
          "heading": "A Hong Kong and Asia-Pacific read",
          "kind": "p",
          "text": "The programme's geography is worth noting: a UAE–France axis, built in Abu Dhabi, serving European and Gulf government users first and commercial customers globally. For teams in Hong Kong and Asia-Pacific, the near-term implication is not to wait for the fleet, but to prepare for how it will change procurement: tasking in plain language, model selection from a catalogue, and answers measured in seconds rather than hours.",
          "items": []
        },
        {
          "n": "05",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO supplies standardised satellite imagery, time-series Earth observation datasets and API access from Hong Kong. Our Satellite AI subscription (Asset Monitor) is in preparation, and we are seeking pilot partners — pilot-first, as always: confirm the evidence on a small area, then scale.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Loft Orbital / Marlan Space announcement, GroundStation, 25 November 2026: https://www.groundstation.space/industry/worlds-largest-ai-infrastructure-in-space-announced-by-the-president-of-the-french-republic-marlan-space-and-loft-orbital-join-forces-with-mistral-and-global-space-industry-leaders-to-build-the-fut/",
            "NASA JPL Dynamic Targeting on-orbit test, via SpaceNews SpaceNext AI newsletter, 25 November 2026"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/strix-14-night-owls-never-sleep": {
    "zh-hk": {
      "category": "觀點",
      "title": "夜貓子不眠：StriX-14 與日本雷達衛星競賽",
      "intro": "11 月 27 日香港時間早上 8 時 05 分（UTC 零時 05 分），一枚 Rocket Lab Electron 火箭將從新西蘭馬希亞半島的第一發射場升空，搭載 Synspective 的第 14 顆 StriX 合成孔徑雷達（SAR）衛星。這次任務的名字叫「Night Owls Never Sleep」——夜貓子不眠。",
      "date": "2026-11-26",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "買賣或使用對地觀測數據的團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅作一般資訊參考，整理自截至 2026年11月26日的公開宣布與報道，不構成投資、法律或技術意見。發射時間表、星座計劃與能力以相關方公布為準，並可能有所調整；本文所述發射為已排定、尚未執行的發射。",
      "sections": [
        {
          "n": "01",
          "heading": "升空的是什麼",
          "kind": "p",
          "text": "這是不到兩週內第二顆日本雷達衛星搭乘 Electron 升空，一個月內第三顆。速度本身就是新聞：日本的商業雷達星座不再是簡報上的計劃，而是一枚一枚專屬發射、正在成形的現實。StriX 是 Synspective 的小型雷達衛星。與光學相機不同，雷達衛星主動向地面發射無線電波、讀取回波成像，因此可以穿透雲層、在夜間觀測。Synspective 表示，其數據用於城市發展規劃、建築與基礎設施監測，以及災害應對。新衛星將進入 569 公里低地球軌道、傾角 38 度——這個軌道設計，有利於對亞太地區進行頻繁觀測。Synspective 2018 年在東京成立，2024 年 12 月在東證 Growth 市場上市，目標是建成 30 顆衛星的 StriX 星座。背後的商業判斷很明確：雷達數據的價值不在於賣圖片，而在於反覆量度變化——地表位移、水浸範圍、受損建築——在同一個地方、任何天氣下重複觀測。2026 年，公司先後與 Rocket Lab 簽下 20 次額外專屬 Electron 發射，又與 Firefly Aerospace 簽下最多 10 次 Alpha 發射、可搭載最多 20 顆 StriX 衛星。發射清單已經排到數年之後。",
          "items": []
        },
        {
          "n": "02",
          "heading": "另一支日本星座正在並行競逐",
          "kind": "p",
          "text": "Synspective 並非獨行。國內對手 iQPS 單在 11 月就發射了兩顆雷達衛星：11 月 3 日的 QPS-SAR-20，以及 11 月 14 日的 QPS-SAR-19——後者搭乘 Electron 第 100 次飛行，任務名為「山神崛起」。iQPS 的目標，是在 2028 年 5 月前營運 24 顆衛星，長遠對指定區域做到平均約 10 分鐘觀測一次。兩家日本公司、兩個雷達星座、同一家發射商、同一座發射場——背後是同一個前提：亞太的雷達覆蓋，正在從「逐張訂購圖片」變成「按需訂閱的服務」。對買家來說，實際影響是供應：過去要在東亞上空調度雷達衛星，得與全球用戶共用一條隊列；星座成形之後，隊列縮短、重訪間隔收窄，季風與颱風季節也不再是等雲散的理由。",
          "items": []
        },
        {
          "n": "03",
          "heading": "為什麼是雷達，對決策有什麼用",
          "kind": "p",
          "text": "光學影像直觀，人人看得懂照片。雷達影像較難直接閱讀，而它的商業價值正在於分析，而非影像本身。核心產品是變化偵測。把同一地點相隔數週、數月拍攝的雷達觀測對比，可以偵測地表位移——建築物、鐵路路堤、水壩或填海海岸線之下土地的緩慢沉降或移動。Synspective 已發表的工作包括全坡面地表形變監測（以實地量測驗證），以及 2024 年能登半島地震後對志賀町市區的災損評估。2021 年，公司發表了新加坡樟宜機場的雷達影像——機場建於填海土地上，需要持續監測沉降，與香港大片臨海填海地的工程問題如出一轍。水浸測繪是另一半價值。雷達可以在雲雨中看到水面——正是最需要水浸資訊、而光學衛星最常失明的時刻。對保險公司來說，災損範圍可以在事件仍在發展時取得，而不是等一週後天晴才看到。",
          "items": []
        },
        {
          "n": "04",
          "heading": "對衛星數據買家意味著什麼",
          "kind": "p",
          "text": "星座擴張帶來三個實際影響。第一，重訪頻率成為關鍵規格。覆蓋與影像質素已是雷達星座的基本條件，分別在於多常回到同一個地方。StriX-14 沒有改變雷達能看到什麼，它改變的是同一地點可以多常被重新觀測——於是，坡面出現新裂縫、水浸範圍擴大，這些變化可以被確認，而不是被推測。第二，調度變得容易安排，但規格仍然要講準。專屬小型發射器讓星座營運商掌握自己的發射時間表，衛星越多，調度名額也越多。但買家的紀律沒有變：先定義範圍、要偵測的變化、頻率與可接受的誤報率，再下達任務。衛星飛過頭頂的次數再多，問題問得不準也沒有用。第三，證據標準不會降低。更快的水浸圖，仍然取決於用作對照的基線與製作方法。對保險、金融與基建用戶來說，能在理賠或工程決策中站得住腳的交付物不是警報，而是時序：經過校準的觀測、在同一地點長期重複、可核查的方法。衛星越多，時序越密；但它不能取代時序本身。",
          "items": []
        },
        {
          "n": "05",
          "heading": "香港與亞太怎麼看",
          "kind": "p",
          "text": "這次發射的地理布局值得留意：衛星在日本製造、從新西蘭發射、進入有利於亞太的傾角軌道。對香港的團隊來說，眼前的意義具體而非抽象：颱風季節的水浸測繪、填海土地與北部都會區建築工程的地表位移監測，以及為本港保險市場提供更快的災後損毀評估。這一切都不需要等星座建成。今日已有的數據——同一地點數月、數年重複的雷達觀測——已經是建立位移基線與水浸歷史的材料。新的發射讓這份紀錄更密，而不是從零開始。",
          "items": []
        },
        {
          "n": "06",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO 立足香港，為亞太及海外團隊提供標準化衛星影像、時序對地觀測數據集與 API 接入。我們的衛星 AI 訂閱（Asset Monitor）正在籌備中，現正招募試點合作夥伴。我們的做法是試點先行：先在小範圍確認證據質素，再擴大使用。",
          "items": []
        },
        {
          "n": "07",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "Synspective StriX-14 發射，「Night Owls Never Sleep」，定於 2026年11月27日 UTC 零時 05 分，Rocket Lab Electron，馬希亞半島第一發射場：https://spacemushroom.com/community/post/185-synspective-strix-14-on-electron-launch-27-november/",
            "Synspective，StriX 星座（30 顆衛星目標；災害、基建與資源監測）：https://www.synspective.com/satellite/strix-constellation/",
            "Firefly Aerospace 協議，最多 10 次 Alpha 發射、可搭載最多 20 顆 StriX 衛星，2026年11月11日：https://newspaceeconomy.ca/2026/11/11/firefly-alpha-synspective-10-launches-2030/",
            "Rocket Lab Electron 第 100 次發射，QPS-SAR-19，2026年11月14日：https://spaceandsky.com/rocket-lab-electron-100th-launch-iqps-mountain-god-rises/",
            "Synspective 城市韌性 SAR 分析方案，歐洲太空總署商業應用，2026年9月24日（30+ 顆衛星目標；能登半島災損評估；地表位移監測）：https://business.esa.int/sites/business/files/7_20260924_Synspective_IM.pdf"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "StriX-14: Japan's Radar Constellation Keeps Growing",
      "intro": "On 27 November, at 00:05 UTC — 08:05 Hong Kong time — a Rocket Lab Electron rocket is scheduled to lift off from Launch Complex 1 on New Zealand's Mahia Peninsula, carrying Synspective's 14th StriX synthetic aperture radar (SAR) satellite. The mission is called \"Night Owls Never Sleep\".",
      "date": "2026-11-26",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Teams that buy, sell or build on Earth observation data.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public announcements and reporting as of 26 November 2026 and does not constitute investment, legal or technical advice. Launch schedules, constellation plans and capabilities are as announced by the parties involved and may change; the launch described here is scheduled, not yet flown.",
      "sections": [
        {
          "n": "01",
          "heading": "What is launching",
          "kind": "p",
          "text": "It is the second Japanese radar satellite to ride an Electron in under a fortnight, and the third in under a month. Japan's commercial radar constellations are no longer a plan on a slide; they are being assembled one dedicated launch at a time, in full view. StriX is Synspective's small SAR satellite. Unlike an optical camera, a radar satellite sends out its own radio pulses and reads the echoes, imaging the ground through cloud and in darkness. Synspective says its data supports urban planning, infrastructure monitoring and disaster response. The new satellite is bound for a 569-kilometre orbit at 38 degrees inclination, chosen to favour frequent passes over the Asia-Pacific. Synspective was founded in Tokyo in 2018 and listed on the Tokyo Stock Exchange Growth Market in December 2024. Its stated aim is a 30-satellite constellation, built on one commercial bet: that radar data is worth more as repeated measurement of change — ground movement, flood extent, damaged buildings — than as pictures. In 2026 the company signed for 20 more dedicated Electron launches with Rocket Lab, and up to 10 Alpha launches with Firefly Aerospace carrying as many as 20 StriX satellites. The manifest now stretches years ahead.",
          "items": []
        },
        {
          "n": "02",
          "heading": "A second Japanese constellation is racing alongside",
          "kind": "p",
          "text": "Synspective is not alone. Domestic rival iQPS launched two radar satellites on Electron in November alone: QPS-SAR-20 on 3 November, and QPS-SAR-19 on 14 November — the latter on Electron's 100th flight, \"The Mountain God Rises\". iQPS aims to operate 24 satellites by May 2028, with a longer-term goal of watching a chosen region at an average interval of about 10 minutes. For buyers, the practical effect is supply: tasking a radar satellite over East Asia used to mean joining a queue shared with the rest of the world. As these constellations fill out, the queue shortens, revisit intervals tighten, and the monsoon and typhoon seasons stop being a reason to wait for the clouds to clear.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Why radar, and why it matters for decisions",
          "kind": "p",
          "text": "The core product is change detection. Comparing radar observations of the same place weeks or months apart reveals ground displacement — the slow sinking or shifting of land beneath a building, a railway embankment, a dam or a reclaimed shoreline. Published examples include full-slope deformation monitoring validated against field measurements, and a damage assessment of downtown Shika after the 2024 Noto Peninsula earthquake. In 2021 it published a radar image of Singapore's Changi Airport, built on reclaimed land and monitored for subsidence — the same problem faced by much of Hong Kong's waterfront. Flood mapping is the other half of the case. Radar sees water through cloud and rain — exactly when flood information is most needed and optical satellites are most often blind. For an insurer, that means a damage footprint while the event is still unfolding, not a week later when the sky clears.",
          "items": []
        },
        {
          "n": "04",
          "heading": "What it means for buyers of satellite data",
          "kind": "p",
          "text": "Three practical consequences follow from the build-out. Revisit becomes the specification that matters. Coverage and image quality are table stakes now; what differentiates constellations is how often they return to the same place. StriX-14 does not change what radar can see. It changes how often the same site can be re-observed — and therefore how quickly a change, a new crack in a slope or a fresh flood extent, can be confirmed rather than assumed. Tasking gets cheaper to arrange, but not simpler to specify. Dedicated small launchers give operators control of their own schedule, and more satellites mean more tasking slots. The buyer's discipline does not change: define the area, the change that matters, the frequency and the false-alarm tolerance before tasking. A satellite that passes overhead more often is only useful if the question it is asked is precise. The evidence standard does not move. A faster flood map is only as good as the baseline it is compared against and the method used to produce it. For insurance, finance and infrastructure users, what stands up in a claim or an engineering decision is not the alert but the time series: a calibrated observation, repeated over the same place, with a method that can be checked. More satellites make that time series denser; they do not replace it.",
          "items": []
        },
        {
          "n": "05",
          "heading": "A Hong Kong and Asia-Pacific read",
          "kind": "p",
          "text": "Built in Japan, launched from New Zealand and flown into orbits inclined to favour the Asia-Pacific, this build-out has concrete near-term relevance for Hong Kong teams: typhoon-season flood mapping, ground movement monitoring across reclaimed land and the Northern Metropolis construction programme, and faster post-event damage assessment for the insurance market that underwrites the region's property and infrastructure. None of this requires waiting for the constellation to be finished. The data that exists today — radar observations of the same sites, repeated over months and years — is already the material from which displacement baselines and flood histories are built. New launches add density to that record; they do not start it.",
          "items": []
        },
        {
          "n": "06",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO supplies standardised satellite imagery, time-series Earth observation datasets and API access from Hong Kong. Our Satellite AI subscription (Asset Monitor) is in preparation, and we are seeking pilot partners — pilot-first, as always: confirm the evidence on a small area, then scale.",
          "items": []
        },
        {
          "n": "07",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Synspective StriX-14 launch, \"Night Owls Never Sleep\", scheduled 27 November 2026, 00:05 UTC, Rocket Lab Electron, Launch Complex 1, Mahia Peninsula: https://spacemushroom.com/community/post/185-synspective-strix-14-on-electron-launch-27-november/",
            "Synspective, StriX constellation (30-satellite aim; disaster, infrastructure and resource monitoring): https://www.synspective.com/satellite/strix-constellation/",
            "Firefly Aerospace agreement for up to 10 Alpha launches carrying up to 20 StriX satellites, 11 November 2026: https://newspaceeconomy.ca/2026/11/11/firefly-alpha-synspective-10-launches-2030/",
            "Rocket Lab Electron 100th launch, QPS-SAR-19, 14 November 2026: https://spaceandsky.com/rocket-lab-electron-100th-launch-iqps-mountain-god-rises/",
            "Synspective SAR analytics for urban resilience, ESA Business Applications, 24 September 2026 (30+ satellites by 2028; Noto Peninsula damage assessment; ground displacement monitoring): https://business.esa.int/sites/business/files/7_20260924_Synspective_IM.pdf"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/yaogan-49-01-remote-sensing-group": {
    "zh-hk": {
      "category": "觀點",
      "title": "遙感四十九號升空：中國遙感網再擴容",
      "intro": "11月26日17時38分，一枚長征二號丁運載火箭自四川西昌衛星發射中心3號工位升空，將遙感四十九號01組衛星送入預定軌道。新華社當晚報道了這次發射。",
      "date": "2026-11-27",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "買賣或使用對地觀測數據的團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅作一般資訊參考，內容根據截至2026年11月27日的公開報道與公告整理，不構成投資、法律或技術建議。發射細節、星座計劃與能力以相關方公布為準，並可能變更。遙感四十九號01組的衛星數量與傳感器類型尚未公開。",
      "sections": [
        {
          "n": "01",
          "heading": "這次發射了什麼",
          "kind": "p",
          "text": "這是長征系列火箭第681次飛行、長征二號丁第109次飛行，也是中國2026年的第85次發射。數字本身不如數字背後的規律重要：中國的國家遙感能力正以一組接一組的方式穩步擴容，發射節奏已經成為常態。遙感四十九號01組是新一代遙感系列的首組衛星，由中國空間技術研究院研製。官方公布的任務是國土資源普查、防災減災、農作物估產和科學試驗。衛星數量與傳感器類型均未公布。本次使用的加長整流罩約13.4米，理論上可容納三顆衛星——此前多個遙感三顆星組合同樣採用這一構型；未來幾天地基望遠鏡的觀測將確認實際部署數量。信息披露的克制本身就是信息。遙感系列屬於國家運行體系，其數據不對外商業化，也沒有公開的分辨率、重訪周期或價格。從這次發射能讀出的，是方向，不是規格表。",
          "items": []
        },
        {
          "n": "02",
          "heading": "不是單次發射，是一輪擴容",
          "kind": "p",
          "text": "遙感四十九號01組是近期一連串發射中的最新一組。本月早些時候，遙感五十一號首組三顆星已經升空；9月與10月，遙感五十三號與五十六號兩個系列共計12顆衛星先後入軌。各組衛星接連上天，顯示這是一個分批組裝的系統，而非一次性宣布的單一計劃。這次發射還傳遞了一個關於可靠性的低調信號。火箭研製方上海航天技術研究院及其商業化機構中國航天科技集團商業火箭有限公司表示，西昌的質量控制流程已經得到精簡——這是自9月起針對國有運載火箭質量問題開展的整改的一部分。一年發射85次的計劃，無法把質量當作事後補救的事；公開強調流程紀律，是在發射節奏持續加快的背景下值得留意的信號。",
          "items": []
        },
        {
          "n": "03",
          "heading": "對衛星數據買家意味著什麼",
          "kind": "p",
          "text": "遙感四十九號01組對商業數據買家的直接影響有限：這是國家能力，不是新的商業成像選項。間接影響才是關鍵，分三個方向。觀測密度正在所有軌道上提升。昨天的故事是商業的——Synspective第14顆StriX雷達衛星搭乘Rocket Lab的Electron升空；今天的故事是國家的。兩條軌道在所有權、獲取方式和價格上各不相同，但指向同一方向：更多衛星、更頻繁地觀測同一片地面。對於任何需要建立時間序列的人——地面沉降、洪水範圍、作物長勢、土地利用變化——原始材料正從兩邊同時變得更密。防災與農業是官方點名的優先用途，也是最容易跨界的應用。國土資源普查、防災減災、農作物估產，正是衛星數據公共價值最清晰的場景：水還在漲的時候就給出洪水範圍、收穫前就給出產量估算、土地利用變化在變成糾紛之前就被發現。國家系統先為自己的機構生產這類衍生信息；商業運營商則為保險公司、銀行和基建業主提供同類服務。數據不共享，需求是共通的。證據標準由最密的記錄決定，而不是由最新的衛星決定。新的一組衛星是為既有記錄增加觀測點。它的價值體現在時間序列裡——同一個地方被反覆觀測，變化可以被測量，而不是被假設。這與商業雷達與光學數據遵循的是同一條紀律：基線、可重複的方法、可驗證的結果。衛星越多，記錄越密；但方法本身不會被取代。",
          "items": []
        },
        {
          "n": "04",
          "heading": "香港與亞太視角",
          "kind": "p",
          "text": "對香港與亞太地區的團隊而言，相關性是實際的，而非直接的。颱風季的洪水製圖、區域農業供應鏈監測、大灣區的土地利用變化檢測，都依賴觀測密度——而這種密度正在國家與商業兩條軌道上同時提升。遙感系列不是香港保險公司或銀行可以直接購買的產品，但它是同一幅供應圖景的一部分：這片區域的地面，正被比以往任何時候都更多的系統、更頻繁地觀測。發射節奏本身也值得留意。單年85次發射、遙感組衛星分批入軌，既是關於航天的表態，也是關於工業能力的表態。對地球觀測數據的買家而言，實際的問題不是誰擁有最新的衛星，而是自己關心的地方的觀測記錄是否變得更密、更頻繁、更可驗證。就這一點而言，本週——週三一顆商業雷達衛星，週四一組國家遙感衛星——指向的是同一個方向。",
          "items": []
        },
        {
          "n": "05",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO 自香港提供標準化衛星影像、時間序列地球觀測數據集與 API 接入。我們的衛星 AI 訂閱服務（Asset Monitor）正在籌備中，現正招募試點合作夥伴——一如既往，先試點：先在小範圍確認證據，再擴大規模。",
          "items": []
        },
        {
          "n": "06",
          "heading": "來源",
          "kind": "list",
          "text": "",
          "items": [
            "新華社：中國發射新遙感衛星組，2026年11月26日：https://english.news.cn/20261126/19ac970b82b84f9096e816789cf83263/c.html",
            "China in Space：New Yaogan Group Enters Orbit From Xichang [Long March 2D Y113]，2026年11月26日：https://www.china-in-space.com/p/new-yaogan-group-enters-orbit-from",
            "CGTN：China sends Yaogan-49 remote sensing satellite into orbit，2026年11月26日：https://news.cgtn.com/news/2026-11-26/China-sends-Yaogan-49-remote-sensing-satellite-into-orbit-1SojRUFVHFu/p.html"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "Yaogan-49-01: China's Remote-Sensing Build-Out Continues",
      "intro": "On 26 November at 17:38 Beijing time, a Long March 2D rocket lifted off from Launch Complex 3 at the Xichang Satellite Launch Center in Sichuan, carrying the first satellites of a new remote-sensing group, Yaogan-49-01 (遥感四十九号01组卫星). The group entered its preset orbit, Xinhua reported the same evening.",
      "date": "2026-11-27",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Teams that buy, sell or build on Earth observation data.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public announcements and reporting as of 27 November 2026 and does not constitute investment, legal or technical advice. Launch details, constellation plans and capabilities are as announced by the parties involved and may change. The number of satellites in the Yaogan-49-01 group and their sensor types were not disclosed.",
      "sections": [
        {
          "n": "01",
          "heading": "What launched",
          "kind": "p",
          "text": "It was the 681st flight of the Long March series, the 109th for the Long March 2D, and the 85th launch from China in 2026. The numbers matter less than the pattern behind them: China's state remote-sensing capacity is being built out group by group, at a pace that has become routine. Yaogan-49-01 is the first group of a new Yaogan series, built by the China Academy of Space Technology. The stated tasks are land and resources surveys, disaster prevention and mitigation planning, agricultural yield estimation, and scientific experiments. The number of satellites in the group was not disclosed, and neither was the sensor type. The long fairing used for the launch — about 13.4 metres — could accommodate three satellites, a configuration used for earlier Yaogan trios; ground-based telescope observations in the coming days are expected to confirm how many were deployed. That restraint in disclosure is itself informative. Yaogan groups are government-operated. Their data is not commercially taskable, and no resolution, revisit interval or pricing is published. What can be read from the launch is the direction of travel, not the specification sheet.",
          "items": []
        },
        {
          "n": "02",
          "heading": "A build-out, not a one-off",
          "kind": "p",
          "text": "Yaogan-49-01 is the latest in a sequence. The first trio of Yaogan-51 launched earlier this month, and twelve satellites across the Yaogan-53 and Yaogan-56 groups went up in September and October. The groups arrive in quick succession, each adding observation capacity to a system that is plainly being assembled in tranches rather than announced as a single programme. The launch also carried a quieter message about reliability. The builder, the Shanghai Academy of Spaceflight Technology, and its commercial arm, the China Aerospace Science and Technology Commercial Launch Vehicle Group, said quality-control efforts at Xichang have been streamlined — part of a corrective effort across state launch vehicles that began in September. A programme launching 85 times a year cannot afford to treat quality as an afterthought; the public emphasis on process discipline is a signal to watch as the tempo continues.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Why it matters for buyers of satellite data",
          "kind": "p",
          "text": "The direct effect of Yaogan-49-01 on a commercial data buyer is limited: this is state capacity, not a new tasking option. The indirect effect is the one that matters, and it runs in three directions. Observation density is rising on every track. Yesterday's story was a commercial one — Synspective's 14th StriX radar satellite, launched on Rocket Lab's Electron. Today's is a state one. The two tracks are different in ownership, access and price, but they point the same way: more satellites looking at the same ground, more often. For anyone building a time series — ground movement, flood extent, crop condition, land-use change — the raw material is getting denser from both sides. Disaster and agriculture are the stated priorities, and they are the use cases that travel. Land and resources surveys, disaster prevention and agricultural yield estimation are the applications named for Yaogan-49-01. They are also the applications where satellite data has the clearest public value: a flood footprint produced while the water is still rising, a crop estimate before harvest, a land-use change detected before it becomes a dispute. State systems produce this kind of derived information first for their own agencies; commercial operators then serve the same needs for insurers, lenders and infrastructure owners. The demand is shared even where the data is not. The evidence standard is set by the densest record, not the newest satellite. A new group adds observations to an existing record. Its value shows up in the time series — the same place observed again and again, so that change can be measured rather than assumed. That is the same discipline that governs commercial radar and optical data: a baseline, a repeatable method, and a result that can be checked. More satellites make the record denser; they do not replace the method.",
          "items": []
        },
        {
          "n": "04",
          "heading": "A Hong Kong and Asia-Pacific read",
          "kind": "p",
          "text": "For Hong Kong and Asia-Pacific teams, the relevance is practical rather than direct. Typhoon-season flood mapping, agricultural supply-chain monitoring across the region, and land-use change detection in the Greater Bay Area all depend on observation density — and that density is rising on both the state and commercial tracks. The Yaogan groups are not a product a Hong Kong insurer or bank can buy, but they are part of the same supply picture: the region's ground is being observed more often, by more systems, than at any point before. The launch tempo itself is worth noting. Eighty-five launches from China in a single year, with remote-sensing groups arriving in tranches, is a statement about industrial capacity as much as about space. For buyers of Earth-observation data, the practical question is not who owns the newest satellite. It is whether the observation record for the places they care about is getting denser, more frequent and more checkable. On that measure, this week — a commercial radar satellite on Wednesday, a state remote-sensing group on Thursday — points in one direction.",
          "items": []
        },
        {
          "n": "05",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO supplies standardised satellite imagery, time-series Earth observation datasets and API access from Hong Kong. Our Satellite AI subscription (Asset Monitor) is in preparation, and we are seeking pilot partners — pilot-first, as always: confirm the evidence on a small area, then scale.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "China launches new remote sensing satellite group, Xinhua, 26 November 2026: https://english.news.cn/20261126/19ac970b82b84f9096e816789cf83263/c.html",
            "New Yaogan Group Enters Orbit From Xichang [Long March 2D Y113], China in Space, 26 November 2026: https://www.china-in-space.com/p/new-yaogan-group-enters-orbit-from",
            "China sends Yaogan-49 remote sensing satellite into orbit, CGTN, 26 November 2026: https://news.cgtn.com/news/2026-11-26/China-sends-Yaogan-49-remote-sensing-satellite-into-orbit-1SojRUFVHFu/p.html"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/long-march-6c-sar-orbital-cloud": {
    "zh-hk": {
      "category": "觀點",
      "title": "雷達上天，雲端跟上：一箭四星的啟示",
      "intro": "2026 年 11 月 29 日星期日，長征六號丙運載火箭於北京時間 11 時 53 分從太原衛星發射中心升空，一箭四星全部進入預定軌道，新華社稱任務取得圓滿成功。這是長征六號丙的第三次飛行，也是太原中心新工位的首次發射；長征系列火箭的飛行次數來到第 683 次。",
      "date": "2026-11-30",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "買賣或使用對地觀測數據的團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 11 月 30 日的公開公告及報道，不構成投資、法律或技術建議。星座計劃、性能及部署時間表以相關方公布為準，並可能變更。",
      "sections": [
        {
          "n": "01",
          "heading": "升空的是什麼",
          "kind": "p",
          "text": "數字之外，真正值得留意的是這四顆衛星的組合：兩顆是雷達遙感衛星，另外兩顆是驗證「天基雲」的試驗衛星。一枚火箭，同時載上了對地觀測價值鏈的兩端——負責採集數據的傳感器，和負責把數據變成可用結果的算力。第一對是中科 12 號、13 號衛星（另有報道稱 AIRSAT 12、13），由銀河航天為中科衛星研製，屬於 X 波段合成孔徑雷達（SAR）衛星。第二對是天機雲 01、02 星，來自中國科學院，任務是驗證天基雲技術。據 China in Space 的介紹，它們將測試如何在多顆衛星之間建立軌道雲端信息服務。新華社沒有公布四顆衛星的任何技術參數，也沒有載荷質量、軌道參數或合同金額。Flight Atlas 與 China in Space 均指目的地為太陽同步軌道——每天在相近的地方時經過同一地點，是對地觀測的標準選擇——但新華社只說衛星進入了預定軌道。雷達這一對的公開信息較多，但來源是製造商而非發射機構。銀河航天稱，這兩顆衛星具備整星亞米級成像能力，並可通過重複軌道干涉測量，實現毫米級的地表形變監測。這是廠商的說法，尚未有獨立驗證，應當這樣理解。不過方向很清楚：曾經只有少數政府系統才具備的雷達分辨率，如今已由商業製造商成對生產、成對發射。",
          "items": []
        },
        {
          "n": "02",
          "heading": "為什麼是雷達，為什麼是現在",
          "kind": "p",
          "text": "雷達的價值在於它能在光學衛星失效的時候工作。SAR 主動發射微波、接收回波，夜間能成像，雲層也能穿透——而水災、颱風、山泥傾瀉造成破壞的時刻，正是光學衛星只看到雲的時候。這一點與 KANTAO 服務的市場直接相關。報道提及的應用方向——國土資源調查、農作物估產、防災減災、水利建設、城市規劃——正是保險、銀行與基建業主採購雷達數據的場景。其中最具商業意義的是形變監測：同一地點反覆成像、干涉比對，可以在肉眼察覺之前，發現水壩、斜坡、填海海岸線或高層建築地基的毫米級沉降或位移。這是一種安靜而緩慢的早期預警，也是衛星數據從「一張圖」變成「一份證據」的關鍵。值得注意的是發射密度：11 月 26 日遙感四十九號、27 日遙感五十號 04 星、29 日這一對——一周之內三批與雷達相關的任務。單顆衛星的能力固然重要，但發射節奏本身就是新聞：雷達容量增加的速度，已經快過分析它的市場。",
          "items": []
        },
        {
          "n": "03",
          "heading": "另一對：雲端，上了軌道",
          "kind": "p",
          "text": "天機雲衛星是這次任務中更具試驗性、也更能說明行業方向的一半。它們是驗證星：任務是測試信息服務能否在軌道上運行、能否在多顆衛星之間共享，而不是把原始數據傳回地面再處理。邏輯與本專欄本月追蹤的脈絡一致。Adaspace 在「天秤座」衛星上完成了大模型的在軌訓練；美國聯邦通信委員會批准了 SpaceX 的 Starmind 軌道數據中心星座；如今中國科學院的試驗在測試分佈於多顆衛星的雲服務。三個不同的主體、三種不同的架構，共享同一個判斷：算力正在向傳感器靠攏，因為對地觀測的瓶頸早已不是拍攝影像，而是夠快地從影像中得出可以行動的答案。但成熟度有明顯差別。Adaspace 已經公布了中國信通院的第三方在軌測試結果；Starmind 手握附帶硬性部署期限的許可；天機雲則是一次驗證任務——新華社沒有說明試驗如何進行、預期達到什麼目標。它是一次測試，不是服務，應當如實報道。",
          "items": []
        },
        {
          "n": "04",
          "heading": "組合本身才是重點",
          "kind": "p",
          "text": "這次發射真正值得注意的，不是任何一對衛星本身，而是它們同乘一枚火箭。過去十年，行業一直把兩個問題分開處理：更好的傳感器是一回事，更好的處理是另一回事，分屬不同的計劃、不同的時間表，往往分屬不同的國家。這一次，兩者上了同一枚火箭、同一天、進入同一類軌道。這是一個小的後勤事實，背後是一個大的含義。如果雷達成像與軌道算力同步發展，交付給客戶的產品就會改變：不再是採集數小時後才送達的原始雷達影像，而是在衛星仍在頭頂時就送達的處理結果——一張形變圖、一個水浸範圍、一則變化警報。制約災害應對、保險定損與基建監測的下傳瓶頸，將從兩端同時鬆動。它也改變了客戶的樣貌。原始 SAR 影像需要專業人員解讀；形變警報只需要一個願意據此行動的決策者。分析離衛星越近，數據的市場就越寬——從遙感團隊，擴展到從未打開過影像文件的風險經理、核保人員與工程師。",
          "items": []
        },
        {
          "n": "05",
          "heading": "三點提醒",
          "kind": "p",
          "text": "第一，中科 12、13 號的雷達性能引述自製造商，未有獨立驗證發表，新華社的報道也未載任何參數。亞米級分辨率與毫米級形變監測對現代 X 波段 SAR 而言是合理的水平，但這對衛星尚未證明。第二，天機雲是沒有公布成功標準的試驗。軌道雲服務面對的約束，與至今所有在軌算力項目相同——電力、散熱、輻射。驗證任務的本義是查明這些約束能否被管理，而不是證明已經被克服。第三，容量不等於需求。一周四顆雷達衛星，加上全球本已快速增長的 SAR 星座，意味著雷達影像的供應還會繼續上升。稀缺的資源不再是影像本身，而是把影像變成決策的分析人員、算法與工作流程——而這正是天機雲試驗試圖填補、而行業尚未填補的缺口。",
          "items": []
        },
        {
          "n": "06",
          "heading": "香港視角",
          "kind": "p",
          "text": "對香港讀者而言，這次發射發生在軌道算力形成中美兩極的一周：Adaspace 在主板上市後展示在軌模型訓練，FCC 向百萬顆衛星的美國算力星座發出許可。這次任務補上了第三個元素——一家國家科研機構測試分佈式軌道雲服務，與商業製造商的雷達衛星同批升空。對香港保險、銀行與基建行業來說，實際的信號更窄、也更實用：覆蓋大灣區及周邊地區的全天候雷達數據正在增加，而數據的處理正在向衛星靠攏。先受益的公司，不會是購買最多影像的公司，而是早已清楚自己需要監測哪些資產——一個斜坡、一座水壩、一條海岸線、一個物業組合——並在數據到來時已有工作流程承接的公司。接下來值得觀察的，是中科 12、13 號的首批影像、天機雲試驗是否公布結果，以及銀河航天所稱的形變監測性能能否在真實場地上得到驗證。發射是一個開始，不是一種能力。",
          "items": []
        },
        {
          "n": "07",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO 從香港提供標準化衛星影像、時序對地觀測數據集及 API 接入。我們的衛星 AI 訂閱服務（Asset Monitor）正在籌備中，現正尋找試點合作夥伴——一如既往，先試點：先在小範圍確認證據，再擴大規模。",
          "items": []
        },
        {
          "n": "08",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "China Launches Four Satellites on Long March-6C Rocket From Taiyuan, Eurasia Business News, 2026 年 11 月 30 日：https://eurasiabusinessnews.com/2026/11/30/china-launches-four-satellites-on-long-march-6c-rocket-from-taiyuan/",
            "Two Intelligent Synthetic Aperture Radar Satellites from China's GalaxySpace Successfully Enter Orbit, Wedoany, 2026 年 11 月 30 日：https://en.wedoany.com/shortnews/529154.html",
            "China launches new remote sensing satellite (Yaogan-50 04), People's Daily Online, 2026 年 11 月 28 日：https://en.people.cn/n3/2026/1128/c90000-20524134.html",
            "Two launches this morning, from China and SpaceX, Behind The Black, 2026 年 11 月 29 日：https://behindtheblack.com/2026/11/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "Radar Meets the Cloud: Four Satellites, One Launch",
      "intro": "On Sunday 29 November, a Long March-6C rocket lifted off from the Taiyuan Satellite Launch Center at 11:53 Beijing time carrying four satellites. Xinhua called the mission a complete success. It was the third flight of the Long March-6C, the first from a new pad at Taiyuan, and the 683rd flight of the Long March series.",
      "date": "2026-11-30",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Teams that buy, sell or build on Earth observation data.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public announcements and reporting as of 30 November 2026 and does not constitute investment, legal or technical advice. Constellation plans, capabilities and deployment schedules are as announced by the parties involved and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "What flew",
          "kind": "p",
          "text": "The manifest is what makes this launch worth a closer look. Two of the four satellites are radar imaging spacecraft. The other two are an experiment in running cloud services in orbit. One rocket carried both halves of the Earth-observation value chain: the sensor that captures the data, and the computing that turns it into something usable. The first pair, Zhongke 12 and 13 — also reported as AIRSAT 12 and 13 — are X-band synthetic aperture radar (SAR) satellites built by GalaxySpace for Zhongke Satellite. The second pair, Tianjiyun-01 and Tianjiyun-02, come from the Chinese Academy of Sciences and are described as space-based cloud technology verification satellites. According to China in Space, they will test how to set up cloud-based information services in orbit across several spacecraft. Xinhua published no technical specifications for any of the four satellites, and no payload mass, orbit parameters or contract value. Flight Atlas and China in Space list the destination as sun-synchronous orbit — the standard choice for Earth observation, passing over a given location at roughly the same local solar time each day — but Xinhua itself said only that the satellites entered their planned orbits. The reporting around the radar pair is more specific, and it comes from the manufacturer rather than the launch agency. GalaxySpace describes the two satellites as capable of sub-metre-class imaging across the satellite, with repeat-orbit interferometry enabling millimetre-level monitoring of ground deformation. Those are the manufacturer's figures, not independently verified specifications, and they should be read that way. But the direction of travel is clear enough: radar resolution that was once the preserve of a handful of government systems is now being built by commercial manufacturers and flown in pairs.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Why radar, and why now",
          "kind": "p",
          "text": "Radar is the part of Earth observation that works when optical satellites cannot. A SAR satellite transmits microwaves and reads the echoes, so it images at night and through cloud — the exact conditions under which floods, typhoons and landslides do their damage, and under which an optical satellite sees nothing but weather. That matters in the markets KANTAO serves. The reported applications for this pair — land and resource surveys, crop yield estimation, disaster prevention and mitigation, water conservancy and urban planning — are the same use cases that drive demand for radar data from insurers, banks and infrastructure owners. The most commercially interesting capability is the deformation monitoring: repeat passes over the same ground, compared interferometrically, can reveal millimetre-scale subsidence or movement in a dam, a slope, a reclaimed coastline or a high-rise foundation before it becomes visible to the eye. It is a slow, quiet form of early warning, and it is the kind of measurement that turns satellite data from a picture into evidence. China has now launched three radar-relevant missions in the space of a week: the Yaogan-49 group on 26 November, Yaogan-50 04 on 27 November, and this pair on 29 November. The cadence is the story as much as any single satellite. Radar capacity is being added faster than the market for analysing it.",
          "items": []
        },
        {
          "n": "03",
          "heading": "The second pair: cloud computing, in orbit",
          "kind": "p",
          "text": "The Tianjiyun satellites are the more speculative half of the mission, and the more interesting one for the industry's direction. They are verification satellites: their job is to test whether information services can be run in orbit, shared across several spacecraft, rather than simply beaming raw data to the ground for processing. The logic is the same one this column has followed all month. Adaspace trained a large language model in orbit on its Libra satellite. The FCC authorised SpaceX's Starmind orbital data-centre constellation. Now a Chinese Academy of Sciences experiment is testing cloud services distributed across satellites. Three different actors, three different architectures, one shared thesis: computing is moving closer to the sensor, because the bottleneck in Earth observation is no longer capturing images — it is getting answers out of them fast enough to act on. There is an important difference in maturity. Adaspace has published third-party test results from CAICT. Starmind holds a licence with hard deployment deadlines. Tianjiyun is a verification mission: Xinhua gave no details on how the experiment will run or what it is expected to achieve. It is a test, not a service, and it should be reported as one.",
          "items": []
        },
        {
          "n": "04",
          "heading": "The pairing is the point",
          "kind": "p",
          "text": "What makes this launch notable is not either pair on its own. It is that a single rocket carried both. The industry has spent a decade separating the two problems — better sensors on one side, better processing on the other — and launching them on different schedules, from different programmes, often from different countries. This mission put them on the same vehicle, on the same day, into the same orbit regime. That is a small logistical fact with a large implication. If radar data and orbital computing are developed together, the product that reaches the customer changes: instead of a raw radar scene delivered hours after acquisition, a processed result — a deformation map, a flood extent, a change alert — delivered while the satellite is still overhead. The downlink bottleneck that governs disaster response, insurance loss assessment and infrastructure monitoring begins to loosen from both ends at once. It also changes who the customer is. A raw SAR image needs a specialist to read it. A deformation alert needs only a decision-maker willing to act on it. Every step that moves analysis closer to the satellite widens the market for the data — from remote-sensing teams to risk managers, underwriters and engineers who have never opened an image file.",
          "items": []
        },
        {
          "n": "05",
          "heading": "The caveats",
          "kind": "p",
          "text": "Three cautions apply. First, the radar capabilities quoted for Zhongke 12 and 13 are the manufacturer's claims. No independent verification has been published, and Xinhua's own account carried no specifications at all. Sub-metre resolution and millimetre-level deformation monitoring are plausible for modern X-band SAR; they are not yet demonstrated by this pair. Second, Tianjiyun is an experiment with no published success criteria. Orbital cloud services face the same constraints that have limited every in-orbit computing project so far — power, heat dissipation and radiation — and a verification mission is, by definition, a way of finding out whether those constraints can be managed, not proof that they have been. Third, capacity is not demand. Four radar satellites in a week, added to a global SAR fleet that is already growing fast, means the supply of radar imagery will keep rising. The scarce resource is no longer the image. It is the analyst, the algorithm and the workflow that turn an image into a decision — which is exactly the gap the Tianjiyun experiment is trying to close, and the gap the industry has not yet closed.",
          "items": []
        },
        {
          "n": "06",
          "heading": "A Hong Kong read",
          "kind": "p",
          "text": "For Hong Kong readers, the launch lands in a week when orbital computing has become a story with Chinese and American poles: Adaspace demonstrating in-orbit model training after its Main Board listing, and the FCC licensing a million-satellite American computing constellation. This mission adds a third element — a state research institute testing distributed cloud services in orbit, launched alongside commercial radar satellites on a commercial manufacturer's hardware. The practical signal for Hong Kong's insurance, banking and infrastructure sectors is narrower and more useful. All-weather radar coverage of the Greater Bay Area and the wider region is increasing, and the processing of that data is moving toward the satellite. The firms that benefit first will not be the ones that buy the most imagery. They will be the ones that already know which assets they need to watch — a slope, a dam, a coastline, a portfolio of properties — and have a workflow ready when the data arrives. Watch for first images from Zhongke 12 and 13, any published results from the Tianjiyun cloud experiment, and whether GalaxySpace's claimed deformation performance is demonstrated on a real site. A launch is a beginning, not a capability.",
          "items": []
        },
        {
          "n": "07",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO supplies standardised satellite imagery, time-series Earth observation datasets and API access from Hong Kong. Our Satellite AI subscription (Asset Monitor) is in preparation, and we are seeking pilot partners — pilot-first, as always: confirm the evidence on a small area, then scale.",
          "items": []
        },
        {
          "n": "08",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "China Launches Four Satellites on Long March-6C Rocket From Taiyuan, Eurasia Business News, 30 November 2026: https://eurasiabusinessnews.com/2026/11/30/china-launches-four-satellites-on-long-march-6c-rocket-from-taiyuan/",
            "Two Intelligent Synthetic Aperture Radar Satellites from China's GalaxySpace Successfully Enter Orbit, Wedoany, 30 November 2026: https://en.wedoany.com/shortnews/529154.html",
            "China launches new remote sensing satellite (Yaogan-50 04), People's Daily Online, 28 November 2026: https://en.people.cn/n3/2026/1128/c90000-20524134.html",
            "Two launches this morning, from China and SpaceX, Behind The Black, 29 November 2026: https://behindtheblack.com/2026/11/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/caelus-space-structural-monitoring": {
    "zh-hk": {
      "category": "觀點",
      "title": "衛星預警樓宇坍塌：保險業的新工具？",
      "intro": "11 月 30 日，以色列初創公司 Caelus Space 宣布完成 300 萬美元種子前輪融資，要用衛星影像預測樓宇與橋樑坍塌。唯一投資方是 Verdict Capital——今年新成立的基金，創辦人包括前 General Catalyst 合夥人 Niko Bonatsos，以及早期投資 Cursor 的創業者 Michael Fertik。金額不大，宣稱不小，值得細看的是後者。",
      "date": "2026-12-01",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "保險、銀行與基建業主的承保與風險團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 11 月 30 日的公開報道，不構成投資、法律或技術建議。公司宣稱、融資及產品計劃以相關方公布為準，並可能變更。",
      "sections": [
        {
          "n": "01",
          "heading": "技術宣稱是什麼",
          "kind": "p",
          "text": "Caelus 由 Amit Hellman 與 Dror Sharf 於去年創辦，兩人曾在以色列軍中服役約六年，以人工智能與電腦視覺分析無人機與衛星影像。如今他們把同一套本事轉向民用基建：系統分析衛星影像中岩石、土壤與人造結構的微小位移，再對照自家的岩土工程失效模式數據庫，判斷這些位移是否預示結構不穩。對客戶的賣點簡單得驚人。Hellman 對 TechCrunch 說：「我們全部工作都來自衛星影像，客戶只需要給我們一個地址。」 公司最亮眼的數字是精度：聲稱能以兩毫米的準確度量度地面位移。量度方法本身並不新鮮。本專欄上週談過，雷達衛星反覆經過同一地點，以干涉測量技術可以探測毫米級的地表變化，GalaxySpace 新發射的一對雷達衛星就有同類能力。Caelus 真正加上去的是一層解讀：以過往岩土失效案例訓練出來的人工智能模型，分辨哪些毫米是警號、哪些只是雜訊。 而這個分辨，正是整門生意的關鍵。衛星本來就能記錄沉降、位移與山坡蠕動，難處在於判斷哪幾毫米值得擔心。Caelus 聲稱，相對於現有的監測服務商——英國 SatSense 與德國 LiveEO，TechCrunch 報道中亦有提及——它的優勢在於「預測」而非「探測」：不只是報告有東西移動了，而是評估它是否正走向失穩。",
          "items": []
        },
        {
          "n": "02",
          "heading": "證據，以及證據的限度",
          "kind": "p",
          "text": "公司最引人注目的宣稱，涉及美國兩宗事故。Caelus 表示，其模型本可以在 2021 年佛羅里達州 Surfside 的 Champlain Towers South 倒塌前一年以上，就偵測到地面位移與結構不穩的跡象，那次事故造成 98 人死亡。Hellman 亦稱，三藩市 Millennium Tower 豪宅大廈下沉傾斜的問題——最終花了約一億美元做地基修復——用他們的軟件本可以更早預測到。 這些都是事後分析，必須如實說明。模型是在事故發生後，拿歷史影像回跑得出結論，並非事前發出過警告。事後回測找到訊號，是值得做前瞻試驗的理由，不是預警一定及時、一定有人相信、一定促成行動的證明。保險公司或基建業主評估這類技術時，應該要看前瞻紀錄：它發過多少次警報、多少次準確、沿途出現過多少次誤報。 話雖如此，商業上的起步是真實的，雖然還很早期。Caelus 已有三名付費客戶，包括一家大型保險公司與一家再保險公司。應用場景不難想像：保險公司承保時可用它評估物業，承保後可用它持續監測已保物業；公路與鐵路營運商可用它判斷網絡中哪一段需要維修或重點檢查。對持有大量物業保單的再保險公司而言，吸引力在於覆蓋面：數以千計的建築物可遠程監測，成本遠低於逐處派工程師上門。",
          "items": []
        },
        {
          "n": "03",
          "heading": "軟件之外的計劃",
          "kind": "p",
          "text": "Caelus 目前依賴現有衛星的數據，同一地點大約每六天才經過一次。這個頻率是真實的限制：六天的間隔對緩慢沉降夠用，但對暴雨後開始移動的山坡就不夠。Hellman 表示，公司下一階段是發射自己的傳感器與硬件。他說，只需四顆衛星就能監測全球任何結構，每天多次拍攝更清晰的影像——這還會打開另一個市場：建築監測，客戶希望在施工期間持續監察工地。 這是計劃，不是現成的能力。四顆衛星無論如何都算小型星座，建造與發射所需的資金，遠非 300 萬美元種子前輪可以應付。這句話應理解為方向宣示：公司認為價值在於重訪頻率與模型，終有一天需要自己的天眼來同時交付兩者。在那之前，它是一家跑在別人數據上的軟件公司，準確度取決於它無法控制的影像來源。",
          "items": []
        },
        {
          "n": "04",
          "heading": "對香港意味著什麼",
          "kind": "p",
          "text": "香港是高樓林立、依山填海而建的城市——正是令形變監測具商業價值的那類資產。樓齡漸長、斜坡管理歷史悠久、颱風季節年年考驗兩者。持有物業風險的保險公司與銀行，早就購買水浸與颱風模型；地面位移是旁邊那個更緩慢、更安靜的風險，目前主要靠個別地點的現場儀器監測，而不是整個資產組合的覆蓋。 Caelus 不會一夜之間改變這個局面。但這輪融資標誌著市場的走向：本專欄整個月追蹤的同一種雷達能力——商業合成孔徑雷達星座、干涉式形變量度、人工智能分析結果——正被包裝成直接面向保險公司與基建業主的產品。這宗新聞裡的買家不是航天機構，而是一家保險公司與一家再保險公司，為一項「由地址開始、以風險決策結束」的服務付費。 評估這類服務時，有三個問題比標題上的精度數字更重要。第一，前瞻紀錄如何——是在事故前發出的警告，而非事後找到的訊號？第二，誤報率多少，而一次誤報在檢查預算與客戶關係上的代價又是多少？第三，當地面快速移動、雲雨遮蔽時，重訪頻率是否仍然跟得上，而不是停留在六天一次的檔案節奏？這三個問題的答案，將決定衛星結構監測會不會成為承保文件裡的標準項目，還是停留在一場令人印象深刻的演示。",
          "items": []
        },
        {
          "n": "05",
          "heading": "來源",
          "kind": "list",
          "text": "",
          "items": [
            "TechCrunch, \"This startup uses AI to predict building and bridge collapses from space\", 2026-11-30. https://techcrunch.com/2026/11/30/this-startup-uses-ai-to-predict-building-and-bridge-collapses-from-space/",
            "Times of San Francisco, \"Caelus Space Uses Satellite AI to Flag Structural Risks Before Collapse\", 2026-11-30. https://www.timesofsf.com/articles/caelus-space-satellite-ai-structural-monitoring"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "Satellites That Warn Before Buildings Fail",
      "intro": "On 30 November, an Israeli startup called Caelus Space announced it had raised $3 million in pre-seed financing to predict building and bridge collapses from satellite imagery. The sole investor is Verdict Capital, a fund co-founded this year by former General Catalyst partner Niko Bonatsos and entrepreneur Michael Fertik, an early backer of Cursor. It is a small round for a large claim — and the claim is the story.",
      "date": "2026-12-01",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Insurance, banking and infrastructure teams that underwrite or manage property risk.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public reporting as of 30 November 2026 and does not constitute investment, legal or technical advice. Company claims, financing and product plans are as announced by the parties involved and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "What the system claims to do",
          "kind": "p",
          "text": "Caelus was founded last year by Amit Hellman and Dror Sharf, two former Israeli military officers who spent about six years analysing drone and satellite imagery with AI and computer vision. They are now applying the same skill set to civilian infrastructure. Their system studies satellite images for tiny movements in rock, soil and man-made structures, and uses a proprietary database of geotechnical failure patterns to judge whether those movements signal instability. The pitch to customers is strikingly simple. \"We're doing everything from satellite images,\" Hellman told TechCrunch. \"We only take from them an address.\" The company's headline figure is precision: it says it can measure ground movement with an accuracy of two millimetres. The measurement technique itself is not new. Radar satellites passing repeatedly over the same ground can detect millimetre-scale changes through interferometry — the same capability discussed in this column last week, when GalaxySpace's new radar pair was described as enabling millimetre-level deformation monitoring. What Caelus adds is the interpretive layer: an AI model trained on patterns of past geotechnical failures, intended to distinguish movement that matters from movement that does not. That distinction is the whole business. Satellites already record subsidence, settlement and slope creep. The hard part is deciding which millimetres are a warning and which are noise. Caelus says its advantage over existing monitoring providers — Britain's SatSense and Germany's LiveEO, both named in the TechCrunch report — is prediction rather than detection: not merely reporting that something moved, but assessing whether it is heading towards failure.",
          "items": []
        },
        {
          "n": "02",
          "heading": "The evidence, and its limits",
          "kind": "p",
          "text": "The company's most striking claims concern two American disasters. Caelus says its models could have detected signs of ground movement and structural instability more than a year before the 2021 collapse of Champlain Towers South in Surfside, Florida, which killed 98 people. Hellman also said the problems with San Francisco's Millennium Tower — the luxury residential skyscraper whose sinking and leaning eventually required a roughly $100 million foundation repair — could have been predicted much earlier with its software. These are retrospective analyses, and they must be reported as such. The models were run against historical imagery after the events, not issued as warnings before them. A back-test that finds a signal in hindsight is a reason to run a prospective trial; it is not proof that the warning would have arrived in time, been believed, or led to action. Any insurer or infrastructure owner evaluating the technology should ask for the prospective record: how many alerts it has issued, how many proved correct, and how many false alarms it generated along the way. That said, the commercial traction is real, if early. Caelus already has three paying customers, including a major insurance carrier and a reinsurer. The use cases are easy to see. Insurers can use the technology when deciding whether to underwrite a property, and to monitor properties already on their books. Highway and railway operators can use it to decide which stretches of their networks need maintenance or closer inspection. For a reinsurer with a large property portfolio, the appeal is coverage: thousands of structures monitored remotely, at a fraction of the cost of sending engineers to every site.",
          "items": []
        },
        {
          "n": "03",
          "heading": "The plan beyond the software",
          "kind": "p",
          "text": "Caelus currently relies on data from existing satellites, which pass over a given point roughly every six days. That cadence is a real constraint: a six-day gap is fine for slow settlement, but not for a slope that starts moving after heavy rain. The company's next phase, Hellman said, is to launch its own sensors and hardware. He said four satellites would be enough to monitor any structure in the world, capturing sharper images several times a day — and that this would open a further market in construction monitoring, where clients want to watch a site continuously as it is built. That is a plan, not a capability. Four satellites is a modest constellation by any standard, and building and launching it will require far more capital than a $3 million pre-seed round. The claim should be read as a statement of direction: the company believes the value is in the revisit rate and the model, and that it will eventually need its own eyes in orbit to deliver both. Until then it is a software business running on other people's data, and its accuracy depends on imagery it does not control.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Why this matters for Hong Kong",
          "kind": "p",
          "text": "Hong Kong is a city of tall buildings on steep, reclaimed and excavated ground — exactly the kind of asset stock that makes deformation monitoring commercially interesting. The city has an ageing building stock, a long history of slope management, and a typhoon season that regularly tests both. Insurers and banks with property exposure here already buy flood and typhoon models; ground movement is the slower, quieter risk that sits beside them, and it is currently monitored mostly by on-site instruments at individual sites, not across whole portfolios. Caelus does not change that picture overnight. But the funding round is a marker of where the market is heading: the same radar capability that this column has tracked all month — commercial SAR constellations, interferometric deformation measurement, AI analysis of the results — is being packaged into products aimed squarely at insurers and infrastructure owners. The buyers in this story are not space agencies. They are a carrier and a reinsurer, paying for a service that starts with an address and ends with a risk decision. For anyone evaluating such a service, three questions matter more than the headline accuracy figure. First, what is the prospective track record — warnings issued before an event, not found after it? Second, what is the false-alarm rate, and what does a false alarm cost in inspection budgets and client relationships? Third, how does the revisit cadence hold up when the ground is moving fast, in cloud and rain, rather than in a six-day archive? The answers to those questions will decide whether satellite structural monitoring becomes a standard line in an underwriting file, or remains a compelling demonstration.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "TechCrunch, \"This startup uses AI to predict building and bridge collapses from space\", 2026-11-30. https://techcrunch.com/2026/11/30/this-startup-uses-ai-to-predict-building-and-bridge-collapses-from-space/",
            "Times of San Francisco, \"Caelus Space Uses Satellite AI to Flag Structural Risks Before Collapse\", 2026-11-30. https://www.timesofsf.com/articles/caelus-space-satellite-ai-structural-monitoring"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/nec-ai-disaster-observation": {
    "zh-hk": {
      "category": "觀點",
      "title": "當AI決定衛星該看哪裡",
      "intro": "12 月 2 日，日本 NEC 發布了一項災害應對 AI 技術，做的事是衛星行業談了很多年、卻很少真正做出來的：由 AI 自己決定該觀測什麼。救災人員告訴系統需要做什麼決定——例如哪條救援路線可以通行——系統便判斷哪些資訊最可能影響這個決定，選出合適的感測器，擬定一份衛星與無人機的觀測計劃。NEC 表示，這種做法可以把掌握大範圍災情所需的時間，從幾天縮短到幾小時。這個說法值得留意，不是因為技術已經成熟——它尚未投入使用——而是因為它指向災害監測真正的瓶頸。問題早已不是影像不夠。衛星、無人機和地面感測器產生的數據，遠遠超過任何應對團隊能夠閱讀的量。真正的問題是：下一步該看哪裡，而且要快到答案仍有意義。",
      "date": "2026-12-03",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "保險與基建業者的承保、風險與營運團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 3 日的公開報道，不構成投資、法律或技術建議。公司宣稱、融資及產品計劃以相關方公布為準，並可能變更。",
      "sections": [
        {
          "n": "01",
          "heading": "問題本身就是產品",
          "kind": "p",
          "text": "NEC 的表述相當精準，值得仔細理解。救災人員先向系統說明需要支援的決定，例如哪些路線可以讓救援車輛通過。AI 隨後辨識並排序那些可能改變決定的資訊，提出觀測計劃：看哪裡、用什麼感測器、用什麼解像度。它不是單純填補覆蓋空白，而是按資訊對決策的影響力來排優先次序。公告中的感測器選擇說明了這個邏輯。要在夜間勘察大範圍災區，系統選用合成孔徑雷達（SAR）衛星，因為它不受日光和雲層影響。要確認通往孤立聚落的道路狀況，系統選用無人機，從低空拍攝細節。單看每個選擇都不新鮮，新鮮的是由系統自動作出選擇，並且在災情變化時不斷重複這個循環——觀測、分析、重新計劃、再觀測——而不是交由人工操作員逐一處理排隊的拍攝請求。第二項功能同樣重要。不同感測器的影像在不同條件下取得：角度不同、解像度不同、時間不同。NEC 表示，系統會把這些混雜的影像連同地理空間資訊一起整合分析，以偵測目標區域的變化，而不是等待一對條件完全匹配的乾淨影像。災害發生時，等待理想條件本身就是一種失誤。能用的影像，就是手上已經有的那一張。第三項功能不顯眼，但對買家可能最重要。系統集中管理從防災到災後復原的各類數據——觀測結果、觀測條件，以及過往決策與其依據的歷史紀錄。災害應對可以持續數星期，人員輪換、資訊不斷變化。一個能記住「為什麼這樣決定、憑什麼證據決定」的系統，比每天只出一張新地圖的系統更有價值。對保險公司和基建營運商而言，這也是關鍵：他們需要在事後為壓力下的決定提供可追溯的紀錄。",
          "items": []
        },
        {
          "n": "02",
          "heading": "還不是產品",
          "kind": "p",
          "text": "公告對自身的局限相當坦白，讀者也應該如此看待。NEC 表示將透過與合作夥伴的驗證活動評估技術成效，並計劃在 2027 財政年度擴充衛星系統災害監測解決方案的功能，開始提供其中部分功能。這是一份路線圖，不是產品發布。公告中沒有提及任何部署、客戶或實測表現數字。新聞稿中的圖片亦明確說明，是基於公開數據的模擬場景，並非真實災損。公告中的使用例子同樣是假設性的：夜間發生大地震與海嘯，系統結合衛星影像與道路數據，找出因水浸與道路損毀而與外界隔絕的地區，再提出以無人機觀測需要檢查的道路。這個場景合乎邏輯，所引用的也是真實公開數據——靜岡市避難所清單、國土交通省道路數據、靜岡縣南海海槽地震廣域支援計劃——但它演示的是邏輯，不是實戰證據。還有一點值得留意。NEC 明確表示，是否執行 AI 擬定的觀測計劃由救災人員決定，AI 只在預先授權的範圍內取得資訊。人在迴路之中。對於考慮採用這類系統的政府或保險公司，這是優點而非缺點：在人口稠密地區自主調度衛星，涉及空域、私隱與責任問題，沒有供應商可以獨自回答。",
          "items": []
        },
        {
          "n": "03",
          "heading": "為什麼是這個星期",
          "kind": "p",
          "text": "NEC 的公告並非孤立事件。一天之前，NVIDIA 在 GTC Washington 發布了 GeoNeMo——一套協助開發地理空間基礎模型與智能代理的開放工具包，並表示 Esri 正與其共同開發加速地理空間系統，目標是讓地理空間智能代理直接在衛星上運行，處理野火偵測與災害應對等時間敏感任務。兩家公司的產品不同，但方向一致：行業的重心正從「收集影像」轉向「判斷影像的意義」，而且把判斷推向數據產生的地方。對香港與亞洲的買家而言，實際問題不是哪家供應商的 AI 更聰明，而是付款之前應該要求什麼。三項檢驗同樣適用於 NEC 的系統與所有同類系統。第一，實戰證據：它是否曾在真實災害中運行，擬定的觀測計劃是否真的比人工流程更快促成決定？第二，是否真的省時：按決策影響排序，究竟節省了時間，還是多了一層需要救災人員再三確認的分流？第三，整合能力：它能否直接使用機構已經採購的影像、已經在軌的衛星星座，還是需要一套全新的感測器？NEC 自身的背景，令它在第三項檢驗上有一個可信的起點。公司在衛星開發與營運方面有數十年經驗，公告亦以此作為感測器選擇邏輯的依據。但可信的說法不等於已驗證的說法，驗證工作已明確排在 2027 財政年度。",
          "items": []
        },
        {
          "n": "04",
          "heading": "接下來看什麼",
          "kind": "p",
          "text": "誠實的總結是：一家認真的供應商，為真正拖慢災害應對的問題——不是缺少影像，而是缺少「下一步該拍哪張影像」的決定——提出了一個可信的架構。這個架構尚未在實戰條件下驗證，公司亦坦承這一點。下一步是合作夥伴驗證計劃，其結果將決定這會成為地方政府與保險公司採購的工具，還是另一張漂亮的架構圖。對香港讀者而言，關聯是直接的。香港每年面對颱風、水浸與山泥傾瀉風險，本地保險公司與基建營運商早已採購衛星與地理空間數據。他們現在應該向供應商提出的問題，正是 NEC 這次公告所提出的那個：下一次風暴在凌晨兩點來襲時，由誰決定衛星看向哪裡——而這個決定要花多久？",
          "items": []
        },
        {
          "n": "05",
          "heading": "來源",
          "kind": "list",
          "text": "",
          "items": [
            "NEC Corporation, \"NEC develops AI technology to track disaster conditions and accelerate responses\", 2026-12-02. https://www.nec.com/en/press/202612/global_20261202_01.html",
            "GIM International, \"Esri and NVIDIA bring geospatial reasoning to EO satellites\", 2026-12-02. https://www.gim-international.com/news/esri-and-nvidia-bring-geospatial-reasoning-to-eo-satellites"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "When AI Decides What the Satellite Should Look At",
      "intro": "On 2 December, NEC Corporation announced an AI system that does something the satellite industry has talked about for years but rarely built: it decides for itself what needs observing. Given a disaster and a decision that has to be made — which rescue route is passable, which area is cut off — the system works out what information matters most, picks the sensor to get it, and draws up an observation plan using satellites and drones. The company says the approach can cut the time needed to understand conditions across a wide disaster area from days to hours. That claim deserves attention, not because the technology is proven — it is not yet in service — but because it points at the real bottleneck in disaster monitoring. The problem is no longer a shortage of imagery. Satellites, drones and ground sensors now produce far more data than any response team can read. The problem is deciding what to look at next, and doing it fast enough for the answer to still matter.",
      "date": "2026-12-03",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Insurance and infrastructure teams that underwrite or manage disaster and property risk.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public reporting as of 3 December 2026 and does not constitute investment, legal or technical advice. Company claims, financing and product plans are as announced by the parties involved and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "The question is the product",
          "kind": "p",
          "text": "NEC's framing is precise, and it is worth quoting carefully. A responder tells the system what decision needs support — for example, which routes can carry rescue vehicles. The AI then identifies and prioritises the information that could change that decision, and presents an observation plan: where to look, with what sensor, at what resolution. It does not simply fill gaps in coverage. It ranks information by its likely effect on the decision at hand. The sensor choices in the announcement illustrate the logic. To survey a wide area at night, the system selects a synthetic aperture radar satellite, which images regardless of daylight or cloud. To check the condition of a road leading to an isolated settlement, it selects a drone that can capture detailed imagery from low altitude. Neither choice is novel on its own. What is new is making the choice automatically, inside a loop that repeats as conditions change — observe, analyse, re-plan, observe again — rather than leaving it to a human operator working through a queue of tasking requests. The second feature matters as much as the first. Imagery from different sensors arrives under different conditions: different angles, different resolutions, different times. NEC says the system integrates and analyses that mixed imagery together with geospatial information to detect change, instead of waiting for a clean, matching pair of images. In a disaster, waiting for ideal conditions is itself a failure mode. The usable image is the one you already have. The third feature is less glamorous and probably more important for buyers. The system centrally manages data from disaster prevention through post-disaster recovery — the observations, the conditions under which they were taken, and the history of past decisions and the reasons behind them. Disaster response can run for weeks, with staff rotating and information changing. A system that remembers why a decision was made, and on what evidence, is worth more than one that simply produces a fresh map each morning. It is also the feature that matters most to insurers and infrastructure operators, who need an audit trail for the decisions they took under pressure.",
          "items": []
        },
        {
          "n": "02",
          "heading": "What it is not, yet",
          "kind": "p",
          "text": "The announcement is careful about its own limits, and readers should be too. NEC says it will evaluate the technology through verification activities with partners, and that in fiscal 2027 it plans to expand the functionality of its disaster monitoring solutions for satellite systems and begin providing some of the functions. That is a roadmap, not a product launch. No deployment, no customer and no measured performance figure are named. The imagery in the press release is explicitly described as simulations based on hypothetical scenarios using publicly available data, not real disaster damage. The worked example is also hypothetical: a major earthquake and tsunami at night, where the system analyses satellite imagery with road data to find areas isolated by flooding and damage, then proposes drone observations of the roads that need checking. It is a coherent scenario, and it draws on real public data — Shizuoka City shelter lists, national road data, and the prefecture's Nankai Trough earthquake plan — but it is a demonstration of the logic, not evidence from a live event. There is a further condition worth noting. NEC states that responders decide whether to carry out the observation plans the AI develops, and that the AI obtains information only within the scope of permission granted in advance. The human stays in the loop. For a government or insurer considering such a system, that is a feature, not a limitation: autonomous tasking of satellites over populated areas raises questions about airspace, privacy and liability that no vendor can answer alone.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Why this week matters",
          "kind": "p",
          "text": "NEC's announcement did not arrive in isolation. A day earlier, at GTC Washington, NVIDIA unveiled GeoNeMo, an open toolkit for building geospatial foundation models and agents, and said Esri is co-engineering accelerated geospatial systems with it — with the stated aim of running geospatial agents directly on satellites for time-critical work such as wildfire detection and disaster response. The two announcements come from different companies with different products, but they point in the same direction: the industry's centre of gravity is moving from collecting imagery to deciding what imagery means, and doing that decision-making closer to where the data is gathered. For buyers in Hong Kong and across Asia, the practical question is not which vendor's AI is cleverer. It is what to demand before paying. Three tests apply to NEC's system and to every system like it. First, prospective evidence: has it been run during a real disaster, and did the observation plans it produced lead to faster decisions than the manual process? Second, the false economy test: does prioritising by decision impact actually save time, or does it add a layer of triage that responders have to second-guess? Third, the integration test: can it ingest the imagery an organisation already buys, from the constellations already overhead, or does it require a new sensor stack? NEC's own background gives it a plausible claim on the third test. The company has decades of involvement in satellite development and operation, and its press release leans on that expertise as the basis for its sensor-selection logic. But a plausible claim is not a verified one, and the verification work is explicitly scheduled for fiscal 2027.",
          "items": []
        },
        {
          "n": "04",
          "heading": "What to watch",
          "kind": "p",
          "text": "The honest summary is this: a serious vendor has described a credible architecture for the problem that actually slows disaster response — not the absence of pictures, but the absence of a decision about which picture to take next. The architecture is unproven in live conditions, and the company says so. What happens next is a partner verification programme, and the results of that programme are what will determine whether this becomes a tool that local governments and insurers buy, or another elegant diagram. For Hong Kong readers, the relevance is direct. The city faces typhoon, flooding and landslide risk every year, and its insurers and infrastructure operators already buy satellite and geospatial data. The question they should be asking vendors now is the one NEC's announcement raises: when the next storm hits at 2 a.m., who decides what the satellite looks at — and how long does that decision take?",
          "items": []
        },
        {
          "n": "05",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "NEC Corporation, \"NEC develops AI technology to track disaster conditions and accelerate responses\", 2026-12-02. https://www.nec.com/en/press/202612/global_20261202_01.html",
            "GIM International, \"Esri and NVIDIA bring geospatial reasoning to EO satellites\", 2026-12-02. https://www.gim-international.com/news/esri-and-nvidia-bring-geospatial-reasoning-to-eo-satellites"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/terra-retires-27-year-record": {
    "zh-hk":     {
      "category": "觀點",
      "title": "Terra 退役，27 年地球觀測紀錄的終章",
      "intro": "2026 年 12 月 1 日，NASA 的 Terra 衛星停止採集新的科學數據。這顆衛星於 1999 年 12 月 18 日升空，原定任務只有六年，卻工作了將近 27 年——超過設計壽命四倍以上——留下人類有史以來由單一衛星建立的最長連續地球環境紀錄之一。",
      "date": "2026-12-05",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "保險與再保險、資產管理，以及依賴長期地球觀測紀錄的團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 5 日的公開報道，不構成投資、法律或技術建議。公司宣稱及任務計劃以相關方公布為準，並可能變更。",
      "sections": [
        {
          "n": "01",
          "heading": "「看全貌」的旗艦",
          "kind": "p",
          "text": "Terra 是 NASA 地球觀測系統（Earth Observing System）的旗艦，任務是「看全貌」。五台儀器裝在同一平台上，把地球當成一個相互關聯的系統來觀測，而不是各自獨立的問題：MODIS 是陸地、海洋與大氣監測的主力中解析度成像儀；ASTER 觀測地表與高程；CERES 量度驅動氣候的輻射平衡；MISR 從九個角度看雲與氣溶膠；MOPITT 監測對流層的一氧化碳。山火警報、農作物監測、空氣質素預報、森林砍伐追蹤，以及今日碳核算所依據的氣候趨勢，背後都有它們的數據。",
          "items": []
        },
        {
          "n": "02",
          "heading": "紀錄的長度",
          "kind": "p",
          "text": "紀錄的長度，正是這次退役值得關注的原因。Terra 在約 700 公里高度完成了超過十萬圈軌道飛行，其最著名的產品——2002 年的「藍色彈珠」（Blue Marble）合成圖——是當時最精細的地球全貌真彩影像。原計劃其實是三顆衛星 AM-1、AM-2、AM-3，各工作五年，合共建立十五年的氣候紀錄；後兩顆從未建造。正如 NASA 的 Eric Moyer 在 2020 年所說：「我們只用一顆衛星——Terra——就做到了。」",
          "items": []
        },
        {
          "n": "03",
          "heading": "退役的原因",
          "kind": "p",
          "text": "退役的原因並非故障，而是兩個平常的因素。衛星系統老化，軌道亦在漂移：NASA 自 2020 年起停止調整軌道傾角，Terra 於 2022 年 10 月離開晨間地球觀測衛星編隊，轉入較低軌道；其赤道穿越時間由原本上午 10 時 30 分，逐步提早至 2025 年底約上午 9 時，令新數據愈來愈難與舊紀錄對齊。部分儀器早已停用——MOPITT 於 2025 年 4 月完全關閉，ASTER 的熱紅外子系統亦於 2026 年 1 月永久斷電。未來數週，團隊將用剩餘燃料進一步降低軌道，於 2027 年 1 月關閉全部系統。",
          "items": []
        },
        {
          "n": "04",
          "heading": "檔案安全，延續待解",
          "kind": "p",
          "text": "檔案本身不會消失。NASA 表示全部 Terra 數據紀錄將繼續免費公開，已採集的觀測數據在截止日後仍可繼續處理。真正的問題不在過去的存取，而在未來的延續。NASA 正引導用戶轉向 VIIRS——搭載於 NASA 與 NOAA 聯合氣象衛星上的儀器——以及 Harmonized Landsat Sentinel-2 等產品。Terra 的「下午兄弟」Aqua 上仍有一台 MODIS 在運作，不過 NASA 早期的規劃亦預計 Aqua 的科學工作將於 2027 年結束。交接已籌備多年，NASA Earthdata 團隊亦已發布由 MODIS 轉向 VIIRS 的指引——但換感測器從來不是乾淨的替換。不同儀器看同一塊地面，結果總有細微差別；每一條長期趨勢，都要在新舊紀錄的接合處重新驗證。",
          "items": []
        },
        {
          "n": "05",
          "heading": "為什麼保險與資產管理要留意",
          "kind": "p",
          "text": "這一點，正是氣候科學圈以外讀者應該留意的。27 年的紀錄不只是歷史，更是量度變化的基線。為山火或洪水風險定價的保險公司、核查森林砍伐風險的資產管理人、驗證土地利用聲明的政府——他們依賴的是數十年如一日的連貫紀錄，而不只是某一天的準確數據。當建立基線的儀器停下來，紀錄的延續性就變成需要管理的風險，而非理所當然。由 MODIS 過渡到 VIIRS，提醒我們：氣候模型或保險產品背後的數據供應鏈，有一個硬件層，而硬件是會退役的。",
          "items": []
        },
        {
          "n": "06",
          "heading": "同一週的另一面",
          "kind": "p",
          "text": "同一週也出現了另一面的消息。12 月 4 日，SpaceX 為加拿大 MDA Space 發射了雙星 Chorus 任務——一對可穿透雲層與黑夜的商業雷達衛星，預計 2027 年開始商業營運。商業星座無法取代公開的氣候基線——它們為付費用戶而建，不是為開放檔案——但它們正日益成為實際用戶所需的最新、最頻密觀測來源。未來十年的格局已漸清晰：公共任務建立長紀錄，商業系統在其上提供近實時的觀測層。",
          "items": []
        },
        {
          "n": "07",
          "heading": "對香港讀者",
          "kind": "p",
          "text": "對香港讀者而言，實際要點很具體。如果你的工作涉及任何建基於 MODIS 的數據集——火災風險、植被、土地變化、空氣質素——現在就應確認供應商如何處理這次過渡，以及替代紀錄是否已對照 Terra 基線驗證過，而不只是簡單拼接。檔案是安全的，需要留意的是延續性。",
          "items": []
        },
        {
          "n": "08",
          "heading": "結語",
          "kind": "p",
          "text": "Terra 被稱為地球軌道上最勤奮的衛星。這個稱號得來不易：它比自己的計劃多活了二十年，給了世界一條本來沒有任何單一任務能夠獨自建立的紀錄。衛星即將沉寂，它建立的紀錄，未來多年仍會被爭論、重新處理、反覆引用。",
          "items": []
        },
        {
          "n": "09",
          "heading": "來源",
          "kind": "list",
          "text": "",
          "items": [
            "NASA Terra, \"Terra Science Ends on December 1, 2026\", 2026-11. https://terra.nasa.gov/2026/11",
            "NASA Earthdata, \"New Terra Observations to Cease on December 1, 2026\", 2026-11-17. https://www.earthdata.nasa.gov/data/alerts-outages/new-terra-observations-cease-december-1-2026",
            "CNBC TV18, \"NASA retires Terra satellite after 27 years — 4x beyond planned lifespan\", 2026-12. https://www.cnbctv18.com/world/nasa-retires-terra-satellite-after-27-years-4x-beyond-planned-lifespan-20046162.htm",
            "Technology.org, \"NASA's Terra Satellite Ends Science Operations\", 2026-12-01. https://www.technology.org/2026/12/01/nasa-terra-satellite-ends-science-operations-modis-27-years/",
            "Spaceflight Now, \"SpaceX launches Canadian radar-imaging satellites from Cape Canaveral\", 2026-12-04. https://spaceflightnow.com/2026/12/04/spacex-launches-canadian-radar-imaging-satellites-from-cape-canaveral/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en":     {
      "category": "Perspective",
      "title": "Terra Retires After 27 Years",
      "intro": "On 1 December 2026, NASA's Terra satellite stopped collecting new science data. Launched on 18 December 1999 for a planned six-year mission, it kept working for nearly 27 years — more than four times its design life — and leaves behind one of the longest continuous records of Earth's environment ever assembled from a single spacecraft.",
      "date": "2026-12-05",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Insurance, asset management and climate-data teams that rely on long Earth-observation records.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public reporting as of 5 December 2026 and does not constitute investment, legal or technical advice. Company claims and mission plans are as announced by the parties involved and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "Breadth was the job",
          "kind": "p",
          "text": "Terra was the flagship of NASA's Earth Observing System, and its job was breadth. Five instruments rode on one platform, watching the planet as a connected system rather than as separate problems: MODIS, the moderate-resolution imager that became the workhorse of land, ocean and atmosphere monitoring; ASTER, for land surface and elevation; CERES, for the radiation balance that drives climate; MISR, for clouds and aerosols from nine angles; and MOPITT, for carbon monoxide in the troposphere. Together they produced the data behind wildfire alerts, crop monitoring, air-quality forecasts, deforestation tracking and the climate trends that underpin today's carbon accounting.",
          "items": []
        },
        {
          "n": "02",
          "heading": "The scale of the record",
          "kind": "p",
          "text": "The scale of the record is what makes the retirement matter. Terra completed well over 100,000 orbits at roughly 700 kilometres altitude, and its best-known product — the Blue Marble composite of 2002 — became the most detailed true-colour image of the whole Earth at the time. The original plan had called for three satellites, AM-1, AM-2 and AM-3, each lasting five years, to build a 15-year climate record. AM-2 and AM-3 were never built. As NASA's Eric Moyer put it in 2020, \"we still achieved this with just one satellite — Terra.\"",
          "items": []
        },
        {
          "n": "03",
          "heading": "Two ordinary reasons",
          "kind": "p",
          "text": "The end came for two ordinary reasons, not a failure. The spacecraft's systems are ageing, and its orbit has been drifting since NASA stopped inclination adjustments in 2020. Terra left the morning constellation of Earth-observing satellites in October 2022 and moved to a lower orbit; its equator crossing time crept earlier from the original 10:30 a.m. slot to about 9 a.m. by late 2025, making fresh measurements harder to line up with the older ones. Some instruments were already gone — MOPITT was fully switched off in April 2025, and ASTER's thermal infrared subsystem was powered down in January 2026. Over the coming weeks the team will use Terra's remaining fuel to lower its orbit further, then switch off all systems in January 2027.",
          "items": []
        },
        {
          "n": "04",
          "heading": "The archive is safe; continuity is the question",
          "kind": "p",
          "text": "Nothing is being lost from the archive. NASA says all Terra data records will remain freely available, and processing of observations already collected can continue after the cutoff. The question is not access to the past but continuity into the future. NASA is steering users toward VIIRS, which flies on joint NASA–NOAA weather satellites, and toward products such as Harmonized Landsat Sentinel-2. A twin MODIS still operates on Aqua, Terra's afternoon sibling, though NASA's earlier planning also put the end of Aqua's science work in 2027. The handover has been years in the making, and NASA's Earthdata team has published guidance on moving from MODIS to VIIRS products — but a change of sensor is never a clean swap. Different instruments see the same ground slightly differently, and every long-term trend has to be re-checked across the join.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Why insurers and asset managers should care",
          "kind": "p",
          "text": "That is the part that should interest readers outside climate science. A 27-year record is not just history; it is the baseline against which change is measured. Insurers pricing wildfire or flood risk, asset managers checking deforestation exposure, governments verifying land-use claims — all of them depend on records that are consistent over decades, not just accurate on a given day. When the instrument that built the baseline stops, the continuity of the record becomes a risk to manage, not a given. The MODIS-to-VIIRS transition is a reminder that the data supply chain behind a climate model or an insurance product has a hardware layer, and hardware retires.",
          "items": []
        },
        {
          "n": "06",
          "heading": "A counterweight the same week",
          "kind": "p",
          "text": "There is a counterweight, and it arrived the same week. On 4 December, SpaceX launched MDA Space's two-satellite Chorus mission, a commercial radar pair that sees through cloud and darkness and is expected to begin commercial operations in 2027. Commercial constellations cannot replace a public climate baseline — they are built for paying customers, not open archives — but they are increasingly the source of the fresh, frequent observations that working users need. The pattern of the next decade is becoming clear: public missions set the long record, commercial systems supply the near-real-time layer on top of it.",
          "items": []
        },
        {
          "n": "07",
          "heading": "For Hong Kong readers",
          "kind": "p",
          "text": "For Hong Kong readers, the practical point is narrow. If your work touches any dataset built on MODIS — fire risk, vegetation, land change, air quality — check now what your supplier is doing about the transition, and whether the replacement record has been validated against the Terra baseline rather than simply stitched to it. The archive is safe. The continuity is the part that needs attention.",
          "items": []
        },
        {
          "n": "08",
          "heading": "The record outlives the satellite",
          "kind": "p",
          "text": "Terra was called the hardest-working satellite in Earth orbit. It earned the title by outlasting its own plan by two decades, and by giving the world a record that no single mission was ever meant to produce alone. The satellite is going quiet. The record it built will be argued over, reprocessed and relied on for years.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "NASA Terra, \"Terra Science Ends on December 1, 2026\", 2026-11. https://terra.nasa.gov/2026/11",
            "NASA Earthdata, \"New Terra Observations to Cease on December 1, 2026\", 2026-11-17. https://www.earthdata.nasa.gov/data/alerts-outages/new-terra-observations-cease-december-1-2026",
            "CNBC TV18, \"NASA retires Terra satellite after 27 years — 4x beyond planned lifespan\", 2026-12. https://www.cnbctv18.com/world/nasa-retires-terra-satellite-after-27-years-4x-beyond-planned-lifespan-20046162.htm",
            "Technology.org, \"NASA's Terra Satellite Ends Science Operations\", 2026-12-01. https://www.technology.org/2026/12/01/nasa-terra-satellite-ends-science-operations-modis-27-years/",
            "Spaceflight Now, \"SpaceX launches Canadian radar-imaging satellites from Cape Canaveral\", 2026-12-04. https://spaceflightnow.com/2026/12/04/spacex-launches-canadian-radar-imaging-satellites-from-cape-canaveral/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/adaspace-teleai-ai-flow-in-orbit": {
    "zh-hk":     {
      "category": "觀點",
      "title": "影片在軌解碼：星算衛星完成生成式傳輸首驗",
      "intro": "2026 年 12 月 2 日，一家在香港上市的衛星公司與中國電信的人工智能研究院公布了一件聽起來很小、其實不小的事：他們在軌道上解碼了一段影片。成都衛星製造商國星宇航（Adaspace，06935.HK，11 月 13 日在港上市）與中國電信人工智能研究院（TeleAI）表示，雙方完成了一次星地協同試驗：地面站先用 AI 把高清影片編碼成一段輕量的「token 流」，上傳到國星宇航「星算」計劃的一顆計算衛星；衛星用星上算力在軌解碼、重建影片，再通過下行鏈路分發給地面接收節點。兩家公司稱，這是中國首次星地生成式傳輸的在軌驗證。",
      "date": "2026-12-07",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "應急通信、海事與能源監測團隊，以及關注軌道算力與香港上市衛星公司的香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 7 日的公開報道，不構成投資、法律或技術建議。公司宣稱及性能數字以相關方公布為準，未經第三方獨立驗證，並可能變更。",
      "sections": [
        {
          "n": "01",
          "heading": "工作地點的移動",
          "kind": "p",
          "text": "關鍵在於工作地點的移動。此前這類生成式解碼主要在地面終端完成：發送端用 AI 把影片壓成 token，具備解碼硬件的接收端再把它還原。這次試驗裡，接收端是一顆衛星。TeleAI 提供 AI Flow（智傳網）的編解碼模型，國星宇航提供衛星、星上算力與下行鏈路。早在 11 月 18 日，TeleAI 已表示在一顆低軌衛星上部署了 AI Flow 解碼模型，並在軌從 token 流重建了影片；這次試驗則把完整鏈路——任務安全審查、上傳、星上推理、結果下行——一次跑通，據稱全部在一個軌道週期內完成。",
          "items": []
        },
        {
          "n": "02",
          "heading": "性能數字是公司自述",
          "kind": "p",
          "text": "公司公布的性能數字頗為亮眼，但應當作公司自述來讀：1080p 高清影片壓縮比約 40 倍，在不足 100 kbps 的鏈路下仍能穩定傳輸高清畫面。TeleAI 曾表示，地面網絡中斷時，AI Flow 可在不足 100 kbps 的衛星鏈路上實時傳輸 1080p 影片。公司未公布所用衛星的名稱，也未說明重建影片的時長，且數字未經第三方獨立驗證。這個保留不是附註，而是讀一次首驗的正確方式。",
          "items": []
        },
        {
          "n": "03",
          "heading": "最稀缺的是帶寬",
          "kind": "p",
          "text": "為甚麼重要？因為衛星通信最稀缺的資源不是算力，而是帶寬——而帶寬最緊張的地方，正是最需要衛星的地方。災害中地面網絡中斷時，或遠洋船舶、管道隊伍、森林消防隊只有一條細窄衛星鏈路時，傳完整影片往往不可能。傳「智能」而不傳「數據」——只發一段 token 流，由接收端展開——是一種答案；把解碼搬到軌道上是第二種答案：衛星只需重建一次影片，再用下行鏈路分發給多個地面接收節點，而不必每個接收端都自備解碼硬件、各自接收一份數據流。用 TeleAI 負責人李學龍（同時任中國電信首席技術官）的說法，目標是從「衛星只管感知、地面負責計算」，走向「衛星為地面用戶計算」。",
          "items": []
        },
        {
          "n": "04",
          "heading": "商業線索",
          "kind": "p",
          "text": "這裡還有一條商業線索，值得跟進，因為它決定這件事會不會變成服務。國星宇航「星算」計劃在軌已有 20 顆衛星，合計算力近 50 POPS（每秒千萬億次運算），據 11 月 25 日公司公告。11 月，中國信息通信研究院公布了該計劃第二批衛星的首批第三方測試數據，包括一顆衛星在單個軌道週期內連續訓練模型 45 分 33 秒。上市前，公司已手握 114 顆 AI 衛星訂單，價值人民幣 34.8 億元。本次上市募資約 7.5 億港元——發行 3,012.1 萬股 H 股，每股 24.90 港元，首日收市 24.02 港元。但至少在公開層面，公司尚未有一份客戶為星算算力付費的商業合同。雙方表示將繼續開展星地生成式傳輸與軌道計算的試驗；若中國電信為星算算力付費，將是這項技術產生收入的第一個信號，也是檢驗「太空算力、地面應用」是生意還是演示項目的第一道考題。",
          "items": []
        },
        {
          "n": "05",
          "heading": "標準尚未有答案",
          "kind": "p",
          "text": "另一項未決的是標準。12 月 2 日報道此事的《21世紀經濟報道》持審慎態度：中國第二階段 6G 技術試驗涵蓋天地一體組網與算網融合，但星上解碼尚未列入測試項目，標準也未明確生成式推理應由誰在軌執行、如何調度。該報列出的可能用途包括應急通信、遠洋船隊、油氣管道與森林火災監測——並指出目前一項也未落地。從一項驗證過的技術到一項部署的服務，距離正在於此：技術已證明在一個軌道週期內跑得通一次；規則、接收端與付費客戶還不存在。",
          "items": []
        },
        {
          "n": "06",
          "heading": "對香港及亞太讀者",
          "kind": "p",
          "text": "對香港及亞太讀者而言，實際的讀法有三點。第一，這是一家香港上市公司在公開場合做驗證，其披露——以及第三方驗證的缺席——在未來數月都容易追蹤。第二，這次試驗與本週其他軌道算力新聞方向一致，但性質不同：不是計劃或意向書，而是一次已完成、並公布了指標的試驗，儘管指標仍屬初步。第三，最有價值的應用——把影片送到地面網絡中斷的人手裡——恰恰是經濟上最難的一環，因為最需要它的人最付不起衛星容量。這道缺口最終由電信運營商、政府合同還是保險公司來填，比下一個壓縮比數字更能說明市場。",
          "items": []
        },
        {
          "n": "07",
          "heading": "結語",
          "kind": "p",
          "text": "這顆衛星解碼了一段影片，又把它送了回來。行業的下一個問題比技術更簡單：下一顆由誰付費，又載著甚麼？",
          "items": []
        },
        {
          "n": "08",
          "heading": "來源",
          "kind": "list",
          "text": "",
          "items": ["ACN Newswire / Adaspace, \"Adaspace and China Telecom Tap Space-Based Computing for AI Flow for the First Time\", 2026-12-02. https://www.tradingview.com/news/reuters.com,2026-12-02:newsml_ACN112008:0-adaspace-and-china-telecom-tap-space-based-computing-for-ai-flow-for-the-first-time/", "China Daily, \"China tests space-ground AI video transmission technology\", 2026-12-02. https://www.chinadaily.com.cn/a/202612/02/WS6b101982e4b03ebf8519fef6.html", "EastFrontier, \"China's Adaspace and China Telecom Run AI Video Decoding on an Orbiting Satellite\", 2026-12-04. https://eastfrontier.com/2026/12/04/chinas-adaspace-and-china-telecom-run-ai-video-decoding-on-an-orbiting-satellite/", "The Evening Leader / ACN Newswire, \"ADASpace, China Telecom Validate AI Flow's Space-Based Computing for AI Communications\", 2026-12-03. https://business.theeveningleader.com/theeveningleader/article/acnnewswire-2026-12-3-adaspace-china-telecom-validate-ai-flows-space-based-computing-for-ai-communications"]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en":     {
      "category": "Perspective",
      "title": "Video Decoded in Orbit: Adaspace and TeleAI Test AI Flow",
      "intro": "On 2 December 2026, a Hong Kong-listed satellite company and China Telecom's artificial intelligence institute announced something that sounds small and is not: they decoded a video in orbit. Adaspace (06935.HK), the Chengdu satellite maker that listed in Hong Kong on 13 November, and TeleAI, China Telecom's Institute of Artificial Intelligence, said they had completed a satellite–ground trial in which a ground station encoded high-definition video into a compact AI \"token stream\", uploaded it to one of Adaspace's Star-Compute (星算) computing satellites, and had the satellite decode it and reconstruct the video in orbit — before sending the finished video back down to receiving nodes on the ground. The companies describe it as China's first in-orbit validation of satellite–ground generative transmission.",
      "date": "2026-12-07",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Emergency communications, maritime and energy monitoring teams, and Hong Kong and Asia-Pacific readers following orbital computing and Hong Kong-listed satellite companies.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public reporting as of 7 December 2026 and does not constitute investment, legal or technical advice. Company claims and performance figures are as announced by the parties involved, have not been independently verified by a third party, and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "Where the work moved",
          "kind": "p",
          "text": "The detail that matters is where the work moved. Until now, this kind of generative decoding has been done mainly on ground terminals. The video is compressed by AI at the sending end into tokens — units a generative model can later expand back into images — and a receiver with decoding hardware rebuilds it. In this trial, the receiver was a satellite. TeleAI supplied the AI Flow (智傳網) encoding and decoding models; Adaspace supplied the satellite, its onboard computing capacity and the downlink. TeleAI had already shown part of the idea on 18 November, when it said it had deployed an AI Flow decoding model on a low-orbit satellite and rebuilt video from a token stream on board. This week's test took the full chain — task safety review, upload, onboard inference, downlink — and ran it end to end, which the companies say was completed within a single orbital period.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Performance figures, as the companies state them",
          "kind": "p",
          "text": "The performance figures the companies released are striking, and they should be read as the companies' own claims. The trial compressed 1080p video by about 40 times and still delivered it in high definition over links of under 100 kilobits per second. TeleAI has said AI Flow can carry 1080p video in real time over satellite links below 100 kbps when ground networks are down. The companies did not name the satellite used, did not say how long the reconstructed video ran, and none of the figures has been independently verified by a third party. That caveat is not a footnote; it is the correct way to read a first test.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Bandwidth is the scarce resource",
          "kind": "p",
          "text": "Why does it matter? Because the scarce resource in satellite communications is not computing power — it is bandwidth, and it is worst exactly where satellites are most needed. When a ground network fails in a disaster, or when a ship at sea, a pipeline crew or a forest-fire team has only a thin satellite link, sending full video is often impossible. Transmitting intelligence instead of data — a token stream the receiver expands — is one answer. Moving the decoding into orbit adds a second one: the satellite can rebuild the video once and distribute it to many ground receivers through its downlink, instead of each receiver needing its own decoding hardware and its own copy of the stream. As TeleAI's head Li Xuelong, who is also China Telecom's chief technology officer, has put it, the aim is to move from satellites that only sense while the ground computes, to satellites that compute for users on the ground.",
          "items": []
        },
        {
          "n": "04",
          "heading": "The commercial thread",
          "kind": "p",
          "text": "There is a commercial thread here as well, and it is worth following because it is the part that will decide whether this becomes a service. Adaspace's Star-Compute programme has 20 satellites in orbit with combined computing power of nearly 50 POPS (peta-operations per second), according to a company announcement on 25 November. In November, the China Academy of Information and Communications Technology published the first third-party test data from the programme's second group of satellites, including 45 minutes and 33 seconds of continuous model training on one satellite during a single orbit. Before its listing, Adaspace held orders for 114 AI satellites worth RMB 3.48 billion. The listing itself raised about HK$750 million gross — 30.121 million H shares at HK$24.90 each — and the shares closed their first day at HK$24.02. What the company does not yet have, at least publicly, is a commercial contract in which a customer pays for Star-Compute capacity. The companies say they will run further tests of satellite-to-ground generative transmission and orbital computing. A contract under which China Telecom pays for that capacity would be the first sign the technology is producing revenue — and the first test of whether \"compute in space for use on Earth\" is a business or a demonstration programme.",
          "items": []
        },
        {
          "n": "05",
          "heading": "The standards question",
          "kind": "p",
          "text": "The standards question is the other open item. The 21st Century Business Herald, which reported the result on 2 December, was cautious: China's second-phase 6G technology trials cover integrated space-and-ground networks and the merger of computing and communications, but onboard decoding is not yet one of the test items, and standards do not yet say who should run generative inference in orbit or how it should be scheduled. The paper listed emergency communications, ocean shipping fleets, oil and gas pipelines and forest-fire monitoring as possible uses — and noted that none has been deployed. That is the honest distance between a validated technique and a deployed service: the technique has now been shown to work once, in one orbit; the rules, the receivers and the paying customers do not yet exist.",
          "items": []
        },
        {
          "n": "06",
          "heading": "For readers in Hong Kong and Asia-Pacific",
          "kind": "p",
          "text": "For readers in Hong Kong and across Asia-Pacific, the practical read is specific. First, this is a Hong Kong-listed company doing its proving in public, which makes its disclosures — and the absence of third-party verification — easy to track in the months ahead. Second, the test is a data point in the same direction as the week's other orbital-computing news, but it is a different kind of data point: not a plan or a letter of intent, but a completed trial with disclosed metrics, however provisional. Third, the application that would matter most — video reaching people whose ground networks are down — is precisely the one where the economics are hardest, because the users who need it most are the least able to pay for satellite capacity. Whether that gap is closed by a telecom operator, a government contract or an insurer will tell us more about the market than the next compression ratio will.",
          "items": []
        },
        {
          "n": "07",
          "heading": "Conclusion",
          "kind": "p",
          "text": "The satellite in this story decoded a video and sent it back down. The industry's next question is simpler than the technology: who pays for the next one, and what does it carry?",
          "items": []
        },
        {
          "n": "08",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": ["ACN Newswire / Adaspace, \"Adaspace and China Telecom Tap Space-Based Computing for AI Flow for the First Time\", 2026-12-02. https://www.tradingview.com/news/reuters.com,2026-12-02:newsml_ACN112008:0-adaspace-and-china-telecom-tap-space-based-computing-for-ai-flow-for-the-first-time/", "China Daily, \"China tests space-ground AI video transmission technology\", 2026-12-02. https://www.chinadaily.com.cn/a/202612/02/WS6b101982e4b03ebf8519fef6.html", "EastFrontier, \"China's Adaspace and China Telecom Run AI Video Decoding on an Orbiting Satellite\", 2026-12-04. https://eastfrontier.com/2026/12/04/chinas-adaspace-and-china-telecom-run-ai-video-decoding-on-an-orbiting-satellite/", "The Evening Leader / ACN Newswire, \"ADASpace, China Telecom Validate AI Flow's Space-Based Computing for AI Communications\", 2026-12-03. https://business.theeveningleader.com/theeveningleader/article/acnnewswire-2026-12-3-adaspace-china-telecom-validate-ai-flows-space-based-computing-for-ai-communications"]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/thermal-lng-hotsat-3": {
    "zh-hk":     {
      "category": "觀點",
      "title": "熱紅外看見的 LNG——SatVu HotSat-3 首批影像",
      "intro": "2026 年 12 月 7 日，星期一，英國熱紅外情報衛星公司 SatVu 公布了第三顆衛星 HotSat-3 的首批影像。拍攝對象不是城市、森林或戰場，而是卡塔爾的拉斯拉凡——全球最大的液化天然氣（LNG）出口設施——在夜裡，以熱量拍下來的樣子。",
      "date": "2026-12-08",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "能源交易、大宗商品監測、保險與基建團隊，以及關注熱紅外成像與關鍵基建監察的香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 7 日的公開報道，不構成投資、法律或技術建議。公司宣稱及性能數字以相關方公布為準，未經第三方獨立驗證，並可能變更。",
      "sections": [
        {
          "n": "01",
          "heading": "升空僅數週的衛星",
          "kind": "p",
          "text": "HotSat-3 是十月才升空的衛星，搭乘 SpaceX 的 Transporter-18 共乘任務入軌。SatVu 表示，這顆衛星讓公司的採集能力翻倍，並支援對全球大部分地區的每日重訪。它的前輩 HotSat-2 今年六月投入商業服務；公司稱，自那以來已簽下超過 2,800 萬英鎊（約 3,600 萬美元）的多年期熱紅外數據供應合約，發布逾 5,000 幅影像，並建立了 48 家經銷夥伴組成的網絡。",
          "items": []
        },
        {
          "n": "02",
          "heading": "安靜的第三種感測方式",
          "kind": "p",
          "text": "商業數字值得先講清楚，因為熱紅外成像在地球觀測裡做了多年安靜的第三種感測方式。光學衛星告訴你一個地方長什麼樣子；雷達衛星告訴你它的形狀，日夜無阻、穿透雲層；熱紅外衛星告訴你這個地方正在做什麼——哪台機器在運轉、哪台停了、運轉得多賣力。在拉斯拉凡，SatVu 把 HotSat-3 首批影像與八天前 HotSat-2 拍攝的同一區域北區作對比：一條 LNG 生產線 11 月 8 日還在運轉，11 月 16 日已經停下，而東側相鄰的一條生產線同時啟動，旁邊火炬持續燃燒。這不是一張工廠照片，而是一份用熱量寫成的運轉紀錄。",
          "items": []
        },
        {
          "n": "03",
          "heading": "解析度讓紀錄可讀",
          "kind": "p",
          "text": "讓這份紀錄可讀的，是解析度。SatVu 的熱紅外影像解析度為 3.5 米——公司稱已細到單一設備與子部件的層次，約為次佳商業熱紅外影像（30 米）的九倍精細。30 米之下，一條液化生產線只是一塊暖斑；3.5 米之下，它是一組各自狀態可讀的機器。差別之所以重要，是因為這類數據的買家買的不是照片，而是對運轉問題的答案：這座工廠在開嗎？開多大？跟昨天比有什麼變化？",
          "items": []
        },
        {
          "n": "04",
          "heading": "政府與交易商",
          "kind": "p",
          "text": "這也解釋了 SatVu 描述的客戶結構為何一分為二：政府與交易商。對政府或防務分析人員而言，熱紅外衛星是一種持續監察關鍵基建的方法，不依賴日光或晴空。拍攝地點本身就說明了這一點：拉斯拉凡在 2026 年 3 月的地區衝突中受襲，生產一度中斷。對大宗商品交易商而言，同一份數據則是獨立核查出口活動的方法——在貨運數據跟上之前，先看一座聲稱在運轉的工廠是不是真的在運轉。SatVu 行政總裁 Anthony Baker 說得很直接：HotSat-2 在多個地區已嚴重供不應求，隨著政府與交易商採用這類數據，銷售增長正在加速。公司投資方北約創新基金（NATO Innovation Fund）的 Trisha Saxena 則從安全角度表述需求：混合威脅對關鍵基建施壓之際，持續而細緻地掌握這類設施的活動，比以往任何時候都更迫切。",
          "items": []
        },
        {
          "n": "05",
          "heading": "下一步已經排好",
          "kind": "p",
          "text": "公司的下一步已經排好。第四、五顆衛星 HotSat-4 與 HotSat-5 已落實發射，計劃 2028 年中一同升空，朝九顆或以上的星座邁進。下一輪融資也提前到 2027 年 1 月啟動，以加快部署——這是需求跑在原定產能前面的訊號。Baker 表示，公司財務表現已超前於 2027 年中的目標。",
          "items": []
        },
        {
          "n": "06",
          "heading": "更廣的格局",
          "kind": "p",
          "text": "香港及亞太讀者不應錯過其中更廣的格局：地球觀測已不再是單一感測器的生意。僅過去一個月，就有新的雷達星座投入服務、新一代雷達衛星亮相、在軌 AI 被提出用來在太空處理雷達數據。熱紅外如今也以商業能力的身份加入這個感測組合——不是科學儀器，而是一項在防務、情報與大宗商品市場已有付費客戶的運轉數據服務。每種感測方式回答不同的問題，而買家正越來越是同一批機構：能源交易商、保險公司、基建營運商，以及需要掌握無法親赴現場的設施動態的政府。",
          "items": []
        },
        {
          "n": "07",
          "heading": "變化多快變成事實",
          "kind": "p",
          "text": "對這些買家而言，實際問題與本專欄今年對每一種新感測器問的相同：地面上的變化，多快變成你手上的一個事實？HotSat-3 的首批影像給出了一個正在成形的答案——每日重訪、夜間採集、解析度細到可以讀出單台機器。衛星本身只是計劃九顆或以上星座中的第三顆，但市場訊號已經清晰：熱紅外情報有了付費客戶、有了積壓訂單、有了提前啟動的融資。熱力圖，已經成了資產負債表上的一項。",
          "items": []
        },
        {
          "n": "08",
          "heading": "時機",
          "kind": "p",
          "text": "時機也值得留意。HotSat-3 亮相的同一時期，雷達營運商正競相擴充產能、把影像處理搬上軌道。兩股趨勢指向同一方向：買家不再要單一感測器、單一張圖，而要一份由光學、雷達與熱紅外共同拼成的、接近即時的現場動態。亞洲作為全球最大的 LNG 進口地區，對這份動態有直接利害：拉斯拉凡一條液化生產線停下，影響會在官方聲明之前就傳到船期、現貨價格與保險。熱紅外衛星改變不了這條鏈，卻縮短了事件發生與被知曉之間的時間差——而在大宗商品市場，賺賠正正發生在這個時間差裡。",
          "items": []
        },
        {
          "n": "09",
          "heading": "來源",
          "kind": "list",
          "text": "",
          "items": ["Via Satellite, \"SatVu Releases First Images From Third Satellite of Ras Laffan in Qatar\", 7 December 2026. https://www.satellitetoday.com/earth-observation/2026/12/07/satvu-releases-first-images-from-third-satellite-of-ras-laffan-in-qatar/", "SatNews, \"SatVu Releases HotSat-3 First Light Images as Thermal Demand Rises\", 7 December 2026. https://satnews.com/2026/12/07/satvu-releases-hotsat-3-first-light-images-as-thermal-demand-rises/", "TerraWatch Space, \"Earth Observation Essentials: December 7, 2026\". https://newsletter.terrawatchspace.com/earth-observation-essentials-december-7-2026/"]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en":     {
      "category": "Perspective",
      "title": "HotSat-3: Thermal Imaging Reads LNG Activity",
      "intro": "On Monday, 7 December 2026, British thermal intelligence company SatVu released the first images from its third satellite, HotSat-3. The subject was not a city, a forest or a battlefield. It was Ras Laffan in Qatar — the world's largest liquefied natural gas (LNG) export complex — photographed at night, in heat.",
      "date": "2026-12-08",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Energy traders, commodity monitoring, insurance and infrastructure teams, and Hong Kong and Asia-Pacific readers following thermal imaging and critical-infrastructure monitoring.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public reporting as of 7 December 2026 and does not constitute investment, legal or technical advice. Company claims and performance figures are as announced by the parties involved, have not been independently verified by a third party, and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "A satellite launched weeks ago",
          "kind": "p",
          "text": "The images are the first public output of a satellite launched only weeks earlier, in October, aboard SpaceX's Transporter-18 rideshare mission. SatVu says HotSat-3 doubles the company's collection capacity and supports daily revisits across most of the Earth. Its predecessor, HotSat-2, entered commercial service in June 2026; since then, according to the company, it has signed more than £28 million (about US$36 million) in multi-year thermal data supply contracts, published over 5,000 images, and built a 48-partner reseller network.",
          "items": []
        },
        {
          "n": "02",
          "heading": "The quiet third modality",
          "kind": "p",
          "text": "The commercial point is worth stating plainly, because thermal imaging has spent years as the quiet third modality of Earth observation. Optical satellites show what a site looks like. Radar satellites show its shape, day or night, through cloud. Thermal satellites show what a site is doing — which machines are running, which have stopped, and how hard they are working. At Ras Laffan, SatVu compared HotSat-3's first-light views of the complex's North Block with HotSat-2 imagery from eight days earlier. One LNG production train was active on 8 November and had shut down by 16 November, as an adjacent train to the east started up alongside ongoing flaring. That is not a picture of a plant. It is a log of its operations, written in heat.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Resolution makes the log legible",
          "kind": "p",
          "text": "The resolution is what makes the log legible. SatVu's thermal imagery resolves heat signatures at 3.5 metres — at the level of individual assets and subcomponents, the company says, roughly nine times sharper than the next best commercial thermal imagery at 30 metres. At 30 metres, a liquefaction train is a warm patch. At 3.5 metres, it is a set of distinct machines whose individual states can be read. The difference matters because the customers for this data are not buying pictures. They are buying answers to operational questions: is this plant running, at what rate, and did anything change since yesterday?",
          "items": []
        },
        {
          "n": "04",
          "heading": "Governments and traders",
          "kind": "p",
          "text": "That is also why the customer list SatVu describes is split between governments and traders. For a government or a defence analyst, a thermal satellite is a way to watch critical infrastructure continuously, without depending on daylight or clear skies. The site itself underlines the point: Ras Laffan was hit during regional strikes in March 2026, which halted production there. For a commodities trader, the same data is a way to check export activity independently — to see whether a plant that claims to be running actually is, before the cargo data catches up. SatVu's chief executive, Anthony Baker, put it directly: HotSat-2 is already heavily oversubscribed in several geographies, and sales growth is accelerating as governments and traders adopt the data. Trisha Saxena of the NATO Innovation Fund, an investor in the company, framed the demand in security terms: with hybrid threats putting pressure on critical infrastructure, continuous and detailed insight into activity at such sites is now more urgent than ever.",
          "items": []
        },
        {
          "n": "05",
          "heading": "What comes next",
          "kind": "p",
          "text": "The company's next steps are already mapped. Launch is secured for a fourth and fifth satellite, HotSat-4 and HotSat-5, planned to fly together in mid-2028 on the path toward a constellation of nine or more. And SatVu is bringing its next funding round forward to January 2027 to accelerate deployment — a sign that demand is running ahead of the capacity the company originally planned for. Baker said the company is already ahead of its mid-2027 financial targets.",
          "items": []
        },
        {
          "n": "06",
          "heading": "A broader pattern",
          "kind": "p",
          "text": "There is a broader pattern here that Hong Kong and Asia-Pacific readers should not miss. Earth observation is no longer a single-sensor business. The past month alone has seen new radar constellations enter service, next-generation radar satellites unveiled, and orbital AI proposed as the way to process radar data in space. Thermal is now joining that stack as a commercial capability in its own right — not as a scientific instrument, but as an operational feed with paying customers in defence, intelligence and commodity markets. Each modality answers a different question, and the buyers are increasingly the same institutions: energy traders, insurers, infrastructure operators and governments that need to know what is happening at a site they cannot visit.",
          "items": []
        },
        {
          "n": "07",
          "heading": "How fast does change become fact?",
          "kind": "p",
          "text": "For those buyers, the practical question is the same one this column has asked of every new sensor this year: how fast does a change on the ground become a fact in your hands? HotSat-3's first images suggest an answer is forming for thermal data — daily revisits, night-time collection, and resolution fine enough to read individual machines. The satellite itself is only the third of a planned nine or more. But the market signal is already visible: thermal intelligence has paying customers, a backlog, and a funding round being pulled forward. The heat map has become a balance-sheet item.",
          "items": []
        },
        {
          "n": "08",
          "heading": "The timing",
          "kind": "p",
          "text": "It is also worth noting the timing. HotSat-3's debut arrives in the same weeks that radar operators are racing to add capacity and to process imagery in orbit. The two trends point the same way: buyers no longer want a single sensor, or a single picture. They want a fused, near-real-time account of what is happening at the sites that matter — a port, a pipeline, a plant — assembled from optical, radar and thermal data together. Asia, the world's largest LNG-importing region, has a direct stake in that account: when a liquefaction train at Ras Laffan stops, the effect runs through shipping schedules, spot prices and insurance long before any official statement. A thermal satellite does not change that chain. It shortens the time between the event and the knowledge of it, and in commodity markets that interval is where the money is made and lost.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": ["Via Satellite, \"SatVu Releases First Images From Third Satellite of Ras Laffan in Qatar\", 7 December 2026. https://www.satellitetoday.com/earth-observation/2026/12/07/satvu-releases-first-images-from-third-satellite-of-ras-laffan-in-qatar/", "SatNews, \"SatVu Releases HotSat-3 First Light Images as Thermal Demand Rises\", 7 December 2026. https://satnews.com/2026/12/07/satvu-releases-hotsat-3-first-light-images-as-thermal-demand-rises/", "TerraWatch Space, \"Earth Observation Essentials: December 7, 2026\". https://newsletter.terrawatchspace.com/earth-observation-essentials-december-7-2026/"]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/vantor-space-sentry-satellites-watch-satellites": {
      "zh-hk": {
        "category": "觀點",
        "title": "衛星看衛星：Vantor Space Sentry 與太空域感知的新生意",
        "intro": "2026年12月8日，Vantor 推出一款鏡頭朝向不太尋常方向的產品：向上。Space Sentry 是一套 AI 軟件，監看的對象不是地球，而是衛星本身——它把「非地球影像」（non-Earth imagery，即一顆衛星拍攝另一顆在軌物體的影像）與追蹤數據及其他感測器資料結合，持續監測航天器的行為，並標記任何異常。",
        "date": "2026-12-09",
        "readTime": "5 分鐘",
        "audienceLabel": "適合讀者",
        "audience": "衛星營運商、保險與融資團隊，以及關注太空域感知與在軌風險的香港及亞太讀者。",
        "boundaryLabel": "聲明",
        "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 8 日的公開報道，不構成投資、法律或技術建議。公司宣稱及性能數字以相關方公布為準，未經第三方獨立驗證，並可能變更。",
        "sections": [
          {
            "n": "01",
            "heading": "從軍事職能到商業產品",
            "kind": "p",
            "text": "這次發佈的重要性，不在軟件本身，而在它代表的轉向。太空域感知——知道軌道上的物體在哪裡、是什麼、正在做什麼——長期以來是依靠地面雷達與望遠鏡的機密軍事職能。Vantor，也就是前身為 Maxar Intelligence 的公司，現在把它當作商業產品來賣，即時可用，可部署於雲端、客戶自有基礎設施，或兩者並行。",
            "items": []
          },
          {
            "n": "02",
            "heading": "一組未曾公開的影像",
            "kind": "p",
            "text": "Vantor 為產品提供的證據，是一組此前未曾公開的影像。該公司衛星於2026年11月23日及30日拍攝到中國試驗航天器（外界通稱「空天飛機」）開啟的載荷艙內部；分析人員將新影像與2024年任務的觀測資料對比，辨識出已展開的太陽能電池陣列及艙內一個部件。軌道觀測亦顯示，2026年與2024年兩次任務中都有較小物體從該航天器分離，顯示它可能正在測試部署小型航天器、並在其附近機動的能力。",
            "items": []
          },
          {
            "n": "03",
            "heading": "SHIYAN-33 的動態序列",
            "kind": "p",
            "text": "Vantor 同時發佈了一組中國「試驗三十三號」（SHIYAN-33）衛星的動態影像序列。該衛星據報涉及10月的一次太空武器試驗。Vantor 表示，Space Sentry 能讓用戶建立航天器隨時間移動的可視化圖像，協助判斷失控或其他異常行為的跡象。",
            "items": []
          },
          {
            "n": "04",
            "heading": "異常直接的措辭",
            "kind": "p",
            "text": "發佈會的措辭，對一則商業公告而言異常直接。Vantor 美國政府業務執行副總裁兼總經理 Will Cocos 表示：「中國在太空測試了武器，一顆俄羅斯衛星曾接近一顆美國商業衛星至一公里以內。」他補充說：「一張影像能告訴你的有限，你需要了解一顆航天器隨時間的行為。」",
            "items": []
          },
          {
            "n": "05",
            "heading": "一張影像與隨時間的行為",
            "kind": "p",
            "text": "「一張影像」與「隨時間的行為」之別，正是這款產品的核心概念。Space Sentry 建基於 Vantor 的 Tensorglobe 空間智能平台，與此前兩款針對特定任務的產品——Site Sentry（陸上設施）與 Maritime Sentry（海上船隻）——採用同一套持續監測思路。軟件的公開功能包括：比對影像、量測數據與軌道資訊及既有紀錄，長期識別物體；量測衛星及其部件、追蹤指向，了解航天器的能力；將新觀測與衛星的「行為模式」（pattern of life，即正常行為基線）對比，標記有意義的變化；根據偵測到的變化規劃下一次觀測，形成持續的採集、分析、再任務循環；並生成一致的報告，直接送入客戶現有系統。",
            "items": []
          },
          {
            "n": "06",
            "heading": "行為模式",
            "kind": "p",
            "text": "「行為模式」借自情報工作，也正是它把一張照片變成產品的關鍵：一顆衛星向來把天線指向某個方向，突然轉向，變化本身就是情報。Space Sentry 利用 Vantor 不斷擴大的非地球影像檔案訓練 AI 模型，建立正常行為的基線，幫助用戶分辨有意義的變化與日常活動。該檔案在2026年5月至11月間擴大了近三倍。",
            "items": []
          },
          {
            "n": "07",
            "heading": "並非第一步",
            "kind": "p",
            "text": "這並非 Vantor 的第一步。2026年4月，公司在美國國家地理空間情報局（NGA）Luno 計劃下贏得一份230萬美元合約——該框架下的第三份訂單、首份聚焦非地球影像的任務訂單，為低地球軌道優先目標提供自動化洞察與異常警報。美國太空軍亦已簽約，利用其現有衛星觀測地面感測器無法覆蓋區域內的高關注目標。Vantor 表示，其衛星能在數百公里外以優於10厘米的解析度拍攝航天器影像，並可利用慣性系統、無需耗費燃料即可從對地成像切換至在軌成像。",
            "items": []
          },
          {
            "n": "08",
            "heading": "商業邏輯",
            "kind": "p",
            "text": "商業邏輯很直接。在軌衛星約有16,000顆，數量還在快速增加，每一顆都是可能受損、受干擾或被接近的資產。營運商、保險公司與投資者都會問同一個問題：我衛星附近有沒有什麼東西行為異常？直到最近，唯一誠實的答案來自不對外出售數據的政府系統。Space Sentry 正是嘗試以產品、而非簡報的形式回答這個問題。",
            "items": []
          },
          {
            "n": "09",
            "heading": "對香港與亞太的意義",
            "kind": "p",
            "text": "對香港與亞太地區的讀者而言，相關性是實務性的。區內的衛星營運商、保險公司與融資方，所承保與融資的資產飛越的正是同樣擁擠的軌道。一次近距離接近、一次非預期機動，或一顆行為突然失常的衛星，都是一宗風險事件——需要證據，而且要快，要以核保人員或營運團隊能夠據以行動的形式呈現。能把一連串影像轉化為行為基線、再把偏離轉化為警報的工具，縮短的正是在軌事件與地面決策之間的距離。",
            "items": []
          },
          {
            "n": "10",
            "heading": "公告的限度",
            "kind": "p",
            "text": "公告能證明的東西也有限度，值得坦白說明。影像由公司自行發佈，分析亦出自該公司，空天飛機相關發現目前缺乏獨立核實。產品的性能宣稱——分辨威脅與日常活動的可靠程度、警報送達的速度——尚未經過公開檢驗。Space Sentry 是一次軟件發佈，而非新感測器，它的價值將取決於警報是否夠準、夠早。",
            "items": []
          },
          {
            "n": "11",
            "heading": "方向明確",
            "kind": "p",
            "text": "但方向是明確的，也符合本專欄全年追蹤的模式：地球觀測正從「賣照片」轉向「賣答案」。雷達星座承諾在軌處理船舶偵測；熱紅外衛星報告工廠是否在運轉；如今一家影像公司開始出售衛星本身的行為。市場不再只問衛星能看到什麼，也開始問衛星在做什麼——並且願意為答案付費。",
            "items": []
          },
          {
            "n": "12",
            "heading": "來源",
            "kind": "list",
            "text": "",
            "items": [
              "Vantor, \"Vantor Launches Space Sentry to Automate Space Object Monitoring and Identify Potential Threats\", Business Wire, 2026年12月8日。https://www.businesswire.com/news/home/20261207346291/en/Vantor-Launches-Space-Sentry-to-Automate-Space-Object-Monitoring-and-Identify-Potential-Threats",
              "SpaceNews（經 Space4Peace 轉載）, \"Vantor wins intelligence agency contract to monitor space objects\", 2026年4月1日。https://space4peace.org/vantor-wins-intelligence-agency-contract-to-monitor-space-objects/",
              "OnGeo Intelligence, \"Vantor: Revolutionizing Satellite Earth Observation\"（Maxar Intelligence 於2025年10月更名）。https://ongeo-intelligence.com/blog/from-maxar-to-vantor-a-new-era-in-satellite-earth-observation-and-geospatial-intelligence"
            ]
          }
        ],
        "questionsTitle": "",
        "questions": []
      },
      "en": {
        "category": "Perspective",
        "title": "Space Sentry: When Satellites Watch Satellites",
        "intro": "On 8 December 2026, Vantor launched a product that points its cameras in an unfamiliar direction: up. Space Sentry is AI-powered software that watches satellites rather than the Earth — combining non-Earth imagery, the pictures one satellite takes of another object in orbit, with tracking data and other sensor feeds, to monitor how spacecraft behave over time and flag anything unusual.",
        "date": "2026-12-09",
        "readTime": "5 min read",
        "audienceLabel": "Audience",
        "audience": "Satellite operators, insurance and financing teams, and Hong Kong and Asia-Pacific readers following space domain awareness and in-orbit risk.",
        "boundaryLabel": "Disclaimer",
        "boundary": "This article is for general information only. It summarises public reporting as of 8 December 2026 and does not constitute investment, legal or technical advice. Company claims and performance figures are as announced by the parties involved, have not been independently verified by a third party, and may change.",
        "sections": [
          {
            "n": "01",
            "heading": "From classified function to commercial product",
            "kind": "p",
            "text": "The announcement matters less for the software itself than for what it signals. Space domain awareness — knowing where objects are in orbit, what they are, and what they are doing — has long been a classified military function, built on ground radar and telescopes. Vantor, the company formerly known as Maxar Intelligence, is now selling it as a commercial product, available immediately, running in the cloud, on a customer's own infrastructure, or both.",
            "items": []
          },
          {
            "n": "02",
            "heading": "A set of unpublished images",
            "kind": "p",
            "text": "The company's evidence for the product is a set of images it had not previously published. Vantor satellites photographed China's test spacecraft, commonly referred to as a spaceplane, on 23 and 30 November 2026, capturing views inside its open payload bay. Using Space Sentry's automated tools, analysts compared the new images with observations from the spacecraft's 2024 mission and identified a deployed solar array and a component inside the open payload bay. Orbital observations also indicated that a smaller object separated from the spaceplane during both the 2026 and the 2024 missions. The findings, Vantor said, suggest the spaceplane may be testing its ability to deploy smaller spacecraft and manoeuvre near them, potentially for inspection or monitoring in orbit.",
            "items": []
          },
          {
            "n": "03",
            "heading": "The SHIYAN-33 sequence",
            "kind": "p",
            "text": "Vantor also released a sequence of images showing China's SHIYAN-33 satellite in motion. The satellite was reportedly involved in a weapons test in October. Space Sentry, the company said, lets users build visualisations of a spacecraft's movement over time, helping them spot signs of a loss of control or other unusual behaviour.",
            "items": []
          },
          {
            "n": "04",
            "heading": "Unusually direct language",
            "kind": "p",
            "text": "The language around the launch was unusually direct for a commercial announcement. Will Cocos, executive vice president and general manager of Vantor's US government business, said: \"China tested a weapon in space, and a Russian satellite came within a kilometer of a U.S. commercial satellite.\" One image, he added, \"only tells you so much. You need to understand how a spacecraft is behaving over time.\"",
            "items": []
          },
          {
            "n": "05",
            "heading": "One image versus behaviour over time",
            "kind": "p",
            "text": "That distinction — a single image versus behaviour over time — is the product's core idea. Space Sentry is built on Vantor's Tensorglobe spatial intelligence platform, and it joins two earlier mission-specific products, Site Sentry and Maritime Sentry, which apply the same persistent-monitoring approach to facilities on land and vessels at sea. The software's stated functions are to identify objects over time by comparing imagery, measurements and orbital information with existing records; to understand spacecraft capabilities by measuring satellites and their components and tracking where they point; to flag meaningful changes by comparing new observations against a satellite's \"pattern of life\", its normal behaviour; to plan follow-up collections from the changes detected; and to generate consistent reports that feed directly into existing systems.",
            "items": []
          },
          {
            "n": "06",
            "heading": "Pattern of life",
            "kind": "p",
            "text": "The \"pattern of life\" concept is borrowed from intelligence work, and it is what turns a picture into a product. A satellite that has always pointed its antenna one way and suddenly points another has changed its behaviour, and the change itself is the information. Space Sentry draws on Vantor's growing archive of non-Earth imagery to train and refine its AI models and to establish baselines of normal spacecraft behaviour — a history that helps users distinguish meaningful changes from routine activity. Vantor says it expanded that archive by nearly 300 percent between May and November 2026.",
            "items": []
          },
          {
            "n": "07",
            "heading": "Not the first step",
            "kind": "p",
            "text": "This is not Vantor's first step into the field. In April 2026, the company won a $2.3 million contract from the US National Geospatial-Intelligence Agency under the Luno programme — its third award under that framework, and the first task order focused on non-Earth imaging — to provide automated insights on priority objects in low Earth orbit, including alerts when anomalies are present. The US Space Force has also contracted Vantor for in-space monitoring, using its existing satellites to observe high-interest objects in areas ground-based sensors cannot reach. Vantor has said its satellites can capture imagery of spacecraft at better than 10-centimetre resolution from hundreds of kilometres away, and that they can shift from Earth imaging to in-space imaging using inertial systems rather than burning fuel to reposition.",
            "items": []
          },
          {
            "n": "08",
            "heading": "The commercial logic",
            "kind": "p",
            "text": "The commercial logic is straightforward. There are roughly 16,000 operational satellites in orbit, and the number is rising fast. Every one of them is an asset that can be damaged, interfered with, or approached by another object — and every operator, insurer and investor with exposure to those assets has the same question: is anything near my satellite behaving strangely? Until recently, the only honest answer came from government systems that do not sell their data. Space Sentry is an attempt to answer it commercially, with a product rather than a briefing.",
            "items": []
          },
          {
            "n": "09",
            "heading": "What it means for Hong Kong and Asia-Pacific",
            "kind": "p",
            "text": "For Hong Kong and Asia-Pacific readers, the relevance is practical rather than geopolitical. The region's satellite operators, insurers and financiers insure and finance assets that fly through the same crowded orbits. A close approach, an unexpected manoeuvre, or a satellite that stops behaving normally is a risk event — and risk events need evidence, quickly, in a form an underwriter or an operations team can act on. A tool that converts a sequence of images into a behavioural baseline, and a deviation from that baseline into an alert, is a tool that shortens the distance between an event in orbit and a decision on the ground.",
            "items": []
          },
          {
            "n": "10",
            "heading": "The limits of the announcement",
            "kind": "p",
            "text": "There are limits to what the announcement proves, and they are worth stating plainly. The images are company-released, the analysis is the company's own, and independent verification of the spaceplane findings is not available in the public record. The product's performance claims — how reliably it distinguishes a threat from routine activity, how fast an alert reaches a customer — are untested in public. Space Sentry is a software launch, not a new sensor, and its value will be decided by whether its alerts are right often enough, and early enough, to matter.",
            "items": []
          },
          {
            "n": "11",
            "heading": "The direction of travel",
            "kind": "p",
            "text": "But the direction of travel is clear, and it fits the pattern this column has tracked all year: Earth observation is becoming less about selling pictures and more about selling answers. Radar constellations now promise vessel detection processed in orbit. Thermal satellites now report whether a plant is running. And now an imagery company is selling the behaviour of the satellites themselves. The market is no longer only asking what a satellite can see. It is asking what a satellite is doing — and paying for the answer.",
            "items": []
          },
          {
            "n": "12",
            "heading": "Sources",
            "kind": "list",
            "text": "",
            "items": [
              "Vantor, \"Vantor Launches Space Sentry to Automate Space Object Monitoring and Identify Potential Threats\", Business Wire, 8 December 2026. https://www.businesswire.com/news/home/20261207346291/en/Vantor-Launches-Space-Sentry-to-Automate-Space-Object-Monitoring-and-Identify-Potential-Threats",
              "SpaceNews (via Space4Peace), \"Vantor wins intelligence agency contract to monitor space objects\", 1 April 2026. https://space4peace.org/vantor-wins-intelligence-agency-contract-to-monitor-space-objects/",
              "OnGeo Intelligence, \"Vantor: Revolutionizing Satellite Earth Observation\" (Maxar Intelligence rebrand, October 2025). https://ongeo-intelligence.com/blog/from-maxar-to-vantor-a-new-era-in-satellite-earth-observation-and-geospatial-intelligence"
            ]
          }
        ],
        "questionsTitle": "",
        "questions": []
      }
  },
  "resources/equatys-shared-satellite-direct-to-device": {
      "zh-hk": {
        "category": "觀點",
        "title": "Equatys共享衛星網——手機直連太空",
        "intro": "2026 年 12 月 9 日，在都柏林，衛星行業做了一件談論多年、卻很少真正落地的事：兩家公司決定不再各自建網，而是合建一張大家共用的網。阿布扎比 AI 太空科技公司 Space42（阿布扎比證券交易所上市）與美國衛星通訊集團 Viasat（納斯達克上市）宣佈成立 Equatys，定位為全球首家面向直連手機（D2D）與先進移動衛星服務的共享天基與地面基建平台。",
        "date": "2026-12-10",
        "readTime": "5 分鐘",
        "audienceLabel": "適合讀者",
        "audience": "流動運營商、保險與融資團隊，以及關注直連手機與衛星連接商業模式的香港及亞太讀者。",
        "boundaryLabel": "聲明",
        "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 9 日的公開報道，不構成投資、法律或技術建議。公司宣稱及性能數字以相關方公布為準，未經第三方獨立驗證，並可能變更。",
        "sections": [
          {
            "n": "01",
            "heading": "不是概念，是預算與採購",
            "kind": "p",
            "text": "這不是概念發布。Equatys 在同日召開的首次董事會上通過首份預算，並授權採購首批 160 顆衛星。Viasat 獲任命為主承包商，合約金額最高 26 億美元，負責設計、製造並交付這 160 顆衛星及相關地面段。雙方各已注資 2 億美元，各自承諾出資總額為 4 億美元。公司預計於 2029 年底前提供商用服務。",
            "items": []
          },
          {
            "n": "02",
            "heading": "模式借自地面",
            "kind": "p",
            "text": "這個模式借自地面，而非軌道。在地面，鐵塔公司擁有鐵塔，讓多家流動網絡商共用——因為鐵塔成本由競爭對手分攤，比各自建塔便宜。Equatys 把同一邏輯搬上太空：它提供中立、共享的衛星與地面基層，而使用它的運營商保留各自的頻譜許可、客戶與商業關係。該網絡設計上支援超過 100 MHz 的全球協調移動衛星服務頻譜，創始方稱其商業協議已覆蓋全球 400 多家流動網絡運營商。",
            "items": []
          },
          {
            "n": "03",
            "heading": "首批只是第一步",
            "kind": "p",
            "text": "首批 160 顆衛星只是第一步。整體架構設計可擴展至 2,800 顆衛星，分佈於 60 個軌道面、三個高度層，首期衛星運行於 1,024 公里高度。服務目標是讓普通智能手機直接使用語音、短信與數據，採用 3GPP 非地面網絡標準 Release 18，無需專用終端。這一點最關鍵：用戶不用買衛星電話，現有的手機在地面網絡覆蓋不到的地方，就能連上衛星。",
            "items": []
          },
          {
            "n": "04",
            "heading": "重點在商業模式",
            "kind": "p",
            "text": "對香港與亞太地區的讀者而言，重點不在衛星數量，而在商業模式。直連手機至今是一連串獨家配對：一個衛星運營商綁定一個流動運營商、一個市場、一份協議。這種模式擴展慢、複製成本高，因為每段合作都要重建同一套基建。共享平台改變了這筆賬。如果它跑通了，東南亞的流動運營商、南中國海的航運公司、覆蓋偏遠地區資產的保險公司，不再需要各自談一張衛星協議——只需要與一張現成的網絡簽商業協議。",
            "items": []
          },
          {
            "n": "05",
            "heading": "時機的戰略信號",
            "kind": "p",
            "text": "時機本身也是一個戰略信號。雙方於 2026 年 9 月簽署具約束力的合資協議，10 月又與加拿大主權移動衛星服務運營商 Terrestar Solutions 簽署諒解備忘錄，為 Equatys 與 Terrestar 計劃中的 CaStar 星座建立互通框架。互通——不同星座協同工作，而非爭奪同一頻譜與客戶——是產品與生態的區別。Equatys 的定位是生態的基建，而非又一張專有網絡。",
            "items": []
          },
          {
            "n": "06",
            "heading": "野心也是風險",
            "kind": "p",
            "text": "但野心本身也是主要風險，值得直言。至今沒有一顆衛星發射。160 顆衛星要製造、發射、調試，地面段要整合，2029 年商用只是一個目標日期，而衛星星座的歷史上，目標延期數年並不罕見。26 億美元合約是上限，不是已花出去的錢；2,800 顆衛星的架構是設計方案，不是承諾。共享模式只有在足夠多的運營商加入時才成立——只有一個客戶的平台，不過是一張多了層治理的專網。",
            "items": []
          },
          {
            "n": "07",
            "heading": "競爭進展很快",
            "kind": "p",
            "text": "競爭真實存在，而且進展很快。其他直連手機項目已經在軌或接近在軌，最大的衛星運營商 SpaceX 剛獲得美國監管批准建設規模大得多的星座。Equatys 賭的是：中立比規模更重要——運營商會更願意用一張不必擁有、可互通的共享網絡，而不是一張不受自己控制的主導網絡。這是一個合理的賭注，但仍然是賭注。",
            "items": []
          },
          {
            "n": "08",
            "heading": "方向可以確定",
            "kind": "p",
            "text": "可以確定的是方向。連接正在變成一門太空生意，而不只是電訊生意。對本區的銀行、保險、物流與流動運營商來說，問題不再是衛星連接會不會抵達普通手機，而是它跑在哪張網上、以什麼商業條件、多快到來。一家已注資 4 億美元、簽下 26 億美元建造合約的共享基建公司，是對這個問題的一份認真回答——也值得持續觀察，因為它與首批運營商簽下的條件，將決定未來十年塔外移動連接的價格。",
            "items": []
          },
          {
            "n": "09",
            "heading": "資料來源",
            "kind": "list",
            "text": "",
            "items": [
              "Space42，〈Space42 and Viasat Incorporate Equatys, the first shared space and ground infrastructure company for global Direct-to-Device and advanced MSS connectivity〉，新聞稿，2026 年 12 月 9 日。https://space42.ai/en/press-release/2026/space42-and-viasat-incorporate-equatys/",
              "Via Satellite，〈Viasat and Space42 Formally Establish Equatys; Name Viasat Prime Contractor〉，2026 年 12 月 9 日。https://www.satellitetoday.com/connectivity/2026/12/09/viasat-and-space42-formally-establish-equatys-name-viasat-prime-contractor/",
              "SatNews，〈Viasat and Space42 Fund Equatys with $400 Million and Award Viasat Up to $2.6 Billion Satellite Contract〉，2026 年 12 月 9 日。https://satnews.com/2026/12/09/viasat-and-space42-fund-equatys-with-400-million-and-award-viasat-up-to-2-6-billion-satellite-contract/",
              "Channel News Asia，〈Space42 and Viasat Incorporate Equatys〉，2026 年 12 月 9 日。https://www.channelnewsasia.com/media-release/space42-and-viasat-incorporate-equatys-6645811"
            ]
          }
        ],
        "questionsTitle": "",
        "questions": []
      },
      "en": {
        "category": "Perspective",
        "title": "Equatys: One Satellite Network, Every Phone",
        "intro": "On 9 December 2026, in Dublin, two companies did something the satellite industry has talked about for years and rarely done: they stopped building a network for themselves and started building one to share. Space42, the Abu Dhabi-based AI-powered SpaceTech company listed on the ADX, and Viasat, the US satellite communications group listed on Nasdaq, announced the incorporation of Equatys — described as the first shared space and ground infrastructure platform for global direct-to-device (D2D) and advanced mobile satellite services.",
        "date": "2026-12-10",
        "readTime": "5 min read",
        "audienceLabel": "Audience",
        "audience": "Mobile operators, insurance and financing teams, and Hong Kong and Asia-Pacific readers following direct-to-device connectivity and its business model.",
        "boundaryLabel": "Disclaimer",
        "boundary": "This article is for general information only. It summarises public reporting as of 9 December 2026 and does not constitute investment, legal or technical advice. Company claims and performance figures are as announced by the parties involved, have not been independently verified by a third party, and may change.",
        "sections": [
          {
            "n": "01",
            "heading": "Not a concept: budget and procurement",
            "kind": "p",
            "text": "The announcement is not a concept. At its inaugural board meeting the same day, Equatys approved its first budget and authorised procurement of its initial constellation: 160 satellites. Viasat was named prime technology contractor under a contract worth up to USD 2.6 billion, to design, build and deliver those satellites and the associated ground segment. Each partner has put in USD 200 million of equity so far, out of USD 400 million committed by each. The company expects to enable commercial service by the end of 2029.",
            "items": []
          },
          {
            "n": "02",
            "heading": "Borrowed from the ground",
            "kind": "p",
            "text": "The idea is borrowed from the ground, not from orbit. On Earth, tower companies own the masts and let several mobile operators share them; the model works because it spreads the cost of steel and concrete across competitors who would otherwise each build their own. Equatys applies the same logic to space. It will provide a neutral, shared layer of satellites and ground infrastructure, while the operators that use it keep their own spectrum licensing rights, their customers and their commercial relationships. The network is designed to support more than 100 MHz of globally coordinated mobile satellite service spectrum, and the founders say their commercial agreements already cover more than 400 mobile network operators worldwide.",
            "items": []
          },
          {
            "n": "03",
            "heading": "Only the opening phase",
            "kind": "p",
            "text": "The first 160 satellites are only the opening phase. The architecture is designed to scale to 2,800 satellites across 60 orbital planes and three altitude layers, with the first phase operating at 1,024 kilometres. The service is intended to reach ordinary smartphones — voice, text and data — using 3GPP non-terrestrial network standards, Release 18, with no special terminal hardware required. That is the point that matters most: the customer does not buy a satellite phone. The phone they already own connects to a satellite when the terrestrial network cannot reach it.",
            "items": []
          },
          {
            "n": "04",
            "heading": "The business model, not the satellite count",
            "kind": "p",
            "text": "For readers in Hong Kong and the Asia-Pacific, the relevance is not the satellite count. It is the business model. D2D has so far been a series of exclusive pairings: one satellite operator tied to one mobile operator, in one market, under one deal. That model is slow to scale and expensive to replicate, because every partnership rebuilds the same infrastructure. A shared platform changes the arithmetic. If it works, a mobile operator in Southeast Asia, a shipping company in the South China Sea, or an insurer covering assets across remote terrain does not need its own satellite deal — it needs a commercial agreement with a network that is already there.",
            "items": []
          },
          {
            "n": "05",
            "heading": "A strategic signal in the timing",
            "kind": "p",
            "text": "There is also a strategic signal in the timing. The binding agreement to co-found Equatys was signed in September 2026, and in October the partners signed a memorandum of understanding with Terrestar Solutions, Canada's sovereign mobile satellite services operator, to develop an interoperability framework between Equatys and Terrestar's planned CaStar constellation. Interoperability — different constellations working together rather than competing for the same spectrum and customers — is the difference between a product and an ecosystem. Equatys is positioning itself as infrastructure for an ecosystem, not as one more proprietary network.",
            "items": []
          },
          {
            "n": "06",
            "heading": "The ambition is the main risk",
            "kind": "p",
            "text": "That ambition is also the main risk, and it should be stated plainly. Nothing has launched yet. The 160 satellites must be built, launched and commissioned; the ground segment must be integrated; the 2029 commercial service date is a target, and the history of satellite constellations is full of targets that slipped by years. The USD 2.6 billion contract is a ceiling, not a spend. The 2,800-satellite architecture is a design, not a commitment. And the shared model only works if enough operators actually join it — a platform with one customer is just a private network with extra governance.",
            "items": []
          },
          {
            "n": "07",
            "heading": "Competition is moving fast",
            "kind": "p",
            "text": "Competition is real and moving fast. Other D2D ventures are already in orbit or close to it, and the largest satellite operator of all, SpaceX, has just received US regulatory approval for a vastly larger constellation. Equatys is betting that neutrality is a better strategy than scale alone: that operators will prefer a shared, interoperable network they do not have to own over a dominant network they do not control. It is a reasonable bet, but it is a bet.",
            "items": []
          },
          {
            "n": "08",
            "heading": "The direction of travel",
            "kind": "p",
            "text": "What is certain is the direction of travel. Connectivity is becoming a space business, not only a telecom business. The question for banks, insurers, logistics operators and mobile carriers in this region is no longer whether satellite connectivity reaches ordinary phones, but whose network it runs on, on what commercial terms, and how quickly. A shared infrastructure company, funded with USD 400 million of initial equity and a USD 2.6 billion build contract, is a serious answer to that question — and a useful one to watch, because the terms on which it signs up its first operators will set the price of the next decade of mobile connectivity beyond the reach of towers.",
            "items": []
          },
          {
            "n": "09",
            "heading": "Sources",
            "kind": "list",
            "text": "",
            "items": [
              "Space42, \"Space42 and Viasat Incorporate Equatys, the first shared space and ground infrastructure company for global Direct-to-Device and advanced MSS connectivity\", press release, 9 December 2026. https://space42.ai/en/press-release/2026/space42-and-viasat-incorporate-equatys/",
              "Via Satellite, \"Viasat and Space42 Formally Establish Equatys; Name Viasat Prime Contractor\", 9 December 2026. https://www.satellitetoday.com/connectivity/2026/12/09/viasat-and-space42-formally-establish-equatys-name-viasat-prime-contractor/",
              "SatNews, \"Viasat and Space42 Fund Equatys with $400 Million and Award Viasat Up to $2.6 Billion Satellite Contract\", 9 December 2026. https://satnews.com/2026/12/09/viasat-and-space42-fund-equatys-with-400-million-and-award-viasat-up-to-2-6-billion-satellite-contract/",
              "Channel News Asia, \"Space42 and Viasat Incorporate Equatys\", 9 December 2026. https://www.channelnewsasia.com/media-release/space42-and-viasat-incorporate-equatys-6645811"
            ]
          }
        ],
        "questionsTitle": "",
        "questions": []
      }
  },
  "resources/blue-origin-10-billion-series-a": {
      "zh-hk": {
        "category": "觀點",
        "title": "藍色起源百億美元融資：太空與 AI 資本合流",
        "intro": "2026 年 12 月 7 日，藍色起源做了一件 26 年來從未做過的事：拿外部的錢。這家由 Jeff Bezos 於 2000 年創立的太空公司宣布，已完成逾 100 億美元的 A 輪融資，估值逾 1,400 億美元，認購超額。領投方為 Coatue 與 Bezos 本人——據《華爾街日報》報道，Bezos 個人出資 20 億美元，累計投入該公司的資金約達 300 億美元。",
        "date": "2026-12-11",
        "readTime": "5 分鐘",
        "audienceLabel": "適合讀者",
        "audience": "關注發射、軌道算力與太空資本的投資者、保險與衛星行業團隊，以及香港及亞太讀者。",
        "boundaryLabel": "聲明",
        "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 7 日的公開報道，不構成投資、法律或技術建議。公司宣稱及性能數字以相關方公布為準，未經第三方獨立驗證，並可能變更。",
        "sections": [
          {
            "n": "01",
            "heading": "投資人名單本身就是故事",
            "kind": "p",
            "text": "投資人名單本身就是故事的一半。除了 Accel、Fidelity、Franklin Templeton、高盛資產與財富管理、摩根大通戰略投資集團、Khosla Ventures、TJC、WCM Investment Management 等機構投資者之外，三家科技公司亦參與其中：Amazon、Nvidia 與 OpenAI。藍色起源未披露任何一方的出資金額、持股比例或投票權，也未說明 1,400 億美元估值是投前還是投後。這是一筆私人交易中議定的價格，不是市場價格——但它已是該行業目前最新的估值基準。",
            "items": []
          },
          {
            "n": "02",
            "heading": "資金的兩個去向",
            "kind": "p",
            "text": "資金有兩個明確去向。第一是提高 New Glenn 重型火箭的發射頻次，據路透社報道，目標是在本十年末達到每週數次發射。第二是製造並部署該公司正在建設的兩個衛星星座：TeraWave 數據通信網絡（路透社報道規模為 5,408 顆衛星）與 Project Sunrise 軌道數據中心網絡（路透社報道規模為 51,600 顆衛星）。藍色起源未披露資金如何在兩者之間分配。",
            "items": []
          },
          {
            "n": "03",
            "heading": "時間點值得留意",
            "kind": "p",
            "text": "值得留意的是時間點：這筆錢要讓其更頻繁飛行的火箭，目前正處於停飛狀態。New Glenn 自 2025 年以來已飛行三次，但 5 月的一次爆炸損壞了其佛羅里達發射台，路透社 11 月報道稱復飛已推遲至 2027 年 1 月。12 月 4 日，公司表示 New Glenn 的二級已在 NASA Stennis 完成首次驗收測試——這是邁向復飛的一步，而非復飛本身。換言之，這輪融資建立在一個執行承諾之上：發射台必須修好，火箭必須再次升空，然後必須反覆飛行。",
            "items": []
          },
          {
            "n": "04",
            "heading": "需求並非瓶頸",
            "kind": "p",
            "text": "需求方面，至少在紙面上並非瓶頸。12 月 3 日，Amazon 為其 Leo 寬頻星座增訂 120 次 New Glenn 發射，自 2029 年起執行。11 月 25 日，藍色起源與 EnduroSat 達成兩次專屬 New Glenn 發射協議，首次定於 2029 年。11 月 19 日，藍色起源與 Google 宣布發射服務協議，為 Google 的 Project Suncatcher 安排一次專屬 New Glenn 任務，目標為 2029 年第一季度。發射訂單再多，也要靠火箭把它們飛完——目前真正的制約是發射頻次，而非需求。",
            "items": []
          },
          {
            "n": "05",
            "heading": "為什麼是 AI 資本",
            "kind": "p",
            "text": "為什麼一家 AI 實驗室、一家晶片公司和一家衛星寬頻營運商會同時投資同一家發射公司？答案在資金的第二個去向。Project Sunrise 是一個軌道數據中心網絡——把算力放到太空，而非地面。Nvidia 在一週前剛發布 Kyber Galaxy，即與 SpaceX 合作設計的 Vera Rubin 平台太空版本，其參與合乎邏輯；OpenAI 的出現則表明，算力最大的消耗者已把軌道容量視為其供應中真實存在的一環，儘管仍遙遠。當 AI 基礎設施領域最大的三個名字同時向同一家火箭公司投錢，市場得到的訊息是：太空基礎設施與 AI 算力是一個故事，不是兩個。",
            "items": []
          },
          {
            "n": "06",
            "heading": "計劃不是產品",
            "kind": "p",
            "text": "但這並不意味著故事簡單。一個 51,600 顆衛星的軌道數據中心網絡是一項計劃，不是產品；公告中沒有給出發射日期、單星成本或算力售價。TeraWave 通信網絡面臨同樣的問題。衛星星座的歷史充滿了在製造、發射能力與資金成本面前縮水的計劃。而藍色起源進入的是一場競賽，其主要對手 SpaceX 已在 11 月底獲得美國監管批准，可部署最多一百萬顆衛星，用於其自有的軌道數據中心系統 Starmind，而且其發射頻次是藍色起源尚未證明過的。",
            "items": []
          },
          {
            "n": "07",
            "heading": "治理問題",
            "kind": "p",
            "text": "還有一個本區投資者會熟悉的治理問題。藍色起源仍為私人持有，行政總裁 Dave Limp 向 CNBC 表示，本輪融資為持有股票期權的員工提供了日後出售股份的途徑，並稱最終結果是「在未來某個時候」上市。1,400 億美元的私人估值是在單一輪次中確立的，它為整個行業提供了一個參照點——對 SpaceX、對已上市的衛星營運商、對每一家以此為基準定價自身股權的供應商都是如此。但在上市或二級市場檢驗它之前，這個數字仍未經考驗。",
            "items": []
          },
          {
            "n": "08",
            "heading": "對香港與亞太的實際影響",
            "kind": "p",
            "text": "對香港與亞太地區的讀者而言，實際影響比衛星本身更近。一筆 100 億美元的融資，一舉改變了發射、衛星製造、地面基礎設施與軌道算力的支出格局。即使藍色起源只兌現其承諾頻次的一部分，發射名額也會變得不那麼稀缺，本區的衛星營運商將多一個重型運載選擇，把地球觀測與通信能力送入軌道的成本也會面臨競爭壓力。即使兌現不了，這筆錢仍然表明，全球最大的科技公司預期未來十年的算力將建在何處——而依賴衛星數據的保險、銀行與物流營運商，會想知道這種算力是按一個可以規劃的時間表建設，還是按一個無法驗證的承諾建設。",
            "items": []
          },
          {
            "n": "09",
            "heading": "正確的解讀方式",
            "kind": "p",
            "text": "融資是真實的，估值已達成，火箭與星座仍有待交付。這才是正確的解讀方式——不是把它當作對軌道數據中心的裁決，而是當作迄今為止最大的一筆押注：押注它們值得建設。",
            "items": []
          },
          {
            "n": "10",
            "heading": "資料來源",
            "kind": "list",
            "text": "",
            "items": [
              "藍色起源新聞稿，2026 年 12 月 7 日，經路透社報道：\"Blue Origin says first outside fundraising tops $10 billion at $140 billion valuation\"。https://www.moneycontrol.com/world/blue-origin-says-first-outside-fundraising-tops-10-billion-at-140-billion-valuation-article-14098037.html",
              "Dealroom，\"Blue Origin closes $10B+ first outside round at over $140B valuation, led by Coatue and Jeff Bezos, with Amazon, Nvidia and OpenAI joining\"，2026 年 12 月 7 日。https://dealroom.co/news/137711-blue-origin-lands-10b-in-first-ever-raise-at-130b-valuation/",
              "SiliconANGLE，\"Jeff Bezos' Blue Origin raises $10B+ in first outside funding round\"，2026 年 12 月 7 日。https://siliconangle.com/2026/12/07/jeff-bezos-blue-origin-raises-10b-in-first-outside-funding-round/",
              "Akka，\"Blue Origin valuation: $10B Series A at $140B\"，2026 年 12 月 8 日。https://www.akka.app/post/blue-origin-valuation",
              "Jonathan Stroud，\"Blue Origin's $10B Series A: 5 Lessons for Space Companies\"，2026 年 12 月 7 日。https://www.jonathanstroud.me/b/blue-origin-10b-series-a-space-funding-lessons"
            ]
          }
        ],
        "questionsTitle": "",
        "questions": []
      },
      "en": {
        "category": "Perspective",
        "title": "Blue Origin's $10 Billion Raise: Space Meets AI Capital",
        "intro": "On 7 December 2026, Blue Origin did something it had not done in 26 years: it took outside money. The space company founded by Jeff Bezos in 2000 announced that it had closed an oversubscribed Series A of more than USD 10 billion, valuing the company at more than USD 140 billion. The round was led by Coatue and by Bezos himself, who put in USD 2 billion of his own money, bringing his total investment in the company to about USD 30 billion, according to The Wall Street Journal.",
        "date": "2026-12-11",
        "readTime": "5 min read",
        "audienceLabel": "Audience",
        "audience": "Investors, insurers and satellite-industry teams in Hong Kong and Asia-Pacific following launch, orbital computing and space capital.",
        "boundaryLabel": "Disclaimer",
        "boundary": "This article is for general information only. It summarises public reporting as of 7 December 2026 and does not constitute investment, legal or technical advice. Company claims and performance figures are as announced by the parties involved, have not been independently verified by a third party, and may change.",
        "sections": [
          {
            "n": "01",
            "heading": "The investor list is the story",
            "kind": "p",
            "text": "The investor list is the story as much as the size. Alongside the institutional names — Accel, Fidelity, Franklin Templeton, Goldman Sachs Asset and Wealth Management, JPMorganChase Strategic Investment Group, Khosla Ventures, TJC and WCM Investment Management — three technology companies took part: Amazon, Nvidia and OpenAI. Blue Origin disclosed no individual amounts, stakes or voting rights, and it did not say whether the USD 140 billion valuation is measured before or after the new money came in. It is a price agreed in one private deal, not a market price — but it is now the freshest benchmark in the sector.",
            "items": []
          },
          {
            "n": "02",
            "heading": "Two destinations for the money",
            "kind": "p",
            "text": "The money has two stated destinations. The first is launch cadence: flying the New Glenn heavy rocket far more often. Reuters reported the goal is several flights a week by the end of the decade. The second is manufacturing and deploying two satellite constellations the company is building: TeraWave, a data communications network Reuters put at 5,408 satellites, and Project Sunrise, an orbital data centre network Reuters put at 51,600 satellites. Blue Origin did not break down how the funding splits between the two.",
            "items": []
          },
          {
            "n": "03",
            "heading": "The timing matters",
            "kind": "p",
            "text": "The timing is worth noting because the rocket the money is meant to fly more often is currently grounded. New Glenn has flown three missions since 2025, but an explosion in May damaged its Florida launch pad, and Reuters reported in November that the return to flight had slipped to January 2027. On 4 December the company said New Glenn's second stage had completed its first acceptance test at NASA Stennis — a step toward return to flight, not the return itself. The funding round therefore rests on an execution promise: the pad must be repaired, the rocket must fly again, and then it must fly repeatedly.",
            "items": []
          },
          {
            "n": "04",
            "heading": "Demand is not the constraint",
            "kind": "p",
            "text": "Demand, at least on paper, is not the constraint. On 3 December Amazon ordered 120 more New Glenn launches, beginning in 2029, for its Leo broadband constellation. On 25 November Blue Origin and EnduroSat agreed two dedicated New Glenn launches, the first scheduled for 2029. On 19 November Blue Origin and Google announced a launch-services agreement for one dedicated New Glenn mission for Google's Project Suncatcher, targeted for the first quarter of 2029. A launch manifest is only as good as the rocket that flies it, but the order book is now large enough that cadence, not demand, is the binding limit.",
            "items": []
          },
          {
            "n": "05",
            "heading": "Why AI capital is buying launch",
            "kind": "p",
            "text": "Why would an AI lab, a chip maker and a satellite broadband operator all invest in the same launch company? The answer is in the second destination of the money. Project Sunrise is an orbital data centre network — computing in space rather than on the ground. Nvidia, which a week earlier unveiled Kyber Galaxy, a space-qualified version of its Vera Rubin computing platform designed with SpaceX, is an obvious strategic fit. OpenAI's presence signals that the largest consumers of computing now see orbital capacity as a real, if distant, part of their supply. When the three biggest names in AI infrastructure put money into the same rocket company, the market is being told that space infrastructure and AI computing are one story, not two.",
            "items": []
          },
          {
            "n": "06",
            "heading": "A plan, not a product",
            "kind": "p",
            "text": "That does not make the story simple. A 51,600-satellite orbital data centre network is a plan, not a product; nothing in the announcement gives a launch date, a cost per satellite, or a price for the computing it would sell. The TeraWave communications network faces the same questions. The history of satellite constellations is full of plans that shrank on contact with manufacturing, launch capacity and capital costs. And Blue Origin is entering a race in which its main rival, SpaceX, received US regulatory approval in late November for a constellation of up to one million satellites for its own orbital data centre system, Starmind, and already flies at a cadence Blue Origin has yet to demonstrate.",
            "items": []
          },
          {
            "n": "07",
            "heading": "A valuation awaiting a test",
            "kind": "p",
            "text": "There is also a governance point that investors in this region will recognise. Blue Origin remains privately held, and chief executive Dave Limp told CNBC that the round gives employees holding stock options a path to eventually sell shares, and that the eventual outcome is to take the company public \"down the road\". A USD 140 billion private valuation, set in a single round, is a reference point for the whole sector — for SpaceX, for the listed satellite operators, and for every supplier that prices its own equity against it. It is also, until a listing or a secondary market tests it, an untested one.",
            "items": []
          },
          {
            "n": "08",
            "heading": "What it means for Hong Kong and Asia-Pacific",
            "kind": "p",
            "text": "For readers in Hong Kong and the Asia-Pacific, the practical implications are nearer than the satellites. A USD 10 billion raise changes the spending picture for launch, satellite manufacturing, ground infrastructure and orbital computing in a single stroke. If Blue Origin delivers even a fraction of the cadence it promises, launch slots become less scarce, satellite operators in this region get a second heavy-lift option, and the cost of putting Earth-observation and communications capacity in orbit comes under competitive pressure. If it does not, the money still signals where the world's largest technology companies expect the next decade of computing capacity to be built — and the insurers, banks and logistics operators that depend on satellite data will want to know whether that capacity is being built on a schedule they can plan around, or on a promise they cannot.",
            "items": []
          },
          {
            "n": "09",
            "heading": "The right way to read it",
            "kind": "p",
            "text": "The raise is real; the valuation is agreed; the rockets and the constellations are still to be delivered. That is the right way to read it — not as a verdict on orbital data centres, but as the largest single bet yet that they are worth building.",
            "items": []
          },
          {
            "n": "10",
            "heading": "Sources",
            "kind": "list",
            "text": "",
            "items": [
              "Blue Origin, press release, 7 December 2026, via Reuters: \"Blue Origin says first outside fundraising tops $10 billion at $140 billion valuation\". https://www.moneycontrol.com/world/blue-origin-says-first-outside-fundraising-tops-10-billion-at-140-billion-valuation-article-14098037.html",
              "Dealroom, \"Blue Origin closes $10B+ first outside round at over $140B valuation, led by Coatue and Jeff Bezos, with Amazon, Nvidia and OpenAI joining\", 7 December 2026. https://dealroom.co/news/137711-blue-origin-lands-10b-in-first-ever-raise-at-130b-valuation/",
              "SiliconANGLE, \"Jeff Bezos' Blue Origin raises $10B+ in first outside funding round\", 7 December 2026. https://siliconangle.com/2026/12/07/jeff-bezos-blue-origin-raises-10b-in-first-outside-funding-round/",
              "Akka, \"Blue Origin valuation: $10B Series A at $140B\", 8 December 2026. https://www.akka.app/post/blue-origin-valuation",
              "Jonathan Stroud, \"Blue Origin's $10B Series A: 5 Lessons for Space Companies\", 7 December 2026. https://www.jonathanstroud.me/b/blue-origin-10b-series-a-space-funding-lessons"
            ]
          }
        ],
        "questionsTitle": "",
        "questions": []
      }
  },

    "resources/amazon-leo-connectivity-earth-observation": {
      "zh-hk": {
        "category": "觀點",
        "title": "對地觀測的另一半，是連接",
        "intro": "亞馬遜的下一次衛星發射，將搭乘競爭對手的火箭。亞馬遜在2026年12月31日的任務更新中表示，Leo Falcon 5（LF-05）任務定於1月7日星期四執行，發射窗口於美國東部時間下午6時59分在佛羅里達州卡納維拉爾角太空軍站40號發射台開啟——即香港時間1月8日上午7時59分。一枚SpaceX獵鷹9號火箭將把24顆Amazon Leo衛星送入低地球軌道。這是亞馬遜13次獵鷹9號任務中的第5次，也是其第18次Leo部署任務。",
        "date": "2027-01-02",
        "readTime": "5 分鐘",
        "audienceLabel": "適合讀者",
        "audience": "評估衛星數據、連接與監測服務採購的海事、能源、物流、基建、保險及救災團隊，以及香港及亞太讀者。",
        "boundaryLabel": "聲明",
        "boundary": "本文僅供一般資訊參考，總結截至2027年1月2日的公開公布，不構成投資、法律或技術建議。亞馬遜未公布服務推出日期、價格或覆蓋國家，本文亦不作假設。",
        "questionsTitle": "",
        "questions": [],
        "sections": [
          {
            "n": "01",
            "heading": "部署之後，才是調試",
            "kind": "p",
            "text": "衛星將在約450公里高度部署，其後由亞馬遜位於華盛頓州雷德蒙德的團隊接管控制，進行健康檢查，再將衛星升至約630公里的指定運行高度，全面調試後投入服務。亞馬遜表示，自2025年4月全面部署以來，已發射逾400顆Leo衛星，使Leo成為在軌第三大星座；其發射清單包含200多次任務，正為向全球客戶推出服務做準備。值得注意的是，該更新沒有公布服務推出日期、價格，也沒有列出覆蓋國家。這些「未公布」同樣重要，下文會再談。",
            "items": []
          },
          {
            "n": "02",
            "heading": "衛星數據讀者為何要關心",
            "kind": "p",
            "text": "Leo前身為Project Kuiper，是一個通訊網絡，並非對地觀測系統，它不會拍攝地面。那麼，衛星數據網站的讀者為何要關心？因為觀測只是任何營運流程的一半。另一半，是把資訊傳送到做決定的地方、再把現場資訊傳回來——海上的船隻、離岸平台、礦場、建築工地，或是地面網絡已中斷的受災地區。如果警報傳不到營運人員手上，或現場的傳感器、鏡頭與遙測數據傳不到融合衛星數據與地面實況的雲端平台，影像與分析的價值便會迅速打折。",
            "items": []
          },
          {
            "n": "03",
            "heading": "同一條監測鏈",
            "kind": "p",
            "text": "這正是寬頻星座與遙感之間的實際聯繫。航運公司把衛星影像與船舶追蹤結合，仍需要與船隊之間可靠的連接；保險公司核實風暴損毀，仍需要外勤團隊能在覆蓋薄弱的地區上傳照片；基建資產擁有人監測偏遠資產，仍需要資產自身的數據回傳，與衛星所見互相對照。每種情況之下，連接都不是與觀測分開的一項採購，而是同一條監測鏈的一部分——任何一環薄弱，整體服務都會受影響。",
            "items": []
          },
          {
            "n": "04",
            "heading": "發射能力是一條供應鏈",
            "kind": "p",
            "text": "這次發射也說明了第二個道理：發射能力是一條供應鏈，分散來源就是風險管理。亞馬遜的發射清單涵蓋多家供應商，其近期經歷正好說明原因。2026年11月15日，一枚聯合發射聯盟（ULA）火神火箭在搭載40顆Leo衛星時出現異常，載荷全失——亞馬遜自己的更新亦如實記錄了這次損失。六星期後，該計劃的下一步，是搭乘最大競爭星座營運商的獵鷹9號。向競爭對手購買發射服務，標題看來尷尬；但在營運層面，當一款火箭暫時無法使用時，這正是維持部署進度所需要的做法。",
            "items": []
          },
          {
            "n": "05",
            "heading": "部署進展不等於服務可用",
            "kind": "p",
            "text": "不過，對香港與亞太地區讀者而言，審慎的做法是把「部署進展」與「服務可用」分開看。已發射逾400顆衛星，是製造與發射層面的成就；但這本身並不證明香港、東南亞或太平洋地區的客戶可以購買服務，也不說明價格、終端設備、當地牌照安排，或在本地天氣與地形下的表現。亞馬遜12月31日的更新沒有回答這些問題，也沒有說明初始服務何時開始，只表示正準備向全球推出服務。在亞馬遜公布覆蓋範圍、價格與條款、且各市場的本地監管安排清晰之前，Leo應被視為建設中的基建，而非本區可以採購的服務。",
            "items": []
          },
          {
            "n": "06",
            "heading": "採購時要問的問題",
            "kind": "p",
            "text": "此外，任何企業若要把寬頻星座納入營運，都應提出同樣的問題：地面站設在哪裡，流量路由與數據管轄如何處理？哪些服務水平是合約承諾、哪些只是目標，又如何量度？當同一地區有更多客戶共享容量時，表現如何維持？終端、地面站或衛星出現故障時，後備方案是甚麼？這些都是常規採購問題，但當宣傳焦點放在衛星數量時，卻很容易被跳過。",
            "items": []
          },
          {
            "n": "07",
            "heading": "重要性何在",
            "kind": "p",
            "text": "這並不減損1月7日任務的重要性。一個由同時向許多相同企業銷售雲端服務的公司所建的第二個大型低軌寬頻網絡，將改變海事、能源、物流與救災用戶的選項——包括那些把連接與對地觀測數據配合使用的用戶。軌道上的競爭，往往會改善地面的價格、覆蓋與服務條款，即使對從不更換供應商的客戶亦然。",
            "items": []
          },
          {
            "n": "08",
            "heading": "看它本來的樣子，也看它尚未成為的東西",
            "kind": "p",
            "text": "因此，看LF-05，要看它本來的樣子：再多24顆衛星、競爭網絡的第5次獵鷹9號飛行、一個已突破400顆衛星的部署計劃的下一步。然後，也要留意它尚未成為的東西：一項有日期、有價格、有牌照安排、亞太營運商可以寫進預算的服務。在衛星服務領域，兩者之間的距離，正是大多數採購錯誤發生的地方。",
            "items": []
          },
          {
            "n": "09",
            "heading": "資料來源",
            "kind": "list",
            "text": "",
            "items": [
              "資料來源：亞馬遜《Amazon Leo mission updates: Next Leo mission set for January 7》（2026年12月31日更新），https://www.aboutamazon.com/news/innovation-at-amazon/project-kuiper-satellite-rocket-launch-progress-updates ；亞馬遜「Amazon Leo」計劃頁，https://www.aboutamazon.com/what-we-do/devices-services/amazon-leo 。衛星數量與星座排名為亞馬遜公布數字；12月31日更新未公布服務推出日期、價格或覆蓋國家，本文亦不作假設。KANTAO為四象科技（SkySight）授權合作方，負責民用及商業遙感數據與空間信息服務的海外市場推廣。"
            ]
          }
        ]
      },
      "en": {
        "category": "Perspective",
        "title": "The Other Half of Earth Observation Is a Connection",
        "intro": "Amazon's next satellite launch will ride on its competitor's rocket. In a mission update dated 31 December 2026, Amazon said Leo Falcon 5 (LF-05) is targeting Thursday, 7 January, with a launch window opening at 6:59 p.m. Eastern Time from Space Launch Complex 40 at Cape Canaveral Space Force Station in Florida — 7:59 a.m. on 8 January in Hong Kong. A SpaceX Falcon 9 will carry 24 Amazon Leo satellites to low Earth orbit. It is Amazon's fifth of 13 Falcon 9 missions, and its 18th Leo deployment mission overall.",
        "date": "2027-01-02",
        "readTime": "5 min read",
        "audienceLabel": "Who this is for",
        "audience": "Maritime, energy, logistics, infrastructure, insurance and disaster-response teams assessing satellite data, connectivity and monitoring services, and readers in Hong Kong and Asia-Pacific.",
        "boundaryLabel": "Note",
        "boundary": "This article is for general information only, summarising public announcements as of 2 January 2027. It is not investment, legal or technical advice. Amazon has not stated a service launch date, prices or country coverage, and none are assumed here.",
        "questionsTitle": "",
        "questions": [],
        "sections": [
          {
            "n": "01",
            "heading": "Deployment, then commissioning",
            "kind": "p",
            "text": "The satellites will deploy at roughly 450 kilometres, after which Amazon's team in Redmond, Washington, will take control, run health checks, and raise them to their assigned operational altitude of about 630 kilometres before commissioning them for service. Amazon says it has launched more than 400 Leo satellites since full-scale deployment began in April 2025, making Leo the third-largest constellation in orbit, with a launch manifest of more than 200 missions as it prepares to roll out service to customers around the world. Notably, the update gives no service launch date, no prices and no list of countries. Those omissions matter, and we return to them below.",
            "items": []
          },
          {
            "n": "02",
            "heading": "Why a data site should care",
            "kind": "p",
            "text": "Leo, formerly Project Kuiper, is a communications network, not an Earth-observation system. It does not image the ground. So why should readers of a satellite-data site care? Because observation is only half of any operational workflow. The other half is moving information to and from the places where decisions are made — a vessel at sea, an offshore platform, a mine, a construction site, a flooded district where terrestrial networks are down. Imagery and analytics lose value quickly if the alert cannot reach the operator, or if the operator's own sensors, cameras and telemetry cannot reach the cloud platform where satellite data is fused with ground truth.",
            "items": []
          },
          {
            "n": "03",
            "heading": "The monitoring chain",
            "kind": "p",
            "text": "That is the practical link between broadband constellations and remote sensing. A shipping company combining satellite imagery with vessel tracking still needs reliable links to its fleet. An insurer verifying storm damage still needs field teams able to upload photographs from areas with weak coverage. An infrastructure owner monitoring a remote asset still needs the asset's own data to flow back for comparison against what the satellite sees. In each case, connectivity is not a separate purchase from observation; it is part of the same monitoring chain, and a weak link anywhere degrades the whole service.",
            "items": []
          },
          {
            "n": "04",
            "heading": "Launch capacity is a supply chain",
            "kind": "p",
            "text": "The launch also illustrates a second lesson: launch capacity is a supply chain, and diversification is risk management. Amazon's manifest spans several providers, and its recent history shows why. On 15 November 2026, a United Launch Alliance Vulcan rocket carrying 40 Leo satellites suffered an anomaly and the payload was lost — Amazon's own update records the loss plainly. Six weeks later, the programme's next step is a Falcon 9 flight with the operator of the largest rival constellation. Buying launch services from a competitor looks awkward in a headline; in operations, it is simply what keeping a deployment schedule requires when one vehicle is unavailable.",
            "items": []
          },
          {
            "n": "05",
            "heading": "Deployment is not availability",
            "kind": "p",
            "text": "For Hong Kong and Asia-Pacific readers, however, the disciplined response is to separate deployment progress from service availability. More than 400 satellites launched is a manufacturing and launch achievement. It is not, by itself, evidence that a customer in Hong Kong, Southeast Asia or the Pacific can buy service, at what price, with what terminal, under what local licence, or with what performance in local weather and terrain. Amazon's 31 December update does not answer those questions. Neither does it state when initial service will begin, despite the company saying it is preparing to roll out service worldwide. Until Amazon publishes coverage, pricing and terms — and until local regulatory arrangements are clear in each market — Leo should be treated as infrastructure under construction, not as a procurable service in this region.",
            "items": []
          },
          {
            "n": "06",
            "heading": "Procurement questions",
            "kind": "p",
            "text": "There are also questions that apply to any broadband constellation a business might build into its operations. Where do gateway stations sit, and what happens to traffic routing and data jurisdiction? What service levels are contractual rather than aspirational, and how are they measured? How does performance hold up as more customers share capacity in the same area? What is the backup when a terminal, a gateway or a satellite fails? These are ordinary procurement questions, but they are easy to skip when the marketing focuses on satellite counts.",
            "items": []
          },
          {
            "n": "07",
            "heading": "Why it still matters",
            "kind": "p",
            "text": "None of this diminishes the significance of the 7 January mission. A second large low-Earth-orbit broadband network, built by a company that also sells cloud services to many of the same enterprises, would change the options available to maritime, energy, logistics and disaster-response users — including those who pair connectivity with Earth-observation data. Competition in orbit tends to improve pricing, coverage and service terms on the ground, even for customers who never switch provider.",
            "items": []
          },
          {
            "n": "08",
            "heading": "Watch what it is — and is not yet",
            "kind": "p",
            "text": "So watch LF-05 for what it is: 24 more satellites, a fifth Falcon 9 flight for a rival network, and another step in a deployment programme that has passed 400 satellites. Then watch for what it is not yet: a dated, priced, licensed service that an Asia-Pacific operator can put into a budget. In satellite services, the distance between those two things is where most procurement mistakes are made.",
            "items": []
          },
          {
            "n": "09",
            "heading": "Sources",
            "kind": "list",
            "text": "",
            "items": [
              "Sources: Amazon, \"Amazon Leo mission updates: Next Leo mission set for January 7\" (updated 31 December 2026), https://www.aboutamazon.com/news/innovation-at-amazon/project-kuiper-satellite-rocket-launch-progress-updates ; Amazon, \"Amazon Leo\" programme page, https://www.aboutamazon.com/what-we-do/devices-services/amazon-leo . Satellite counts and constellation ranking are Amazon's as stated; the 31 December update does not state a service launch date, prices or country coverage, and none are assumed here. KANTAO is an authorised cooperation partner of SkySight (四象科技) for overseas market development of civil and commercial remote sensing data and spatial information services."
            ]
          }
        ]
      }
    },
  "resources/omnisat-1-shared-gpu-server-in-orbit": {
    "zh-hk": {
      "category": "觀點",
      "title": "在感測器旁邊租算力",
      "intro": "大多數衛星都是為單一擁有人、單一任務而建：星上電腦只服務該任務，數據先傳回地面，分析之後才在別處進行。2026年12月29日，瑞士公司 DPhi Space 與保加利亞衛星製造商 EnduroSat 公布另一種安排：OmniSat-1，DPhi Space 首顆量產衛星，核心是一台像地面雲端算力般共享的 GPU 伺服器。發射時間不早於2027年第四季，採用 EnduroSat 的 FRAME S 平台。",
      "date": "2027-01-01",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "評估衛星數據、星上處理與監測服務採購的海事、基建、保險、環境及金融團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2027年1月1日的公開公布，不構成投資、法律或技術建議。文中性能與成本數字為公布公司的說法，衛星尚未發射，公告未披露價格或服務水平。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "誰決定衛星找甚麼",
          "kind": "p",
          "text": "分別在於：誰有權決定衛星要找甚麼。按兩家公司描述的模式，開發者把自家 AI 模型部署在星上感測器旁邊，影像、訊號及其他數據一採集便即時處理。衛星搭載的太空伺服器由多顆 GPU、CPU、FPGA 與網絡儲存組成，可讓多名客戶同時運行應用程式，各自處理衛星飛越不同地區時採集的數據。公告稱，開發者自行決定在集群上運行甚麼，並如使用雲端服務般只為用量付費。公告未披露任何價格，外界亦不應自行假設。",
          "items": []
        },
        {
          "n": "02",
          "heading": "下傳結論，而非原始影像",
          "kind": "p",
          "text": "實際賣點在於甚麼需要經下行鏈路傳回地面。原始衛星數據體積龐大，下行鏈路往往是地球觀測流程的瓶頸。若處理在軌道上完成，傳回地面的可以是結論而非原始影像：一艘被偵測到的船隻、一處被標記的變化、一份值得再看一次的地點清單。DPhi Space 表示，在軌處理可透過地球同步中繼的實時鏈路，在數分鐘內交付這些結論，成本較下傳原始數據低一個數量級。這些是一顆尚未升空的衛星的公司宣稱，應理解為有待在軌驗證的目標，而非已量度的服務水平。",
          "items": []
        },
        {
          "n": "03",
          "heading": "一個數據點，附保留條件",
          "kind": "p",
          "text": "目前只有一個具體數據點，而且附帶保留條件。同一集群可作為一個大型系統運行；在該配置下，DPhi Space 稱其團隊在 OmniSat-1 的工程模型上運行了 DeepSeek V4.1 Flash——一個參數量達數千億的開源模型——未經任何優化達每秒 14 個 token。地面上的工程模型不等於軌道上的衛星：它不面對相同的電力、散熱與輻射限制，而 token 速度亦說明不了模型分類洪水邊界或「暗船」的準確程度。不過，這次測試顯示了預期的工作負載級別：由投入運作首日起在星上運行大型開源模型，而非僅限衛星傳統搭載的小型固定演算法。",
          "items": []
        },
        {
          "n": "04",
          "heading": "並非空載升空",
          "kind": "p",
          "text": "OmniSat-1 升空時並非空載。它搭載一台每像素 1.5 米的全色相機，以及一台採集多個光譜波段的高光譜相機，軟件團隊在衛星投入運作後即可在此基礎上開發，無須自備硬件。擁有自家儀器的客戶可把載荷託管在載荷艙內，連接同一台算力伺服器；託管載荷可運行自身工作負載、把數據提供予星上其他開發者，或與成像感測器結合使用。託管載荷容量有限，軟件團隊可在2027年底發射前測試及上傳應用程式。",
          "items": []
        },
        {
          "n": "05",
          "heading": "它所測試的商業模式",
          "kind": "p",
          "text": "對香港讀者而言，值得關注的不是硬件，而是它所測試的商業模式。共享、多租戶的衛星降低了軟件團隊的入場門檻：無須建造航天器，無須營運地面段，只需部署模型並按算力用量付費。這或適合海事監測、基礎設施巡檢、環境篩查或保險流程——這些場景中，真正有價值的產出是警報，而非影像檔案。但它亦帶來單一擁有人衛星沒有的問題：租戶之間在算力、數據以至任務優先權上如何隔離？當兩名客戶同時想要同一趟過境，誰優先？原始數據、衍生結論，以及在星上學到的模型改進，歸誰所有？若星上模型把一幅影像判斷為不重要而捨棄，事後卻發現它對索償、審計或爭議至關重要，原始數據還能否取回，保留多久？",
          "items": []
        },
        {
          "n": "06",
          "heading": "規模問題",
          "kind": "p",
          "text": "規模亦是問題。OmniSat-1 是規劃中軌道算力星座的首個節點，而 FRAME S 是為量產而設的標準化 ESPA 級平台，兩家公司稱技術在軌驗證後可快速擴展。這個次序是對的：先一顆衛星，在軌證明，再建星座。在此之前，單顆航天器意味著對亞太區任何資產的重訪都有限，星上算力多強亦然。處理再快，過境不頻繁仍是不頻繁。",
          "items": []
        },
        {
          "n": "07",
          "heading": "由交付圖片到交付答案",
          "kind": "p",
          "text": "這些保留並不否定大方向。地球觀測正由交付圖片轉向交付答案，而答案愈來愈在盡可能接近感測器的位置計算。OmniSat-1 是這個想法一次清晰、有日期的測試：共享 GPU 伺服器、第三方模型、託管載荷、下傳結論而非原始數據，發射不早於2027年底。因此，買家在2027年要問的是實務問題：甚麼已獲證明，是在地面還是在軌道？哪些延遲是合約承諾而非願景？保留了哪些原始數據供核實？當需求超過容量，共享衛星如何運作？",
          "items": []
        },
        {
          "n": "08",
          "heading": "一趟又一趟過境",
          "kind": "p",
          "text": "一顆任何人都能編程的衛星，想法吸引。它能否成為可靠的基礎設施，將以慣常方式決定：真正入軌之後，一趟又一趟過境實際交付了甚麼。",
          "items": []
        },
        {
          "n": "09",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "資料來源：DPhi Space《DPhi Space to launch OmniSat-1, a shared GPU server, with EnduroSat》（2026年12月29日），https://www.dphispace.com/news/endurosat-omnisat-1 ；EnduroSat《DPhi Space Selects EnduroSat for OmniSat-1 GPU Satellite》（2026年12月29日），https://www.endurosat.com/news/dphi-space-selects-endurosat-to-launch-omnisat-1-a-gpu-satellite-anyone-can-program/ 。文中性能與成本數字為兩家公司公布的說法；衛星尚未發射，公告未披露價格或服務水平。KANTAO 為四象科技（SkySight）授權合作方，負責民用及商業遙感數據與空間信息服務的海外市場推廣。"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "Renting Compute Next to the Sensor",
      "intro": "Most satellites are built for one owner and one job. Their computer serves that owner's mission, the data comes down to the ground, and analysis happens afterwards, somewhere else. On 29 December 2026, Swiss company DPhi Space and Bulgarian satellite manufacturer EnduroSat announced a different arrangement: OmniSat-1, DPhi Space's first production satellite, built around a GPU server shared the way cloud compute is shared on Earth. Launch is scheduled no earlier than the fourth quarter of 2027, on EnduroSat's FRAME S platform.",
      "date": "2027-01-01",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Maritime, infrastructure, insurance, environmental and finance teams assessing satellite data, on-board processing and monitoring services, and readers in Hong Kong and Asia-Pacific.",
      "boundaryLabel": "Note",
      "boundary": "This article is for general information only, summarising public announcements as of 1 January 2027. It is not investment, legal or technical advice. Performance and cost figures are the companies' as announced; the satellite has not yet launched and no prices or service levels were disclosed.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "Who decides what to look for",
          "kind": "p",
          "text": "The distinction matters because it changes who gets to decide what a satellite looks for. Under the model the companies describe, developers deploy their own AI models next to the sensors on board and process imagery, signals and other data as it is acquired. The satellite carries a space server made up of multiple GPUs, CPUs, FPGAs and network-attached storage, allowing several customers to run applications at the same time, each working on data collected as the satellite passes over one region after another. Developers, the announcement says, decide what runs on the cluster and pay only for what they use, as they would with a cloud provider. No prices were disclosed, and none should be assumed.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Insights, not raw scenes",
          "kind": "p",
          "text": "The practical promise is about what crosses the downlink. Raw satellite data is bulky, and the link to the ground is the bottleneck in many Earth-observation workflows. If processing happens in orbit, what comes down can be an insight rather than the raw scene: a detected vessel, a flagged change, a short list of locations worth a second look. DPhi Space says in-orbit processing makes it possible to deliver those insights in minutes over a real-time link through geostationary relay, and that this can bring cost down by an order of magnitude compared with downlinking raw data. Those are the company's claims for a satellite that has not yet flown, and they should be read as targets to be verified in orbit, not as measured service levels.",
          "items": []
        },
        {
          "n": "03",
          "heading": "One data point, with caveats",
          "kind": "p",
          "text": "There is one concrete data point, and it comes with its own caveat. The same cluster can operate as one large system, and in that configuration DPhi Space says its team ran DeepSeek V4.1 Flash, an open-source model with hundreds of billions of parameters, on the engineering model of OmniSat-1 at 14 tokens per second before any optimisation. An engineering model on the ground is not a satellite in orbit: it does not face the same power, thermal or radiation constraints, and token speed says little about how accurately a model will classify a flood boundary or a dark vessel. Still, the test signals the intended class of workload — large open models on board from the first day of operations, rather than only the small, fixed algorithms satellites have traditionally carried.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Not launching empty",
          "kind": "p",
          "text": "OmniSat-1 will not launch empty. It carries a panchromatic camera delivering imagery at 1.5 metres per pixel and a hyperspectral camera capturing multiple spectral bands, so software teams can build on both once the satellite is operational, without flying hardware of their own. Customers with their own instruments can host them in the payload bay, connected to the same compute server; a hosted payload can run its own workloads, offer its data to other developers on board, or combine it with the imaging sensors. Capacity for hosted payloads is limited, and software teams can test and upload applications until late 2027, ahead of launch.",
          "items": []
        },
        {
          "n": "05",
          "heading": "The business model it tests",
          "kind": "p",
          "text": "For Hong Kong readers, the interest is less the hardware than the business model it tests. A shared, multi-tenant satellite lowers the entry point for a software team: no spacecraft to build, no ground segment to operate, just a model to deploy and a bill for compute used. That could suit maritime monitoring, infrastructure inspection, environmental screening or insurance workflows where the valuable output is an alert, not an archive of scenes. But it also raises questions that a single-owner satellite does not. How are tenants isolated from one another, in compute, in data and in tasking priority when two customers want the same pass? Who owns the raw data, the derived insight and the model improvements learned on board? If an on-orbit model discards a scene as uninteresting and it later turns out to matter — for a claim, an audit or a dispute — is the raw data still retrievable, and for how long?",
          "items": []
        },
        {
          "n": "06",
          "heading": "The question of scale",
          "kind": "p",
          "text": "There is also the question of scale. OmniSat-1 is the first node of a planned orbital compute constellation, and the FRAME S platform is a standardised, ESPA-class design built for serial production, which the companies say opens the possibility of rapid scaling once the technology is proven in orbit. That sequence is the right order: one satellite first, proof in orbit, then a constellation. Until then, a single spacecraft means limited revisit over any given asset in Asia-Pacific, whatever the compute on board. Fast processing of an infrequent pass is still an infrequent pass.",
          "items": []
        },
        {
          "n": "07",
          "heading": "From pictures to answers",
          "kind": "p",
          "text": "None of this diminishes the direction of travel. Earth observation is moving from delivering pictures to delivering answers, and answers are increasingly computed as close to the sensor as possible. OmniSat-1 is a clear, dated test of that idea: a shared GPU server, third-party models, hosted payloads and insights downlinked instead of raw data, with launch no earlier than late 2027. The questions for buyers in 2027 are therefore practical ones. What has been demonstrated, on the ground or in orbit? What latency is contractual rather than aspirational? What raw data is retained for verification? And how does a shared satellite behave when demand exceeds capacity?",
          "items": []
        },
        {
          "n": "08",
          "heading": "Pass after pass",
          "kind": "p",
          "text": "A satellite that anyone can program is an attractive idea. Whether it becomes dependable infrastructure will be decided the usual way: by what it delivers, pass after pass, once it is actually in orbit.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Sources: DPhi Space, \"DPhi Space to launch OmniSat-1, a shared GPU server, with EnduroSat\" (29 December 2026), https://www.dphispace.com/news/endurosat-omnisat-1 ; EnduroSat, \"DPhi Space Selects EnduroSat for OmniSat-1 GPU Satellite\" (29 December 2026), https://www.endurosat.com/news/dphi-space-selects-endurosat-to-launch-omnisat-1-a-gpu-satellite-anyone-can-program/ . Performance and cost figures quoted are the companies' as announced; the satellite has not yet launched and no prices or service levels were disclosed. KANTAO is an authorised cooperation partner of SkySight (四象科技) for overseas market development of civil and commercial remote sensing data and spatial information services."
          ]
        }
      ]
    }
  },
  "resources/iride-nimbus-sar-radar": {
    "zh-hk": {
      "category": "觀點",
      "title": "雲下夜裡，也要看見",
      "intro": "2026年12月28日，一枚 Vega-C 火箭自法屬圭亞那的歐洲太空港升空，為意大利國家地球觀測基礎設施 IRIDE 送上六顆 Nimbus SAR 衛星。歐洲太空總署（ESA）表示，這是 IRIDE 自2025年1月首顆探路星入軌以來的第七次發射，在軌衛星總數增至45顆。六顆新星被送入約550公里高的軌道，由 Thales Alenia Space 意大利公司擔任主承包商；計劃由意大利太空總署（ASI）擁有、ESA 協調開發，參與的意大利企業超過70家。",
      "date": "2026-12-29",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "評估衛星數據採購與監測連續性的保險、基建、港口物流、金融及公用事業團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月29日的公開公布，不構成投資、法律或技術建議。ESA 公布未述明 Nimbus SAR 的分辨率和重訪數字，本文不作推測。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "雷達才是關鍵詞",
          "kind": "p",
          "text": "45顆是標題數字，但更重要的詞是「雷達」。",
          "items": []
        },
        {
          "n": "02",
          "heading": "光學的限制",
          "kind": "p",
          "text": "在此之前，IRIDE 在軌的是光學衛星。ESA 指出，其 Hawk 地球觀測衛星已有六顆於12月較早時投入運作，Eaglet II 衛星則預計2027年初投入運作。光學影像直觀易懂，看起來像照片，土地覆蓋、工程進度、海岸變化等題目，非專家也容易判讀。但光學感測器有一個基本限制：它依賴反射的陽光，夜間和雲層都會令它失效。",
          "items": []
        },
        {
          "n": "03",
          "heading": "SAR 原理不同",
          "kind": "p",
          "text": "合成孔徑雷達（SAR）的原理不同。雷達衛星主動發出訊號，再以回波成像，因此可以穿雲、可以在夜間觀測，特別適合量度地面形變，以及在造成災害的天氣仍未散去時，繪製水浸範圍。ESA 將 Nimbus SAR 形容為高分辨率雷達影像，用以補足 IRIDE 現有的遙感產品。ESA 在這次公布中並未給出分辨率或重訪間隔數字；在營運方正式公布之前，外間流傳的相關數字都應謹慎看待。",
          "items": []
        },
        {
          "n": "04",
          "heading": "星座的星座",
          "kind": "p",
          "text": "IRIDE 的組織方式同樣值得留意。ESA 稱它為「星座的星座」，整個系統除衛星外，還包括處理數據、生產應用產品的地面基礎設施。計劃最終目標是向意大利當局提供多達50項服務，其中18項已經可用。ESA 列出的應用包括監測地面形變、土地覆蓋、水文地質資源、火災、海岸保護、空氣質素、天氣及關鍵基礎設施。",
          "items": []
        },
        {
          "n": "05",
          "heading": "決策，而非影像",
          "kind": "p",
          "text": "這份清單值得香港及亞太讀者細看，因為它列的不是影像，而是決策。地面形變關係到斜坡、隧道、填海土地和老舊樓宇的業主；颱風過後的水浸範圍關係到保險公司和貸款機構，而那正是雲層最厚、光學衛星最幫不上忙的時候；海岸保護和水文地質監測，則關係到港口、公用事業和政府的適應開支規劃。每一種情況下，有價值的都不是一張照片，而是可以重複量度、按營運流程節奏交付的數據。",
          "items": []
        },
        {
          "n": "06",
          "heading": "連續性與可比性",
          "kind": "p",
          "text": "這正是雷達改變採購對話之處。不少買家至今仍先問「最清晰的光學影像」。對某些工作而言這是合理問題，但對必須在雨季持續進行的監測來說，這不是正確的第一問。更好的問題是關於連續性和可比性：供應商能否穿雲觀測同一資產，事件在夜間發生時能否看見？時間序列是否一致，令本月的量度可以與上月比較，而差異不是感測器或處理流程造成的假象？由觀測到工程師、核保人員或資產管理人可據以行動的產品，需要多久？災後多個客戶爭用同一次過境時，誰有優先權？",
          "items": []
        },
        {
          "n": "07",
          "heading": "結構啟示，非價目表",
          "kind": "p",
          "text": "IRIDE 本身是服務意大利當局的國家計劃，資金來自意大利國家復甦與韌性計劃及補充計劃，並有歐盟 NextGenerationEU 資金支持。它的數據安排不應被假設為供海外買家選購的商業價目表。亞太地區可借鑑的是結構而非交易：一個認真的地球觀測系統，現時會結合光學與雷達感測、地面處理和具名的公共服務，並以批次方式建設——由首顆探路星到45顆在軌衛星，不足兩年。",
          "items": []
        },
        {
          "n": "08",
          "heading": "按成果訂規格",
          "kind": "p",
          "text": "對香港保險、基建、物流和金融業而言，實際啟示是按監測成果而非單一感測器類型來訂規格。寫成「每月光學影像」的要求，恰恰會在風暴令資產最需要被看見時失效。寫成「穿雲偵測地面形變和水浸範圍，具備一致的檔案和明確的交付時間」，則迫使供應商提出光學、雷達和分析的正確組合，也令不同方案可以互相比較。",
          "items": []
        },
        {
          "n": "09",
          "heading": "雷達成為必需",
          "kind": "p",
          "text": "法屬圭亞那升空的六顆雷達衛星，不會即時改變香港資產業主明天可以買到甚麼。但它標誌着一個轉捩點：連國家級光學星座也把雷達視為必需而非可選。在一個最重大事件往往伴隨雲層而來的地區，這個訊號值得在2027年的採購中認真對待。",
          "items": []
        },
        {
          "n": "10",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "來源：歐洲太空總署《Six radar satellites join Italy's IRIDE》（2026年12月28日），https://www.esa.int/articles/about-us/directorates/earth-observation-programmes/iride/six-radar-satellites-join-italy-s-iride 。該公布未有述明 Nimbus SAR 的分辨率和重訪數字，本文不作推測。KANTAO 為四象科技授權合作方，負責民用及商業遙感數據與空間信息服務的海外市場推廣。"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "Seeing Through Cloud and Night",
      "intro": "On 28 December 2026, a Vega-C rocket lifted off from Europe's Spaceport in French Guiana carrying six Nimbus SAR satellites for IRIDE, Italy's national Earth observation infrastructure. The European Space Agency (ESA) reports that this was the seventh IRIDE launch since the first pathfinder reached orbit in January 2025, and that it brings the total number of IRIDE satellites in orbit to 45. The six new spacecraft were placed at an altitude of about 550 kilometres. They were built by Thales Alenia Space Italy as prime contractor, within a programme owned by the Italian Space Agency (ASI), coordinated by ESA, and involving more than 70 companies across Italy.",
      "date": "2026-12-29",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Insurance, infrastructure, ports and logistics, finance and utilities teams assessing satellite data procurement and monitoring continuity, and readers in Hong Kong and Asia-Pacific.",
      "boundaryLabel": "Note",
      "boundary": "This article is for general information only, summarising public announcements as of 29 December 2026. It is not investment, legal or technical advice. ESA's announcement did not state resolution or revisit figures for Nimbus SAR, and this article does not speculate on them.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "Radar is the word",
          "kind": "p",
          "text": "The headline number is 45. The more important word is \"radar\".",
          "items": []
        },
        {
          "n": "02",
          "heading": "The limits of optical",
          "kind": "p",
          "text": "Until this launch, IRIDE's satellites in orbit were optical. ESA notes that six of its Hawk for Earth Observation satellites became operational earlier in December, and that its Eaglet II satellites are expected to become operational in early 2027. Optical imagery is intuitive: it looks like a photograph, and for land cover, construction progress or coastal change it is often the easiest product for a non-specialist to read. But optical sensors share a basic constraint. They depend on reflected sunlight, so they are limited by darkness and by cloud.",
          "items": []
        },
        {
          "n": "03",
          "heading": "How SAR differs",
          "kind": "p",
          "text": "Synthetic aperture radar works differently. A SAR satellite sends out its own radar signal and builds an image from what returns. That is why radar can observe through cloud and at night, and why it is particularly useful for measuring ground movement and mapping flood-affected areas when the weather that caused the problem is still overhead. ESA describes the Nimbus SAR satellites as high-resolution radar imaging intended to complement IRIDE's existing remote-sensing products. It does not, in this announcement, publish a resolution figure or a revisit interval, and buyers should treat any such numbers quoted elsewhere with care until the operator states them.",
          "items": []
        },
        {
          "n": "04",
          "heading": "A constellation of constellations",
          "kind": "p",
          "text": "IRIDE is also instructive because of how it is organised. ESA calls it a \"constellation of constellations\", and the system includes ground infrastructure to process data and produce applications, not just spacecraft. The programme aims eventually to provide up to 50 services to Italian authorities, of which 18 are already accessible. The applications ESA lists include monitoring ground motion, land cover and hydrogeological resources, fires, coastal protection, air quality, weather and critical infrastructure.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Decisions, not images",
          "kind": "p",
          "text": "That list deserves attention in Hong Kong and across Asia-Pacific, because it is not a list of images. It is a list of decisions. Ground motion matters to owners of slopes, tunnels, reclaimed land and ageing buildings. Flood extent matters to insurers and lenders after a typhoon, when cloud cover is at its worst and optical satellites are least useful. Coastal protection and hydrogeological monitoring matter to ports, utilities and governments planning adaptation spending. In each case, the value is not a single picture but a repeatable measurement, delivered on a schedule that fits an operational process.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Continuity and comparability",
          "kind": "p",
          "text": "This is where radar changes procurement conversations. Many buyers still start by asking for the sharpest optical image. That is a reasonable question for some tasks, but it is the wrong first question for monitoring that must continue through a rainy season. The better questions are about continuity and comparability. Can the provider observe the same asset through cloud, and at night if an event occurs after dark? How consistent is the time series, so that this month's measurement can be compared with last month's without the difference being an artefact of the sensor or the processing? How quickly can an observation become a product that an engineer, underwriter or asset manager can act on? And who holds tasking priority when several customers need the same pass after a disaster?",
          "items": []
        },
        {
          "n": "07",
          "heading": "A structural lesson, not a price list",
          "kind": "p",
          "text": "IRIDE itself is a national programme for Italian authorities, funded through Italy's National Recovery and Resilience Plan and complementary plan, with European Union NextGenerationEU funding. Its data arrangements should not be assumed to be a commercial price list for overseas buyers. The lesson for Asia-Pacific is structural rather than transactional: a serious Earth observation system now combines optical and radar sensing, ground processing and named public services, and it is built in batches over less than two years from first pathfinder to 45 satellites.",
          "items": []
        },
        {
          "n": "08",
          "heading": "Specify outcomes",
          "kind": "p",
          "text": "For Hong Kong firms in insurance, infrastructure, logistics and finance, the practical implication is to specify monitoring outcomes rather than sensor types alone. A requirement written as \"monthly optical imagery\" will fail precisely when a storm makes the asset most interesting. A requirement written as \"detect ground movement and flood extent through cloud, with a consistent archive and a defined delivery time\" forces the provider to propose the right mix of optical, radar and analytics — and makes competing proposals comparable.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Radar as essential",
          "kind": "p",
          "text": "Six radar satellites over French Guiana will not by themselves change what a Hong Kong asset owner can buy tomorrow. But they mark the point at which even a national optical constellation treats radar as essential rather than optional. In a region where the most consequential events arrive with cloud, that is a signal worth taking seriously in 2027 procurement.",
          "items": []
        },
        {
          "n": "10",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Sources: European Space Agency, \"Six radar satellites join Italy's IRIDE\" (28 December 2026), https://www.esa.int/articles/about-us/directorates/earth-observation-programmes/iride/six-radar-satellites-join-italy-s-iride . Resolution and revisit figures for Nimbus SAR were not stated in that announcement and are not speculated on here. KANTAO is an authorised cooperation partner of SkySight (四象科技) for overseas market development of civil and commercial remote sensing data and spatial information services."
          ]
        }
      ]
    }
  },
  "resources/rocket-lab-launch-cadence": {
    "zh-hk": {
      "category": "觀點",
      "title": "兩星期兩次升空",
      "intro": "紐西蘭時間 12 月 28 日凌晨，Rocket Lab 的 Electron 火箭自馬希亞半島的 1 號發射場升空，將一顆地球觀測衛星送入 470 公里高的低地球軌道。這次名為「The Fast And The Curious」的任務，是該公司歷來第 105 次、也是 2026 年第 26 次兼年內最後一次飛行。Rocket Lab 公布，旗下 Electron 與 HASTE 兩型載具今年任務成功率為 100%，連續第五年刷新年度發射紀錄，進入 2027 年時手握逾 100 次發射的多年期訂單積壓。",
      "date": "2026-12-28",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "評估衛星數據採購與供應可得性的保險、港口物流、能源、農業、金融及基建團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月28日的公開公布，不構成投資、法律或技術建議。該次任務的客戶、感測器及成像規格未見公開，本文不作臆測。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "留白之處",
          "kind": "p",
          "text": "這則公布最值得留意的一點，恰恰是它刻意留白的地方：客戶保密。Rocket Lab 沒有公布營運商是誰、用甚麼感測器、解像度多少、重訪週期多長，本文亦不會臆測。公司明言的只有三件事：這是不足兩星期內為同一客戶進行的第二次 Electron 發射；雙方簽的是多年期、多次發射協議；而回頭客佔了該公司 2026 年發射的大多數。",
          "items": []
        },
        {
          "n": "02",
          "heading": "保密、重複、長約",
          "kind": "p",
          "text": "保密、重複、長約——三者同時出現，是市場走向成熟的訊號。過去地球觀測是一顆衛星一則新聞稿，每顆星都要隆重宣布。如今真正具商業分量的活動，愈來愈像這一次：營運商按自己掌控的節奏，靜靜為星座增添容量；用的是合作過的發射商；條款是幾年前已談妥的。衛星本身不再是事件，節奏才是。",
          "items": []
        },
        {
          "n": "03",
          "heading": "專用發射買得到節奏",
          "kind": "p",
          "text": "專用小型發射，正是令這種節奏可以「買得到」的關鍵。共乘發射每公斤成本較低，但乘客只能去主載荷要去的軌道、在主載荷準備好的時間出發。專用載具則讓營運商自行決定軌道、時機，以及星座填補或更替的次序。對成像星座而言，這些不是後勤細節，而是直接決定哪些緯度在甚麼地方時間被覆蓋、一顆故障或老化的衛星多久能被替換、容量能否趕在颱風季、收穫季或工程週期之前到位，而不是之後。",
          "items": []
        },
        {
          "n": "04",
          "heading": "盡職審查改寫",
          "kind": "p",
          "text": "對香港及亞太區的地球觀測數據買家來說，盡職審查的問題因此要改寫。第一個問題仍然是感測器看得見甚麼；但決定一項數據服務能否撐過多年合約的，是補充能力的問題。供應商今日實際在軌的衛星有多少，而不是宣布了多少？背後的發射合約排期如何、與哪家發射商簽？若下季有一顆星故障，替代星要多久才真正開始成像——不是升空，而是完成調試與校準之後？供應商的容量又有多少已承諾給保密或政府客戶，而他們的任務優先級會否排在你之前？",
          "items": []
        },
        {
          "n": "05",
          "heading": "證據而非效果圖",
          "kind": "p",
          "text": "這些問題，沒有一個能靠解像度數字回答；但每一個，都可以從 Rocket Lab 本週公布的這類證據中得到部分答案：同一客戶的重複飛行、明言的訂單積壓、連串成功任務。一家能在兩星期內為同一客戶飛兩次的營運商，是在公開證明其補充管線真實存在；一家只宣布了星座、卻未公布發射合約的，則是在請買家為一個計劃背書。",
          "items": []
        },
        {
          "n": "06",
          "heading": "保密的另一層含意",
          "kind": "p",
          "text": "保密本身亦有另一層含意。當地球觀測容量成為保險、金融、物流與政府的基礎設施，部分最認真的使用者並不希望自己的採集模式曝光。保密發射只是其中一層，保密的任務安排與數據權利是另外幾層。受規管行業的買家應預期同樣的保密待遇亦適用於自己，並應以書面問清：你的關注區域、任務紀錄與衍生產品，如何與其他客戶分隔。市場成熟是雙刃的——今日為別人守密的供應商，正是你明日要依賴其保密條款的那一家。",
          "items": []
        },
        {
          "n": "07",
          "heading": "節奏不是質素保證",
          "kind": "p",
          "text": "當然，發射節奏不能代替數據質素。一顆身處 470 公里軌道的衛星，仍須完成調試、校準並接入處理鏈，才產得出第一件可供決策的產品；公布對這顆星何時做到這一步隻字未提。節奏是可靠服務的必要條件，而非充分條件。",
          "items": []
        },
        {
          "n": "08",
          "heading": "2027 年採購準則",
          "kind": "p",
          "text": "但這正是 2026 年變化最大的一環。一年 26 次任務全數成功、訂單積壓逾百、同一地球觀測客戶兩星期內兩度升空——這就是「進入軌道」由瓶頸變成服務水平指標的模樣。2027 年採購時，值得列入短名單的供應商，是那些能以已飛行的硬件、而非效果圖，證明這種節奏的人。",
          "items": []
        },
        {
          "n": "09",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "資料來源：Rocket Lab Corporation 經 GlobeNewswire 發布《Mission Success: Rocket Lab Closes Out Record-Breaking 2026 With 105th Electron Launch》（2026 年 12 月 27 日）。該公布未披露客戶、感測器及成像規格，本文亦不作臆測。KANTAO 為四象科技（SkySight）授權合作方，負責民用及商業遙感數據與空間信息服務的海外市場推廣。"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "Twice in Two Weeks",
      "intro": "In the early hours of 28 December New Zealand time, Rocket Lab's Electron rocket lifted off from Launch Complex 1 on the Mahia Peninsula and deployed a single Earth observation satellite into a 470-kilometre low Earth orbit. The mission, named \"The Fast And The Curious\", was the company's 105th overall and its 26th and final flight of 2026. Rocket Lab reports 100% mission success across its Electron and HASTE vehicles for the year, a fifth consecutive annual launch record, and a multi-year backlog of more than 100 launches going into 2027.",
      "date": "2026-12-28",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Insurance, ports and logistics, energy, agriculture, finance and infrastructure teams assessing satellite data procurement and continuity, and readers in Hong Kong and Asia-Pacific.",
      "boundaryLabel": "Note",
      "boundary": "This article is for general information only, summarising public announcements as of 28 December 2026. It is not investment, legal or technical advice. The customer, sensor and imaging specifications for this mission were not disclosed, and this article does not speculate on them.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "The blank space",
          "kind": "p",
          "text": "The detail that matters most is the one the announcement deliberately leaves blank. The customer is confidential. Rocket Lab does not name the operator, the sensor, the resolution or the revisit pattern, and this article will not guess at them. What the company does say is that this was its second Electron launch in less than two weeks for the same customer, under a multi-year, multi-launch agreement, and that returning customers accounted for the majority of its 2026 launches.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Anonymity, repetition, long term",
          "kind": "p",
          "text": "That combination — anonymity, repetition, and a long-term contract — is a sign of a maturing market. Earth observation used to announce itself satellite by satellite, with a press release for every spacecraft. Increasingly, the commercially significant activity looks like this instead: an operator quietly adding capacity to a constellation on a schedule it controls, using a launch provider it has already flown with, under terms agreed years in advance. The satellite is not the event. The cadence is.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Dedicated launch makes cadence purchasable",
          "kind": "p",
          "text": "Dedicated small launch is what makes that cadence purchasable. A rideshare slot is cheaper per kilogram, but the passenger goes where the primary payload goes, when the primary payload is ready. A dedicated vehicle lets an operator choose the orbit, the timing and the sequence in which a constellation is filled out or replenished. For an imaging constellation, those choices are not logistics; they determine which latitudes get covered at which local times, how quickly a failed or ageing satellite is replaced, and whether capacity can be surged ahead of a season — a typhoon season, a harvest, a construction cycle — rather than after it.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Reframing due diligence",
          "kind": "p",
          "text": "For buyers of Earth observation data in Hong Kong and across Asia-Pacific, this reframes the due-diligence questions. The first question is still what the sensor can see. But the questions that decide whether a data service survives contact with a multi-year contract are about replenishment. How many satellites does the provider actually have in orbit today, as opposed to announced? What is the contracted launch manifest behind them, and with whom? If a spacecraft fails next quarter, how long until its replacement is imaging — not launched, imaging, after commissioning and calibration? How much of the provider's capacity is already committed to confidential or government customers whose tasking may take priority over yours?",
          "items": []
        },
        {
          "n": "05",
          "heading": "Evidence, not renderings",
          "kind": "p",
          "text": "None of those questions can be answered from a resolution figure. All of them can be answered, at least in part, from evidence of the kind Rocket Lab published this week: repeat flights for the same customer, a stated backlog, a run of successful missions. An operator that flies twice in two weeks for one customer is demonstrating, in public, that its replenishment pipeline is real. An operator that has announced a constellation but not a launch contract is asking buyers to underwrite a plan.",
          "items": []
        },
        {
          "n": "06",
          "heading": "The other side of confidentiality",
          "kind": "p",
          "text": "There is a second implication, about confidentiality itself. As Earth observation capacity becomes infrastructure for insurance, finance, logistics and government, some of its most serious users will not want their collection patterns visible. A confidential launch is one layer of that discretion; confidential tasking and data rights are others. Buyers in regulated industries should expect the same discretion to be available to them — and should ask, in writing, how their areas of interest, tasking history and derived products are segregated from other customers'. The maturity of the market cuts both ways: the provider protecting another customer's anonymity today is the provider whose confidentiality terms you will rely on tomorrow.",
          "items": []
        },
        {
          "n": "07",
          "heading": "Cadence is not quality",
          "kind": "p",
          "text": "None of this makes launch cadence a substitute for data quality. A satellite in a 470-kilometre orbit still has to be commissioned, calibrated and integrated into a processing chain before it produces a single decision-grade product, and the announcement says nothing about when that will happen for this spacecraft. Cadence is a necessary condition for a dependable service, not a sufficient one.",
          "items": []
        },
        {
          "n": "08",
          "heading": "The 2027 procurement test",
          "kind": "p",
          "text": "But it is the condition that has changed most in 2026. Twenty-six successful missions in a year, a backlog above one hundred, and the same Earth observation customer flying twice inside a fortnight: that is what it looks like when access to orbit stops being the bottleneck and becomes a service level. For 2027 procurement, the providers worth shortlisting are the ones who can show that rhythm — in flown hardware, not in renderings.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Sources: Rocket Lab Corporation via GlobeNewswire, \"Mission Success: Rocket Lab Closes Out Record-Breaking 2026 With 105th Electron Launch\" (27 December 2026). The customer, sensor and imaging specifications were not disclosed in that announcement and are not speculated on here. KANTAO is an authorised cooperation partner of SkySight (四象科技) for overseas market development of civil and commercial remote sensing data and spatial information services."
          ]
        }
      ]
    }
  },
  "resources/yaogan-56-batch-deployment": {
    "zh-hk": {
      "category": "觀點",
      "title": "六顆一組",
      "intro": "2026年12月26日晚上7時40分，長征四號乙運載火箭在酒泉衛星發射中心升空，將遙感五十六號04至09星送入太空。新華社報道，六顆衛星順利進入預定軌道，主要用於科學試驗、國土資源普查、農產品估產和防災減災。這次任務是長征系列運載火箭的第690次飛行。",
      "date": "2026-12-27",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "評估衛星數據採購與供應可得性的保險、港口物流、能源、農業、金融及基建團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月27日的公開報道，不構成投資、法律或技術建議。遙感五十六號的解像度、重訪間隔、載荷類型與商業數據開放安排未見公開，本文不作推測。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "說了甚麼，沒說甚麼",
          "kind": "p",
          "text": "官方通稿很短，值得先分清它說了甚麼、沒說甚麼。它沒有公布解像度、重訪間隔、載荷類型，也沒有提商業數據開放安排。任何人為這一組衛星引用這類數字，都是超出了公開記錄。它確立的，是部署的節奏——而節奏，正是與商業最相關的部分。",
          "items": []
        },
        {
          "n": "02",
          "heading": "三顆、六顆為一批",
          "kind": "p",
          "text": "遙感五十六號不是一顆一顆到位的。據內地報道，01至03星於2026年9月與另一組衛星一同升空，22至27星於12月10日在酒泉升空，如今04至09星相隔十六天再升空。編號背後的內部邏輯外界無從得知，但節奏清晰可見：能力以三顆、六顆為一批，用成熟的運載火箭添加，間隔以週計，不再以年計。",
          "items": []
        },
        {
          "n": "03",
          "heading": "星座是基礎設施",
          "kind": "p",
          "text": "這種節奏改變了地球觀測的性質。單顆衛星是一件儀器，批次部署的星座是基礎設施。基礎設施的價值不在任何一張影像，而在連續性——能夠足夠頻密、足夠長久地回到同一地點，讓變化成為可量測的事實，而非軼事。新華社點名的三項民用用途——國土資源普查、農產品估產、防災減災——全都是連續性問題。靠一張晴空影像做的估產，是光線很好的猜測；靠一整季可比觀測做的估產，才是量測。同樣的道理適用於淹水範圍、地面沉降、森林砍伐與工程進度：能支撐決策的產品是時間序列，不是快照。",
          "items": []
        },
        {
          "n": "04",
          "heading": "向供應方追問四個問題",
          "kind": "p",
          "text": "對香港及亞太區買家而言，啟示不在於這一組衛星的數據會否出現在價目表上。國家星座與商業星座的開放規則不同，把兩者混為一談是採購常見的錯誤。啟示在於向任何供應方——不論國家背景還是商業公司——都應追問的問題：在我關心的季節、真實的雲量條件下，你實際能多頻密地觀測我的目標區域？檔案的一致性如何，今年的影像能否與去年直接比較，而差異不是傳感器造成的假象？由拍攝到我的團隊能行動的產品，延遲是多少？當颱風、火災或洪水造成需求競爭時，調度優先權在誰手上？能清楚回答這四個問題的供應方，賣的是基礎設施；只回答一個 headline 解像度數字的，賣的是一部相機。",
          "items": []
        },
        {
          "n": "05",
          "heading": "批次補充與承保",
          "kind": "p",
          "text": "批次部署亦約束了供應方的預期。當衛星成批建造、成批發射，補充便成為常規而非例外，單一故障終結一項數據服務的風險隨之下降。這對保險、借貸與基建業主有實際意義：他們被要求把衛星證據寫進多年期的流程——組合監測、參數型觸發、資產巡檢周期。可能隨一顆衛星消失而消失的數據源，很難寫進合約；有批次補充實績的星座，則較容易承保——前提是數據權利與服務條款同樣清晰。",
          "items": []
        },
        {
          "n": "06",
          "heading": "稀缺轉向解讀",
          "kind": "p",
          "text": "還有第二層較安靜的含義。當批次部署成為國家與商業計劃的共同常態，稀缺資源便由影像本身轉移到解讀：定標、變化偵測，以及在決策窗口關閉前把觀測變成決定的流程。香港的保險、物流、能源與金融機構並不缺地球的照片，缺的往往是一條站得住腳的鏈：偵測、核實、歸因、行動，並留有監管機構、再保險公司或法庭能接受的審計痕跡。",
          "items": []
        },
        {
          "n": "07",
          "heading": "為連續性而建",
          "kind": "p",
          "text": "十二月一個晚上升空的六顆衛星，本身不會解決上述任何問題。但作為一個標記——遙感能力如今如何建成：成批、按節奏、為連續性——遙感五十六號這次發射值得在年終一看。2027年買家要問的，不再是地球有沒有被看著，而是這種觀看是否夠連續、夠可比、規則夠清晰，清晰到可以據以行動。",
          "items": []
        },
        {
          "n": "08",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "來源：新華社《我國成功發射遙感五十六號04-09星》（2026年12月26日）；央視及內地媒體關於遙感五十六號01–03星（2026年9月）與22–27星（2026年12月10日）發射的報道。KANTAO 為四象科技（SkySight）授權合作方，負責民用及商業遙感數據與空間信息服務的海外市場推廣。"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "Six at a Time",
      "intro": "At 7:40 p.m. Beijing time on 26 December 2026, a Long March-4B rocket lifted off from the Jiuquan Satellite Launch Center carrying satellites 04 to 09 of the Yaogan-56 remote sensing group. Xinhua reported that the six spacecraft entered their planned orbit successfully, and that they will be used for scientific experiments, land and resource surveys, crop yield estimation, and disaster prevention and reduction. The flight was the 690th mission of the Long March carrier rocket family.",
      "date": "2026-12-27",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Insurance, ports and logistics, energy, agriculture, finance and infrastructure teams assessing satellite data procurement and continuity, and readers in Hong Kong and Asia-Pacific.",
      "boundaryLabel": "Note",
      "boundary": "This article is for general information only, summarising public reporting as of 27 December 2026. It is not investment, legal or technical advice. Resolution, revisit interval, sensor type and commercial data access for Yaogan-56 have not been made public, and this article does not speculate on them. Hosted model inference, including at regional providers such as KANTAO, remains in preparation and is not a live service.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "What it does and does not say",
          "kind": "p",
          "text": "The official statement is brief, and it is worth being precise about what it does and does not say. It gives no resolution, no revisit interval, no sensor type and no statement about commercial data access. Anyone quoting such figures for this group is going beyond the public record. What the statement does establish is the pattern of deployment — and that pattern is the commercially relevant story.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Batches of three and six",
          "kind": "p",
          "text": "Yaogan-56 has not arrived one satellite at a time. Chinese reporting records satellites 01 to 03 launching in September 2026 alongside another group, satellites 22 to 27 launching from Jiuquan on 10 December, and now satellites 04 to 09, sixteen days later. Whatever the internal logic of the numbering, the cadence is clear: capacity is being added in batches of three and six, on a mature launch vehicle, at intervals measured in weeks rather than years.",
          "items": []
        },
        {
          "n": "03",
          "heading": "A constellation is infrastructure",
          "kind": "p",
          "text": "That cadence changes what Earth observation is. A single satellite is an instrument. A batch-deployed constellation is infrastructure. The value of infrastructure is not any one image; it is continuity — the ability to return to the same place often enough, and over a long enough period, that change becomes measurable rather than anecdotal. Land and resource surveys, crop yield estimation and disaster reduction, the three civil uses Xinhua names, are all continuity problems. A crop estimate built on one clear image is a guess with good lighting. A crop estimate built on a season of comparable observations is a measurement. The same distinction applies to flood extent, subsidence, deforestation and construction progress: the decision-grade product is the time series, not the snapshot.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Four questions for any provider",
          "kind": "p",
          "text": "For Hong Kong and Asia-Pacific buyers, the lesson is not that this particular group's data will be on a price list. State constellations and commercial constellations operate under different access rules, and conflating the two is a common procurement error. The lesson is about the questions to ask of any provider, state-backed or commercial. How often can you actually observe my area of interest, in the season I care about, under realistic cloud conditions? How consistent is the archive — can this year's image be compared with last year's without the difference being an artefact of the sensor? What is the latency from acquisition to a product my team can act on? Who holds tasking priority when a typhoon, a fire or a flood creates competing demand? A provider answering those four questions clearly is selling infrastructure. A provider answering only with a headline resolution figure is selling a camera.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Replenishment and underwriting",
          "kind": "p",
          "text": "Batch deployment also disciplines expectations on the supply side. When satellites are built and launched in groups, replenishment becomes routine rather than exceptional, and the risk that a single failure ends a data service falls. That matters to insurers, lenders and infrastructure owners who are asked to embed satellite evidence into multi-year processes — portfolio monitoring, parametric triggers, asset inspection cycles. A data source that might disappear with one spacecraft is hard to write into a contract. A constellation with demonstrated batch replenishment is easier to underwrite, provided the data rights and service terms are equally clear.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Scarcity shifts to interpretation",
          "kind": "p",
          "text": "There is a second, quieter implication. As batch deployment becomes the norm across state and commercial programmes alike, the scarce resource shifts from imagery itself to interpretation: calibration, change detection, and the workflow that turns an observation into a decision before the decision window closes. Hong Kong firms in insurance, logistics, energy and finance do not lack access to pictures of the Earth. What they often lack is a defensible chain from observation to action — detection, verification, attribution, response — with an audit trail a regulator, a reinsurer or a court would accept.",
          "items": []
        },
        {
          "n": "07",
          "heading": "Built for continuity",
          "kind": "p",
          "text": "Six satellites on a December evening will not, by themselves, settle any of that. But as a marker of how remote sensing capacity is now built — in batches, on cadence, for continuity — the Yaogan-56 launch is a useful one to end the year on. The question for buyers in 2027 is no longer whether the Earth is being watched. It is whether the watching is continuous enough, comparable enough and governed clearly enough to act on.",
          "items": []
        },
        {
          "n": "08",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Sources: Xinhua, \"China launches new remote sensing satellite group\" (26 December 2026); CCTV reporting via Chinese media on the Yaogan-56 01–03 launch (September 2026) and 22–27 launch (10 December 2026). KANTAO is an authorised cooperation partner of SkySight (四象科技) for overseas market development of civil and commercial remote sensing data and spatial information services."
          ]
        }
      ]
    }
  },
  "resources/planet-three-tier-monitoring": {
    "zh-hk": {
      "category": "觀點",
      "title": "一次出貨，三種監測",
      "intro": "2026年12月18日，Planet Labs 宣布已將 15 顆衛星運往加州范登堡太空軍基地，準備搭乘 SpaceX 即將進行的 Transporter-19 共乘任務升空。這個數字本身不難理解，真正值得看的是它背後的結構：同一次出貨裏，裝著三種不同的監測能力，對應三種不同的問題。",
      "date": "2026-12-26",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "評估衛星數據採購與供應可得性的保險、港口物流、能源、礦業、農業及基建團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月26日的公開報道，不構成投資、法律或技術建議。文中規格與數字均按Planet公開陳述，發射、調試與投入服務仍待完成。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "第一層：廣度",
          "kind": "p",
          "text": "第一層是廣度。12 顆 SuperDove 衛星組成 Flock 4K，用來加強 PlanetScope 每日全球監測任務。這是一張大網：以高頻率覆蓋先找出哪裏發生了變化——新的施工範圍、淹水區域、收割後的農田、受擾動的海岸線——但未必看得清變化的每一個細節。對許多商業用戶而言，這一層不是答案，而是觸發器，告訴他們下一步該往哪裏看。",
          "items": []
        },
        {
          "n": "02",
          "heading": "第二層：細節",
          "kind": "p",
          "text": "第二層是細節。兩顆第二代 Pelican 衛星 Pelican-13 與 Pelican-14，設計成像能力達 30 厘米級，高於第一代 Pelican 的 50 厘米級。Planet 表示，這是它首次為專用容量客戶交付 30 厘米級衛星，其中包括為 SKY Perfect JSAT 集團提供的首顆 Pelican。兩顆衛星都透過 Planet 的 Constellation Services 提供，模式由專用存取到完整星座擁有權不等。說得直白一點，客戶買的不再只是別人星座拍下來的照片，而是受保障的容量，以及對數據如何接收與保安的一定控制權。",
          "items": []
        },
        {
          "n": "03",
          "heading": "第三層：成分",
          "kind": "p",
          "text": "第三層是成分。Tanager-3 是 Planet 與非牟利組織 Carbon Mapper 合作建造的高光譜星座的最新一員，加入 2024年8月升空的 Tanager-1 與 2026年10月升空的 Tanager-2。它的成像光譜載荷設計可擷取 426 個連續光譜波段，光譜解像度約 5 納米，空間解像度 30 米；Planet 稱其靈敏度足以從軌道上識別多種類型的甲烷排放源。公司表示，Tanager 任務至今已偵測到來自 6,117 個獨特源頭的 17,927 個甲烷羽流，並透過 Carbon Mapper 的公開平台發布；Tanager-3 之後，雙方計劃再建造及部署至少三顆同級衛星。",
          "items": []
        },
        {
          "n": "04",
          "heading": "由一顆衛星到一種組合",
          "kind": "p",
          "text": "把三層放在一起看，正好說明成熟的地球觀測採購正在如何演變。問題已由「該用哪一顆衛星」，轉為「哪一種重訪頻率、解像度與光譜資訊的組合，配合我們要做的決定」。香港保險公司檢視颱風或水浸風險敞口，需要的產品與能源營運商檢查甲烷排放不同，兩者又與希望在本土上空擁有主權調度能力的政府不同。每日廣域覆蓋負責發現變化，高解像度調度負責看清變化，高光譜感測負責辨認普通影像叫不出名字的物質。",
          "items": []
        },
        {
          "n": "05",
          "heading": "三層之間的流程",
          "kind": "p",
          "text": "這種分層亦能約束預算——即使不談價格。如果沒有人跟進警報，廣而頻密的覆蓋便是浪費；如果調度在毫無變化的地方，超高解像度便是浪費；如果機構沒有流程把一次排放偵測變成檢查、維修或披露，高光譜數據同樣是浪費。商業價值存在於三層之間的流程：偵測、核實、歸因、行動。香港及亞太區的買家——保險、港口物流、能源、礦業、農業與基建——檢視任何衛星方案時，都應以這條鏈來測試，而不是只看單一的 headline 規格。",
          "items": []
        },
        {
          "n": "06",
          "heading": "製造速度",
          "kind": "p",
          "text": "這次出貨亦反映製造速度。Planet 表示，它剛完成 2026 年第三季升空的 21 顆衛星的調試入軌，包括 10 月升空的首顆第二代 Pelican（Pelican-12），約兩個月後已再出貨 15 顆。其 2026 年秋季啟用的柏林新廠，設計年產量達 60 顆 Pelican，2027 年亦計劃再發射更多 Pelican。Planet 同時提到已與日本、瑞典及德國簽訂支援國家安全需求的衛星服務協議，並指出瑞典武裝部隊的首顆主權衛星已於 5 月入軌，距合約簽署僅四個多月。這些都是公司陳述，而這批衛星的發射、調試與投入服務仍在前方。但方向已經清晰：專用容量正成為可以按商業時間表交付的產品，而不再是以多年計的定制國家項目。",
          "items": []
        },
        {
          "n": "07",
          "heading": "亞太區的優先權",
          "kind": "p",
          "text": "對亞太讀者而言，這批貨中有為日本集團提供的首顆 Pelican，有實際意義。主權與專用容量已不再是美國與歐洲獨有的話題。區內營運商正在鎖定自己的存取權，這將影響危機時需求競爭之下，甚麼數據可用、按甚麼條款可用、誰有優先權。假設高解像度影像在需要一刻必然唾手可得的商業買家，應該問一句：我所依賴的容量，優先權在誰手上？",
          "items": []
        },
        {
          "n": "08",
          "heading": "選中合適的那一級",
          "kind": "p",
          "text": "這並不意味每個機構都需要三層監測，更不意味人人需要自己的衛星。大多數並不需要。它意味市場如今提供一條梯子，而明智的採購，是選中與決定、風險及背後應變流程相稱的那一級。一次 15 顆衛星的出貨，不會替任何人作出這些選擇。但作為一幅圖像，說明地球觀測正走向何方——每日廣度、專用細節、光譜證據，並以製造速度推進——它值得在年終一看。",
          "items": []
        },
        {
          "n": "09",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "來源：Planet Labs PBC 經 Business Wire 發布《Planet Ships Pelican-13, Pelican-14, Tanager-3, and Flock 4K to Launch Site》（2026年12月18日）。KANTAO 為四象科技（SkySight）授權合作方，負責民用及商業遙感數據與空間信息服務的海外市場推廣。"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "One Shipment, Three Kinds of Monitoring",
      "intro": "On 18 December 2026, Planet Labs announced that it had shipped 15 satellites to Vandenberg Space Force Base in California ahead of SpaceX's upcoming Transporter-19 rideshare mission. The shipment is easy to read as a simple count. It is more useful to read it as a structure. Inside one delivery are three different kinds of monitoring, aimed at three different kinds of question.",
      "date": "2026-12-26",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Insurance, ports and logistics, energy, mining, agriculture and infrastructure teams assessing satellite data procurement, and readers in Hong Kong and Asia-Pacific.",
      "boundaryLabel": "Note",
      "boundary": "This article is for general information only, summarising public reporting as of 26 December 2026. It is not investment, legal or technical advice. Specifications and figures are as stated by Planet; launch, commissioning and service entry are still ahead. Hosted model inference, including at regional providers such as KANTAO, remains in preparation and is not a live service.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "The first layer: breadth",
          "kind": "p",
          "text": "The first layer is breadth. Twelve SuperDove satellites, grouped as Flock 4K, are intended to bolster PlanetScope, Planet's daily, global monitoring mission. This is the wide net: frequent coverage that shows where change has occurred — a new construction footprint, a flooded area, a harvested field, a disturbed coastline — without necessarily showing every detail of that change. For many commercial users, this layer is not the answer. It is the trigger that tells them where to look next.",
          "items": []
        },
        {
          "n": "02",
          "heading": "The second layer: detail",
          "kind": "p",
          "text": "The second layer is detail. Two second-generation Pelican satellites, Pelican-13 and Pelican-14, are designed to capture up to 30 cm class imagery, compared with 50 cm class imagery for the first-generation Pelicans. Planet says this is the first time it is delivering 30 cm class capable satellites for dedicated-capacity customers, and that the shipment includes the first Pelican for SKY Perfect JSAT Group. Both spacecraft are being made available through Planet's Constellation Services, which range from dedicated access to full constellation ownership. In plain terms, the customer is no longer only buying pictures from someone else's fleet. It is buying assured capacity, and a measure of control over how its data is received and secured.",
          "items": []
        },
        {
          "n": "03",
          "heading": "The third layer: chemistry",
          "kind": "p",
          "text": "The third layer is chemistry. Tanager-3 is the newest hyperspectral spacecraft in the constellation Planet is building with the nonprofit Carbon Mapper, joining Tanager-1, launched in August 2024, and Tanager-2, launched in October 2026. Its imaging spectroscopy payload is designed to capture 426 contiguous spectral bands at roughly 5 nm spectral resolution and 30 m spatial resolution, sensitive enough, Planet says, to identify multiple types of methane emission sources from orbit. The company reports that the Tanager mission has so far detected 17,927 methane plumes from 6,117 unique sources, made available through Carbon Mapper's public portal, and that at least three additional Tanager-class spacecraft are planned after this one.",
          "items": []
        },
        {
          "n": "04",
          "heading": "From one satellite to a combination",
          "kind": "p",
          "text": "Put together, the three layers describe how serious Earth-observation buying is evolving. The question is shifting from \"which satellite should we use?\" to \"which combination of cadence, resolution and spectral information fits the decision we have to make?\" A Hong Kong insurer reviewing typhoon or flood exposure does not need the same product as an energy operator checking methane emissions, and neither needs the same product as a government that wants sovereign tasking capacity over its own territory. Daily wide-area coverage finds change. High-resolution tasking examines it. Hyperspectral sensing identifies substances that a conventional image cannot name.",
          "items": []
        },
        {
          "n": "05",
          "heading": "The workflow between the layers",
          "kind": "p",
          "text": "That tiering also disciplines budgets, even without discussing price. Wide, frequent coverage is wasted if nobody acts on the alerts it generates. Very high resolution is wasted if it is tasked over places where nothing has changed. Hyperspectral data is wasted if the organisation has no process for turning an emission detection into an inspection, a repair or a disclosure. The commercial value sits in the workflow between the layers: detect, verify, attribute, act. Buyers in Hong Kong and across Asia-Pacific — in insurance, ports and logistics, energy, mining, agriculture and infrastructure — should test any satellite proposal against that chain, not against a single headline specification.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Manufacturing pace",
          "kind": "p",
          "text": "The shipment also says something about manufacturing pace. Planet says it has just finished commissioning the 21 satellites it launched in the third quarter of 2026, including its first second-generation Pelican, Pelican-12, launched in October, and is already shipping 15 more, only about two months later. Its new Berlin facility, opened in the autumn of 2026, is designed to produce up to 60 Pelican satellites a year, with further Pelican launches planned for 2027. Planet also points to satellite services agreements supporting national security needs in Japan, Sweden and Germany, and notes that it brought the Swedish Armed Forces' first sovereign satellite to orbit in May, just over four months after that contract was signed. Those are company statements, and launch, commissioning and service entry still lie ahead for this shipment. But the direction is clear: dedicated capacity is becoming a product that can be delivered on commercial timescales, rather than a bespoke national programme measured in many years.",
          "items": []
        },
        {
          "n": "07",
          "heading": "Priority in Asia-Pacific",
          "kind": "p",
          "text": "For Asia-Pacific readers, the presence of a first Pelican for a Japanese group in this shipment matters for a practical reason. Sovereign and dedicated capacity is no longer a conversation confined to the United States and Europe. Regional operators are securing their own access, which will shape what data is available, on what terms, and with what priority when a crisis creates competing demand. Commercial buyers who assume that high-resolution imagery will always be available on demand, at the moment they need it, should ask who holds priority over the capacity they depend on.",
          "items": []
        },
        {
          "n": "08",
          "heading": "The right rung of the ladder",
          "kind": "p",
          "text": "None of this means every organisation needs three layers, or its own satellite. Most do not. It means the market now offers a ladder, and the sensible purchase is the rung that matches the decision, the risk and the response process behind it. One shipment of 15 satellites will not settle those choices for anyone. But as a picture of where Earth observation is heading — daily breadth, dedicated detail, and spectral evidence, built at manufacturing pace — it is a useful one to end the year on.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Sources: Planet Labs PBC via Business Wire, \"Planet Ships Pelican-13, Pelican-14, Tanager-3, and Flock 4K to Launch Site\" (18 December 2026). KANTAO is an authorised cooperation partner of SkySight (四象科技) for overseas market development of civil and commercial remote sensing data and spatial information services."
          ]
        }
      ]
    }
  },
  "resources/yaogan-51-electromagnetic-detection": {
    "zh-hk": {
      "category": "觀點",
      "title": "三顆衛星，測的是看不見的頻譜",
      "intro": "2026年12月24日22時27分，長征二號丙運載火箭在四川西昌衛星發射中心升空，將遙感五十一號01至03星送入預定軌道。新華社的公布一如既往簡短：衛星主要用於科學試驗、電磁環境探測等領域。這次任務是長征系列運載火箭的第689次飛行。",
      "date": "2026-12-25",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "評估衛星數據採購與供應可得性的保險、航運、能源、基建及政府相關團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月25日的公開報道，不構成投資、法律或技術建議。遙感五十一號的具體性能與數據產品未見公開，本文不作推測。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "看的不是影像，是信號",
          "kind": "p",
          "text": "這段簡短的官方描述，值得比平時多看一眼。公眾談地球觀測，談的多是影像：光學影像、雷達影像、分辨率、重訪周期。電磁環境探測看的是另一回事——現代基礎設施賴以運作的那一層看不見的無線電信號。感知這一層的衛星，問的不是地面長甚麼樣，而是頻譜正在發生甚麼：信號從哪裡來、如何傳播、干擾出現在哪裡，電磁環境隨時間和地點如何變化。",
          "items": []
        },
        {
          "n": "02",
          "heading": "與香港商業的關聯",
          "kind": "p",
          "text": "對香港的商業讀者來說，這件事的關聯是間接的，但並不遙遠。航運、航空、物流、能源網絡和金融基礎設施，全部跑在信號之上：衛星導航、通訊鏈路、雷達、授時。這些信號一旦受干擾、被壓制或被欺騙，成本很快就會浮現——船舶報告的位置與實際不符、港口運作放慢、保險公司對一趟航程的掌握出現缺口。一個國家投資從軌道上感知電磁環境，就是在投資對這一層的態勢掌握。由此並不能推論相關數據會變成商業產品，公布中也沒有任何這方面的跡象。但投資的方向本身說明，各國政府認為下一個資訊優勢在哪裡。",
          "items": []
        },
        {
          "n": "03",
          "heading": "三顆衛星，不宜過度解讀",
          "kind": "p",
          "text": "一次發射三顆衛星，同樣值得留意，但不宜過度解讀。多星部署已是建立感知能力的常規方式，因為單顆衛星對任何地點的觀測都是間歇性的；多顆衛星協同運作，可以看得更頻密、角度更多。這個邏輯適用於整個地球觀測，無論載荷是相機、雷達，還是聆聽頻譜的接收機。不能從發射公布推論的，是具體性能：遙感五十一號的分辨率、靈敏度、重訪間隔和數據產品均未公開，負責任的分析不應自行填補。",
          "items": []
        },
        {
          "n": "04",
          "heading": "分清三個問題",
          "kind": "p",
          "text": "事實上，這次發射給商業數據買家最有用的一課，是分清三個常被混為一談的問題。第一，發射了甚麼？這是已知的——三顆衛星、一枚火箭、明示的科學試驗與電磁環境探測任務。第二，它能做到甚麼？這大部分未公開，外界對具體能力的猜測應按猜測看待。第三，商業客戶能買到甚麼？按公布的證據，甚麼都買不到。一項國家任務入軌，不等於一份供應進入市場。",
          "items": []
        },
        {
          "n": "05",
          "heading": "發射能力不等於數據供應",
          "kind": "p",
          "text": "這個區分在亞太地區尤其重要。這裡發射節奏高，標題容易造成數據供應充裕的印象。長征系列走到第689次飛行，衡量的是發射能力和計劃成熟度，本身並不衡量商業數據的可得性。一顆在軌衛星與一份香港保險公司、航運商或基建業主可以簽約採購的產品之間，還隔著數據政策、授權路徑、任務規劃或檔案存取、處理流程、交付格式和服務條款。這些不存在，衛星對商業流程而言，與在月球背面沒有分別。",
          "items": []
        },
        {
          "n": "06",
          "heading": "「衛星數據」的定義正在變寬",
          "kind": "p",
          "text": "還有一個較安靜的含義。當感知從影像擴展到頻譜態勢，企業應留意的「衛星數據」定義正在變寬。航運集團的風險圖景，已經把光學與雷達影像和船舶追蹤信號放在一起；機場與港口營運者關心導航信號是否可信；擁有海上資產的能源企業，既關心物理變化，也關心通訊韌性。最終服務這些需求的商業產品，可能來自不同供應商、不同感測類型，但買家的問題正在趨同：我的系統告訴我的位置與事態，究竟可不可信？",
          "items": []
        },
        {
          "n": "07",
          "heading": "紀錄所能支持的範圍",
          "kind": "p",
          "text": "以上都不需要把遙感五十一號讀得比紀錄所能支持的更多。可核實的事實是：平安夜一次成功發射、三顆衛星、一項明示的電磁探測任務，以及一個龐大發射計劃的又一次累積。合理的推論是戰略層面的，而非技術層面的：主要航天國家如今把電磁環境視為需要從軌道持續測量的對象，與可見光和雷達所呈現的地球圖像並列。",
          "items": []
        },
        {
          "n": "08",
          "heading": "記兩本帳",
          "kind": "p",
          "text": "對香港讀者而言，實際做法是記兩本帳。一本記能力：誰發射了甚麼、明示用途是甚麼。另一本記可得性：甚麼數據真正可以授權、接入，並在商業決策中被依賴，且條款經得起法務與合規審查。遙感五十一號穩穩屬於第一本帳。這個市場裡真正重要的企業，是能把感知——影像、雷達，以及日益重要的頻譜態勢——從第一本帳搬進第二本帳，同時不假裝這一步已經完成。",
          "items": []
        },
        {
          "n": "09",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "資料來源：新華社經人民財訊報道《我國成功發射遙感五十一號01-03星》（2026年12月24日）；China in Space, \"Second Yaogan-51 Trio Enters Space From Xichang\"（2026年12月24日）。KANTAO 為四象科技授權合作方，負責中國大陸以外地區民用及商業遙感數據與空間信息服務的海外市場推廣。"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "Three Satellites for the Spectrum Nobody Sees",
      "intro": "At 22:27 Beijing time on 24 December 2026, a Long March 2C rocket lifted off from the Xichang Satellite Launch Center in Sichuan and placed three satellites — Yaogan-51 01, 02 and 03 — into their predetermined orbit. Xinhua's announcement was brief, as such announcements usually are: the satellites will be used mainly for scientific experiments and electromagnetic environment detection. The launch was the 689th flight of the Long March rocket family.",
      "date": "2026-12-25",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Insurance, shipping, energy, infrastructure and public-sector teams in Hong Kong and Asia-Pacific evaluating satellite data supply and availability.",
      "boundaryLabel": "Disclaimer",
      "boundary": "For general information only, summarising public reporting as of 25 December 2026. Not investment, legal or technical advice. No performance figures or data products for Yaogan-51 have been published, and none are inferred here. Hosted model inference by regional providers including KANTAO remains in preparation and is not a live service.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "Not pictures, but signals",
          "kind": "p",
          "text": "That short official description deserves more attention than it usually gets. Most public discussion of Earth observation is about pictures: optical imagery, radar imagery, resolution, revisit. Electromagnetic environment detection is about something else entirely — the invisible layer of radio signals that modern infrastructure depends on. Satellites that sense that layer are not primarily asking what the ground looks like. They are asking what the spectrum is doing: where signals originate, how they propagate, where interference appears, and how the electromagnetic environment changes over time and place.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Why Hong Kong businesses should care",
          "kind": "p",
          "text": "For commercial readers in Hong Kong, the relevance is indirect but real. Shipping, aviation, logistics, energy networks and financial infrastructure all run on signals — satellite navigation, communications links, radar, timing. When those signals are degraded, jammed or spoofed, the cost shows up quickly: a vessel's reported position stops matching reality, a port's operations slow, an insurer's picture of a voyage develops gaps. A state that invests in sensing the electromagnetic environment from orbit is investing in awareness of that layer. It does not follow that the resulting data becomes a commercial product. Nothing in the announcement suggests it will. But the direction of investment tells buyers where governments believe the next information advantage lies.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Three satellites, without overstating",
          "kind": "p",
          "text": "The choice of three satellites in a single launch is also worth noting, without overstating what is known. Multi-satellite deployments are now the normal way to build sensing capacity, because a single spacecraft sees any given place only intermittently. Several spacecraft, operated together, can observe more often and from more geometries. That general logic applies across Earth observation, whether the sensor is a camera, a radar or a receiver listening to the spectrum. What cannot be inferred from a launch announcement is performance: no resolution, sensitivity, revisit interval or data product has been published for Yaogan-51, and responsible analysis should not invent any.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Three questions buyers must separate",
          "kind": "p",
          "text": "This is, in fact, the most useful discipline the launch offers commercial data buyers: separating three questions that are often blurred. First, what was launched? That is known — three satellites, one rocket, a stated mission in scientific experiments and electromagnetic environment detection. Second, what can it do? That is largely undisclosed, and outside speculation about specific capabilities should be treated as speculation. Third, what can a commercial customer buy? On the evidence of the announcement, nothing. A state mission entering orbit is not supply entering a market.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Launch capacity is not data availability",
          "kind": "p",
          "text": "That distinction matters in Asia-Pacific, where launch cadence is high and headlines can create an impression of abundant available data. China's Long March family reaching its 689th flight is a measure of launch capacity and programme maturity. It is not, by itself, a measure of commercial data availability. Between a satellite in orbit and a product a Hong Kong insurer, shipping operator or infrastructure owner can contract for, there must be a data policy, a licensing route, tasking or archive access, processing, delivery formats and service terms. Where those do not exist, the satellite might as well be on the far side of the Moon as far as a commercial workflow is concerned.",
          "items": []
        },
        {
          "n": "06",
          "heading": "\"Satellite data\" is getting wider",
          "kind": "p",
          "text": "There is a second, quieter implication. As sensing moves beyond imagery into spectrum awareness, the definition of \"satellite data\" that businesses should monitor is widening. A shipping group's risk picture already combines optical and radar imagery with vessel-tracking signals. An aviation or port operator cares about navigation-signal integrity. An energy company with offshore assets cares about both physical change and communications resilience. The commercial products that eventually serve those needs may come from different providers and different sensor types, but the buyer's question is converging: can I trust what my systems are telling me about where things are and what is happening to them?",
          "items": []
        },
        {
          "n": "07",
          "heading": "What the record supports",
          "kind": "p",
          "text": "None of this requires reading more into Yaogan-51 than the record supports. The verifiable facts are a successful launch on Christmas Eve, three satellites, a stated electromagnetic detection mission, and another increment in a very large launch programme. The reasonable inference is strategic, not technical: major space powers now treat the electromagnetic environment as something to be measured continuously from orbit, alongside the visible and radar pictures of the Earth.",
          "items": []
        },
        {
          "n": "08",
          "heading": "Keep two ledgers",
          "kind": "p",
          "text": "For Hong Kong readers, the practical takeaway is to keep two ledgers. In one, record capability: what is being launched, by whom, and for what stated purpose. In the other, record availability: what data can actually be licensed, integrated and relied upon in a commercial decision, with terms that survive legal and compliance review. Yaogan-51 belongs firmly in the first ledger. The businesses that will matter in this market are those that can move sensing — imagery, radar and, increasingly, spectrum awareness — from the first ledger into the second, without pretending the transfer has already happened.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Sources: Xinhua via People's Finance, \"China successfully launches Yaogan-51 01-03 satellites\" (24 December 2026); China in Space, \"Second Yaogan-51 Trio Enters Space From Xichang\" (24 December 2026). KANTAO is an authorised cooperation partner of SkySight (四象科技) for overseas market development of civil and commercial remote sensing data and spatial information services."
          ]
        }
      ]
    }
  },

  "resources/jeju-satellite-data-cluster": {
    "zh-hk": {
      "category": "觀點",
      "title": "濟州押注衛星數據，不只造衛星",
      "intro": "2026年12月23日，韓華系統（Hanwha Systems）與濟州道政府簽署投資協議，計劃於2032年前向濟州太空產業投資逾1萬億韓元，按韓國報道引用的匯率約合7.46億美元，投資預計2027年啟動。範圍涵蓋衛星製造、運營、地面基礎設施與衛星數據服務，並延續雙方2023年7月已有的合作協議。",
      "date": "2026-12-24",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "評估衛星數據採購、供應多元化與產業選址的保險、航運、能源、基建及政府相關團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月24日的公開報道，不構成投資、法律或技術建議。投資協議為計劃安排，實際產能、產品與條款以韓華系統及濟州道政府正式公布與合約為準。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "構成比總金額更值得看",
          "kind": "p",
          "text": "比總金額更值得看的，是協議的構成。韓華系統計劃擴建位於西歸浦的濟州太空中心生產設施，量產自主研發的衛星，包括超高分辨率合成孔徑雷達（SAR）衛星；同時增建衛星通信關口站與地面站，支撐監測與影像服務。濟州一方則提供行政與財政支援，包括稅務優惠、研發資金，以及最高覆蓋合資格設備投資五成的補貼。雙方還將共同爭取濟州獲國家指定為專注衛星數據應用的太空產業集群。與濟州大學及當地航空航天高中的人才培訓、與約三十家本土供應商的合作，也一併寫進計劃。公告點名的應用方向包括氣候監測、環境管理、海洋觀測與災害管理。",
          "items": []
        },
        {
          "n": "02",
          "heading": "把整條鏈放在同一地點",
          "kind": "p",
          "text": "仔細讀，這不只是一次建廠公告，而是一次把整條鏈條放在同一地點的嘗試：造衛星、運營衛星、經地面站接收數據，再把數據做成應用出售。地球觀測的經濟賬，正是在這條鏈上算的。一顆沒有任務調度能力、沒有下行通道、沒有處理流程、沒有客戶的衛星，只是一件昂貴的軌道物品。把製造、地面設施與數據服務連成集群，目的就是減少交接環節中累積的成本、延誤與依賴。",
          "items": []
        },
        {
          "n": "03",
          "heading": "競爭轉向數據應用層",
          "kind": "p",
          "text": "這也是區域競爭方向的一個訊號。多年來，亞太太空競賽的公開敘事圍繞發射次數與衛星數量。濟州明言的目標不同：爭取成為衛星數據應用集群。那是最接近收入的一層——保險、航運、能源、基建業主與公共機構真正購買成果的那一層。看懂這一點的政府，不再只補貼硬件，而是補貼硬件周邊的生態：供應商、人才、地面段，以及錨定需求。",
          "items": []
        },
        {
          "n": "04",
          "heading": "含義一：供應多元化，但要用條件式",
          "kind": "p",
          "text": "對香港及亞太的衛星數據買家，有三點含義。第一是供應多元化。若區內新增的SAR製造產能最終形成持續生產，長遠可擴大全天候、晝夜皆可的雷達影像選擇——這正是颱風季節最關鍵的能力：光學衛星被雲層遮蔽之時，恰恰是洪水與損毀資訊最有價值之時。但條件式很重要。一份執行至2032年的投資協議是計劃，不是已交付的產能。買家應追蹤里程碑——設施落成、衛星產出、數據產品真正商業化供應——而不是把公告當作供應。",
          "items": []
        },
        {
          "n": "05",
          "heading": "含義二：取得條件在合約中決定",
          "kind": "p",
          "text": "第二是數據取得條件。韓華系統是國防與航空航天企業，其在韓國的SAR工作有深厚國防根源，包括本月較早前與韓國國防發展局簽署的小型SAR衛星星座合約。以國防為錨的產能，不會自動變成開放的商業供應。出口管制、任務優先次序、數據授權限制、政府優先徵用權，都會影響香港商業客戶實際能買到甚麼、延遲多久、衍生產品能否再分發。這些條款不會由一份投資公告決定，而是在合約中決定，應該及早問清。",
          "items": []
        },
        {
          "n": "06",
          "heading": "含義三：生態總成本，而非發射地理",
          "kind": "p",
          "text": "第三是競爭層面，而非技術層面。濟州開出的條件包括稅務優惠、最高五成的設備補貼、人才管道，以及共同爭取國家集群地位。這提醒我們：衛星數據企業選址看的是生態總成本，不是發射地理。香港的優勢在別處——資本、保險與金融客戶、法律基礎設施、貼近內地需求——這些是應用層與交易層的優勢，不是製造層的優勢。因此香港真正要回答的問題，不是能否複製濟州，而是能否守住濟州同樣在爭取的那一環：把區內任何地方建成的衛星產能，轉化為金融、保險、物流與基建決策可信賴的數據產品。",
          "items": []
        },
        {
          "n": "07",
          "heading": "公告承諾了甚麼、沒有承諾甚麼",
          "kind": "p",
          "text": "這一切都不需要誇大12月23日公告的內容。沒有新衛星發射，沒有數據產品定價，也沒有商業服務水平的承諾。承諾的是資金、地面基礎設施與為期六年的政策意圖，並設立聯合工作組協調進度與資金申請。在一個慣於先公布星座、後找融資的行業，這種踏實、多年度、公私合作的承諾，正因其不張揚而值得留意。",
          "items": []
        },
        {
          "n": "08",
          "heading": "集群才是策略",
          "kind": "p",
          "text": "衛星會登上照片。集群——工廠、地面站、供應商、受訓人才與數據客戶聚於一地——才是策略。濟州已經明白，地球觀測的持久價值不在擁有一顆衛星，而在掌控由衛星到決策的整條鏈。香港讀者應留意這座島能否建成這條鏈，並想清楚：香港打算握住其中哪一環。",
          "items": []
        },
        {
          "n": "09",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "Aju Press，〈Hanwha Systems plans $746 mln Jeju space investment〉，2026年12月23日。",
            "韓聯社報道（經Devdiscourse轉載），2026年12月23日；Asia Manufacturing Review，2026年12月23日。KANTAO為四象科技（SkySight）授權合作方，負責中國大陸以外地區民用及商業遙感數據與空間信息服務的海外市場推廣。"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "Jeju Bets on Satellite Data, Not Just Satellites",
      "intro": "On 23 December 2026, Hanwha Systems signed an investment agreement with the Jeju provincial government to invest more than one trillion won — about US$746 million at the rate cited in Korean reporting — in the island's space industry by 2032. The investment is scheduled to begin in 2027. It covers satellite manufacturing, operations, ground infrastructure and satellite data services, and it builds on an earlier cooperation agreement between the company and Jeju dating to July 2023.",
      "date": "2026-12-24",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Insurance, shipping, energy, infrastructure and public-sector teams in Hong Kong and Asia-Pacific evaluating satellite data supply, access terms and location strategy.",
      "boundaryLabel": "Disclaimer",
      "boundary": "For general information only, summarising public reporting as of 24 December 2026. Not investment, legal or technical advice. The investment agreement is a plan; actual capacity, products and terms are subject to formal announcements and contracts by Hanwha Systems and the Jeju provincial government. Hosted model inference by regional providers including KANTAO remains in preparation and is not a live service.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "The details matter more than the headline",
          "kind": "p",
          "text": "The details matter more than the headline number. Hanwha Systems plans to expand production facilities at its Jeju Space Center in Seogwipo to enable large-scale production of satellites it has developed itself, including ultra-high-resolution synthetic aperture radar (SAR) satellites. It also plans additional satellite communication gateways and ground stations to support monitoring and imagery services. Jeju, for its part, will pursue administrative and financial support, including tax incentives, research and development funding and subsidies covering up to half of eligible equipment investment. The two sides will also jointly seek national designation of Jeju as a space industry cluster specialising in satellite data applications. Training with Jeju National University and a local aerospace high school, and collaboration with roughly thirty domestic suppliers, complete the package. Applications named in the announcement include climate monitoring, environmental management, maritime observation and disaster management.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Assembling the full chain in one place",
          "kind": "p",
          "text": "Read carefully, this is not simply a factory announcement. It is an attempt to assemble, in one place, the full chain that turns hardware into a service: build the satellite, operate it, receive its data through ground stations, and sell applications built on that data. That chain is where the economics of Earth observation are decided. A satellite without tasking capacity, downlink access, processing pipelines and customers is an expensive object in orbit. A cluster that joins manufacturing to ground infrastructure and data services is trying to remove the hand-offs where cost, delay and dependence accumulate.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Competition moves to the data layer",
          "kind": "p",
          "text": "It is also a signal about where regional competition is moving. For years, the public contest in Asia-Pacific space has been framed around launches and satellite counts. Jeju's stated ambition is different: to be designated for satellite data applications. That is the layer closest to revenue — the layer where insurers, shipping operators, energy companies, infrastructure owners and public agencies actually buy outcomes. Governments that understand this are no longer subsidising hardware alone. They are subsidising the ecosystem around it: suppliers, skills, ground segment and anchor demand.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Implication one: supply diversification, on a conditional tense",
          "kind": "p",
          "text": "For Hong Kong and Asia-Pacific buyers of satellite data, three implications follow. The first is supply diversification. Additional SAR manufacturing capacity in the region, if it reaches sustained production, could over time widen the options for all-weather, day-and-night radar imagery — the capability that matters most during typhoon season, when optical satellites are blinded by cloud precisely when flood and damage information is most valuable. But the conditional tense matters. An investment agreement running to 2032 is a plan, not delivered capacity. Buyers should track milestones — facilities completed, satellites produced, data products actually offered commercially — rather than treating an announcement as supply.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Implication two: access terms are settled in contracts",
          "kind": "p",
          "text": "The second implication is about access terms. Hanwha Systems is a defence and aerospace company, and its SAR work in Korea has strong defence roots, including a small SAR satellite constellation contract signed with Korea's Agency for Defense Development earlier this month. Defence-anchored capacity does not automatically become open commercial supply. Export controls, tasking priorities, data licensing restrictions and government pre-emption rights can all shape what a commercial customer in Hong Kong can actually buy, at what latency, and with what rights to redistribute derived products. None of those terms is settled by an investment announcement. They are settled in contracts, and they should be asked about early.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Implication three: ecosystems, not launch geography",
          "kind": "p",
          "text": "The third implication is competitive rather than technical. Jeju is offering tax incentives, equipment subsidies of up to fifty per cent, workforce pipelines and a joint bid for national cluster status. That is a reminder that satellite data businesses choose locations on total ecosystem cost, not on launch geography. Hong Kong's advantages are different — capital, insurance and finance clients, legal infrastructure, and proximity to mainland demand — but they are advantages in the application and transaction layers, not in manufacturing. The practical question for Hong Kong is therefore not whether it can replicate Jeju. It is whether it can own the layer Jeju is also reaching for: turning regional satellite capacity, wherever it is built, into trusted data products for finance, insurance, logistics and infrastructure decisions.",
          "items": []
        },
        {
          "n": "07",
          "heading": "What was — and was not — announced",
          "kind": "p",
          "text": "None of this requires overstating what was announced on 23 December. No new satellite was launched, no data product was priced, and no commercial service level was committed. What was committed is money, land-side infrastructure and political intent over a six-year horizon, with a joint working group to coordinate schedules and funding applications. In an industry prone to announcing constellations before financing them, that kind of grounded, multi-year, public-private commitment deserves attention precisely because it is unglamorous.",
          "items": []
        },
        {
          "n": "08",
          "heading": "The cluster is the strategy",
          "kind": "p",
          "text": "The satellites will get the photographs. The cluster — factories, ground stations, suppliers, trained people and data customers in one place — is the strategy. Jeju has understood that the durable value in Earth observation sits not in owning a satellite, but in controlling the chain from satellite to decision. Hong Kong readers should watch whether the island can build that chain, and decide which link of it Hong Kong intends to hold.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Aju Press, \"Hanwha Systems plans $746 mln Jeju space investment\", 23 December 2026.",
            "Yonhap reporting via Devdiscourse, 23 December 2026; Asia Manufacturing Review, 23 December 2026. KANTAO is an authorised cooperation partner of SkySight (四象科技) for overseas market development of civil and commercial remote sensing data and spatial information services."
          ]
        }
      ]
    }
  },
  "resources/terra-retires-archive-value": {
    "zh-hk": {
      "category": "觀點",
      "title": "衛星退役，檔案不退役",
      "intro": "2026 年 11 月 30 日，NASA 的 Terra 衛星最後一次拍攝美國墨西哥灣沿岸，從德州海岸彎到密西西比河三角洲。這個選擇並非偶然：同一段海岸，正是 Terra 的 MODIS 儀器在 2000 年 2 月最早拍攝的畫面之一。12 月 1 日，Terra 停止收集科學數據，MODIS 是它五台儀器中最後關機的一台。NASA 計劃用剩餘燃料降低衛星軌道，並於 2027 年 1 月關閉全部系統。",
      "date": "2026-12-23",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "評估衛星數據採購與長期監測的保險、基建、大宗商品及政府相關團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月23日的公開報道，不構成投資、法律或技術建議。任務計劃以NASA公布為準，並可能變更。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "六年任務，運作近二十七年",
          "kind": "p",
          "text": "Terra 於 1999 年 12 月 18 日升空，是 NASA 地球觀測系統（EOS）的首顆旗艦衛星。原設計任務期只有六年，實際運作近二十七年，是計劃的四倍以上，長期把陸地、海洋與大氣當作一個相連的系統來觀測。NASA 表示，結束任務是因為航天器系統老化、軌道逐漸漂移。這是一個平靜的結局，但對購買衛星數據的商業用戶來說，背後有一課值得記住。",
          "items": []
        },
        {
          "n": "02",
          "heading": "有價值的是記錄，不是影像",
          "kind": "p",
          "text": "這一課是：地球觀測任務最有價值的部分，很少是任何一張單獨的影像，而是連續、可比對的記錄。一張高解像度影像可以把港口、洪水或工地拍得非常清楚，但它本身無法告訴你，眼前所見是否正常。要回答這個問題，需要同一個地方以同樣方式被觀測多年，才能把真實變化與雜訊分開，建立站得住腳的基準。Terra 近二十七年的穩定觀測，正是這種基準。這也是 NASA 把這批記錄形容為未來任務基礎的原因——航天器關機之後，檔案仍會繼續向科學界與公眾免費開放。",
          "items": []
        },
        {
          "n": "03",
          "heading": "單張影像回答不了的問題",
          "kind": "p",
          "text": "這一點的意義遠超氣候研究。想想亞洲的保險公司、基建業主、大宗商品交易商與政府部門，如今向衛星數據提出的問題：這段海岸線過去五年的後退速度，是否快過之前十五年？這個水庫的季節性水位下降，在歷史範圍之內還是之外？這個產區的植被壓力是異常，還是週期的一部分？這些問題，沒有一個能靠單次拍攝回答，無論影像多清晰。它們全部取決於檔案的深度、校準的一致性，以及新舊感測器之間交接是否誠實可靠。",
          "items": []
        },
        {
          "n": "04",
          "heading": "連續性才是最難的部分",
          "kind": "p",
          "text": "而連續性正是最難的部分，Terra 的退役把這一點暴露出來。NASA 指出，NOAA-20 與 NOAA-21 衛星上的 VIIRS 儀器正接續每日觀測記錄，Aqua 衛星亦繼續下午時段的 MODIS 觀測。但接替的儀器，不等於無縫的延續。不同感測器的量測方式不同，軌道會漂移，觀測時間會移動。因此，認真的數據用戶會花實在的功夫做交叉校準——證明數字上的變化反映地面上的變化，而不是儀器換了。跳過這一步的買家，或向無法解釋這一步的供應商採購的買家，有可能把決策建在假象之上。",
          "items": []
        },
        {
          "n": "05",
          "heading": "亞太買家要問的三件事",
          "kind": "p",
          "text": "對香港與亞太區讀者而言，實際啟示有三點。第一，評估任何衛星數據服務時，先問它背後的檔案：你關注的地區，可比對的覆蓋實際能追溯到多久以前？當時的拍攝條件如何？第二，問清楚感測器更替時如何處理連續性：新舊儀器之間有沒有重疊期？交接由誰驗證？第三，把 Terra 這類公開檔案視為分析基礎的一部分，而不是商業任務拍攝的免費替代品。兩者做的是不同的工作：公共任務提供長期、一致的基準；商業星座提供及時、針對性、高解像度的細節。最穩健的監測方案，會有意識地同時使用兩者。",
          "items": []
        },
        {
          "n": "06",
          "heading": "連續性要寫進合約",
          "kind": "p",
          "text": "還有一個關於依賴性的策略問題。Terra 能超出設計壽命二十年，是因為公共機構持續為其運作提供經費。商業星座面對的是另一套經濟邏輯：衛星會退役，公司會被收購，拍攝優先次序會改變。這不代表商業數據不可靠，但意味著連續性應該寫進合約，而不是假設它自然存在。如果供應商更換感測器、定價模式或股權，你的歷史記錄會怎樣？若答案不清楚，你正在建立的檔案，價值可能低於你正在購買的影像。",
          "items": []
        },
        {
          "n": "07",
          "heading": "真正複利增值的資產",
          "kind": "p",
          "text": "Terra 的最後一張影像，表面上只是熟悉海岸的又一次俯瞰，天空大體晴朗。它的意義，在於此前二十六年零九個月一張接一張可比對的俯瞰。航天器將於明年一月關機，它留下的記錄卻會在往後數十年繼續回答問題。在一個以解像度、重訪頻率與速度作賣點的行業裡，這一點值得記住：真正會複利增值的資產，不是那張照片，而是那份檔案。",
          "items": []
        },
        {
          "n": "08",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "NASA Earth Observatory, \"Terra's Parting Shot\", 17 December 2026.",
            "NASA Terra 任務頁面（2026年12月查閱）。KANTAO 為四象科技（SkySight）授權合作方，負責中國大陸以外地區民用及商業遙感數據與空間信息服務的海外市場推廣。"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "The Satellite Retires. The Archive Does Not.",
      "intro": "On 30 November 2026, NASA's Terra satellite imaged the United States Gulf Coast one last time, from the Texas Coastal Bend to the Mississippi River Delta. The scene was a deliberate bookend: the same stretch of coast was among the first that Terra's MODIS instrument captured in February 2000. On 1 December, Terra stopped collecting science data. MODIS was the last of its five instruments to be powered down, and NASA plans to use the spacecraft's remaining fuel to lower its orbit before switching off all systems in January 2027.",
      "date": "2026-12-23",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Insurance, infrastructure, commodity and public-sector teams in Hong Kong and Asia-Pacific evaluating satellite data procurement and long-term monitoring.",
      "boundaryLabel": "Disclaimer",
      "boundary": "For general information only, summarising public reporting as of 23 December 2026. Not investment, legal or technical advice. Mission plans are as described by NASA and may change. Hosted model inference by regional providers including KANTAO remains in preparation and is not a live service.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "A six-year mission that ran for nearly twenty-seven",
          "kind": "p",
          "text": "Terra launched on 18 December 1999 as the first flagship of NASA's Earth Observing System. It was designed as a six-year mission. It operated for nearly twenty-seven — more than four times its planned life — observing land, oceans and atmosphere as one connected system. NASA cited ageing spacecraft systems and a drifting orbit in its decision to end the mission. That is an unremarkable ending for a remarkable record, and it carries a lesson that commercial buyers of satellite data should not miss.",
          "items": []
        },
        {
          "n": "02",
          "heading": "The record, not the image",
          "kind": "p",
          "text": "The lesson is that the most valuable part of an Earth observation mission is rarely any single image. It is the unbroken, comparable record. A single high-resolution scene can show a port, a flood or a construction site in impressive detail. It cannot, by itself, tell you whether what you are seeing is normal. For that you need the same place observed the same way, over years, so that change can be separated from noise and a baseline can be defended. Terra's nearly twenty-seven years of consistent observation is precisely that kind of baseline, which is why NASA describes the record as a foundation for future missions — and why the archive will remain freely available to scientists and the public after the spacecraft itself is switched off.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Questions a single scene cannot answer",
          "kind": "p",
          "text": "This matters well beyond climate research. Consider the questions that insurers, infrastructure owners, commodity traders and public agencies in Asia now ask of satellite data. Has this coastline retreated faster in the last five years than in the previous fifteen? Is this reservoir's seasonal drawdown within its historical range, or outside it? Is vegetation stress in this growing region an anomaly, or part of a cycle? None of these can be answered from a single acquisition, however sharp. All of them depend on archive depth, consistent calibration, and honest continuity between one sensor generation and the next.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Continuity is the harder problem",
          "kind": "p",
          "text": "That continuity is the harder problem, and Terra's retirement exposes it. NASA notes that VIIRS instruments on the NOAA-20 and NOAA-21 satellites are carrying the daily observation record forward, and that its Aqua satellite continues afternoon MODIS observations. But a successor instrument is not automatically a seamless continuation. Different sensors measure differently; orbits drift; observation times shift. Serious data users therefore spend real effort on cross-calibration — proving that a change in the numbers reflects a change on the ground, not a change in the instrument. Buyers who skip that work, or who buy from providers that cannot explain it, risk building decisions on artefacts.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Three questions for buyers in Asia",
          "kind": "p",
          "text": "For Hong Kong and Asia-Pacific readers, the practical implications are threefold. First, when evaluating any satellite data service, ask about the archive behind it: how far back does comparable coverage of your area of interest actually go, and under what conditions was it collected? Second, ask how continuity is handled when sensors change — what overlap exists between old and new instruments, and who validates the join? Third, treat open public archives such as Terra's as part of your analytical foundation rather than as a free substitute for commercial tasking. The two do different jobs. Public missions provide the long, consistent baseline; commercial constellations provide timely, targeted, high-resolution detail. The strongest monitoring programmes use both, deliberately.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Contract for continuity, do not assume it",
          "kind": "p",
          "text": "There is also a strategic point about dependence. Terra outlived its design life by two decades because a public agency kept funding its operations. Commercial constellations answer to different economics: satellites are retired, companies are acquired, tasking priorities change. None of that makes commercial data unreliable, but it does mean that continuity should be contracted for, not assumed. What happens to your historical record if a provider changes its sensor, its pricing model or its ownership? If the answer is unclear, the archive you are building may be worth less than the images you are buying.",
          "items": []
        },
        {
          "n": "07",
          "heading": "The asset that compounds",
          "kind": "p",
          "text": "Terra's final image is, on its surface, just another view of a familiar coastline, mostly cloud-free. Its significance lies in the twenty-six years and nine months of comparable views that precede it. The spacecraft will be switched off in January. The record it created will keep answering questions for decades. In an industry that markets resolution, revisit and speed, that is worth remembering: the asset that compounds is not the picture. It is the archive.",
          "items": []
        },
      {
          "n": "08",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "NASA Earth Observatory, \"Terra's Parting Shot\", 17 December 2026.",
            "NASA Terra mission pages, accessed December 2026. KANTAO is an authorised cooperation partner of SkySight (四象科技) for overseas market development of civil and commercial remote sensing data and spatial information services."
          ]
        }
      ]
    }
  },
  "resources/jsat-penguin-owning-tasking": {
    "zh-hk": {
      "category": "觀點",
      "title": "通訊營運商，買下自己的眼睛",
      "intro": "一顆還未升空的衛星，有時比已在軌的更能說明行業走向。12月21日，SKY Perfect JSAT 宣布，旗下新一代地球觀測衛星系列的首顆衛星 JSAT Penguin-1 已完成出廠前檢查，並運往加州范登堡太空軍基地，準備搭乘 SpaceX 即將執行的 Transporter-19 共乘任務升空。這顆衛星向 Planet Labs 採購，將由集團旗下 JSAT Beyond Innovation LLC 持有。",
      "date": "2026-12-22",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "評估專屬衛星容量與調度權的保險、港口、基建及政府相關團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月22日的公開報道，不構成投資、法律或技術建議。JSAT Penguin-1 尚未發射，星座計劃、規格與服務條款以營運商公布為準，並可能變更。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "名字背後的商業決定",
          "kind": "p",
          "text": "名字取得輕鬆。公司解釋，企鵝習慣群體協作，正如星座中的多顆衛星共同觀測地球；而供應商 Planet 一向以鳥類為衛星命名。名字背後的商業決定卻一點不輕鬆。SKY Perfect JSAT 以衛星通訊起家，如今選擇自有地球觀測衛星，並計劃在首顆之後繼續擴充，組建自己的星座，而不是只轉售別人拍下的影像。",
          "items": []
        },
        {
          "n": "02",
          "heading": "公開規格與同批衛星",
          "kind": "p",
          "text": "公開規格很簡潔：質量 250 公斤、30 厘米級解像度，收納狀態下高約一米多。Planet 三天前的公告提供了有用的背景：同一批運往范登堡的，還有兩顆第二代 Pelican 衛星，其中首顆正是為 SKY Perfect JSAT 集團建造；另有負責甲烷與二氧化碳監測的高光譜衛星 Tanager-3，以及一批支援 Planet 每日全球監測的小型 SuperDove。換言之，同一班共乘火箭上，載著對同一個問題的幾種不同答案：按自己的時間表看地球，究竟值多少？",
          "items": []
        },
        {
          "n": "03",
          "heading": "優先權才是主題",
          "kind": "p",
          "text": "這個問題，才是「企鵝」公告的真正主題。影像本身愈來愈像大宗商品：存檔深厚、調度平台齊備，一名在香港的分析師，要買區內任何港口、工業區或海岸線近期的高解像度影像，並不困難。真正難以在貨架上買到的，是優先權——當颱風登陸、橋樑出現異常位移，或客戶要求在指定時段內拍下指定地點時，你的需求是排在隊伍最前面，還是只是排進隊伍裡。",
          "items": []
        },
        {
          "n": "04",
          "heading": "賣的是觀測過程的控制權",
          "kind": "p",
          "text": "SKY Perfect JSAT 公布的目標正指向這一點。集團希望在「需要觀測的時間和地點」提供高解像度觀測；隨星座擴大，對特定地區作更頻密的覆蓋；並以靈活的衛星操作，在正確時機拍下目標。它還希望提供一體化服務，由衛星調度、影像獲取，一路做到數據分析與應用，面向災害應對、基礎設施監測，以及安全與防務。仔細讀，這不是賣照片的計劃，而是賣「觀測過程的控制權」，再附上分析。",
          "items": []
        },
        {
          "n": "05",
          "heading": "Planet 的星座服務生意",
          "kind": "p",
          "text": "Planet 一方，則正在把供應這種控制權做成一門生意。其 Constellation Services 模式為客戶提供專屬 Pelican 容量，直至完整星座擁有權，公司稱這是比自行研建更快的自有能力之路。Planet 提到已與日本、瑞典、德國簽訂支援國家安全需求的衛星服務協議，其柏林新廠房設計年產最多 60 顆 Pelican。無論是否接受這套行銷語言，產業訊號都很清楚：高解像度衛星正變成一條可量產的產品線，買家是打算營運它們的營運商與政府，不再只是發明它們的公司。",
          "items": []
        },
        {
          "n": "06",
          "heading": "市場分成兩層",
          "kind": "p",
          "text": "對香港與亞太讀者而言，啟示不是每家保險公司、港口營運商或基建基金都該買衛星——大多數不應該。啟示是市場正在分成兩層：一層買影像與分析服務，競爭在詮釋能力；另一層買「有保證的使用權」——專屬容量、調度權、數據控制——競爭在確定性。「企鵝」計劃屬於第二層，它的進展，將是檢驗這種確定性價值的一個好試金石，尤其當買家是商業營運商而非政府的時候。",
          "items": []
        },
        {
          "n": "07",
          "heading": "已發生與未發生",
          "kind": "p",
          "text": "同時也要分清甚麼已發生、甚麼未發生。Penguin-1 通過了出廠檢查並已付運，但尚未發射。SKY Perfect JSAT 對後續步驟說得很明確：先做初步健康與安全檢查，再進行校準，然後獲取並驗證觀測數據，其後再添置更多衛星。星座在這些步驟完成之前只是一個承諾；要等第二、第三顆衛星入軌並協同工作，才成為真正的能力。任何買家評估同類方案時，都應把這條次序放在心上，問清楚眼前的提案究竟走到哪一步。",
          "items": []
        },
        {
          "n": "08",
          "heading": "實務問題",
          "kind": "p",
          "text": "實務問題由此而來。當兩個客戶同時需要同一顆衛星，誰掌握調度優先權，又如何以文件訂明？原始數據與衍生產品歸誰所有，能否未經額外許可便分享予保險公司、貸款方或監管機構？在影像被用於工程或理賠決定之前，會提供甚麼校準與驗證證據？衛星與地面系統日常由誰營運；若一顆衛星故障或在替代衛星升空前退役，服務連續性如何保障？這些問題都不會出現在解像度數字裡，卻決定了「有保證的使用權」是否真實。",
          "items": []
        },
        {
          "n": "09",
          "heading": "亞太的再平衡",
          "kind": "p",
          "text": "對這個地區而言，還有更廣的一層。亞太從不缺觀測自身的理由：颱風與洪水、繁忙航道、填海海岸、老化基建，以及集中在高風險地帶的受保資產。過去，覆蓋本區的觀測能力多由區外擁有、按景購買。JSAT Penguin 這類計劃顯示一種漸進的再平衡：區內營運商開始自有至少部分所依賴的容量，並把衛星調度視為一項營運資產。",
          "items": []
        },
        {
          "n": "10",
          "heading": "結語",
          "kind": "p",
          "text": "正如公司不無幽默地指出，企鵝不會飛。但一群企鵝有組織、有耐性，總能到達要去的地方。這恰好形容地球觀測的走向：由單顆明星衛星，轉向艦隊、隊列與優先權。價值將愈來愈不屬於擁有最銳利相機的人，而屬於能保證在關鍵時刻拍到正確地點的正確影像——並在事後證明這幅影像值得信任的人。",
          "items": []
        },
      {
          "n": "11",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "SKY Perfect JSAT Corporation, \"SKY Perfect JSAT Names Its Next-Generation Earth Observation Satellite 'JSAT Penguin'\", 21 December 2026. https://en.skyperfectjsat.space/en/news/20261221",
            "Planet Labs PBC, \"Planet Ships Pelican-13, Pelican-14, Tanager-3, and Flock 4K to Launch Site\", 18 December 2026. https://investors.planet.com/news/news-details/2026/Planet-Ships-Pelican-13-Pelican-14-Tanager-3-and-Flock-4K-to-Launch-Site/default.aspx"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "A Communications Operator Buys Its Own Eyes",
      "intro": "A satellite that has not yet launched can still tell you where an industry is going. On 21 December, SKY Perfect JSAT announced that JSAT Penguin-1, the first in a new series of Earth observation satellites, had completed its pre-shipment inspection and been sent to Vandenberg Space Force Base in California. It is due to fly on SpaceX's upcoming Transporter-19 rideshare mission. The satellite was procured from Planet Labs and will be owned by JSAT Beyond Innovation LLC, a SKY Perfect JSAT Group company.",
      "date": "2026-12-22",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Insurance, port, infrastructure and government-related teams in Hong Kong and Asia-Pacific evaluating dedicated satellite capacity and tasking rights.",
      "boundaryLabel": "Disclaimer",
      "boundary": "For general information only, summarising public reporting as of 22 December 2026. Not investment, legal or technical advice. JSAT Penguin-1 has not yet launched; constellation plans, specifications and service terms are as described by the operators and may change. Hosted model inference by regional providers including KANTAO remains in preparation and is not a live service.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "The business decision behind the name",
          "kind": "p",
          "text": "The name is light — penguins cooperate in groups, much as constellation satellites work together, and Planet has a tradition of naming spacecraft after birds. The business decision underneath is not. SKY Perfect JSAT built its name in satellite communications. It is now choosing to own Earth observation spacecraft, expand the series beyond the first unit, and build a constellation of its own rather than simply reselling imagery collected by others.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Published specification and the same shipment",
          "kind": "p",
          "text": "The published specification is concise: a mass of 250 kilograms and 30 cm-class resolution. Planet's announcement three days earlier adds context: the same shipment included two second-generation Pelican satellites, the first built for the SKY Perfect JSAT Group, alongside Tanager-3, a hyperspectral spacecraft for methane monitoring, and smaller SuperDoves for daily global monitoring. One rideshare, in other words, carries several answers to the same question: what is it worth to look at the Earth on your own schedule?",
          "items": []
        },
        {
          "n": "03",
          "heading": "Priority is the real subject",
          "kind": "p",
          "text": "That question is the real subject of the Penguin announcement. Imagery itself is increasingly a commodity. Archives are deep, tasking marketplaces exist, and a competent analyst in Hong Kong can buy a recent high-resolution scene of almost any port, industrial estate or coastline in the region. What cannot be bought off the shelf so easily is priority: the assurance that when a typhoon makes landfall, a bridge shows unexpected movement, or a client needs a specific site imaged inside a specific window, your request goes to the front of the queue rather than into it.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Selling control over the observing process",
          "kind": "p",
          "text": "SKY Perfect JSAT's stated aims point exactly there. The group says it wants high-resolution observation \"when and where observations are needed\", more frequent coverage of specific areas as the constellation grows, and agile operations that capture target locations at the right time. It also wants an integrated offer, from tasking and image acquisition through to data analysis and use, aimed at disaster response, infrastructure monitoring, and security and defence. Read carefully, that is not a plan to sell pictures. It is a plan to sell control over the observing process, with analysis attached.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Planet's constellation-services business",
          "kind": "p",
          "text": "Planet is building a business around supplying that control. Its Constellation Services model offers dedicated Pelican capacity up to full constellation ownership, which it describes as a faster route to sovereign capability than building independently. It cites agreements supporting national security needs in Japan, Sweden and Germany, and a Berlin facility designed to produce up to 60 Pelicans a year. The industrial signal is clear: high-resolution satellites are becoming a manufactured product line, ordered by operators and governments that intend to run them.",
          "items": []
        },
        {
          "n": "06",
          "heading": "A market separating into two tiers",
          "kind": "p",
          "text": "For Hong Kong and Asia-Pacific readers, the lesson is not that every insurer, port operator or infrastructure fund should buy a satellite. Most should not. The lesson is that the market is separating into two tiers. In one tier, customers buy imagery and analytics as a service, and compete on interpretation. In the other, customers buy assured access — dedicated capacity, tasking rights, data control — and compete on certainty. The Penguin programme sits in the second tier, and its progress will be a useful test of how much that certainty is worth when the buyer is a commercial operator rather than a government.",
          "items": []
        },
        {
          "n": "07",
          "heading": "What has and has not happened",
          "kind": "p",
          "text": "It is also worth being precise about what has and has not happened. Penguin-1 has passed a factory inspection and been shipped. It has not launched, and SKY Perfect JSAT is explicit about the sequence that follows: initial health and safety checks, then calibration, then acquisition and validation of observation data, with additional satellites to follow. A constellation is a promise that only becomes a capability after those steps, and after the second and third spacecraft are in orbit and working together. Buyers evaluating similar offers from any vendor should hold that sequence in mind and ask where, exactly, a given proposal sits on it.",
          "items": []
        },
        {
          "n": "08",
          "heading": "The practical questions",
          "kind": "p",
          "text": "The practical questions follow from there. Who controls tasking when two customers want the same satellite at the same time, and how is that priority documented? Who owns the raw data and the derived products, and can they be shared with an insurer, lender or regulator without further permission? What calibration and validation evidence will be provided before the imagery is relied on for engineering or claims decisions? Who operates the spacecraft and the ground segment day to day, and what happens to service continuity if a satellite fails or reaches end of life before its replacement flies? None of these questions appears in a resolution figure, and all of them determine whether assured access is real.",
          "items": []
        },
        {
          "n": "09",
          "heading": "A gradual rebalancing in Asia-Pacific",
          "kind": "p",
          "text": "There is a wider point for this region. Asia-Pacific has no shortage of reasons to observe itself: typhoons, floods, dense shipping lanes, reclaimed coastlines and insured assets in exposed places. Much of the observing capacity over the region has historically been owned elsewhere and bought by the scene. Programmes like JSAT Penguin suggest a gradual rebalancing, in which regional operators own part of the capacity they depend on and treat tasking as an operational asset.",
          "items": []
        },
        {
          "n": "10",
          "heading": "Conclusion",
          "kind": "p",
          "text": "A penguin, as the company cheerfully notes, cannot fly. But a group of them, organised and persistent, gets where it needs to go. That is a fair description of where Earth observation is heading: away from single heroic spacecraft and towards fleets, queues and priorities. The value will belong less to whoever owns the sharpest camera, and more to whoever can guarantee the right image, of the right place, at the moment it matters — and prove afterwards that it can be trusted.",
          "items": []
        },
        {
          "n": "11",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "SKY Perfect JSAT Corporation, \"SKY Perfect JSAT Names Its Next-Generation Earth Observation Satellite 'JSAT Penguin'\", 21 December 2026. https://en.skyperfectjsat.space/en/news/20261221",
            "Planet Labs PBC, \"Planet Ships Pelican-13, Pelican-14, Tanager-3, and Flock 4K to Launch Site\", 18 December 2026. https://investors.planet.com/news/news-details/2026/Planet-Ships-Pelican-13-Pelican-14-Tanager-3-and-Flock-4K-to-Launch-Site/default.aspx"
          ]
        }
      ]
    }
  },
  "resources/insar-foundation-model-ground-motion": {
    "zh-hk": {
      "category": "觀點",
      "title": "AI學會看地面如何移動，而不只是它長甚麼樣",
      "intro": "大多數為地球觀測而建的人工智能，學的是影像。它們被訓練去辨認海岸線、屋頂、船隻、農田和道路——也就是地表從上空看起來的樣子。本週發布的一個模型，起點完全不同。它不學外觀，它學移動。",
      "date": "2026-12-21",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "關注地面形變監測的基建、保險、融資及資產管理團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月21日的公開報道與論文，不構成投資、法律或技術建議。InFORM 為研究模型，性能與適用範圍以作者公布為準；任何災害或損壞評估用途須先以獨立紀錄驗證。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "InFORM 模型",
          "kind": "p",
          "text": "來自弗吉尼亞理工大學及合作機構的研究人員，發布了名為 InFORM 的模型，全名是 InSAR Foundation Model for Observation and Risk Monitoring（用於觀測與風險監測的 InSAR 基礎模型）。根據 12 月 15 日上載 arXiv、並於 12 月 20 日被報道的論文，該模型以約 5.75 億條 InSAR 位移時間序列訓練——即地面上個別測點隨時間移動的長期紀錄。",
          "items": []
        },
        {
          "n": "02",
          "heading": "InSAR 的難題",
          "kind": "p",
          "text": "InSAR，即干涉合成孔徑雷達，透過比較重複的雷達衛星觀測來量度地面形變。它早已用於追蹤城市沉降、斜坡與斷層移動、火山形變，以及基建緩慢的沉降。困難從來不是取得一次量度，而是如何理解數以百萬計參差不齊、時有中斷的歷史紀錄——它們在不同地方、為不同目的記錄，存放在本來就不是為互通而設計的檔案庫裏。",
          "items": []
        },
        {
          "n": "03",
          "heading": "模型如何訓練",
          "kind": "p",
          "text": "這正是 InFORM 想解決的問題。模型是一個緊湊的 Transformer，主版本約有 490 萬個參數，另有一個 58 萬參數的輕量版本；訓練方式是遮起一段位移歷史的其中一部分，讓模型學習填補。訓練數據涵蓋八個形變領域，包括城市、海岸、火山、地震帶和受沉降影響的乾旱地區，來源包括歐洲地面運動服務（European Ground Motion Service）和 COMET LiCSAR 等。模型為每條時間序列輸出一組緊湊的數字表示——實際上，就是該測點如何移動的「指紋」。",
          "items": []
        },
        {
          "n": "04",
          "heading": "一套編碼器，多項任務",
          "kind": "p",
          "text": "研究團隊表示，同一套編碼器其後可用於多項任務：重建缺失的觀測、預測未來的位移、把移動模式相近的地點分組，以及偵測行為在何時改變。這一點重要，是因為地面形變工作通常是逐個項目度身訂造的：一個城市的沉降研究、一條走廊的斜坡研究、一個地區的斷層研究，往往由專家各自從零開始。如果移動方式能有一套共享的表示方法，並且經得起驗證，這些研究便有機會更容易互相比較、起步成本也更低。",
          "items": []
        },
        {
          "n": "05",
          "heading": "測試結果與限制",
          "kind": "p",
          "text": "已報道的測試結果令人鼓舞，但限制也很清楚。在未被納入預訓練的卡斯卡迪亞俯衝帶，模型在六組未見過的 Sentinel-1 數據集上，預測誤差為 4.85 至 4.93 毫米；與「假設不變」的簡單預測相比，180 天的誤差改善 10.6%，365 天改善 17.2%，但 90 天則未有改善。在里奇克萊斯特（Ridgecrest），模型在未獲提供事件標籤的情況下，偵測到的最強變化點中，有 69.4% 落在 2019 年地震前後 30 天內。而在洛杉磯和香港，研究人員利用這些指紋，把移動模式相近的地區分組。",
          "items": []
        },
        {
          "n": "06",
          "heading": "香港結果須小心閱讀",
          "kind": "p",
          "text": "香港這個結果，值得小心閱讀。它不代表模型已經評估了香港的樓宇、斜坡或填海土地，也不是一個災害預警產品。作者自己說得很清楚：不同領域之間的誤差差異很大；模型目前是逐個地點獨立分析，不考慮鄰近測點；任何用於災害或損壞評估的用途，都必須先以獨立紀錄驗證。在一座密集的垂直城市裏，一個測點可能落在屋頂、路面或斜坡上，驗證這一步不是形式，而是實質工作本身。",
          "items": []
        },
        {
          "n": "07",
          "heading": "對亞太資產持有者的意義",
          "kind": "p",
          "text": "即便如此，這個方向與香港及亞太區的資產持有者息息相關。區內大量建設位於填海土地、人工斜坡和鬆軟的沿岸地質之上；保險、融資和營運所依賴的資產，其價值都建基於一個假設——地面是不動的。港口、鐵路走廊、隧道、水塘、數據中心和海濱發展項目，都背負着同一個緩慢浮現的問題，而單一次測量無法回答：這個地點在移動嗎？速度多快？是甚麼模式？模式有沒有在改變？InSAR 檔案庫其實已經能協助回答，欠缺的，是一套實用的方法，去篩選極大量的歷史紀錄，先把異常的那些交到人類專家手上。",
          "items": []
        },
        {
          "n": "08",
          "heading": "篩選，而非取代專家",
          "kind": "p",
          "text": "這種篩選角色，正是 InFORM 一類模型可能站得住的位置——不是取代岩土工程判斷，而是為它排優先次序。基建持有者不需要地圖上每個測點的預測；它需要的是一份站得住腳的短名單：哪些地區的移動方式與同類不同、哪條走廊的模式在某個日期之後改變、哪個地點的歷史與日後需要介入處理的地方相似。這樣使用時，模型的產出是一個分流工具，價值以節省的專家工時和提早發現的問題來衡量，而不是以宣傳式的準確率數字來衡量。",
          "items": []
        },
        {
          "n": "09",
          "heading": "買方應問的問題",
          "kind": "p",
          "text": "因此，買方應該問一些不時髦的問題。模型在與我們相近的地形上，曾以哪些獨立紀錄驗證——水準測量、GNSS，還是現場儀器？測點如何歸屬到樓宇、地面和斜坡？在雷達回波稀疏或含糊的地方會如何處理？在我們真正用來做規劃的預測期距上，誤差應預期是多少，與簡單假設「維持現狀」相比如何？衍生出的指紋和警示歸誰所有，能否連同原始時間序列一併匯出，交給保險公司、貸款方或審計人員？而當模型標示出一個變化，議定的下一步是甚麼——現場巡查、儀器覆核，還是只是等下一次衛星過境再看？",
          "items": []
        },
        {
          "n": "10",
          "heading": "開放與可檢查",
          "kind": "p",
          "text": "開放性在這裏有幫助。InFORM 的源代碼以 Apache 2.0 授權在 GitHub 上公開；團隊亦以 CC BY 4.0 發布了約 99 GB（壓縮後）的嵌入數據——須遵守原始 InSAR 數據集的條款——並提供一個可在空間上探索這些數據的檢視工具。這不代表模型已可直接投入生產，但代表它可被檢查。在一個監測宣稱往往難以審核的市場裏，這是一個實質的分別。",
          "items": []
        },
        {
          "n": "11",
          "heading": "結語",
          "kind": "p",
          "text": "地球觀測常常以「更清晰的影像」來銷售。InFORM 提醒我們，一些最有價值的衛星數據根本不是影像，而是漫長而安靜的變化紀錄。教人工智能大規模閱讀這些紀錄，不會令地面停止移動；但它或許能幫助擁有、承保和維護地面上資產的人，更早察覺。而更早察覺，往往正是省下金錢的地方。",
          "items": []
        },
        {
          "n": "12",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "Geoinformatics, \"InFORM: open InSAR foundation model for ground motion\", 20 December 2026. https://www.geoinformatics.com/inform-open-ai-model-learns-from-575-million-insar-time-series/",
            "Tiwari et al., \"InFORM: InSAR Foundation Model for Observation and Risk Monitoring\", arXiv:2612.24040, submitted 15 December 2026. https://arxiv.org/abs/2612.24040"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "AI Learns How the Ground Moves, Not Just How It Looks",
      "intro": "Most artificial intelligence built for Earth observation learns from pictures. It is trained to recognise coastlines, rooftops, ships, crops and roads — what the surface looks like from above. A model released this week takes a different starting point. It does not learn appearance at all. It learns movement.",
      "date": "2026-12-21",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Infrastructure, insurance, lending and asset-management teams in Hong Kong and Asia-Pacific evaluating ground-deformation monitoring.",
      "boundaryLabel": "Disclaimer",
      "boundary": "For general information only, summarising public reporting and the cited paper as of 21 December 2026. Not investment, legal or technical advice. InFORM is a research model; performance and scope are as described by its authors, and any hazard or damage-assessment use requires validation against independent records. Hosted model inference by regional providers including KANTAO remains in preparation and is not a live service.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "The InFORM model",
          "kind": "p",
          "text": "Researchers from Virginia Tech and partner institutions have released InFORM, short for InSAR Foundation Model for Observation and Risk Monitoring. According to a paper posted on arXiv on 15 December and reported on 20 December, the model was trained on about 575 million InSAR displacement time series — long records of how individual points on the ground have moved over time.",
          "items": []
        },
        {
          "n": "02",
          "heading": "The InSAR problem",
          "kind": "p",
          "text": "InSAR, or interferometric synthetic aperture radar, compares repeated radar satellite observations to measure ground deformation. It is already used to track subsidence in cities, movement on slopes and faults, volcanic deformation and the slow settling of infrastructure. The difficulty has never been collecting one measurement. It is making sense of millions of uneven, interrupted histories, recorded in different places, for different reasons, in archives that were not designed to work together.",
          "items": []
        },
        {
          "n": "03",
          "heading": "How the model is trained",
          "kind": "p",
          "text": "That is the problem InFORM is built to address. The model is a compact Transformer — about 4.9 million parameters in its main version, with a lighter 0.58-million-parameter variant — trained by hiding parts of a displacement history and learning to fill them in. Its training data span eight deformation domains, including cities, coasts, volcanoes, earthquake zones and arid areas affected by subsidence, drawing on sources such as the European Ground Motion Service and COMET LiCSAR. The output for each time series is a compact numerical representation: in effect, a fingerprint of how that point has been moving.",
          "items": []
        },
        {
          "n": "04",
          "heading": "One encoder, several tasks",
          "kind": "p",
          "text": "One encoder, the team reports, can then be used for several tasks: reconstructing missing observations, forecasting future displacement, grouping places with similar motion, and detecting when behaviour changed. That matters because ground-motion work is usually bespoke. A subsidence study for one city, a slope study for one corridor and a fault study for one region are typically built separately, by specialists, from scratch. A shared representation of movement could, if it holds up, make those studies easier to compare and cheaper to start.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Test results and limits",
          "kind": "p",
          "text": "The reported tests are encouraging, with clear limits. In Cascadia, a subduction zone excluded from pretraining, forecasts on six unseen Sentinel-1 datasets had errors of 4.85 to 4.93 millimetres. The model beat a simple no-change forecast by 10.6% at 180 days and 17.2% at 365 days, though not at 90 days. At Ridgecrest, 69.4% of the strongest detected change points fell within 30 days of the 2019 earthquake, without the model being given event labels. And in Los Angeles and Hong Kong, the fingerprints were used to group areas showing similar patterns of motion.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Reading the Hong Kong result carefully",
          "kind": "p",
          "text": "That Hong Kong result deserves a careful reading. It does not mean the model has assessed Hong Kong's buildings, slopes or reclaimed land, and it is not a hazard product. The authors themselves are explicit: errors vary strongly between domains, the model currently analyses each location on its own without considering neighbouring points, and any use for hazard or damage assessment first needs validation against independent records. In a dense vertical city, where a measurement point may sit on a roof, a road or a slope, that validation step is not a formality. It is the work.",
          "items": []
        },
        {
          "n": "07",
          "heading": "What it means for Asia-Pacific asset owners",
          "kind": "p",
          "text": "Even so, the direction is relevant to Hong Kong and Asia-Pacific asset owners. The region builds heavily on reclaimed land, cut slopes and soft coastal ground, and it insures, lends against and operates assets whose value depends on ground that is assumed to stay still. Ports, rail corridors, tunnels, reservoirs, data centres and waterfront developments all carry a slow-moving question that a single survey cannot answer: is this site moving, how fast, in what pattern, and is that pattern changing? InSAR archives can already help answer it. What has been missing is a practical way to screen very large numbers of histories and bring the unusual ones to a human expert first.",
          "items": []
        },
        {
          "n": "08",
          "heading": "Triage, not a replacement for experts",
          "kind": "p",
          "text": "That screening role is where a model like InFORM could earn its place — not replacing geotechnical judgement, but prioritising it. An infrastructure owner does not need a prediction for every point on a map. It needs a defensible shortlist: these areas move differently from their peers, this corridor's pattern changed after a certain date, this site's history resembles places that later required intervention. Used that way, the output is a triage tool, and its value is measured in expert hours saved and problems found earlier, not in headline accuracy.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Questions buyers should ask",
          "kind": "p",
          "text": "Buyers should therefore ask unfashionable questions. Against what independent records — levelling, GNSS, site instrumentation — has the model been validated in terrain like ours? How are measurement points attributed to buildings, ground and slopes, and what happens where radar returns are sparse or ambiguous? What error should we expect at the forecast horizon we actually plan on, and how does that compare with a simple persistence assumption? Who owns the derived fingerprints and alerts, and can they be exported with their underlying time series for an insurer, lender or auditor? And when the model flags a change, what is the agreed next step — a site inspection, an instrument check, or merely another look at the next satellite pass?",
          "items": []
        },
        {
          "n": "10",
          "heading": "Open and inspectable",
          "kind": "p",
          "text": "Openness helps here. The InFORM source code is available on GitHub under the Apache 2.0 licence, and the team has published roughly 99 gigabytes of compressed embeddings under CC BY 4.0, subject to the terms of the original InSAR datasets, with a viewer for exploring them spatially. That does not make the model production-ready, but it does make it inspectable — a meaningful difference in a market where monitoring claims are often difficult to audit.",
          "items": []
        },
        {
          "n": "11",
          "heading": "Conclusion",
          "kind": "p",
          "text": "Earth observation is often sold as sharper pictures. InFORM is a reminder that some of the most valuable satellite data are not pictures at all, but long, quiet records of change. Teaching AI to read those records at scale will not stop the ground moving. It may, however, help the people who own, insure and maintain what stands on it notice sooner — and noticing sooner is usually where the money is saved.",
          "items": []
        },
        {
          "n": "12",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Geoinformatics, \"InFORM: open InSAR foundation model for ground motion\", 20 December 2026. https://www.geoinformatics.com/inform-open-ai-model-learns-from-575-million-insar-time-series/",
            "Tiwari et al., \"InFORM: InSAR Foundation Model for Observation and Risk Monitoring\", arXiv:2612.24040, submitted 15 December 2026. https://arxiv.org/abs/2612.24040"
          ]
        }
      ]
    }
  },
  "resources/sar-analytics-night-cloud-monitoring": {
    "zh-hk": {
      "category": "觀點",
      "title": "夜裡和雲下也要看見：雷達判讀走進監測工作流程",
      "intro": "光學衛星影像有一個明顯弱點：它需要日光，也需要大致晴朗的天空。對要盯船舶動向的港口營運商、要評估颱風登陸影響的保險公司，或要在風暴後檢查偏遠設施的基建業主來說，資訊最關鍵的時刻，往往正是光學影像最難取得的時刻。12月17日宣布的一項合作，正是衝著這個缺口而來。",
      "date": "2026-12-20",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "關注全天候監測的港口、航運、保險、能源、物流及基建團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月20日的公開報道，不構成投資、法律或技術建議。Sentry 雷達自動判讀為供應商公布的計劃功能，預計2027年1月推出，性能與條款以供應商公布為準，並可能變更。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "Vantor 與 SATIM 的整合",
          "kind": "p",
          "text": "Vantor 表示，將透過與波蘭公司 SATIM 的整合，把合成孔徑雷達（SAR）影像的自動判讀加入其 AI 持續監測方案 Sentry。SATIM 專門從事雷達影像的自動分析。SAR 是一種主動式雷達技術：衛星不是記錄反射的陽光，而是主動發射微波脈衝，再以回波拼出影像。正因如此，雷達影像可以在夜間和厚雲之下採集——這些正是普通相機無能為力的條件。",
          "items": []
        },
        {
          "n": "02",
          "heading": "真正重要的是判讀層",
          "kind": "p",
          "text": "商業上真正重要的，不是雷達本身，而是判讀這一層。Sentry 用戶此前已可透過 Vantor 與 Umbra 的既有合作訂購和查看雷達影像；做不到的，是讓系統自動把影像中的目標找出來。按公布內容，SATIM 的 OREC 引擎將在雷達影像中自動偵測和分類數以百計不同類型的船舶、飛機和地面車輛，把用戶目前要靠人手完成的工作自動化。Vantor 表示，這項功能將於2027年1月在 Sentry 上線——這是計劃中的推出時間，並非今日已經可用的服務。",
          "items": []
        },
        {
          "n": "03",
          "heading": "進入同一個工作流程",
          "kind": "p",
          "text": "Sentry 本身由 Vantor 的 Tensorglobe 平台驅動，按公司描述，可同時監測數以千計的地點，包括港口、機場和關鍵基礎設施；它把自動衛星任務排程與 AI 結合，新影像一到便即時分析，偵測目標、識別變化、生成報告，並標記需要人工覆核的活動。把雷達自動判讀加進來，等於讓 SAR 進入與光學影像相同的工作流程，而不是留作一個要分析員另外打開、解讀、再人手對照的獨立產品。",
          "items": []
        },
        {
          "n": "04",
          "heading": "瓶頸在人力，不只在採集",
          "kind": "p",
          "text": "這一點才是真正的重點。正如 SATIM 行政總裁 Jacek Strzelczyk 在公布中所說，監測的地點越多、頻率越高，產生的影像就越多，但負責覆核的分析員並不會隨之增加。持續監測的瓶頸很少只在採集本身，而在把採集結果變成決策所需的人力時間。監測計劃每多加一種傳感器——光學、雷達、熱紅外、訊號——這份負擔便成倍增加，除非偵測和分類能夠自動化，結果進入同一條隊列、同一套警報和同一條審計軌跡。",
          "items": []
        },
        {
          "n": "05",
          "heading": "香港與亞太的具體場景",
          "kind": "p",
          "text": "對香港和亞太區讀者而言，應用場景十分具體。本區的港口、航道和能源碼頭要在季候風雲層和颱風季節中運作，而這正是光學重訪最不可靠的時候。承保海事、能源和財產風險的保險及再保險公司，需要知道船舶有否移動、設施有否停運、活動有否恢復——這類證據若不必等到下一個晴朗的早晨，價值便高得多。物流集團、機場營運商和分散式基建的業主面對同一道算術：漏掉一次變化的代價通常大於影像本身的成本，但靠分析員逐張人手覆核每一次採集，根本無法擴展規模。",
          "items": []
        },
        {
          "n": "06",
          "heading": "雷達不是光學的替代品",
          "kind": "p",
          "text": "這並不意味雷達可以取代光學影像。雷達影像與照片的呈現方式不同，解讀較不直觀，分類表現亦取決於目標類型、幾何條件和環境。公布稱 OREC 的偵測和分類準確度高，但與任何供應商的說法一樣，買家應追問：準確度如何量度、用甚麼數據量度、誤報率是多少。一套產生無人信任之警報的監測流程，比沒有警報更差，因為它消耗的正是它本應節省的分析員時間。",
          "items": []
        },
        {
          "n": "07",
          "heading": "五項盡職審查",
          "kind": "p",
          "text": "由此可以整理出一份實用的盡職審查清單，適用於任何採購全天候監測的機構，不論身在香港還是其他地方。第一，工作流程：光學與雷達的偵測結果是否進入同一個系統、同一套地點定義和報告格式，還是兩條分開的資訊流？第二，證據鏈：分析員能否由一則警報點回底層採集、其時間和傳感器，並把記錄匯出給保險公司、貸款方、核數師或監管機構？第三，表現：對買家真正關心的目標類別，在與買家場地相近的條件下，偵測率和誤報率有甚麼實證？第四，任務排程與延遲：雲層籠罩時，雷達採集多快可以排程和交付，客戶相對其他需求享有甚麼優先次序？第五，數據權利：影像和衍生偵測結果歸誰所有，可以與誰分享？",
          "items": []
        },
        {
          "n": "08",
          "heading": "由賣影像到賣受監測地點",
          "kind": "p",
          "text": "Vantor 與 SATIM 的整合，是其中一家供應商對這些問題的答案，預計1月推出。更廣泛的訊號是結構性的。地球觀測正由「賣影像」轉向「賣受監測的地點」：一份明確的資產清單，跨傳感器持續盯守，自動偵測，由人覆核例外情況，而不是逐個像素看原始影像。仍以偶爾買一張圖片的方式採購衛星數據的買家——只用光學、看天氣行事——應預期自己能拿出的證據，與競爭對手、交易對手和監管機構假設他們應知的事情之間，差距會愈來愈大。",
          "items": []
        },
        {
          "n": "09",
          "heading": "不是持續監測，而是好天氣抽樣",
          "kind": "p",
          "text": "夜晚和雲層在亞洲不是邊緣情況，而是半個日曆和大半的天氣。日落便停、一下雨便停的監測，不是持續監測，而是好天氣抽樣。這個行業如今正按此建造產品，並按此定價。",
          "items": []
        },
        {
          "n": "10",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "Vantor / SATIM，《Vantor and SATIM Partner to Expand Space-based Monitoring at Night and Through Clouds》，Business Wire，2026年12月17日。https://www.morningstar.com/news/business-wire/20261217202873/vantor-and-satim-partner-to-expand-space-based-monitoring-at-night-and-through-clouds",
            "Satellite Evolution，《Vantor and SATIM partner to expand space-based monitoring at night and through clouds》，2026年12月18日。https://www.satelliteevolution.com/post/vantor-and-satim-partner-to-expand-space-based-monitoring-at-night-and-through-clouds"
          ]
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "Seeing Through Night and Cloud: SAR Analytics Joins the Monitoring Workflow",
      "intro": "Optical satellite imagery has an obvious weakness: it needs daylight and a reasonably clear sky. For a port operator watching vessel movements, an insurer assessing a typhoon landfall, or an infrastructure owner checking a remote site after a storm, the moment information matters most is often the moment optical imagery is least available. A partnership announced on 17 December speaks directly to that gap.",
      "date": "2026-12-20",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Port, shipping, insurance, energy, logistics and infrastructure teams in Hong Kong and Asia-Pacific evaluating all-weather monitoring.",
      "boundaryLabel": "Disclaimer",
      "boundary": "For general information only, summarising public reporting as of 20 December 2026. Not investment, legal or technical advice. Automated SAR analysis in Sentry is a planned vendor capability due in January 2027; performance and terms are as described by the vendor and may change. Hosted model inference by regional providers including KANTAO remains in preparation and is not a live service.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "The Vantor–SATIM integration",
          "kind": "p",
          "text": "Vantor said it will add automated synthetic aperture radar (SAR) imagery analysis to Sentry, its AI-powered persistent monitoring solution, through an integration with SATIM, a Polish company specialising in automated SAR analysis. SAR is an active radar technique: instead of recording reflected sunlight, the satellite transmits microwave pulses and builds an image from the echoes. That is why radar imagery can be collected at night and through heavy cloud cover, conditions that defeat conventional cameras.",
          "items": []
        },
        {
          "n": "02",
          "heading": "The analysis layer is the point",
          "kind": "p",
          "text": "The technical detail that matters commercially is not the radar itself, but the analysis layer. Sentry users could already order and view SAR imagery through Vantor's existing partnership with Umbra; what they could not do was have the objects in that imagery found for them automatically. According to the announcement, SATIM's OREC engine will detect and classify hundreds of different types of vessels, aircraft and ground vehicles in SAR imagery, automating work that users currently perform manually. Vantor says the capability will be available in Sentry in January 2027 — a planned release date, not a live service today.",
          "items": []
        },
        {
          "n": "03",
          "heading": "One workflow, not a separate product",
          "kind": "p",
          "text": "Sentry itself, powered by Vantor's Tensorglobe platform, is described as monitoring thousands of sites simultaneously — ports, airfields and critical infrastructure among them — combining automated satellite tasking with AI that analyses new imagery as it arrives, detects objects, identifies changes, generates reports and flags activity for review. Adding automated radar analysis puts SAR into the same workflow as optical imagery, rather than leaving it as a separate product that an analyst must open, interpret and reconcile by hand.",
          "items": []
        },
        {
          "n": "04",
          "heading": "The bottleneck is analyst time",
          "kind": "p",
          "text": "That last point is the real story. As SATIM's chief executive Jacek Strzelczyk put it in the announcement, monitoring more sites more often generates more imagery, but not more analysts to review it. The bottleneck in persistent monitoring is rarely collection alone; it is the human time required to turn collections into decisions. Every additional sensor type added to a monitoring programme — optical, radar, thermal, signals — multiplies that burden unless detection and classification are automated and the results arrive in one queue, with one set of alerts and one audit trail.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Concrete cases in Hong Kong and Asia-Pacific",
          "kind": "p",
          "text": "For Hong Kong and Asia-Pacific readers, the use cases are concrete. The region's ports, shipping lanes and energy terminals operate through monsoon cloud and typhoon season, precisely when optical revisit is least reliable. Insurers and reinsurers underwriting marine, energy and property risk need to know whether vessels moved, whether a facility shut down, and whether activity resumed — evidence that is far more valuable when it does not wait for the next clear morning. Logistics groups, airport operators and owners of dispersed infrastructure face the same arithmetic: the cost of a missed change is usually larger than the cost of the imagery, but the cost of analysts manually reviewing every collection does not scale.",
          "items": []
        },
        {
          "n": "06",
          "heading": "SAR is not a replacement for optical",
          "kind": "p",
          "text": "None of this makes SAR a replacement for optical imagery. Radar images look different from photographs, interpretation is less intuitive, and classification performance depends on the object types, geometries and conditions involved. The announcement claims high accuracy for OREC's detection and classification, but, as with any vendor claim, buyers should ask how that accuracy was measured, on what data, and with what false-alarm rate. A monitoring workflow that generates alerts nobody trusts is worse than no alerts at all, because it consumes the scarce analyst time it was meant to save.",
          "items": []
        },
        {
          "n": "07",
          "heading": "A five-point diligence list",
          "kind": "p",
          "text": "That suggests a practical diligence list for any organisation buying all-weather monitoring, in Hong Kong or elsewhere. First, workflow: do optical and radar detections arrive in the same system, with the same site definitions and reporting, or as separate feeds? Second, evidence: can an analyst click from an alert back to the underlying collection, its time and its sensor, and export that record for an insurer, lender, auditor or regulator? Third, performance: what detection and false-alarm rates are demonstrated for the object classes the buyer actually cares about, in conditions resembling the buyer's sites? Fourth, tasking and latency: when cloud closes in, how quickly can a radar collection be tasked and delivered, and what priority does the customer hold against competing demand? Fifth, data rights: who owns the imagery and the derived detections, and who may they be shared with?",
          "items": []
        },
        {
          "n": "08",
          "heading": "From selling images to selling monitored sites",
          "kind": "p",
          "text": "The Vantor–SATIM integration is one vendor's answer to those questions, due in January. The broader signal is structural. Earth observation is moving from selling images to selling monitored sites: a defined list of assets, watched continuously across sensor types, with automated detection and a human reviewing exceptions rather than raw pixels. Buyers who still procure satellite data as occasional picture purchases — optical only, weather permitting — should expect a growing gap between what they can evidence and what competitors, counterparties and regulators will assume they know.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Fair-weather sampling is not persistent monitoring",
          "kind": "p",
          "text": "Night and cloud are not edge cases in Asia. They are half the calendar and much of the weather. Monitoring that stops at sunset or at the first rain band is not persistent monitoring; it is fair-weather sampling. The industry is now building, and pricing, accordingly.",
          "items": []
        },
        {
          "n": "10",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Vantor / SATIM, \"Vantor and SATIM Partner to Expand Space-based Monitoring at Night and Through Clouds\", Business Wire, 17 December 2026. https://www.morningstar.com/news/business-wire/20261217202873/vantor-and-satim-partner-to-expand-space-based-monitoring-at-night-and-through-clouds",
            "Satellite Evolution, \"Vantor and SATIM partner to expand space-based monitoring at night and through clouds\", 18 December 2026. https://www.satelliteevolution.com/post/vantor-and-satim-partner-to-expand-space-based-monitoring-at-night-and-through-clouds"
          ]
        }
      ]
    }
  },
  "resources/planet-15-satellites-dedicated-capacity": {
    "zh-hk": {
      "category": "觀點",
      "title": "十五顆衛星，三種生意：買家買的是產能",
      "intro": "# 十五顆衛星，三種生意：買家買的是產能",
      "date": "2026-12-19",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "關注專屬衛星產能與地球觀測採購的保險、能源、港口、物流及基建團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月19日的公開報道，不構成投資、法律或技術建議。衛星性能與服務條款為營運方公布口徑，可能變更。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "同批三種航天器",
          "kind": "p",
          "text": "12月18日，Planet Labs 沒有發射衛星，卻做了一件對數據買家可能更重要的事：把十五顆衛星運往加州范登堡太空軍基地，準備搭乘 SpaceX 即將進行的 Transporter-19 共乘任務。一批貨運、三種航天器，正好是三種答案，回答同一問題——客戶到底在買甚麼。",
          "items": []
        },
        {
          "n": "02",
          "heading": "一份產品目錄",
          "kind": "p",
          "text": "最受注目的，是 Pelican-13 與 Pelican-14 兩顆第二代 Pelican 衛星。按 Planet 公布的設計，第二代可拍攝 30 厘米級影像，較第一代的 50 厘米級再進一步；其中一顆是首顆為 SKY Perfect JSAT Group 提供的第二代 Pelican，公司亦明言，這是它首次為「專屬產能」客戶交付 30 厘米級衛星。同批還有 Tanager-3，是 Planet 與非牟利組織 Carbon Mapper 合作建造的第三顆高光譜衛星，專門探測甲烷與二氧化碳的點源排放；最後是十二顆 SuperDove 組成的 Flock 4K，用來補充每日全球監測的 PlanetScope 星座。",
          "items": []
        },
        {
          "n": "03",
          "heading": "專屬產能值得亞洲留意",
          "kind": "p",
          "text": "把這批衛星當成一份產品目錄來看，商業地球觀測的走向便一目了然。SuperDove 代表最原始的模式：高頻率、大範圍監測，以訂閱形式出售，價值在於看見隨時間發生的變化，而非單一畫面的細節。Tanager 代表分析型模式：一台專門儀器——按 Planet 的說法，426 個連續光譜波段、約 5 納米光譜解像度、30 米空間解像度——產出的不是照片，而是量度結果，即甲烷羽流的位置與來源。Planet 表示，Tanager 任務至今已探測到來自 6,117 個獨特來源的 17,927 條甲烷羽流，並經 Carbon Mapper 的公開平台發布。Pelican 則代表第三種、也是最新的一種模式：專屬產能。客戶不再只是向一個共享星座買影像，而是取得屬於自己的、保證可用的衛星產能。",
          "items": []
        },
        {
          "n": "04",
          "heading": "含意遠不止於防務",
          "kind": "p",
          "text": "第三種模式值得亞洲留意。按 Planet 的描述，其 Constellation Services 由專屬使用權延伸至整個星座的擁有權，讓政府與商業營運者按需取得影像，並掌控數據接收與保安。Planet 已與日本、瑞典及德國簽訂支援國家安全的衛星服務協議；今年5月，簽約後四個多月，它便把瑞典武裝部隊首顆主權衛星送入軌道。今次 JSAT 的衛星把同一邏輯延伸至日本商業營運者：有速度與掌控權，毋須從零建造星座。",
          "items": []
        },
        {
          "n": "05",
          "heading": "採購對話已改變",
          "kind": "p",
          "text": "對香港與亞太區而言，含意遠不止於防務。為颱風、洪水與營業中斷定價的保險公司，需要覆蓋整個組合的每日變化紀錄，也需要在事故後定點拍攝港口、工業區或海岸線。能源、航運與基建業主須證明甲烷排放，而不只是估算；可供第三方查核的量度，與自行申報，是兩個等級的證據。港口與物流營運者亦逐漸明白，危機時的瓶頸不是檔案庫有沒有影像，而是能否即時指派衛星拍攝自己的資產、優先權多高、交付條款能否通過合規審核。",
          "items": []
        },
        {
          "n": "06",
          "heading": "速度提高審查標準",
          "kind": "p",
          "text": "正因如此，由出售影像轉向出售產能，徹底改變了採購時的對話。仍在比較每平方公里存檔影像價格的買家，問的是昨天的問題。今天真正重要的，是合約與營運層面的問題：客戶實際擁有多高的拍攝優先權？當兩名客戶爭同一趟過境時如何處理？影像及其形成的檔案歸誰所有，能否與保險公司、貸款人、核數師或監管機構分享？數據如何交付與加密、受哪個司法管轄區規管？交付時延有何承諾，雲層遮擋或拍攝失敗如何處理？若衛星延誤、性能下降甚至損失，又有何連續性保證？這些問題沒有放諸四海皆準的答案，更不應憑宣傳冊自行假設；專屬產能方案之間的真正分別，恰恰就在這些條款上。",
          "items": []
        },
        {
          "n": "07",
          "heading": "清晰的訊號",
          "kind": "p",
          "text": "生產速度是故事的另一半。Planet 剛完成第三季 21 顆衛星的調試入役，包括10月的 Pelican-12；兩個月後再運送兩顆同型衛星。其柏林新廠房設計產能為每年最多 60 顆 Pelican，2027年亦計劃更多發射。這種節奏讓替補產能與以月計算的交付成為合理要求，也提高了審查標準：運到發射場是里程碑，入軌調試與持續拍攝表現仍須實證。",
          "items": []
        },
        {
          "n": "08",
          "heading": "買的是保證可用的產能",
          "kind": "p",
          "text": "十五顆運往范登堡的衛星，本身不會改變任何一張香港的資產負債表。但這批貨運的結構，是一個清晰的訊號：每日監測、專門量度與專屬高解像度產能，正匯合為同一個採購決定；而率先行動的客戶——在日本、在歐洲——買的是保證可用的使用權與掌控權，不是照片。仍把衛星數據當作偶爾買一張影像的亞太區保險、能源、港口與基建業主，應該預期：競爭對手，以至日後的監管機構與交易對手，都會問一句——為甚麼？",
          "items": []
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "Fifteen Satellites, Three Businesses: Capacity Is the Product",
      "intro": "# Fifteen Satellites, Three Businesses: Capacity Is the Product",
      "date": "2026-12-19",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Insurance, energy, port, logistics and infrastructure teams in Hong Kong and Asia-Pacific evaluating dedicated satellite capacity and Earth-observation procurement.",
      "boundaryLabel": "Disclaimer",
      "boundary": "For general information only, summarising public reporting as of 19 December 2026. Not investment, legal or technical advice. Satellite performance and service terms are as described by the operator and may change. Hosted model inference by regional providers including KANTAO remains in preparation and is not a live service.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "What is on the manifest",
          "kind": "p",
          "text": "Planet Labs launched nothing on 18 December. It did something that may matter more to buyers of Earth-observation data: it shipped fifteen satellites to Vandenberg Space Force Base, ahead of SpaceX's upcoming Transporter-19 rideshare. One shipment, three spacecraft types, three answers to what a customer is actually buying.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Three models in one shipment",
          "kind": "p",
          "text": "The headline items are Pelican-13 and Pelican-14, two second-generation Pelican satellites designed to capture imagery in the 30-centimetre class, up from the 50-centimetre class of the first generation. One of them is the first Gen 2 Pelican for SKY Perfect JSAT Group, and Planet describes the shipment as the first time it is delivering 30 cm class satellites for dedicated-capacity customers. Alongside them sits Tanager-3, the third hyperspectral spacecraft Planet is building with the nonprofit Carbon Mapper, designed to detect methane and carbon dioxide point sources. Completing the manifest are twelve SuperDoves, Flock 4K, to refresh the daily, global PlanetScope monitoring fleet.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Dedicated capacity in Asia",
          "kind": "p",
          "text": "Read as a product catalogue, the shipment is a map of where commercial Earth observation is going. The SuperDoves represent the original model: frequent, wide-area monitoring sold as a subscription, valuable because it shows change over time rather than detail in a single frame. Tanager represents the analytical model: a specialised instrument — 426 contiguous spectral bands at roughly 5 nm spectral resolution and 30 m spatial resolution, by Planet's description — whose output is not a picture but a measurement, in this case methane plumes. Planet says the Tanager mission has so far detected 17,927 methane plumes from 6,117 unique sources, published through Carbon Mapper's public portal. The Pelicans represent the third and newest model: dedicated capacity, in which the customer does not simply buy images from a shared fleet but obtains assured access to its own satellite capacity.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Beyond defence",
          "kind": "p",
          "text": "That third model deserves attention in Asia. Planet's Constellation Services, as described by the company, range from dedicated access to full constellation ownership, giving governments and commercial operators on-demand imagery and control over how data is received and secured. Planet says it has signed satellite services agreements supporting national security needs with Japan, Sweden and Germany, and in May brought the Swedish Armed Forces' first sovereign satellite to orbit just over four months after signing. The JSAT satellite extends that logic to a Japanese commercial operator: speed and control, without building a constellation from scratch.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Procurement questions change",
          "kind": "p",
          "text": "For Hong Kong and Asia-Pacific readers, the commercial implications run well beyond defence. Insurers and reinsurers pricing typhoon, flood and business-interruption risk increasingly need two things at once: a daily record of change across a whole portfolio, and high-resolution tasking over a specific port, industrial estate or coastline after an event. Energy companies, shipping groups and infrastructure owners face growing pressure to evidence methane and other emissions, not merely estimate them; a hyperspectral measurement that a third party can inspect is a different class of evidence from a self-reported figure. Port operators, logistics groups and property owners, meanwhile, are learning that the binding constraint in a crisis is rarely whether imagery exists somewhere in an archive. It is whether they can task a satellite over their asset, at the resolution they need, with priority over other customers, and receive the data under terms their compliance team accepts.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Pace raises the diligence bar",
          "kind": "p",
          "text": "That is why the shift from selling imagery to selling capacity changes the procurement conversation. A buyer comparing archive prices per square kilometre is asking yesterday's question. The questions that matter now are contractual and operational. What tasking priority does the customer actually hold, and what happens when two customers want the same pass? Who owns the imagery and the archive it creates, and can it be shared with insurers, lenders, auditors or regulators? How is data delivered and secured, and under which jurisdiction? What latency is committed, how are cloudy or failed collects handled, and what continuity is promised if a satellite is delayed, degraded or lost? None of these questions has a universal answer, and none should be assumed from a brochure. They are precisely the points on which dedicated-capacity offers differ.",
          "items": []
        },
        {
          "n": "07",
          "heading": "The signal in the shipment",
          "kind": "p",
          "text": "The pace is the other half of the story. Planet has just finished commissioning the 21 satellites it launched in the third quarter, including Pelican-12 in October — and two months later is shipping two more Gen 2 Pelicans. Its Berlin facility, opened this autumn, is designed to produce up to 60 Pelicans a year, with more launches planned for 2027. That cadence changes what customers can ask for: replacement capacity and delivery in months, not programme cycles. It also raises the diligence bar: shipment to a launch site is a milestone, not yet a service, until commissioning and sustained tasking are demonstrated in orbit.",
          "items": []
        },
        {
          "n": "08",
          "heading": "Buying assured access",
          "kind": "p",
          "text": "Fifteen satellites on a truck to Vandenberg will not, by themselves, change any Hong Kong balance sheet. But the structure of the shipment is a clear signal. Daily monitoring, specialised measurement and dedicated high-resolution capacity are converging into a single procurement decision, and the customers moving first — in Japan and in Europe — are buying assured access and control, not pictures. Asia-Pacific insurers, energy groups, ports and infrastructure owners who still buy satellite data as an occasional image purchase should expect their competitors, and eventually their regulators and counterparties, to ask why.",
          "items": []
        }
      ]
    }
  },
  "resources/metop-sg-b1-weather-data-infrastructure": {
    "zh-hk": {
      "category": "觀點",
      "title": "Metop-SG-B1發射叫停：氣象數據是基礎設施",
      "intro": "歐洲下一顆極軌氣象衛星，今晨沒有離開地面。阿麗亞娜6號原定於12月18日00:36（UTC，即香港時間早上08:36）從法屬圭亞那庫魯升空，搭載歐洲氣象衛星組織（EUMETSAT）的MetOp-SG-B1，約65分鐘後送入太陽同步軌道。結果，發射在倒數尾聲因發射場問題被叫停——這是NASASpaceFlight的報道用語。截至本文寫作時，報道尚未公布新的發射日期。",
      "date": "2026-12-18",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "關注氣象與地球觀測數據連續性的保險、航運、航空、能源及金融團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至2026年12月18日的公開報道，不構成投資、法律或技術建議。發射安排可能變更，請以EUMETSAT、ESA及Arianespace公布為準。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "叫停不是失敗",
          "kind": "p",
          "text": "叫停不是失敗，而是系統按設計運作：在地面發現的問題，總比在軌道上發現便宜。但這一幕提醒了一件亞太企業很少計入成本的事：保險、航運、航空、能源交易和港口營運每天依賴的天氣預報，背後只靠少數幾顆極軌衛星、少數幾款火箭、少數幾個發射場。其中一環暫停，整條鏈都會感受到——不是即時斷供，而是每一份預報背後的連續性規劃被迫改寫。",
          "items": []
        },
        {
          "n": "02",
          "heading": "補齊一對衛星",
          "kind": "p",
          "text": "MetOp-SG-B1的重要性，在於它要補齊一對衛星。它是第二代MetOp的第二顆，也是首顆「B型」衛星，將與2025年8月發射的MetOp-SG-A1搭檔。整個計劃以三對A/B衛星接力，在未來二十年維持歐洲的極軌氣象能力，接替2006、2012和2018年發射的第一代MetOp。其中MetOp-A已於2021年退役，MetOp-B與MetOp-C仍在服役。換句話說，新一代不是在寬裕的艦隊上擴編，而是一次交接；交接的期限，由正在老化的舊衛星決定。",
          "items": []
        },
        {
          "n": "03",
          "heading": "雷達與微波觀測",
          "kind": "p",
          "text": "B型衛星負責這一對中的雷達與微波觀測。這顆重3,851公斤的衛星由歐洲太空總署（ESA）為EUMETSAT採購、空中巴士防務與航天製造，搭載五台儀器：散射計量度海面風速風向，並支援土壤濕度、積雪與海冰監測；微波成像儀穿透雲層量度降雨與降雪；冰雲成像儀研究高雲中的冰粒子，為雨雪模型提供輸入；無線電掩星探測儀利用導航衛星訊號穿越大氣時的彎曲，反演溫度、濕度與氣壓廓線；第五套Argos-4系統則收集並轉發偏遠測站、海洋浮標與追蹤標籤的數據。",
          "items": []
        },
        {
          "n": "04",
          "heading": "從儀器到決策",
          "kind": "p",
          "text": "這些聽起來與香港金融無關，直到把它們翻譯成決策：海面風場影響颱風與風暴潮模型、船舶航線和海上作業；穿雲降雨量度影響洪水風險估算；大氣廓線是數值天氣預報最有價值的輸入之一，而預報模型正是推動能源價格、農產品預期和巨災損失估算的引擎。EUMETSAT的極軌系統同時與美國的極軌衛星以夥伴形式協同運作，所以歐洲的延誤不只是歐洲的事——它牽動全球各大預報中心共同依賴的觀測系統。",
          "items": []
        },
        {
          "n": "05",
          "heading": "簽約前先問連續性",
          "kind": "p",
          "text": "對亞洲的地球觀測與氣象衍生數據買家而言，教訓不是盯着一支火箭，而是簽約前先問連續性問題：供應商的產品實際依賴哪幾顆上游衛星？其中一顆延遲、退化或退役時，重訪、延遲與精度會變成怎樣？有沒有第二來源——另一組星座、另一家機構的數據、地面網絡——還是產品默默假設某一顆衛星永遠都在？數據出現缺口時會否標示，還是根本不標？一份沒有交代數據來源的預報、洪水圖或風場產品，等於要客戶在不知情下承擔發射風險。",
          "items": []
        },
        {
          "n": "06",
          "heading": "兩個互補的層次",
          "kind": "p",
          "text": "還有一個較少人談的重點：公共氣象衛星與商業地球觀測衛星常被當成兩個世界，實際上它們互補。商業影像能以高解像度顯示颱風對港口、倉庫區或海岸線做了什麼；極軌氣象儀器則解釋大氣在事前、事中、事後正在做什麼——解像度較粗，卻提供模型所需的物理量度。在大灣區為颱風風險定價的保險公司，或圍繞季風干擾做規劃的物流營運商，兩層都需要，而且需要知道每個數字來自哪一層。",
          "items": []
        },
        {
          "n": "07",
          "heading": "基礎設施，停了才被注意",
          "kind": "p",
          "text": "MetOp-SG-B1大概率會在之後的嘗試中升空：倒數尾聲叫停是發射作業的常態，而據NASASpaceFlight報道，阿麗亞娜6號在首飛之後已有九次完全成功的飛行，沒有理由把一次暫停戲劇化。衛星本身已於12月15日封入整流罩，處於待發狀態。今晨真正暴露的，是多數用戶視為免費且永久的服務背後，那份脆弱。",
          "items": []
        },
        {
          "n": "08",
          "heading": "先問的企業，處境更好",
          "kind": "p",
          "text": "氣象數據是基礎設施。像電力或海底電纜一樣，它通常在停止供應時才被注意到。把這一點當真的企業——在需要之前先問連續性、數據來源與後備方案——會比那些在颱風季才發現自家預報原來押在法屬圭亞那一個發射窗口上的企業，處境好得多。",
          "items": []
        }
      ]
    },
    "en": {
      "category": "Perspective",
      "title": "Metop-SG-B1 Scrub: Weather Data Is Infrastructure",
      "intro": "Europe's next polar weather satellite did not leave the ground this morning. Arianespace's Ariane 6 was due to lift off from Kourou, French Guiana, at 00:36 UTC on 18 December — 08:36 in Hong Kong — carrying EUMETSAT's MetOp-SG-B1, with separation into a sun-synchronous orbit expected about 65 minutes later. Instead, the launch was scrubbed following what NASASpaceFlight described as a launch site issue near the end of the countdown. At the time of writing, reporting had not yet given a new launch date.",
      "date": "2026-12-18",
      "readTime": "5 min read",
      "audienceLabel": "Who this is for",
      "audience": "Insurance, shipping, aviation, energy and finance teams in Hong Kong and Asia-Pacific who depend on weather and Earth-observation data continuity.",
      "boundaryLabel": "Disclaimer",
      "boundary": "For general information only, summarising public reporting as of 18 December 2026. Not investment, legal or technical advice. Launch schedules may change; refer to EUMETSAT, ESA and Arianespace announcements. Hosted model inference by regional providers including KANTAO remains in preparation and is not a live service.",
      "questionsTitle": "",
      "questions": [],
      "sections": [
        {
          "n": "01",
          "heading": "A scrub is not a failure",
          "kind": "p",
          "text": "A scrub is not a failure. It is the system working as designed: a problem found on the ground is cheaper than a problem found in orbit. But the episode is a useful reminder of something Asia-Pacific businesses rarely price in. The weather forecasts that insurers, shipping lines, airlines, energy traders and port operators rely on every day rest on a small number of polar-orbiting satellites, launched on a small number of rockets, from a small number of spaceports. When one link pauses, the whole chain feels it — not immediately, but in the continuity planning behind every forecast.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Completing the pair",
          "kind": "p",
          "text": "MetOp-SG-B1 matters because it completes a pair. It is the second of EUMETSAT's MetOp Second Generation satellites and the first of the \"B\" type, joining MetOp-SG-A1, launched in August 2025. The programme plans three successive A/B pairs to maintain Europe's polar weather capability over the next two decades, replacing first-generation MetOp satellites launched in 2006, 2012 and 2018. MetOp-A was decommissioned in 2021; MetOp-B and MetOp-C remain in service. In other words, the new generation is not an expansion of a comfortable fleet. It is a handover, and handovers have deadlines set by ageing hardware.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Radar and microwave",
          "kind": "p",
          "text": "The B satellite carries the radar and microwave side of the pair. The 3,851-kilogram spacecraft, procured for EUMETSAT by the European Space Agency and built by Airbus Defence and Space, carries five instruments. A scatterometer measures ocean surface wind speed and direction, and also supports soil-moisture, snow-cover and sea-ice monitoring. A microwave imager measures rain and snowfall through cloud. An ice cloud imager studies the ice particles inside high clouds, which feed into snow and rainfall models. A radio occultation sounder derives temperature, humidity and pressure profiles from how navigation-satellite signals bend through the atmosphere. A fifth system, Argos-4, collects and relays data from remote stations, ocean buoys and tracking tags.",
          "items": []
        },
        {
          "n": "04",
          "heading": "From instruments to decisions",
          "kind": "p",
          "text": "None of that sounds like a Hong Kong finance story, until it is translated into decisions. Ocean wind fields shape typhoon and storm-surge modelling, vessel routing and offshore operations. Rainfall measurement through cloud shapes flood exposure estimates. Atmospheric profiles are among the most valuable inputs to numerical weather prediction — the models behind the forecasts that move energy prices, agricultural expectations and catastrophe-loss estimates. EUMETSAT's polar system also operates alongside the United States' polar satellites under a joint partnership, so a European delay is not only a European issue; it affects the shared global observing system that every major forecast centre draws on.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Ask continuity questions",
          "kind": "p",
          "text": "For buyers of Earth-observation and weather-derived data in Asia, the lesson is not to watch one rocket. It is to ask continuity questions before signing. Which upstream satellites does a vendor's product actually depend on? What happens to revisit, latency and accuracy if one of them is delayed, degraded or retired? Is there a second source — another constellation, another agency feed, a ground network — or does the product quietly assume a single satellite will always be there? How are gaps flagged in the delivered data, and are they flagged at all? A forecast, a flood map or a wind product with no stated data lineage is asking the customer to carry the launch risk without knowing it.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Two complementary layers",
          "kind": "p",
          "text": "There is a second, quieter point. Public weather satellites and commercial Earth-observation satellites are often discussed as separate worlds. In practice they are complements. Commercial imagery can show what a storm did to a port, a warehouse district or a coastline at high resolution. Polar weather instruments help explain what the atmosphere is doing before, during and after — at coarser resolution but with the physical measurements models need. Insurers pricing typhoon risk in the Greater Bay Area, or logistics operators planning around monsoon disruption, need both layers, and need to know which layer each number came from.",
          "items": []
        },
        {
          "n": "07",
          "heading": "Infrastructure, noticed when it stops",
          "kind": "p",
          "text": "MetOp-SG-B1 will presumably fly on a later attempt; scrubs near the end of a countdown are a normal part of launch operations, and Ariane 6's recent record — nine completely successful flights after its maiden mission, according to NASASpaceFlight — gives no reason to dramatise a single hold. The satellite itself, encapsulated in its fairing on 15 December, is ready. What the morning usefully exposed is the fragility behind a service most users treat as free and permanent.",
          "items": []
        },
        {
          "n": "08",
          "heading": "The businesses that ask early",
          "kind": "p",
          "text": "Weather data is infrastructure. Like power or undersea cables, it is noticed mainly when it stops. The businesses that treat it that way — asking about continuity, lineage and fallback before they need them — will be better placed than those who discover, during typhoon season, that their forecast rested on a single launch window in French Guiana.",
          "items": []
        }
      ]
    }
  },
    "resources/taijing-6-sar-deformation-monitoring": {
      "zh-hk": {
            "category": "觀點",
            "title": "泰景六號：SAR 從災後測繪走向事前預警",
            "intro": "12 月 16 日上午 11 時 21 分，力箭一號遙十六運載火箭在山東日照附近海域升空，一箭搭載兩顆性質迥異的衛星：中國移動 03 星，一顆太空移動寬頻試驗星；以及由微納星空研製的合成孔徑雷達（SAR）遙感衛星泰景六號。據報兩星均進入 530 公里、傾角 55 度的軌道。這是中科宇航力箭一號第二次海上發射，距離首次僅相隔兩週多。",
            "date": "2026-12-17",
            "readTime": "5 分鐘",
            "audienceLabel": "適合讀者",
            "audience": "關注斜坡、填海、基建與受保資產形變監測的保險、基建、政府工程及衛星行業團隊，以及香港及亞太讀者。",
            "boundaryLabel": "聲明",
            "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 17 日的公開報道，不構成投資、法律或技術建議。衛星性能數字為研製方公布口徑，未經第三方獨立驗證，並可能變更。包括 KANTAO 在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
            "sections": [
                  {
                        "n": "01",
                        "heading": "一副折疊起來的大天線",
                        "kind": "p",
                        "text": "這次發射的主角是一副天線。泰景六號搭載多折疊傘狀天線，展開後面積超過 30 平方米，研製方稱其為目前公開披露同類天線中最大的一副。微納星空表示，其收攏高度較現有輻射肋構型降低約 45%，型面精度控制在 0.8 毫米以內，展開面積達國際同類產品兩倍以上。這些都是廠商數字，應以廠商口徑看待。但方向十分清楚：雷達所需的功率與靈敏度來自大口徑，而大口徑正被折疊進比以往小得多的衛星平台。",
                        "items": []
                  },
                  {
                        "n": "02",
                        "heading": "鏈條上更早一步",
                        "kind": "p",
                        "text": "口徑用來做甚麼，比口徑本身更重要。SAR 不依賴陽光、能穿透雲層，因此早已成為洪水測繪與災後評估的主力。泰景六號瞄準的是鏈條上更早一步。微納星空宣稱其具備毫米級地表形變監測能力，重點區域可達兩日重訪，支援對地面沉降、滑坡位移與形變梯度的定量分析與趨勢預警。用該公司的說法，這是把災害監測從「事後評估」推向「事前預警」。",
                        "items": []
                  },
                  {
                        "n": "03",
                        "heading": "真正新的是組合",
                        "kind": "p",
                        "text": "這一宣稱分量不輕，值得精確解讀。從軌道上量測毫米級形變，原理上並不新鮮：干涉 SAR 量測地面位移已有數十年歷史。商業上較新的是這次嘗試的組合——高頻重訪、靈活的多模式成像（聚束、條帶、沿道路河流海岸線的曲線軌跡跟蹤、重軌干涉），加上星上智能處理與自主任務規劃，令採集、處理與分發形成更緊密的閉環。至於在某個具體斜坡、填海地段或鐵路走廊上，交付精度是否與宣傳一致，只能由實際任務數據與地面驗證回答。發射報道亦指出，該星初期屬系統驗證任務，這正是理解其首數月在軌表現的恰當背景。",
                        "items": []
                  },
                  {
                        "n": "04",
                        "heading": "亞太買家為何在意",
                        "kind": "p",
                        "text": "對香港與亞太買家而言，應用場景不難列舉，因為本區的風險既具體又密集：住宅上方的山坡、沉降不均的填海土地、隧道、橋樑、碼頭堆場、電力與供水基建，以及集中在颱風海岸線上的受保資產。一條能在失效前數週提示位移加速的形變時間序列，價值遠高於事後一張更清晰的影像。保險公司、基建業主與政府工程人員原則上想要的是同一種產品：不是一張圖片，而是一條誤差範圍清楚、可辯護的趨勢線。",
                        "items": []
                  },
                  {
                        "n": "05",
                        "heading": "採購紀律",
                        "kind": "p",
                        "text": "這也正是採購紀律所在。形變產品的質素取決於參考點、重訪一致性、大氣校正，以及用甚麼地面真值去核對。評估任何 SAR 形變服務——不論來自泰景六號的運營方還是其他供應商——都應追問：有否與測量基準點對照的驗證結果；在你的關注區域實際達到的重訪，而非星座的最佳情況；在植被覆蓋或快速變化地形下如何處理相干性損失；以及一顆衛星不可用時，時間序列如何延續。「重點區域兩日重訪」與「你的資產兩日重訪」，並不是同一回事。",
                        "items": []
                  },
                  {
                        "n": "06",
                        "heading": "供應正在擴張",
                        "kind": "p",
                        "text": "這次發射還有第二個較低調的訊號：中國商業星座的競爭已不再只比解像度。泰景六號明確是「高解像、高效率、星上智能」星座戰略的一環，搭載它的商業火箭在首次海上發射十五天後便完成第二次。供應正同時在多個維度擴張：更大口徑、更密重訪、更多星上處理。對買家而言，這應意味著更多選擇與逐步改善的條款——前提是合約圍繞可量測的表現來寫，而不是圍繞發射日的宣稱。",
                        "items": []
                  },
                  {
                        "n": "07",
                        "heading": "盡職調查的起點",
                        "kind": "p",
                        "text": "泰景六號本身不會為任何人預警一幅即將失效的斜坡，沒有任何一顆衛星能做到。但它是一個可信的標誌，顯示地球觀測的價值正往哪裡移動：從事後測繪損傷，走向及早監測變化、及早行動。真正受益的買家，是把毫米級宣稱視為盡職調查的起點、而非終點的人。",
                        "items": []
                  },
                  {
                        "n": "08",
                        "heading": "資料來源",
                        "kind": "list",
                        "text": "",
                        "items": [
                              "微納星空發射新聞稿（經 Tiger Brokers / ETASphere 發布），2026 年 12 月 16 日。https://www.etasphere.com/news/1109463813",
                              "Friends of NASA，〈China CAS Space Lijian-1 Rocket Sea Launch of Radar & Communication Satellites〉，2026 年 12 月 16 日。https://www.friendsofnasa.org/2026/12/china-cas-space-lijian-1-rocket-sea.html"
                        ]
                  }
            ],
            "questionsTitle": "",
            "questions": []
      },
      "en": {
            "category": "Perspective",
            "title": "Taijing-6: SAR Moves From Damage Maps to Warnings",
            "intro": "At 11:21 a.m. Beijing time on 16 December, a Lijian-1 Y16 rocket lifted off from waters near Rizhao, Shandong, carrying two very different payloads: China Mobile 03, a space-based mobile broadband test satellite, and Taijing-6, a synthetic aperture radar (SAR) remote-sensing satellite developed by MinoSpace. Both were reported released into a 530-kilometre orbit inclined at 55 degrees. It was CAS Space's second sea launch of the Lijian-1, just over two weeks after its first.",
            "date": "2026-12-17",
            "readTime": "5 min read",
            "audienceLabel": "Audience",
            "audience": "Insurance, infrastructure, government-engineering and satellite-industry teams in Hong Kong and Asia-Pacific concerned with deformation monitoring of slopes, reclamation, infrastructure and insured assets.",
            "boundaryLabel": "Disclaimer",
            "boundary": "This article is for general information only. It summarises public reporting as of 17 December 2026 and does not constitute investment, legal or technical advice. Satellite performance figures are as announced by the developer, have not been independently verified by a third party, and may change. Hosted model inference by regional providers, including KANTAO, remains in preparation and is not a live service.",
            "sections": [
                  {
                        "n": "01",
                        "heading": "A very large antenna, folded small",
                        "kind": "p",
                        "text": "The headline hardware is an antenna. Taijing-6 carries a multi-fold umbrella antenna that, once deployed, covers more than 30 square metres — described by its maker as the largest publicly disclosed antenna of its type. MinoSpace says the stowed height is about 45 per cent lower than existing radial-rib designs, that surface accuracy is controlled within 0.8 millimetres, and that the deployed area is more than twice that of comparable international products. Those are vendor figures, and they should be read as such. But the direction of travel is clear: a large aperture, which radar needs for power and sensitivity, is being folded into a satellite far smaller than the large platforms that used to carry it.",
                        "items": []
                  },
                  {
                        "n": "02",
                        "heading": "One step earlier in the chain",
                        "kind": "p",
                        "text": "What that aperture is for matters more than its size. SAR does not need sunlight and sees through cloud, which is why it has become the workhorse for flood mapping and post-disaster assessment. Taijing-6 is aimed one step earlier in the chain. MinoSpace claims millimetre-level surface deformation monitoring, with two-day revisit over key areas, supporting quantitative analysis and trend warnings for subsidence, slope slippage and deformation gradients. In the company's framing, that moves disaster monitoring from post-event assessment toward pre-event warning.",
                        "items": []
                  },
                  {
                        "n": "03",
                        "heading": "What is actually new",
                        "kind": "p",
                        "text": "That is a consequential claim, and it deserves a precise reading. Millimetre-level deformation measurement from orbit is not new in principle: interferometric SAR has measured ground movement for decades. What is commercially new is the combination being attempted here — high-frequency revisit, agile multi-mode imaging (spotlight, stripmap, curved-path tracking along roads, rivers and coastlines, repeat-track interferometry), and onboard intelligent processing with autonomous mission planning, so that acquisition, processing and distribution happen in a tighter loop. Whether the delivered accuracy over a specific slope, reclamation site or rail corridor matches the brochure is a question only tasking data and ground validation can answer. Reporting on the launch notes the satellite initially works as a systems verification mission, which is the right context for its first months in orbit.",
                        "items": []
                  },
                  {
                        "n": "04",
                        "heading": "Why Asia-Pacific buyers care",
                        "kind": "p",
                        "text": "For Hong Kong and Asia-Pacific buyers, the use cases are easy to name because the region's risks are physical and dense: hillside slopes above housing, reclaimed land that settles unevenly, tunnels, bridges, port aprons, power and water infrastructure, and insured assets concentrated along typhoon-exposed coastlines. A deformation time series that flags accelerating movement weeks before failure is worth far more than a sharper image after the event. Insurers, infrastructure owners and government engineers all, in principle, want the same product: not a picture, but a defensible trend line with known error bars.",
                        "items": []
                  },
                  {
                        "n": "05",
                        "heading": "Procurement discipline",
                        "kind": "p",
                        "text": "That is also where procurement discipline comes in. A deformation product is only as good as its reference points, its revisit consistency, its atmospheric correction, and the ground truth it is checked against. Buyers evaluating any SAR deformation service — from Taijing-6's operator or anyone else — should ask for validation against surveyed benchmarks, the revisit actually achieved over their area of interest rather than the constellation's best case, how coherence loss in vegetated or fast-changing terrain is handled, and what happens to the time series if a satellite is unavailable. A two-day revisit claim over \"key areas\" is not the same as a two-day revisit over your asset.",
                        "items": []
                  },
                  {
                        "n": "06",
                        "heading": "Supply is scaling",
                        "kind": "p",
                        "text": "There is a second, quieter signal in this launch. China's commercial constellations are no longer competing only on resolution. Taijing-6 is explicitly part of a constellation strategy built around high resolution, high efficiency and onboard intelligence, launched on a commercial rocket that flew its second sea mission fifteen days after its first. Supply is scaling on several axes at once: more apertures, more revisit, more processing in orbit. For buyers, that should mean more choice and, over time, better terms — provided contracts are written around measured performance rather than launch-day claims.",
                        "items": []
                  },
                  {
                        "n": "07",
                        "heading": "Due diligence starts here",
                        "kind": "p",
                        "text": "Taijing-6 will not, by itself, warn anyone about a failing slope. No single satellite does. But it is a credible marker of where Earth observation value is moving: from mapping damage after the fact to monitoring change early enough to act. The buyers who benefit will be those who treat millimetre claims as the start of due diligence, not the end of it.",
                        "items": []
                  },
                  {
                        "n": "08",
                        "heading": "Sources",
                        "kind": "list",
                        "text": "",
                        "items": [
                              "MinoSpace launch release via Tiger Brokers / ETASphere, \"MinoSpace Ultra-Fine Agile SAR Satellite Successfully Launched\", 16 December 2026. https://www.etasphere.com/news/1109463813",
                              "Friends of NASA, \"China CAS Space Lijian-1 Rocket Sea Launch of Radar & Communication Satellites\", 16 December 2026. https://www.friendsofnasa.org/2026/12/china-cas-space-lijian-1-rocket-sea.html"
                        ]
                  }
            ],
            "questionsTitle": "",
            "questions": []
      }
},
    "resources/satellite-data-transport-bottleneck": {
          "zh-hk": {
                "category": "觀點",
                "title": "衛星數據的瓶頸，已從鏡頭轉到傳輸",
                "intro": "本週最值得留意的一次衛星發射，載荷並不是甚麼值得大書特書的鏡頭。今晚美國時間，一枚獵鷹9號將從加州范登堡太空軍基地升空，執行 USSF-491 任務——這是支援美國太空軍「太空數據網絡骨幹網」（Space Data Network Backbone）的第八次飛行。送上低地球軌道的這批衛星，工作不是觀測地球，而是透過衛星之間的激光鏈路傳輸數據，支援戰術與寬頻軍事通訊。",
                "date": "2026-12-16",
                "readTime": "5 分鐘",
                "audienceLabel": "適合讀者",
                "audience": "關注地球觀測數據延遲、系統整合與供應商互通性的保險、航運、港口、基建、政府及衛星行業團隊，以及香港及亞太讀者。",
                "boundaryLabel": "聲明",
                "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 16 日的公開報道，不構成投資、法律或技術建議。合約金額、發射數字及計劃時間表以相關方公布為準，未經第三方獨立驗證，並可能變更。包括 KANTAO 在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
                "sections": [
                      {
                            "n": "01",
                            "heading": "瓶頸已經轉移",
                            "kind": "p",
                            "text": "這個區別，正是整件事的重點。過去二十年，商業地球觀測的討論幾乎被感測器主導：解像度、波段、重訪周期。這些當然仍然重要。但太空軍今次的投入規模，清楚告訴市場瓶頸已經轉移。2026年5月26日，SpaceX 獲得 22.9 億美元合約建造這條骨幹網，目標是 2027 年底前建立原型能力。8 月中首飛搭載 9 顆衛星，其後六次飛行每次在軌編目的衛星均為 23 顆。今晚的助推器 B1093 將是第 19 次飛行。美國空軍部長 Troy Meink 於 12 月 9 日表示，區域覆蓋實際上已經達成，網絡每兩天便接上新的飛機，全球覆蓋預計 2027 年中實現。",
                            "items": []
                      },
                      {
                            "n": "02",
                            "heading": "稀缺的不是「看見」",
                            "kind": "p",
                            "text": "換句話說，一支幾乎可以買任何感測器的軍隊，結論是：稀缺的不是「看見」，而是「傳送」。一幅影像、一條航跡、一次預警，如果要等下一個地面站過境，或者在擠塞的下行鏈路排隊，其價值會以分鐘計流失。一個以激光互連的擴散式星座，本質上是承認：衛星之間的網絡，已經與兩端的衛星本身同樣具戰略重要性。",
                            "items": []
                      },
                      {
                            "n": "03",
                            "heading": "商業版的同一個問題",
                            "kind": "p",
                            "text": "商業買家應該在這番承認中，看見自己較小規模的同一個問題。颱風過後的保險公司、盯着擠塞的港口營運商、追蹤船隻的航運集團、監察海岸線的政府，很少是因為像素不足而受困。反覆出現的失敗是延遲與整合：影像明明存在，卻在決策之後才到；格式與風險系統接不上；或者授權條款不容許分享給真正需要行動的人。重訪承諾很容易印在宣傳冊上。由下達任務到取得可用答案的端到端時間，則難得多——而合約的成敗，往往就靜靜地取決於此。",
                            "items": []
                      },
                      {
                            "n": "04",
                            "heading": "標準：較不舒服的教訓",
                            "kind": "p",
                            "text": "第二個教訓較不舒服，關乎標準。11 月以來的報道指出，五角大樓自身的架構出現互通問題：SpaceX 建造的骨幹網所用激光終端，與太空發展局運輸層及追蹤層衛星採用的光學標準並不直接兼容，其他導彈追蹤星座的終端又與兩者都不兼容。提出的補救辦法，是一類「太空交換點」翻譯衛星，在軌道上充當路由器，連接互不相通的網絡；8 月已有數家公司獲得相關介面工作的合約。",
                            "items": []
                      },
                      {
                            "n": "05",
                            "heading": "披着性能外衣的綁定",
                            "kind": "p",
                            "text": "撇開國防背景，商業上的寓意，任何買過企業軟件的人都熟悉：一個只能與自己通話的高速網絡，是披着性能外衣的綁定。互通性不是技術註腳；它決定能否加入第二家供應商、一組星座的數據能否引導另一組、以及架構究竟屬於客戶還是供應商。五角大樓先以單一供應商的專有激光技術快速推進，如今再付一次價錢去填補縫隙。速度先買，兼容後買，而且是第二個價錢。",
                            "items": []
                      },
                      {
                            "n": "06",
                            "heading": "對亞太的實際意義",
                            "kind": "p",
                            "text": "對香港與亞太區讀者而言，這兩個教訓都不需要對美國導彈防禦表態。本區對衛星的需求——颱風與水浸應對、受保的沿岸資產、港口與航道、能源基建、快速變化的城市——需要的是及時、可組合的資訊。一幅無法與保險公司風險敞口模型合併的水浸圖，或一條在泊位決策之後才送達的船隻航跡，都不是數據產品，只是檔案庫裏的一條記錄。",
                            "items": []
                      },
                      {
                            "n": "07",
                            "heading": "買家現在該問的問題",
                            "kind": "p",
                            "text": "所以，向任何地球觀測供應商提出的問題，正在改變。不只是：影像有多清晰、多久可以重訪？還要問：數據如何由衛星傳到我的系統，實測時間是多少，而非理論時間？你的數據可以引導、或被哪些其他星座與地面系統引導？以甚麼格式、甚麼分享權利交付？一顆衛星或一個地面站不可用時，連續性如何？如果我們更換供應商，甚麼會中斷？",
                            "items": []
                      },
                      {
                            "n": "08",
                            "heading": "鏡頭與網絡",
                            "kind": "p",
                            "text": "今晚的獵鷹9號不會替商業買家回答這些問題。但它背後的計劃——8 月以來八次發射、22.9 億美元合約、2027 年中全球覆蓋的目標，以及同步建造不兼容激光標準之間的翻譯衛星——是全球最大衛星客戶發出的清晰訊號。鏡頭把我們帶到今天；網絡將決定誰能從中取得價值。",
                            "items": []
                      },
                      {
                            "n": "09",
                            "heading": "資料來源",
                            "kind": "list",
                            "text": "",
                            "items": [
                                  "Spaceflight Now，〈Live coverage: SpaceX Falcon to launch data satellites for the U.S. Space Force〉，2026年12月16日。https://spaceflightnow.com/2026/12/16/live-coverage-spacex-falcon-to-launch-data-satellites-for-the-u-s-space-force/",
                                  "SpaceNews，〈Space Force speeds satellite network launches〉，2026年11月。https://app.spacenews.com/story/629146/content.html"
                            ]
                      }
                ],
                "questionsTitle": "",
                "questions": []
          },
          "en": {
                "category": "Perspective",
                "title": "The Satellite Bottleneck Is Now Data Transport",
                "intro": "The most consequential satellite launch scheduled this week carries no camera worth writing about. Tonight, United States time, a Falcon 9 is due to lift off from Vandenberg Space Force Base in California on mission USSF-491, the eighth flight supporting the U.S. Space Force's Space Data Network Backbone. The payload is another batch of low Earth orbit satellites whose job is not to observe the Earth, but to move data — through laser links between spacecraft — for tactical and broadband military communications.",
                "date": "2026-12-16",
                "readTime": "5 min read",
                "audienceLabel": "Audience",
                "audience": "Insurance, shipping, port, infrastructure, government and satellite-industry teams in Hong Kong and Asia-Pacific concerned with Earth-observation latency, systems integration and supplier interoperability.",
                "boundaryLabel": "Disclaimer",
                "boundary": "This article is for general information only. It summarises public reporting as of 16 December 2026 and does not constitute investment, legal or technical advice. Contract values, launch figures and programme timelines are as announced by the parties involved, have not been independently verified by a third party, and may change. Hosted model inference by regional providers, including KANTAO, remains in preparation and is not a live service.",
                "sections": [
                      {
                            "n": "01",
                            "heading": "The constraint has moved",
                            "kind": "p",
                            "text": "That distinction is the story. For two decades, the commercial Earth-observation conversation has been dominated by the sensor: resolution, spectral bands, revisit. Those still matter. But the Space Force is now spending at a scale that tells buyers where the constraint has moved. On 26 May 2026, SpaceX received a US$2.29 billion contract to build the Backbone, with prototype capability to be established by the end of 2027. The first mission in mid-August carried nine satellites; each of the following six had 23 catalogued after flight. Tonight's booster, B1093, will be flying for the 19th time. Air Force Secretary Troy Meink said on 9 December that regional coverage had effectively been achieved, that new aircraft were being connected to the network every two days, and that global coverage is expected by mid-2027.",
                            "items": []
                      },
                      {
                            "n": "02",
                            "heading": "Sensing is not the scarce resource",
                            "kind": "p",
                            "text": "In other words, a military that can buy almost any sensor it wants has concluded that sensing is not the scarce resource. Transport is. An image, a track or a warning that waits for the next ground-station pass, or queues behind a congested downlink, loses value by the minute. A proliferated constellation linked by lasers is, in effect, an admission that the network between satellites is now as strategically important as the satellites at either end of it.",
                            "items": []
                      },
                      {
                            "n": "03",
                            "heading": "The commercial version of the problem",
                            "kind": "p",
                            "text": "Commercial buyers should recognise their own problem in that admission, at a smaller scale and without the uniforms. An insurer after a typhoon, a port operator watching congestion, a shipping group tracking a vessel, or a government monitoring a coastline rarely suffers from a shortage of pixels. The recurring failure is latency and integration: the image exists, but it arrives after the decision, in a format the risk system cannot ingest, or under licence terms that prevent it being shared with the people who need to act. Revisit promises are easy to print in a brochure. End-to-end time from tasking to a usable answer is harder, and it is where contracts quietly succeed or fail.",
                            "items": []
                      },
                      {
                            "n": "04",
                            "heading": "Standards: the uncomfortable lesson",
                            "kind": "p",
                            "text": "The second lesson is less comfortable, and it is about standards. Reporting since November has described a connectivity problem inside the Pentagon's own architecture: the laser terminals on the SpaceX-built Backbone are not directly compatible with the optical standard used by the Space Development Agency's transport and tracking satellites, and other missile-tracking fleets use terminals incompatible with both. The proposed remedy is a class of translator spacecraft — Space Exchange Points — acting as routers in orbit between networks that cannot talk to each other, with several companies awarded work on those interfaces in August.",
                            "items": []
                      },
                      {
                            "n": "05",
                            "heading": "Lock-in dressed as performance",
                            "kind": "p",
                            "text": "Strip away the defence context and the commercial moral is familiar to anyone who has bought enterprise software. A fast network that only talks to itself creates lock-in dressed up as performance. Interoperability is not a technical footnote; it determines whether a second supplier can be added, whether data from one constellation can cue another, and whether the customer or the vendor owns the architecture. The Pentagon, having moved quickly with a single provider's proprietary laser technology, is now paying again to bridge the gaps. Speed bought first, compatibility bought later, at a second price.",
                            "items": []
                      },
                      {
                            "n": "06",
                            "heading": "What it means for Asia-Pacific",
                            "kind": "p",
                            "text": "For Hong Kong and Asia-Pacific readers, neither lesson requires taking a view on American missile defence. The region's satellite demand — typhoon and flood response, insured coastal assets, ports and shipping lanes, energy infrastructure, fast-changing cities — is a demand for timely, combinable information. A flood map that cannot be merged with an insurer's exposure model, or a vessel track that arrives after a berthing decision, is not a data product. It is an archive entry.",
                            "items": []
                      },
                      {
                            "n": "07",
                            "heading": "Questions buyers should now ask",
                            "kind": "p",
                            "text": "So the questions worth asking any Earth-observation provider are shifting. Not only: how sharp is the image, and how often can you revisit? Also: how does data travel from the spacecraft to my system, and what is the measured time, not the theoretical one? Which other constellations and ground systems can your data cue, or be cued by? In what formats, under what sharing rights, and with what continuity if one satellite or one ground station is unavailable? And if we change supplier, what breaks?",
                            "items": []
                      },
                      {
                            "n": "08",
                            "heading": "The camera got us here",
                            "kind": "p",
                            "text": "Tonight's Falcon 9 will not answer those questions for commercial buyers. But the programme behind it — eight launches since August, a US$2.29 billion contract, global coverage targeted for mid-2027, and a parallel effort to build translators between incompatible laser standards — is a clear signal from the world's largest satellite customer. The camera got us here. The network will decide who gets value from it.",
                            "items": []
                      },
      {
                            "n": "09",
                            "heading": "Sources",
                            "kind": "list",
                            "text": "",
                            "items": [
                                  "Spaceflight Now, \"Live coverage: SpaceX Falcon to launch data satellites for the U.S. Space Force\", 16 December 2026. https://spaceflightnow.com/2026/12/16/live-coverage-spacex-falcon-to-launch-data-satellites-for-the-u-s-space-force/",
                                  "SpaceNews, \"Space Force speeds satellite network launches\", November 2026. https://app.spacenews.com/story/629146/content.html"
                            ]
                      }
                ],
                "questionsTitle": "",
                "questions": []
          }
    },
    "resources/confidential-satellite-launch-cadence": {
      "zh-hk": {
        "category": "觀點",
        "title": "凌晨升空的保密衛星",
        "intro": "沒有倒數造勢，沒有在整流罩上印客戶標誌，也沒有事前公布、招攬觀眾。2026年12月15日紐西蘭時間凌晨1時34分，Rocket Lab 的 Electron 火箭自馬希亞半島的 Launch Complex 1 升空，將一顆地球成像衛星送入470公里的低地球軌道。客戶身分只以「保密」二字交代；任務名稱「Insight In Shining Armor」大概是整份公布中最具體的資訊，而它其實甚麼也沒有透露。",
        "date": "2026-12-15",
        "readTime": "5 分鐘",
        "audienceLabel": "適合讀者",
        "audience": "關注地球觀測採購、星座補星與數據服務連續性的保險、航運、基建、政府及衛星行業團隊，以及香港及亞太讀者。",
        "boundaryLabel": "聲明",
        "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 15 日的公開報道，不構成投資、法律或技術建議。公司宣稱及發射數字以相關方公布為準，未經第三方獨立驗證，並可能變更；文中對載荷擁有人身分的猜測未經證實。包括 KANTAO 在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
        "sections": [
          {
            "n": "01",
            "heading": "第二十三次，本身就是訊號",
            "kind": "p",
            "text": "保密，是這宗新聞的一部分。另一部分，是一個數字：這是 Rocket Lab 2026年第23次 Electron 發射，也是其歷來第102次任務，刷新了公司自身的年度發射紀錄；公司表示，今年任務成功率維持百分之百。Rocket Lab 同時供應了釋放衛星的 Motorized Lightband 分離系統，並以此展示其垂直整合模式——火箭與分離硬件，由同一家供應商包辦。",
            "items": []
          },
          {
            "n": "02",
            "heading": "猜測歸猜測，事實歸事實",
            "kind": "p",
            "text": "外界有猜測認為，載荷屬於總部位於美國維珍尼亞州的地理空間情報公司 BlackSky，Rocket Lab 此前亦曾為其發射新一代 Gen-3 衛星。但 Rocket Lab 並未證實這一說法，讀者應視之為推測，而非事實。已確認的資訊範圍較窄，卻對商業買家更有參考價值：一枚專用小型火箭，把一顆成像衛星準確送到其擁有人想要的位置，而且時間表無須對外公布。",
            "items": []
          },
          {
            "n": "03",
            "heading": "由特例變成產品",
            "kind": "p",
            "text": "十年前，這樣的安排屬於政府採購的特例。如今，它是一件產品。過去，專用發射是共乘發射的昂貴替代品：客戶為了省錢，接受共享軌道與共享時間表。這筆賬今天仍然存在，但地球觀測營運商的價值計算已經改變。一個星座不是一堆衛星的集合，而是一個承諾——承諾某個地點多久能再被看見一次，也承諾當個別衛星老化、故障或退役時，服務不會中斷。一顆在正確時間進入正確軌道面的衛星，對這個承諾的價值，可能高於幾顆便宜但位置不對的衛星。",
            "items": []
          },
          {
            "n": "04",
            "heading": "節奏與性能同樣重要",
            "kind": "p",
            "text": "這正是發射節奏與衛星性能同樣重要的原因。一款小型火箭一年飛23次，意味營運商可以像航空公司規劃機隊更新一樣規劃補星：那是常規營運事件，不再是十年一遇的工程。談判的籌碼也隨之改變。當發射機會稀缺，衛星要等火箭；當供應商大約每兩星期就能飛一次，討論的重點便轉移到軌道面、時機與整合的簡便程度——這些細節，決定新增的容量究竟真正改善了數據服務，還是只是在太空多放了一件硬件。",
            "items": []
          },
          {
            "n": "05",
            "heading": "保密是第二件產品",
            "kind": "p",
            "text": "保密，則是這次發射展示的第二件產品。越來越多購買地球成像能力的客戶，不希望競爭對手、交易對手或對手方知道自己能看見甚麼、多久看一次、由何時開始看。發射後才公布、不具名客戶，正好在利用商業基礎設施的同時保護這些資訊。對香港及亞太區讀者而言，這一點不限於國防。評估巨災風險的保險公司、盯着港口與庫存的大宗商品交易商、航運集團、基建擁有人、以至監測海岸線的政府，都有理由重視不對外張揚的成像能力。在這個市場，低調是一項有價格的功能，儘管價格不會公開。",
            "items": []
          },
          {
            "n": "06",
            "heading": "更少的接口",
            "kind": "p",
            "text": "Rocket Lab 的公布中還有第三點，較不起眼：它同時供應分離系統。整合聽起來像工程瑣事，直到項目延期為止。供應商之間每一個接口——機械、電氣、合約——都是時間表容易出事的地方。一家同時出售火箭、分離硬件、甚至衛星部件的供應商，賣的其實是更少的接口。對收入取決於數據流動、而非硬件存在的星座營運商而言，「入軌所需時間」是一個財務變量，不是公關里程碑。",
            "items": []
          },
          {
            "n": "07",
            "heading": "發射次數不能代替答案",
            "kind": "p",
            "text": "當然，購買地球觀測數據的客戶，不應單憑發射次數就被說服。火箭紀錄不保證影像質素、任務排程的反應速度、數據權利或交付速度；一顆不具名的衛星，更無法向準客戶證明其中任何一項。該問的問題依然不花巧：誰可以下達拍攝任務？需求衝突時，誰有優先權？影像多快能變成可用的答案，以甚麼形式交付？買家對自己付費建立的影像檔案擁有哪些權利？若一顆衛星損失，服務連續性如何？發射節奏令好的答案更可信，因為補星確實做得到；但它不能代替答案本身。",
            "items": []
          },
          {
            "n": "08",
            "heading": "對亞太的實際意義",
            "kind": "p",
            "text": "對亞太區而言，實際意義在於時機。本區從不缺乏頻繁觀測地球的理由：颱風與洪水、繁忙航道、港口、能源基建、沿岸受保資產，以及快速變化的城市。制約從來不是需求，而是「想要一張影像」與「能依靠下一張影像」之間的距離。能夠按可預測節奏補充、又願意低調發射的星座，正逐步收窄這段距離。",
            "items": []
          },
          {
            "n": "09",
            "heading": "一個服務水平",
            "kind": "p",
            "text": "今晨在黑暗中離開馬希亞的那顆衛星，將在沒有新聞稿的情況下工作，其擁有人正是如此打算。但這次飛行本身，公開說明了地球觀測走到哪一步：一年之內第二十三次，準時、私下地把一顆成像衛星送上軌道，已經不是噱頭，而是一個服務水平。",
            "items": []
          },
      {
            "n": "10",
            "heading": "資料來源",
            "kind": "list",
            "text": "",
            "items": [
              "Rocket Lab Corporation 經 GlobeNewswire 發布，「MISSION SUCCESS: Rocket Lab Launches 102nd Electron Mission and 23rd Launch in 2026」，2026年12月15日。https://www.tradingview.com/news/globenewswire:9cbba73ed094b:0-mission-success-rocket-lab-launches-102nd-electron-mission-and-23rd-launch-in-2026/",
              "Space.com，「Surprise! Rocket Lab launches mystery satellite for confidential customer」，2026年12月14日。https://www.space.com/space-exploration/launches-spacecraft/rocket-lab-electron-surprise-launch-confidential-customer-insight-in-shining-armor"
]
          }
        ],
        "questionsTitle": "",
        "questions": []
      },
      "en": {
        "category": "Perspective",
        "title": "A Confidential Satellite at 1:34 a.m.",
        "intro": "There was no countdown campaign, no customer logo on the fairing, and no advance announcement to build an audience. At 1:34 a.m. New Zealand time on 15 December 2026, Rocket Lab's Electron rocket lifted off from Launch Complex 1 on the Mahia Peninsula and placed a single Earth-imaging satellite into a 470-kilometre low Earth orbit. The customer was described only as confidential. The mission name, \"Insight In Shining Armor,\" was the most revealing detail released — and it revealed very little.",
        "date": "2026-12-15",
        "readTime": "5 min read",
        "audienceLabel": "Audience",
        "audience": "Insurance, shipping, infrastructure, government and satellite-industry teams in Hong Kong and Asia-Pacific following Earth-observation procurement, constellation replenishment and data-service continuity.",
        "boundaryLabel": "Disclaimer",
        "boundary": "This article is for general information only. It summarises public reporting as of 15 December 2026 and does not constitute investment, legal or technical advice. Company claims and launch figures are as announced by the parties involved, have not been independently verified by a third party, and may change; speculation about the payload owner's identity is unconfirmed. Hosted model inference by regional providers, including KANTAO, remains in preparation and is not a live service.",
        "sections": [
          {
            "n": "01",
            "heading": "The twenty-third launch is the signal",
            "kind": "p",
            "text": "That discretion is part of the story. The other part is the number. This was Rocket Lab's 23rd Electron launch of 2026 and its 102nd mission overall, extending the company's annual launch record, with the company reporting a 100% mission success rate for the year. Rocket Lab also supplied the Motorized Lightband separation system that released the satellite, presenting the flight as an example of its vertically integrated approach: one provider for the rocket and for the hardware that lets the spacecraft go.",
            "items": []
          },
          {
            "n": "02",
            "heading": "Speculation is not fact",
            "kind": "p",
            "text": "Outside observers have speculated that the payload belongs to the Virginia-based geospatial intelligence company BlackSky, whose next-generation Gen-3 satellites Rocket Lab has launched before. That attribution has not been confirmed by Rocket Lab, and readers should treat it as speculation, not fact. What is confirmed is narrower and, for commercial buyers, arguably more useful: a dedicated small-lift rocket put one imaging satellite exactly where its owner wanted it, on a schedule the owner did not have to publicise.",
            "items": []
          },
          {
            "n": "03",
            "heading": "From exception to product",
            "kind": "p",
            "text": "A decade ago, that sentence would have described an exceptional government procurement. Today it describes a product. Dedicated launch used to be the expensive exception to rideshare; a customer accepted a shared orbit and a shared timetable in exchange for a lower bill. The economics have not disappeared, but the value calculation has changed for Earth-observation operators. A constellation is not a collection of satellites. It is a promise about revisit — how often a place can be seen again — and about continuity when an individual spacecraft ages, fails or is retired. One satellite launched into the right orbital plane at the right time can be worth more to that promise than several launched cheaply into the wrong one.",
            "items": []
          },
          {
            "n": "04",
            "heading": "Cadence matters as much as capability",
            "kind": "p",
            "text": "This is why cadence matters as much as capability. Twenty-three launches in a year from one small-lift vehicle means an operator can plan replenishment the way an airline plans fleet renewal: as a recurring operational event, not a once-a-decade programme. It also changes negotiation. When launch slots are scarce, the satellite waits for the rocket. When a provider flies roughly every two weeks, the conversation shifts to orbital plane, timing and integration simplicity — the details that determine whether new capacity actually improves a data service or merely adds hardware in space.",
            "items": []
          },
          {
            "n": "05",
            "heading": "Confidentiality is the second product",
            "kind": "p",
            "text": "Confidentiality is the second product on display. Earth-imaging capacity is increasingly bought by customers who do not want competitors, counterparties or adversaries to know exactly what they can see, how often, or from when. A launch that is announced only after deployment, with no named customer, protects that information while still using commercial infrastructure. For Hong Kong and Asia-Pacific readers, the lesson is not limited to defence. Insurers assessing catastrophe exposure, commodity traders watching ports and stockpiles, shipping groups, infrastructure owners and governments monitoring coastlines all have reasons to value imaging capacity that is not advertised. Discretion, in this market, is a feature with a price, even if that price is not published.",
            "items": []
          },
          {
            "n": "06",
            "heading": "Fewer interfaces",
            "kind": "p",
            "text": "There is a third, quieter point in Rocket Lab's release: it supplied the separation system as well as the launch. Integration sounds like engineering trivia until a programme slips. Every interface between vendors — mechanical, electrical, contractual — is a place where schedules go to die. A provider that sells the rocket, the separation hardware and, increasingly, satellite components is selling fewer interfaces. For a constellation operator whose revenue depends on data flowing rather than hardware existing, time-to-orbit is a financial variable, not a public-relations milestone.",
            "items": []
          },
          {
            "n": "07",
            "heading": "Launch counts do not replace answers",
            "kind": "p",
            "text": "None of this means buyers of Earth-observation data should be impressed by launch counts alone. A rocket record does not guarantee image quality, tasking responsiveness, data rights or delivery speed, and an unnamed satellite tells a prospective data customer nothing verifiable about any of those. The right questions remain unglamorous. Who can task the satellite, and with what priority when demand conflicts? How quickly does an image become a usable answer, and in what form? What rights does the buyer hold over the archive it pays to create? What happens to service continuity if one spacecraft is lost? Launch cadence makes good answers more credible, because replenishment is demonstrably possible. It does not substitute for the answers.",
            "items": []
          },
          {
            "n": "08",
            "heading": "What it means for Asia-Pacific",
            "kind": "p",
            "text": "For this region, the practical significance is timing. Asia-Pacific has no shortage of reasons to look at the Earth often: typhoons and floods, dense shipping lanes, ports, energy infrastructure, insured coastal assets and fast-changing cities. The constraint has rarely been interest. It has been the gap between wanting an image and being able to rely on the next one. Constellations that can be topped up on a predictable cadence, by providers willing to fly quietly, narrow that gap.",
            "items": []
          },
          {
            "n": "09",
            "heading": "A service level",
            "kind": "p",
            "text": "The satellite that left Mahia in the dark this morning will do its work without a press release. Its owner prefers it that way. But the flight itself says something public about where Earth observation has arrived: launching one imaging satellite, on time, in private, for the twenty-third time in a year, is no longer a stunt. It is a service level.",
            "items": []
          },
          {
            "n": "10",
            "heading": "Sources",
            "kind": "list",
            "text": "",
            "items": [
              "Rocket Lab Corporation via GlobeNewswire, \"MISSION SUCCESS: Rocket Lab Launches 102nd Electron Mission and 23rd Launch in 2026\", 15 December 2026. https://www.tradingview.com/news/globenewswire:9cbba73ed094b:0-mission-success-rocket-lab-launches-102nd-electron-mission-and-23rd-launch-in-2026/",
              "Space.com, \"Surprise! Rocket Lab launches mystery satellite for confidential customer\", 14 December 2026. https://www.space.com/space-exploration/launches-spacecraft/rocket-lab-electron-surprise-launch-confidential-customer-insight-in-shining-armor"
]
          }
        ],
        "questionsTitle": "",
        "questions": []
      }
    },
  "resources/buying-satellite-already-in-orbit": {
    "zh-hk": {
      "category": "觀點",
      "title": "買一顆已在軌的衛星",
      "intro": "大多數衛星計劃由一張設計圖開始，這一宗卻由一次交接開始。2026 年 12 月 10 日，Satellogic 公布與一家國際政府機構達成 1,300 萬美元協議，出售並在軌轉讓一顆已在其星座中運作的 NewSat 衛星，協議涵蓋擁有權與營運的全面轉移。公司表示，轉移程序將即時展開，惟須完成常規的合約與監管里程碑；完成後，衛星將在客戶自身的監管框架下運作。",
      "date": "2026-12-14",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "關注主權地球觀測、衛星採購模式與亞太太空能力的政府、保險、基建與衛星行業團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 10 日的公開報道，不構成投資、法律或技術建議。公司宣稱及交易數字以相關方公布為準，未經第三方獨立驗證，並可能變更。包括 KANTAO 在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "sections": [
        {
          "n": "01",
          "heading": "一年五宗，不是偶然",
          "kind": "p",
          "text": "令一宗合約變成市場訊號的，是背後的數字：這是 Satellogic 過去十二個月內第五宗在軌衛星協議，合共涉及八顆衛星，總值約 8,000 萬美元。一宗出售是交易，一年五宗就是一條產品線，也說明一類正在增長的政府買家真正想要的是甚麼。",
          "items": []
        },
        {
          "n": "02",
          "heading": "以月計，而非以年計",
          "kind": "p",
          "text": "用公司的說法，他們要的是「以月計、而非以年計」的能力。傳統的主權地球觀測計劃，要先定規格、招標建造、經歷整合與測試、安排發射，並承擔任何一步出錯的風險；由立項到第一張影像，往往要等上數年。買一顆已在軌的衛星，則完全避開建造與發射風險：硬件已經驗證，影像質素已知，餘下的工作是法律、監管與營運，而非工業生產。",
          "items": []
        },
        {
          "n": "03",
          "heading": "賣家為何賣得起",
          "kind": "p",
          "text": "Satellogic 能這樣做，源於其自身的結構：公司自行設計、建造及營運衛星，並表示在交出一顆運作中的衛星之餘，星座仍有充足容量服務現有的數據與分析客戶。最後一點在商業上至關重要——在軌出售要成立，前提是賣家餘下的星座仍能服務那些只買影像、不買航天器的客戶。整個模式建基於工業化節奏：建造與發射夠頻密，單顆衛星才會成為存貨，而不是無可替代的資產。",
          "items": []
        },
        {
          "n": "04",
          "heading": "由取得影像到擁有能力",
          "kind": "p",
          "text": "行政總裁 Emiliano Kargieman 以主權角度解釋這股需求：各國政府正在投資自己擁有和掌控的太空基建，由「取得影像」走向「擁有能力」。負責 Space Systems 銷售的副總裁 David Raskovan 說得更直接：主權客戶等不起數年，他們需要的是今天就能用的能力。兩句話指向同一個轉變——對不少政府而言，地球觀測已由科研資產變成營運資產，用於災害應對、海事監察、邊境與基建監測；而營運資產，容不下以年計的採購週期。",
          "items": []
        },
        {
          "n": "05",
          "heading": "先租用，後擁有",
          "kind": "p",
          "text": "Satellogic 描述的階梯同樣值得留意：客戶可先取得高頻影像，再升級至專用容量，最終全面擁有衛星。這正是其他基建市場成熟買家的做法——先租用，弄清自己真正需要甚麼，需求證實後才投入資本。對賣家而言，階梯把數據訂閱轉化為資本出售；對買家而言，則降低了第一天就定錯規格的風險。",
          "items": []
        },
        {
          "n": "06",
          "heading": "擁有不等於省事",
          "kind": "p",
          "text": "不過，擁有並不等於省事，亞太讀者在看這類方案時應細讀條款。轉讓得來的衛星，剩餘服務年期並非買家所能控制；它需要地面站、任務規劃、數據處理能力與受訓營運人員，或一份能提供這些支援的服務合約。它的軌道是為賣家的星座而選，未必最適合買家的地理位置。監管責任亦一併轉移：衛星一旦在客戶框架下運作，發牌、責任與壽命終結的義務都落在新擁有人身上。這些都不代表模式不吸引，而是提醒買家：誠實的比較不是「買衛星對訂閱」，而是衛星剩餘壽命內的總成本與掌控程度，包括它退役時的補充安排。",
          "items": []
        },
        {
          "n": "07",
          "heading": "對香港與亞太的意義",
          "kind": "p",
          "text": "對香港及整個地區而言，這件事的意義在實務，不在儀式。這裡颱風、洪水頻仍，航道繁忙，沿岸受保資產密集，及時的地球觀測是反覆出現的營運需要；區內多個政府亦正在衡量，太空能力應擁有多少、租用多少。Satellogic 的交易顯示，在「逐張買影像」與「由零建立國家計劃」之間，一條中間路線正在成形：買入一件正在運作的資產，在自己的規則下營運，在實踐中學會主權。",
          "items": []
        },
        {
          "n": "08",
          "heading": "星座成為可流動資產",
          "kind": "p",
          "text": "商業買家同樣值得留意，即使他們永遠不會擁有航天器。每一宗在軌出售都證明，星座正在變成可流動的資產；而可流動的資產，會以不同方式融資、投保和估值。區內的保險公司、貸款機構與基建投資者，將愈來愈多被要求把衛星視為營運設備、而非實驗技術來承保。這正是行業走向成熟的標誌。",
          "items": []
        },
        {
          "n": "09",
          "heading": "可以買入的資產",
          "kind": "p",
          "text": "今次交易的衛星沒有具名，客戶亦然，這在政府太空銷售中屬常態。但方向已足夠公開：十二個月內五宗協議、八顆衛星、約 8,000 萬美元。地球觀測不再只是訂閱的服務，它正愈來愈成為可以買入的資產——已在軌道上，正在工作，隨時可以易手。",
          "items": []
        },
        {
          "n": "10",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "Satellogic Inc. 經 GlobeNewswire 發布，「Satellogic Signs $13 Million Agreement to Deliver In-Orbit NewSat Satellite to an International Government Customer」，2026 年 12 月 10 日。https://www.globenewswire.com/news-release/2026/12/10/3419028/0/en/satellogic-signs-13-million-agreement-to-deliver-in-orbit-newsat-satellite-to-an-international-government-customer.html",
            "Satellogic 公司網站同一新聞稿，2026 年 12 月 10 日。https://satellogic.com/news/press-releases/satellogic-signs-13-million-agreement-to-deliver-in-orbitnewsat-satellite-to-an-international-government-customer/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "Buying a Satellite Already in Orbit",
      "intro": "Most satellite programmes begin with a drawing. This one began with a handover. On 10 December 2026, Satellogic announced a US$13 million agreement with an international government agency for the sale and in-orbit transfer of a NewSat satellite already operating in its constellation. The agreement covers full transfer of ownership and operations. The transfer process, the company said, will begin immediately, subject to standard contractual and regulatory milestones, after which the satellite will operate under the customer's own regulatory framework.",
      "date": "2026-12-14",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Government, insurance, infrastructure and satellite-industry teams in Hong Kong and Asia-Pacific following sovereign Earth observation and satellite procurement models.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public reporting as of 10 December 2026 and does not constitute investment, legal or technical advice. Company claims and transaction figures are as announced by the parties involved, have not been independently verified by a third party, and may change. Hosted model inference by regional providers, including KANTAO, remains in preparation and is not a live service.",
      "sections": [
        {
          "n": "01",
          "heading": "Five deals in twelve months",
          "kind": "p",
          "text": "The detail that turns a single contract into a market signal is the count. This is Satellogic's fifth in-orbit satellite agreement in the past twelve months, covering eight satellites with a combined value of approximately US$80 million. One sale is a transaction. Five in a year is a product line — and a statement about what a growing class of government buyers actually wants.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Capability in months, not years",
          "kind": "p",
          "text": "What they want, in the company's phrasing, is capability in months, not years. A traditional sovereign Earth-observation programme means specifying a satellite, tendering its construction, waiting through integration and testing, securing a launch, and accepting the risk that something fails at any of those steps. That path routinely consumes years before the first image arrives. Buying a satellite that is already in orbit removes the construction and launch risk entirely. The hardware is proven, the imagery is known, and the remaining work is legal, regulatory and operational rather than industrial.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Why the model works for the seller",
          "kind": "p",
          "text": "Satellogic can offer this because of how it is built. The company designs, builds and operates its satellites in-house, and says it can hand over an operating satellite while keeping ample capacity in its constellation for existing data and analytics customers. That last point matters commercially: in-orbit sales only work if the seller's remaining constellation still serves the customers who buy imagery rather than spacecraft. The model depends on industrial cadence — building and launching often enough that individual satellites become inventory rather than irreplaceable assets.",
          "items": []
        },
        {
          "n": "04",
          "heading": "From accessing imagery to owning capability",
          "kind": "p",
          "text": "Chief executive Emiliano Kargieman framed the demand in sovereignty terms: governments are investing in space infrastructure they own and control, moving from accessing imagery to owning the capability. David Raskovan, the company's vice-president for Space Systems sales, was blunter: sovereign customers cannot wait years for a capability they need today. Both statements point at the same shift. For many governments, Earth observation has moved from a scientific asset to an operational one — used for disaster response, maritime awareness, border and infrastructure monitoring — and operational assets create impatience with multi-year procurement cycles.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Rent first, own later",
          "kind": "p",
          "text": "The ladder Satellogic describes is also instructive: customers can start with access to high-frequency imagery, move to dedicated capacity, and eventually take full satellite ownership. That progression mirrors how serious buyers in other infrastructure markets behave. They rent first to learn what they actually need, then commit capital once the requirement is proven. For vendors, the ladder converts a data subscription into a capital sale. For buyers, it lowers the risk of specifying the wrong satellite on day one.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Ownership is not effortlessness",
          "kind": "p",
          "text": "Ownership, however, is not the same as effortlessness, and Asia-Pacific readers should read the fine print of any such offer with care. A transferred satellite comes with a remaining service life that the buyer does not control. It needs a ground segment, tasking arrangements, data-processing capacity and trained operators, or a contracted service that provides them. Its orbit was chosen for the seller's constellation, not necessarily for the buyer's geography. Regulatory responsibility transfers too: once the satellite operates under the customer's framework, licensing, liability and end-of-life obligations sit with the new owner. None of this makes the model unattractive. It means the honest comparison is not \"satellite versus subscription\" but total cost and control over the satellite's remaining life, including replenishment when it retires.",
          "items": []
        },
        {
          "n": "07",
          "heading": "What it means for Hong Kong and Asia-Pacific",
          "kind": "p",
          "text": "For Hong Kong and the wider region, the relevance is practical rather than ceremonial. This is a part of the world where typhoons, floods, dense shipping lanes and coastal insured assets make timely Earth observation a recurring operational need, and where several governments are weighing how much space capability to own versus rent. The Satellogic deals suggest a middle path is emerging between buying imagery by the scene and building a national programme from scratch: acquire a working asset, operate it under your own rules, and learn sovereignty by doing it.",
          "items": []
        },
        {
          "n": "08",
          "heading": "Constellations as liquid assets",
          "kind": "p",
          "text": "Commercial buyers should take note as well, even if they never own a spacecraft. Every in-orbit sale proves that constellations are becoming liquid assets, and liquid assets get financed, insured and valued differently. Insurers, lenders and infrastructure investors in this region will increasingly be asked to underwrite satellites as operating equipment rather than experimental technology. That is a sign of maturity for the sector.",
          "items": []
        },
        {
          "n": "09",
          "heading": "An asset you can buy",
          "kind": "p",
          "text": "The satellite in this deal was not named, and neither was the customer. That discretion is normal in government space sales. But the direction of travel is public enough: five agreements, eight satellites, roughly US$80 million in twelve months. Earth observation is no longer only a service you subscribe to. Increasingly, it is an asset you can buy — already in orbit, already working, ready to change hands.",
          "items": []
        },
      {
          "n": "10",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Satellogic Inc. via GlobeNewswire, \"Satellogic Signs $13 Million Agreement to Deliver In-Orbit NewSat Satellite to an International Government Customer\", 10 December 2026. https://www.globenewswire.com/news-release/2026/12/10/3419028/0/en/satellogic-signs-13-million-agreement-to-deliver-in-orbit-newsat-satellite-to-an-international-government-customer.html",
            "Satellogic, same release on company site, 10 December 2026. https://satellogic.com/news/press-releases/satellogic-signs-13-million-agreement-to-deliver-in-orbitnewsat-satellite-to-an-international-government-customer/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/ai-in-orbit-eight-minutes": {
    "zh-hk": {
      "category": "觀點",
      "title": "在軌AI，八分鐘有答案",
      "intro": "Planet Labs在2026年12月10日公布季度業績，其中有一句話，比上面的收入數字更能說明地球觀測的走向。這家總部設於三藩市、每日拍攝地球的公司表示，它已成功在一顆Pelican衛星上運行一個第三方的AI目標偵測模型，並在拍攝後不足八分鐘內，把結果送回地面。",
      "date": "2026-12-13",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "關注在軌AI與地球觀測延遲的保險、港口、公用事業、物流與衛星行業團隊，以及香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 10 日的公開報道，不構成投資、法律或技術建議。公司宣稱及性能數字以相關方公布為準，未經第三方獨立驗證，並可能變更。包括KANTAO在內的區內服務商，託管模型推論仍在準備階段，未屬正式上線服務。",
      "sections": [
        {
          "n": "01",
          "heading": "八分鐘為何重要",
          "kind": "p",
          "text": "值得記住的是「八分鐘」這個數字。傳統的地球觀測流程天生緩慢：衛星拍下影像，要等地面站過境才下傳整幅畫面，之後才開始處理——校正、篩走雲層、偵測、交付。做常規測繪，遲幾個小時無傷大雅；但面對山火、水浸、一艘不該出現在該處的船，或颱風過後的損毀，延遲本身就是產品的全部。幾小時後才到的結果只是紀錄；幾分鐘內到的結果，還來得及改變一個決定。",
          "items": []
        },
        {
          "n": "02",
          "heading": "流程倒轉",
          "kind": "p",
          "text": "把模型搬上衛星，整個流程便倒轉過來。不再是把影像送回地面再發問，而是衛星自己發問，只把答案送回來——一個偵測結果、一個位置、一個警示。答案的體積很小，可以穿過狹窄的鏈路，不必排在整幅影像後面等候，也能直接送到需要行動的人手上。這才是今次示範背後真正的架構轉變，重要性不亞於任何一塊晶片。",
          "items": []
        },
        {
          "n": "03",
          "heading": "硬件路線",
          "kind": "p",
          "text": "硬件路線亦已清晰。2026年10月發射的Pelican-12，是Planet首顆具備商業營運條件的Pelican：發射後不足24小時便傳回首批影像，到達工作軌道後可達30厘米級解像度。它搭載NVIDIA Jetson平台作在軌AI處理，同時配備一套原型裝置，測試經SES衛星作星間數據中繼——這是延遲問題的另一半，因為答案再快，也需要一條回家的路。NVIDIA表示，Pelican搭載Jetson AGX Orin，用於GPU加速影像處理及山火偵測等模型；Planet下一代Owl衛星將搭載Jetson Thor，支援更先進的模型。地面方面，Planet正採用NVIDIA的GeoNeMo工具包，加快分析下傳回來的影像。",
          "items": []
        },
        {
          "n": "04",
          "heading": "關鍵兩字：第三方",
          "kind": "p",
          "text": "Planet那句話裡，還有兩個字與「八分鐘」同樣重要：「第三方」。在軌運行的不只是Planet自家的模型，而是客戶或夥伴的模型被託管在衛星上。這指向地球觀測的另一種商業模式——衛星成為平台，用戶帶着針對自身資產、船隻、農作物或基建調校的偵測邏輯上來，營運商提供軌道、感測器與算力。對擁有專有模型的用戶而言，這很有吸引力：是模型去找數據，而不是數據來找模型。但這同時帶來認真買家必須追問的問題：模型上傳前如何驗證、在軌版本如何管理、輸出歸誰所有，以及當一次偵測觸發付款、索償或執法行動時，有沒有完整的審計紀錄。",
          "items": []
        },
        {
          "n": "05",
          "heading": "不是實驗室玩意",
          "kind": "p",
          "text": "同一份業績公告的商業背景說明，這並非實驗室裡的玩意。Planet第三季收入為1.07億美元，按年增長32%；並與一家歐洲國防及情報客戶簽訂4.5億歐元的多年合約擴展，涵蓋專用衛星容量、數據與分析，是公司歷來最大的合約。「專用容量加在軌處理」是一個完整的組合：指派衛星、運行你的模型、幾分鐘內收到答案。政府客戶一如以往率先購買這種組合，但這種模式很少只停留在政府市場。",
          "items": []
        },
        {
          "n": "06",
          "heading": "對香港與亞太的意義",
          "kind": "p",
          "text": "對香港及亞太區讀者而言，應用場景一點也不抽象。這是一個颱風、水浸、港口密集、航道繁忙、受保資產集中於沿岸的地區。一次偵測的價值，在最初幾小時最高：哪些地區水浸、哪些泊位受阻、哪些山坡出現移位、火線正朝哪個方向推進。這裡的保險公司、港口營運商、公用事業與物流企業，主要欠缺的不是更多影像，而是更早到達、值得信賴、既能據以行動、事後又能交代的訊號。在軌推論正好回應這個需求——前提是整條鏈路，從任務優先次序到警示交付，都按同一標準設計。",
          "items": []
        },
        {
          "n": "07",
          "heading": "保留意見",
          "kind": "p",
          "text": "保留意見同樣要說清楚。Planet沒有公布客戶或模型的名稱，一次成功運行是示範，不是服務水平承諾。「拍攝後八分鐘」並不包括等待衛星飛到目標上空的時間；光學衛星依然看不穿雲層與黑夜——而颱風期間正是最需要答案的時候，這是實實在在的限制。因此，可信的監測方案會把光學偵測與雷達配搭使用；買家亦應要求多次過境的整體延遲統計、誤報率與可重複性數據，而不是只看一次頭條式示範。對包括KANTAO在內的區內服務商而言，這類託管模型推論仍在準備階段，未屬正式上線服務，在實際營運驗證之前，應如實如此說明。",
          "items": []
        },
        {
          "n": "08",
          "heading": "由拍照片到答問題",
          "kind": "p",
          "text": "正確理解Planet這八分鐘，它是更長轉變中的一個里程碑：衛星由「拍照片」走向「答問題」。照片依然重要——用於核實、存檔，以及在需要時作證據。但最先抵達地面的，將越來越是答案本身。誰能快速、準確、並附清晰審計紀錄地交付這個答案，誰就會成為其他人被衡量時的那把尺。",
          "items": []
        },
      {
          "n": "09",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "Planet Labs PBC（經Business Wire），《Planet Reports Financial Results for Third Quarter of Fiscal Year 2027》，2026年12月10日。https://www.businesswire.com/news/home/20261210881965/en/Planet-Reports-Financial-Results-for-Third-Quarter-of-Fiscal-Year-2027",
            "Space 402T，《Planet Pelican runs customer AI in orbit in 8 min》，2026年12月。https://space.402t.com/posts/planet-pelican-satellite-runs-customer-ai-model-in-orbit-under-8-minutes"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "AI in Orbit, Answers in Eight Minutes",
      "intro": "Buried in Planet Labs' quarterly results on 10 December 2026 was a single sentence that says more about where Earth observation is heading than the revenue line above it. Planet, the San Francisco company that images the Earth daily, reported that it had successfully run a third-party AI object-detection model in orbit, on board one of its Pelican satellites, and delivered the resulting insight to the ground in under eight minutes from capture.",
      "date": "2026-12-13",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Insurance, port, utility, logistics and satellite-industry teams in Hong Kong and Asia-Pacific following on-orbit AI and Earth-observation latency.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public reporting as of 10 December 2026 and does not constitute investment, legal or technical advice. Company claims and performance figures are as announced by the parties involved, have not been independently verified by a third party, and may change. Hosted model inference by regional providers, including KANTAO, remains in preparation and is not a live service.",
      "sections": [
        {
          "n": "01",
          "heading": "Why eight minutes matters",
          "kind": "p",
          "text": "Eight minutes is the number to hold on to. The traditional Earth-observation chain is slow by design: a satellite captures an image, waits for a ground station pass, downlinks the full scene, and only then does processing begin — calibration, cloud screening, detection, delivery. For routine mapping that delay hardly matters. For a fire, a flood, a vessel that should not be where it is, or damage after a typhoon, the delay is the product. A result that arrives hours later is a record; a result that arrives in minutes can still change a decision.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Inverting the chain",
          "kind": "p",
          "text": "Running the model on the satellite inverts the chain. Instead of sending the image down and asking questions of it on the ground, the satellite asks the question itself and sends down the answer — a detection, a location, a flag. Answers are small. They fit through narrow links, they do not queue behind full scenes, and they can be routed to whoever needs to act. That, more than any single chip, is the architectural shift on display.",
          "items": []
        },
        {
          "n": "03",
          "heading": "The hardware path",
          "kind": "p",
          "text": "The hardware path is now explicit. Pelican-12, launched in October 2026, is Planet's first commercial-ready Pelican: it returned first-light imagery in under 24 hours and will be capable of 30-centimetre-class resolution once it reaches its operational orbit. It carries the NVIDIA Jetson platform for AI processing on orbit, alongside a prototype package to test satellite-to-satellite data relay through SES satellites — the other half of the latency problem, since a fast answer still needs a path home. NVIDIA has said Pelicans carry the Jetson AGX Orin, used for GPU-accelerated image processing and detection models such as wildfire detection, and that Planet's next-generation Owl satellites will carry the Jetson Thor for more advanced models. On the ground, Planet is adopting NVIDIA's GeoNeMo toolkit to speed up analysis of the imagery that does come down.",
          "items": []
        },
        {
          "n": "04",
          "heading": "The two words that matter: third-party",
          "kind": "p",
          "text": "Two words in Planet's sentence matter as much as the eight minutes: \"third-party\". This was not only Planet's own model running on Planet's own satellite. A customer's or partner's model was hosted on board. That points to a different business model for Earth observation — the satellite as a platform, where users bring the detection logic tuned to their own assets, vessels, crops or infrastructure, and the operator provides the orbit, the sensor and the compute. For users with proprietary models, that is attractive: the model travels to the data instead of the data travelling to the model. It also raises the questions any serious buyer should ask: how models are validated before upload, how versions are controlled in orbit, who owns the output, and what audit trail exists when a detection triggers a payment, a claim or an enforcement action.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Not a laboratory curiosity",
          "kind": "p",
          "text": "The commercial context in the same results release underlines that this is not a laboratory curiosity. Planet reported third-quarter revenue of US$107 million, up 32% year on year, and a €450 million multi-year contract expansion with a European defence and intelligence customer for dedicated satellite capacity, data and analytics — the largest deal in the company's history. Dedicated capacity plus on-board processing is a coherent offer: task the satellite, run your model on it, receive the answer in minutes. Government customers are buying that combination first, as they usually do, but the pattern rarely stays confined to government.",
          "items": []
        },
        {
          "n": "06",
          "heading": "What it means for Hong Kong and Asia-Pacific",
          "kind": "p",
          "text": "For Hong Kong and Asia-Pacific readers, the use cases are not abstract. This is a region of typhoons, floods, dense ports, busy shipping lanes and insured assets concentrated along coasts. The value of a detection is highest in the first hours: which districts are inundated, which berths are blocked, which slopes have moved, where a fire front is heading. Insurers, port operators, utilities and logistics firms here do not primarily need more imagery; they need earlier, trustworthy signals they can act on and defend afterwards. On-orbit inference speaks directly to that need — provided the rest of the chain, from tasking priority to alert delivery, is engineered to the same standard.",
          "items": []
        },
        {
          "n": "07",
          "heading": "The caveats",
          "kind": "p",
          "text": "The caveats deserve equal weight. Planet did not name the customer or the model, and a single successful run is a demonstration, not a service-level commitment. Eight minutes from capture does not include the wait for the satellite to be over the target in the first place, and optical satellites still cannot see through cloud or darkness — a serious limitation in a typhoon, which is precisely when the answer is wanted most. That is why credible monitoring programmes pair optical detection with radar, and why buyers should ask for repeatability statistics, false-alarm rates and end-to-end latency measured across many passes, not one headline run. For regional providers, including KANTAO, hosted model inference of this kind remains in preparation rather than a live service, and it should be described that way until it is proven in operation.",
          "items": []
        },
        {
          "n": "08",
          "heading": "From pictures to answers",
          "kind": "p",
          "text": "Read properly, Planet's eight minutes is a milestone in a longer transition: from satellites that take pictures, to satellites that answer questions. The picture will still matter — for verification, for the archive, for the courtroom. But the first thing to reach the ground will increasingly be the answer. Operators who can deliver that answer quickly, accurately and with a clear audit trail will set the standard everyone else is measured against.",
          "items": []
        },
        {
          "n": "09",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Planet Labs PBC via Business Wire, \"Planet Reports Financial Results for Third Quarter of Fiscal Year 2027\", 10 December 2026. https://www.businesswire.com/news/home/20261210881965/en/Planet-Reports-Financial-Results-for-Third-Quarter-of-Fiscal-Year-2027",
            "Space 402T, \"Planet Pelican runs customer AI in orbit in 8 min\", December 2026. https://space.402t.com/posts/planet-pelican-satellite-runs-customer-ai-model-in-orbit-under-8-minutes"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/gaofen-7-02-stereo-mapping": {
      "zh-hk": {
        "category": "觀點",
        "title": "高分七號02星：太空3D相機，今日成雙",
        "intro": "2026年12月11日上午11時11分，長征四號乙運載火箭在山西太原衛星發射中心升空，將高分七號02星送入預定軌道。這是長征系列運載火箭的第685次飛行。在軌道算力與巨型星座佔據版面的今天，這次發射做的是一件容易被忽略、卻極為基礎的事：把地球量成立體的，量得足夠準，準到可以據此繪圖、建模、做工程決策。",
        "date": "2026-12-12",
        "readTime": "5 分鐘",
        "audienceLabel": "適合讀者",
        "audience": "關注立體測繪、三維城市建模與災害評估的規劃、保險、基建與衛星行業團隊，以及香港及亞太讀者。",
        "boundaryLabel": "聲明",
        "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 11 日的公開報道，不構成投資、法律或技術建議。公司宣稱及性能數字以相關方公布為準，未經第三方獨立驗證，並可能變更。",
        "sections": [
          {
            "n": "01",
            "heading": "太空3D相機",
            "kind": "p",
            "text": "「高分」即高分辨率。高分七號02星由中國空間技術研究院研製，是一顆立體測繪衛星，研製方稱之為「太空3D相機」。它將與七年前發射、已在軌運行的高分七號01星，以及資源三號測繪衛星組網運行。據研製方介紹，新星性能優於01星，能為測繪提供更多信息、令測量更準確，在湖泊水位測量、冰川監測等領域發揮更大作用。",
            "items": []
          },
          {
            "n": "02",
            "heading": "高度為何重要",
            "kind": "p",
            "text": "立體測繪與一般商業用戶購買的影像，是兩門不同的學問。普通對地觀測影像是一張照片，回答「甚麼在哪裡」；從不同角度拍攝的立體像對，則多給一個維度——高度。由高度而來的是數字高程模型、等高線、建築物體積、坡度與排水分析，是基建設計、洪水模擬、土地管理，以及大量保險風險評估默默依賴的第三維。相關報道指出，雙星組網將提升1:10000比例尺立體測繪生產能力，並支援更大比例尺基礎地理信息產品的更新。這是測量級的工作，過去靠飛機與地面隊伍，如今越來越多在軌道上完成。",
            "items": []
          },
          {
            "n": "03",
            "heading": "應用清單",
            "kind": "p",
            "text": "官方報道列出的應用清單，值得慢慢讀，因為它幾乎與願意為地理空間數據付費的行業一一對應：高分七號系列可支援三維城市模型建設、量測山峰高度、為極地研究與重大工程鋪路，並及時傳輸影像，支援自然災害救援決策、災後評估與重建。其他報道還提到自然資源、城鄉建設、能源、交通、生態、水利與應急安全。這些都不是概念，而是國家測繪計劃既有的工作量。第二顆衛星的意義，在於產能與連續性：覆蓋更多、更新更密，而且這一層被眾多服務建基其上的數據，不再繫於單一衛星。",
            "items": []
          },
          {
            "n": "04",
            "heading": "對香港與亞太的實務意義",
            "kind": "p",
            "text": "對香港與亞太地區讀者而言，這件事的相關性是實務的，而非象徵的。這個地區稠密、垂直、臨海，城市向上生長、向海拓展；水浸風險、斜坡穩定、地面沉降、填海進度、工程變化，全是三維問題。三維城市模型不是視覺化玩具，而是規劃、日照與通風研究、資產登記的基礎層，也是地產持有者、公用事業與保險公司日益被要求維護的「數字孿生」的底座。同一套高程數據，量得了冰川與湖泊水位，也量得了水庫、尾礦壩、港口擴建，以及屋邨之上的山坡。國家計劃投資立體測繪能力，投資的正是商業分析用來校準的參照層。",
            "items": []
          },
          {
            "n": "05",
            "heading": "三個市場，不是一個",
            "kind": "p",
            "text": "市場結構上還有一點值得留意。對地觀測常被當作一個市場談，其實至少是三個：影像、高程、分析。影像如今供應充足，日趨商品化；分析——變化檢測、目標計數、風險評分——是軟件利潤所在；而準確的第三維，即高程，仍然相對稀缺，因為它要求專門的傳感器、嚴謹的幾何與地面控制。新增一顆立體測繪衛星，並不自動變成一件商業產品，高分七號02星是國家計劃資產，不是目錄商品。但國家立體測繪能力的每一次擴充，都在抬高用戶的期望基準：現勢、準確、三維的參照數據，按周期更新，而非十年一測。",
            "items": []
          },
          {
            "n": "06",
            "heading": "發射不等於服務",
            "kind": "p",
            "text": "保留意見同樣要說清楚。發射不等於服務。衛星須完成在軌測試與調試，數據才進入生產；報道未有給出時間表、數據開放政策或商業條款。立體光學測繪亦有所有光學系統的共同限制：雲層、黑夜與天氣仍會中斷觀測，這正是認真的監測計劃把光學與立體數據配上雷達的原因。而任何精度宣稱，都應對照地面控制點來讀——一幅地圖的好壞，取決於它用甚麼檢查點驗證過。這些都不減損這次發射的價值，只是界定了下一步該看甚麼：調試里程碑、星座實際發布的產品，以及更新周期在實踐中是否真的縮短。",
            "items": []
          },
          {
            "n": "07",
            "heading": "正確的解讀方式",
            "kind": "p",
            "text": "這正是理解高分七號02星的正確方式：不是一顆孤立的衛星，而是為一套系統添上第二部相機——這套系統的產品，是地面本身的形狀，是城市規劃、災害評估所依賴的底層，也是越來越多金融風險定價所依賴的底層。在一個被「軌道上算力」公告主導的年份，它提醒我們：最有價值的太空基建之中，有一部分仍然向下看，並且在測量。",
            "items": []
          },
          {
            "n": "08",
            "heading": "來源",
            "kind": "list",
            "text": "",
            "items": [
              "新華社，〈Update: China launches new Gaofen satellite〉，2026年12月11日。https://english.news.cn/20261211/68466197d21042ee972dab2117339605/c.html",
              "《中國日報》，〈China launches high resolution Earth observation satellite to enhance geospatial data capabilities〉，2026年12月11日。https://global.chinadaily.com.cn/a/202612/11/WS6b1bb000e4b03ebf851a1a9e.html",
              "新華社，〈China launches new Gaofen satellite〉，2026年12月11日。https://english.news.cn/20261211/899e4ee80b604d02b8abdf1c9d73285a/c.html"
            ]
          }
        ],
        "questionsTitle": "",
        "questions": []
      },
      "en": {
        "category": "Perspective",
        "title": "Gaofen-7 02: China's Space 3D Camera Gains a Partner",
        "intro": "On 11 December 2026, a Long March-4B rocket lifted off from the Taiyuan Satellite Launch Center in Shanxi at 11:11 a.m. Beijing time and placed Gaofen-7 02 into its planned orbit. The launch, the 685th flight of the Long March series, added a second satellite to a programme that is easy to overlook amid the current excitement about orbital computing and mega-constellations: measuring the Earth in three dimensions, accurately enough to build maps, models and engineering decisions on.",
        "date": "2026-12-12",
        "readTime": "5 min read",
        "audienceLabel": "Audience",
        "audience": "Planning, insurance, infrastructure and satellite-industry teams in Hong Kong and Asia-Pacific following stereo mapping, 3D city models and disaster assessment.",
        "boundaryLabel": "Disclaimer",
        "boundary": "This article is for general information only. It summarises public reporting as of 11 December 2026 and does not constitute investment, legal or technical advice. Company claims and performance figures are as announced by the parties involved, have not been independently verified by a third party, and may change.",
        "sections": [
          {
            "n": "01",
            "heading": "A space 3D camera",
            "kind": "p",
            "text": "Gaofen means \"high resolution\" in Chinese. Gaofen-7 02, developed by the China Academy of Space Technology, is a stereo mapping satellite — described by its developer as a \"space 3D camera\". It will join the Gaofen-7 01 satellite already in orbit, launched seven years ago, together with the Ziyuan III mapping satellites, to form a constellation. According to the academy, the new satellite outperforms its predecessor, providing more information for mapping and making measurements more accurate, with a larger role in fields such as lake water level measurement and glacier monitoring.",
            "items": []
          },
          {
            "n": "02",
            "heading": "Why height matters",
            "kind": "p",
            "text": "Stereo mapping is a different discipline from the imagery most commercial users buy. A conventional Earth-observation image is a picture: it shows what is where. A stereo pair, taken from different angles, adds height. From that height come digital elevation models, contour lines, building volumes, slope and drainage analysis — the third dimension on which infrastructure design, flood modelling, land administration and much of insurance risk assessment quietly depend. Reports on the launch describe the pair as supporting 1:10,000-scale stereo mapping production and the updating of larger-scale basic geographic information products. That is survey-grade work, traditionally done by aircraft and ground crews, increasingly done from orbit.",
            "items": []
          },
          {
            "n": "03",
            "heading": "The application list",
            "kind": "p",
            "text": "The application list in the official reporting is worth reading slowly, because it maps almost exactly onto the sectors that pay for geospatial data. The Gaofen-7 series can support 3D city model construction, help measure mountain heights, pave the way for polar research and major engineering projects, and transmit images in a timely manner to support natural disaster rescue decisions, post-disaster assessment and reconstruction. Other reporting adds natural resources, urban-rural development, energy, transportation, ecology, water conservancy and emergency safety. None of this is speculative. It is the established workload of national mapping programmes, and the significance of a second satellite is capacity and continuity: more coverage, more frequent updates, and no single point of failure for a data layer that other services are built on.",
            "items": []
          },
          {
            "n": "04",
            "heading": "What it means for Hong Kong and Asia-Pacific",
            "kind": "p",
            "text": "For Hong Kong and Asia-Pacific readers, the relevance is practical rather than symbolic. This is a dense, vertical, coastal region. Cities here are built upward and reclaimed outward; flood risk, slope stability, subsidence, reclamation progress and construction change are all three-dimensional questions. A 3D city model is not a visualisation toy — it is the base layer for planning, for shadow and ventilation studies, for asset registers, and increasingly for the digital twins that property owners, utilities and insurers are being asked to maintain. The same elevation data that measures a glacier or a lake level also measures a reservoir, a tailings dam, a port expansion or a hillside above a housing estate. When national programmes invest in stereo capacity, they are investing in the reference layer against which commercial analytics are calibrated.",
            "items": []
          },
          {
            "n": "05",
            "heading": "Three markets, not one",
            "kind": "p",
            "text": "There is also a market-structure point. Earth observation is often discussed as if it were one market, but it is at least three: imagery, elevation and analytics. Imagery is now abundant and increasingly commoditised. Analytics — change detection, object counting, risk scoring — is where software margins sit. Elevation, the accurate third dimension, remains comparatively scarce, because it demands specific sensors, careful geometry and rigorous ground control. A new stereo satellite does not by itself create a commercial product, and Gaofen-7 02 is a national programme asset, not a catalogue item. But every addition to national stereo capacity raises the baseline of what users expect: current, accurate, three-dimensional reference data, refreshed on a schedule rather than surveyed once a decade.",
            "items": []
          },
          {
            "n": "06",
            "heading": "A launch is not a service",
            "kind": "p",
            "text": "The honest caveats matter too. A launch is not a service. The satellite must complete in-orbit testing and commissioning before its data enters production, and the reporting gives no timetable for that, no data-access policy, and no commercial terms. Stereo optical mapping also shares the limits of all optical systems: cloud, darkness and weather still interrupt it, which is why serious monitoring programmes pair optical and stereo data with radar. And accuracy claims should always be read against ground control — a map is only as good as the checkpoints it was validated against. None of that diminishes the launch; it simply defines what to watch next: commissioning milestones, the products the constellation actually releases, and whether update cycles shorten in practice.",
            "items": []
          },
          {
            "n": "07",
            "heading": "The right way to read it",
            "kind": "p",
            "text": "That is the right way to read Gaofen-7 02. Not as a single satellite, but as a second camera in a system whose product is the shape of the ground itself — the layer on which cities are planned, disasters are assessed, and a growing share of financial risk is priced. In a year dominated by announcements about computing in orbit, it is a reminder that some of the most valuable space infrastructure still points down, and measures.",
            "items": []
          },
          {
            "n": "08",
            "heading": "Sources",
            "kind": "list",
            "text": "",
            "items": [
              "Xinhua, \"Update: China launches new Gaofen satellite\", 11 December 2026. https://english.news.cn/20261211/68466197d21042ee972dab2117339605/c.html",
              "China Daily, \"China launches high resolution Earth observation satellite to enhance geospatial data capabilities\", 11 December 2026. https://global.chinadaily.com.cn/a/202612/11/WS6b1bb000e4b03ebf851a1a9e.html",
              "Xinhua, \"China launches new Gaofen satellite\", 11 December 2026. https://english.news.cn/20261211/899e4ee80b604d02b8abdf1c9d73285a/c.html"
            ]
          }
        ],
        "questionsTitle": "",
        "questions": []
      }
    },
  "resources/orbital-ai-sar-cross-operator": {
    "zh-hk":     {
      "category": "觀點",
      "title": "衛星互助算力——雷達影像不再先落地",
      "intro": "2026 年 12 月 3 日，三家公司簽署了一份意向書，要做一件地球觀測行業談了多年、卻從未真正試過的事：讓一家營運商的衛星，處理另一家營運商的數據——在軌道上完成，不必先傳回地面。",
      "date": "2026-12-06",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "海事監測、災害應變與保險團隊，以及關注衛星數據供應鏈的香港及亞太讀者。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 6 日的公開報道，不構成投資、法律或技術建議。公司宣稱及任務計劃以相關方公布為準，並可能變更。",
      "sections": [
        {
          "n": "01",
          "heading": "意向書說了什麼",
          "kind": "p",
          "text": "三方是美國發射與衛星基建公司 Phantom Space、歐洲在軌 AI 公司 Ubotica，以及日本雷達衛星營運商 Synspective 的美國分支。按計劃，Synspective 的第三代 StriX 雷達衛星會把合成孔徑雷達（SAR）數據，經星間鏈路直接傳給 Phantom Space 的 Phantom Cloud 在軌計算網絡的首兩顆衛星；Ubotica 的在軌 AI 在那裡處理雷達影像，再把結果傳回 Synspective 的衛星，或直接下傳地面站。",
          "items": []
        },
        {
          "n": "02",
          "heading": "先說清楚：這是什麼，不是什麼",
          "kind": "p",
          "text": "先把話說清楚：這是一份示範任務的意向書，不是一個已升空的系統，更不是一項商業服務。發射日期尚未公布。值得注意的是它指出的方向——它改寫了一個基本問題的答案：地球觀測到底發生在哪裡？",
          "items": []
        },
        {
          "n": "03",
          "heading": "地面管線的空隙",
          "kind": "p",
          "text": "在行業的大部分歷史裡，答案是：地面。雷達衛星是強大的感測器，卻拖著一條緩慢的管線。SAR 能穿透雲層、無懼黑夜，是海事監測、災害應變和基建監察的首選感測器；但它產生的數據量龐大，按慣常路徑——下傳地面站、數據中心處理、數小時後交付產品——「看到」與「看懂」之間始終隔著一段空隙。在海事安全領域，這段空隙就是全部問題所在：一艘關掉識別訊號的船，在影像下載與分析所需的幾小時內，早就駛出很遠。",
          "items": []
        },
        {
          "n": "04",
          "heading": "兩個方向收窄空隙",
          "kind": "p",
          "text": "這次擬議的任務從兩個方向收窄這段空隙。第一，把分析搬上軌道，傳下來的是一份評估，而不是原始數據。第二，更不尋常的是，把工作拆給不同營運商：擁有感測器的公司，不必同時擁有電腦。Phantom Cloud 的衛星將成為其他營運商星座數據的計算節點——替代地面處理，也替代經地球同步衛星中繼。Ubotica 行政總裁 Fintan Buckley 的說法是，在軌處理影像已經示範過，下一步是「讓衛星互相協作」。",
          "items": []
        },
        {
          "n": "05",
          "heading": "示範的應用：黑船",
          "kind": "p",
          "text": "示範任務選定的應用場景把這一點說得很具體。Synspective 的衛星觀測一片海域，把雷達數據傳給 Phantom 的衛星，Ubotica 的 AI 結合船舶自動識別系統（AIS）數據或 Phantom Cloud 自身相機的光學影像一併處理。於是，一艘「黑船」——不廣播位置的船——的速度、航向與外觀，可以用來指示另一顆衛星繼續跟蹤。對海軍與海岸警衛隊而言，賣點是對專屬經濟區更持續的監測，以及對海底電纜、管道等關鍵基建更早的預警。",
          "items": []
        },
        {
          "n": "06",
          "heading": "不只是更快的圖",
          "kind": "p",
          "text": "同一邏輯也適用於三方點名的另外兩個應用：災害監測與關鍵基建保護。重點不在於一幅更清晰的圖，而在於從成像到決策的時間縮短——而在更完整的版本裡，決策本身由衛星作出。Ubotica 表示，其 AI 將在軌探測與評估，評估結果可用於觸發後續自主觀測：不同星座的衛星組成一個「異構系統，自行觀測、決策、鎖定重訪目標，全程無需地面介入」。",
          "items": []
        },
        {
          "n": "07",
          "heading": "該停下來想一想的問題",
          "kind": "p",
          "text": "最後那句話值得停下來想一想。跨營運商的自主任務調度，比更快的處理是一個更大的主張，也帶來一份意向書回答不了的問題：當一家營運商的衛星重新調度另一家的衛星，責任誰負？兩位客戶同時想要同一感測器時，優先順序誰定？在別人硬件上運行的模型所做的決定，如何審計？三方談的是一次示範，而示範正是提出這些問題的合適規模。但一旦概念從試點走向服務，行業應該預期這些問題會被大聲追問——因為它們正是過去每一次跨星座共享任務調度嘗試所卡住的地方。",
          "items": []
        },
        {
          "n": "08",
          "heading": "商業問題",
          "kind": "p",
          "text": "技術問題之下還有一個商業問題。Phantom Space 正在打造垂直整合模式——運載火箭、衛星平台與在軌計算星座——其聯合創始人兼行政總裁 Jim Cantrell 把這次合作形容為邁向「數碼化在軌商業新時代」的一步。在軌算力成為可租用的公用設施、供從未安裝自家處理器的星座使用，這個想法確實新穎。它能否成為一門生意，取決於一件不浪漫的事：是否有足夠多的營運商寧願向第三方租用算力，也不願等下一次地面站過境。這是一筆成本與可靠性的賬，不是願景宣言，要由示範任務的實際表現來結算。",
          "items": []
        },
        {
          "n": "09",
          "heading": "同一週的第二個數據點",
          "kind": "p",
          "text": "同一週還有第二個指向相同方向的數據點。同樣在 12 月 3 日，NEC 宣布開發出一項 AI 技術，整合衛星、無人機等數據以支援災害應變決策，並按情況變化選擇觀測方式——夜間大範圍評估用雷達衛星，細看某條道路用無人機。NEC 計劃在 2027 財政年度開始提供其中部分功能。兩則消息性質不同——一個是太空任務，一個是地面系統——但前提相同：地球觀測的瓶頸已不再是採集影像，而是夠快地理解影像、快到可以據此行動。",
          "items": []
        },
        {
          "n": "10",
          "heading": "對香港及亞太讀者",
          "kind": "p",
          "text": "對香港及亞太讀者而言，實際的解讀很窄。現階段不要把在軌 AI 當作產品來買——市面上還沒有這樣的產品。但要把它看作數據供應鏈的變化。一旦情報開始在軌道上生產，海事、基建與保險的近實時監測，其延遲與定價都會改變，而這種改變將透過這類合作到來，而非某一家公司的路線圖。未來一年，問任何地球觀測供應商的問題都很簡單：你們的處理發生在哪裡？衛星看到一樣東西，到你們告訴我那是什麼，中間隔了多久？能用分鐘而不是小時回答這個問題的公司，將定下下一個市場的規則。",
          "items": []
        },
        {
          "n": "11",
          "heading": "結語",
          "kind": "p",
          "text": "這篇報導裡的衛星尚未升空。但它們承載的想法——網絡本身，而非單顆衛星，才是感測器——已經由三家公司公開簽署，值得留意。",
          "items": []
        },
        {
          "n": "12",
          "heading": "來源",
          "kind": "list",
          "text": "",
          "items": ["Autonomy Global, \"Ubotica, Phantom Space, and Synspective to demonstrate distributed orbital compute to enable AI-powered Synthetic Aperture Radar intelligence\", 2026-12-03. https://www.autonomyglobal.co/ubotica-phantom-space-and-synspective-to-demonstrate-distributed-orbital-compute-to-enable-ai-powered-synthetic-aperture-radar-intelligence/", "SpaceFOMO, \"Phantom Space, Ubotica, and Synspective sign LOI for orbital AI SAR data processing demo\", 2026-12-05. https://spacefomo.com/moments/phantom-space-partnership-dec2026", "Via Satellite, \"SpaceX Launches MDA Space's Chorus SAR Mission\", 2026-12-04. https://www.satellitetoday.com/launch/2026/12/04/spacex-launches-mda-spaces-chorus-sar-mission/", "JCN Newswire / NEC, \"NEC develops AI technology to autonomously obtain information needed for rescue and decision-making in response to changing disaster conditions\", 2026-12-03. https://crweworld.com/article/news-provided-by-jcn-newswire/3970634/nec-develops-ai-technology-to-autonomously-obtain-information-needed-for-rescue-and-decision-making-in-response-to-changing-disaster-conditions-helping-to-accelerate-disaster-response"]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en":     {
      "category": "Perspective",
      "title": "When Satellites Process Each Other's Radar Data",
      "intro": "On 3 December 2026, three companies signed a letter of intent to do something the Earth-observation industry has talked about for years but never quite tried: let one operator's satellite process another operator's data, in orbit, without sending it to Earth first.",
      "date": "2026-12-06",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Maritime monitoring, disaster response and insurance teams, and Hong Kong and Asia-Pacific readers watching the satellite data supply chain.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public reporting as of 6 December 2026 and does not constitute investment, legal or technical advice. Company claims and mission plans are as announced by the parties involved and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "What the letter of intent says",
          "kind": "p",
          "text": "The three are Phantom Space, a US launch and satellite infrastructure company; Ubotica, a European orbital-AI company; and Synspective USA, the US arm of the Japanese radar satellite operator. Under the plan, Synspective's third-generation StriX radar satellites would transmit synthetic aperture radar (SAR) data directly to the first two satellites of Phantom Space's Phantom Cloud orbital computing network, via inter-satellite links. Ubotica's onboard AI would process the radar imagery there, in orbit, and send the results back — either to Synspective's satellites or down to ground stations.",
          "items": []
        },
        {
          "n": "02",
          "heading": "What it is, and what it is not",
          "kind": "p",
          "text": "It is worth stating plainly what this is and what it is not. It is a letter of intent for a demonstration mission, not a launched system and not a commercial service. No launch date has been announced. What matters is the direction it points in, because it changes the answer to a basic question: where does Earth observation actually happen?",
          "items": []
        },
        {
          "n": "03",
          "heading": "The gap in the ground pipeline",
          "kind": "p",
          "text": "For most of the industry's history, the answer has been: on the ground. A radar satellite is a powerful sensor with a slow pipeline. SAR can see through cloud and darkness, which makes it the sensor of choice for maritime monitoring, disaster response and infrastructure watch. But the data it produces is heavy, and the usual route — downlink to a ground station, process in a data centre, deliver a product hours later — leaves a gap between seeing something and knowing what it means. In maritime security, that gap is the whole problem: a vessel that switches off its identification signal can move a long way in the hours it takes for an image to be downloaded and analysed.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Two ways to close the gap",
          "kind": "p",
          "text": "The proposed mission attacks that gap in two ways. First, it moves the analysis into orbit, so what comes down is an assessment rather than raw data. Second, and more unusually, it splits the work across operators: the company that owns the sensor does not have to own the computer. Phantom Cloud's satellites would act as compute nodes for data collected by someone else's constellation — an alternative to processing on the ground or relaying through geostationary satellites. As Ubotica's CEO Fintan Buckley put it, the step after demonstrating AI processing of imagery in orbit is \"enabling satellites to work together.\"",
          "items": []
        },
        {
          "n": "05",
          "heading": "The demonstration case: dark vessels",
          "kind": "p",
          "text": "The demonstration's chosen application makes the point concrete. A Synspective satellite observes a maritime area and sends the radar data to a Phantom satellite, where Ubotica's AI processes it alongside other sources such as vessel identification (AIS) data or optical imagery from Phantom Cloud's own cameras. The speed, heading and appearance of a \"dark vessel\" — one not broadcasting its position — could then be used to cue another satellite to keep watching it. For navies and coastguards, the pitch is more persistent monitoring of exclusive economic zones and earlier warnings around subsea cables, pipelines and other critical infrastructure.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Not just a faster picture",
          "kind": "p",
          "text": "The same logic extends to disaster monitoring and infrastructure protection, the other applications the companies name. The point in each case is not a better picture. It is a shorter interval between the picture and the decision — and, in the fuller version of the idea, a decision taken by the satellites themselves. Ubotica says its AI would detect and assess in orbit, and that the assessment could trigger follow-up observations autonomously: satellites across different constellations acting, in its words, \"as one heterogeneous system that observes, decides, and targets re-observations, all without ground in the loop.\"",
          "items": []
        },
        {
          "n": "07",
          "heading": "Questions worth pausing over",
          "kind": "p",
          "text": "That last phrase deserves a pause. Autonomous tasking across operators is a bigger claim than faster processing, and it raises questions no letter of intent answers: who is liable when one operator's satellite retasks another's, how is priority decided when two customers want the same sensor, and how do you audit a decision made by a model running on someone else's hardware? The companies describe a demonstration, and a demonstration is the right scale for those questions. But the industry should expect them to be asked loudly once the concept moves from a pilot to a service, because they are the same questions that have slowed every previous attempt to share tasking across constellations.",
          "items": []
        },
        {
          "n": "08",
          "heading": "The commercial question underneath",
          "kind": "p",
          "text": "There is also a commercial question underneath the technical one. Phantom Space is building a vertically integrated model — launch vehicles, satellite platforms and an orbital computing constellation — and its CEO, Jim Cantrell, frames the partnership as a step toward \"a new era of digital, on-orbit commerce.\" The idea that compute in orbit becomes a rentable utility, available to constellations that never installed their own processors, is genuinely new. Whether it becomes a business depends on something unglamorous: whether enough operators would rather rent compute from a third party than wait for a ground pass. That is a cost and reliability calculation, not a vision statement, and it will be settled by the demonstration's actual performance.",
          "items": []
        },
        {
          "n": "09",
          "heading": "A second data point the same week",
          "kind": "p",
          "text": "The week offered a second data point in the same direction. On the same day, 3 December, NEC announced AI technology that integrates satellite, drone and other data to support disaster response decisions, selecting observation methods as conditions change — a radar satellite for wide-area assessment at night, a drone for a detailed look at a road. NEC plans to begin providing some of those functions in fiscal 2027. The two announcements are different in kind — one is a space mission, the other a ground system — but they share a premise: the bottleneck in Earth observation is no longer collecting the image. It is deciding what the image means, fast enough to act on.",
          "items": []
        },
        {
          "n": "10",
          "heading": "For Hong Kong and Asia-Pacific readers",
          "kind": "p",
          "text": "For readers in Hong Kong and across Asia-Pacific, the practical read is narrow. Do not buy into orbital AI as a product yet; there is nothing to buy. Do watch it as a change in the data supply chain. If intelligence starts being produced in orbit, the latency and the pricing of near-real-time monitoring — for shipping, for infrastructure, for insurance — will change, and the change will arrive through partnerships like this one rather than through a single company's roadmap. The question to ask any EO supplier in the next year is simple: where does your processing happen, and how long is the interval between your satellite seeing something and you telling me what it is? The companies that can answer that question in minutes rather than hours will set the terms of the next market.",
          "items": []
        },
        {
          "n": "11",
          "heading": "The network is the sensor",
          "kind": "p",
          "text": "The satellites in this story have not flown yet. But the idea they carry — that the network, not the individual spacecraft, is the sensor — has now been signed, by three companies, in public. That is worth watching.",
          "items": []
        },
        {
          "n": "12",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": ["Autonomy Global, \"Ubotica, Phantom Space, and Synspective to demonstrate distributed orbital compute to enable AI-powered Synthetic Aperture Radar intelligence\", 2026-12-03. https://www.autonomyglobal.co/ubotica-phantom-space-and-synspective-to-demonstrate-distributed-orbital-compute-to-enable-ai-powered-synthetic-aperture-radar-intelligence/", "SpaceFOMO, \"Phantom Space, Ubotica, and Synspective sign LOI for orbital AI SAR data processing demo\", 2026-12-05. https://spacefomo.com/moments/phantom-space-partnership-dec2026", "Via Satellite, \"SpaceX Launches MDA Space's Chorus SAR Mission\", 2026-12-04. https://www.satellitetoday.com/launch/2026/12/04/spacex-launches-mda-spaces-chorus-sar-mission/", "JCN Newswire / NEC, \"NEC develops AI technology to autonomously obtain information needed for rescue and decision-making in response to changing disaster conditions\", 2026-12-03. https://crweworld.com/article/news-provided-by-jcn-newswire/3970634/nec-develops-ai-technology-to-autonomously-obtain-information-needed-for-rescue-and-decision-making-in-response-to-changing-disaster-conditions-helping-to-accelerate-disaster-response"]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/space-insurance-black-box": {
    "zh-hk": {
      "category": "觀點",
      "title": "太空保險的「黑盒子」",
      "intro": "11 月 30 日，Payload 獨家報道：太空保險科技公司 ORBITInsure 與主權 AI 平台 Sector88 正在打造一樣太空保險業從未有過的東西——一個「黑盒子」：一份獨立的、由機器寫成的紀錄，記下受保衛星或地面站何時停擺、何時恢復。",
      "date": "2026-12-04",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "保險與再保險業者的承保、核保與風險團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 4 日的公開報道，不構成投資、法律或技術建議。公司宣稱、融資及產品計劃以相關方公布為準，並可能變更。",
      "sections": [
        {
          "n": "01",
          "heading": "問題既平凡又昂貴",
          "kind": "p",
          "text": "它要解決的問題既平凡又昂貴。想像一顆受保衛星突然失聯：地磁暴把它推入安全模式，地面站錯過幾次通聯，營運商隨後索賠服務中斷損失。今天，這類索賠的依據是什麼？ORBITInsure 聯合創辦人兼首席太空官 Meidad Pariente 對 Payload 說：「索賠依據的是營運商自己的說法，而且是事後重建的。」沒有飛行紀錄儀可以查，沒有獨立日誌。保險公司只能相信索賠方的話。",
          "items": []
        },
        {
          "n": "02",
          "heading": "紀錄由機器寫成",
          "kind": "p",
          "text": "Sector88 的做法，是把軟件直接裝在衛星和地面站上，每當設備停擺或恢復，就靜靜記下一條帶時間戳的紀錄。因為紀錄由機器寫成，公司稱事後無法悄悄改動。Sector88 創辦人兼行政總裁 Taskin Karlar 說：「營運商不寫，保險公司也不寫，所以雙方第一次看到的是同一份事實。」ORBITInsure 計劃把這份紀錄接入自家的風險評分與理賠平台 Warren AI，並與同一時段的太空天氣數據對照——於是，聲稱的風暴停擺，可以拿太陽當時的實際活動來核對。",
          "items": []
        },
        {
          "n": "03",
          "heading": "兩個好處",
          "kind": "p",
          "text": "如果系統如描述般運作，會帶來兩個好處。第一是參數式保險：保單在預定事件發生時自動賠付，不必經過漫長的理賠調查。在 Pariente 舉的風暴例子裡，紀錄到的停擺本身就可以觸發賠付。第二是定價：保險公司不必再按整個機隊的平均數來定價，而是按個別營運商經核實的實際營運紀錄來定價。兩者都完全取決於紀錄是否值得雙方信任——而這正是黑盒子要提供的東西。",
          "items": []
        },
        {
          "n": "04",
          "heading": "保險業買的是證據",
          "kind": "p",
          "text": "這個消息出現的時機，恰逢衛星數據從多個方向同時進入保險業。12 月 2 日，商業保險風險處理平台 Cytora 宣佈，把 Aistech Space 旗下 Hydra 星座的熱成像數據加入其數據庫，讓核保人員可以看到光學與雷達衛星看不見的熱訊號——野火火線、堆填區火災、海上漏油。另一邊，Charter Space 打造的 Ubik，則是衛星製造過程中的投入與數據紀錄系統，後來更發展出經紀業務。模式是一致的：保險業買衛星數據，買的已不再是一張圖片，而是一份證據——可以了結索賠、可以為風險定價、可以觸發賠付的紀錄。",
          "items": []
        },
        {
          "n": "05",
          "heading": "信任難題",
          "kind": "p",
          "text": "這種轉變重要，是因為太空保險有一種特殊的信任難題。Karlar 的說法很直接：「太空現在承載了經濟的很大一部分，卻沒有人能在出事後飛上去檢查一顆衛星。」軌道上的索賠無法派人實地查勘，唯一的見證人往往就是索賠方自己。地面資產有公證行，衛星只有營運商擁有的遙測數據。一份獨立紀錄改變的不只是速度，而是整個爭論的結構。",
          "items": []
        },
        {
          "n": "06",
          "heading": "準確說明宣佈了什麼",
          "kind": "p",
          "text": "但也要準確說明，實際宣佈了什麼。沒有推出時間表，也沒有首家合作營運商。Pariente 說，下一步是「與一家衛星營運商做首次部署，讓 Sector88 的紀錄與 Warren AI 的評分並行運作」，只有紀錄證明可靠之後，才會放進經 ORBITInsure 經紀夥伴安排的參數式保單。至今尚未在軌驗證。所謂防篡改，目前是設計上的宣稱，不是已證明的特性。買家該問的問題也隨之而來：紀錄儀由誰安裝、誰控制？日誌誰能讀？紀錄儀本身故障時怎麼辦？誰的標準決定一份紀錄可信到足以觸發賠付？",
          "items": []
        },
        {
          "n": "07",
          "heading": "真正的故事",
          "kind": "p",
          "text": "這些問題才是真正的故事。參數式保險在太空領域談了很多年，規模一直做不大，原因不是缺乏需求，而是缺乏雙方認可的事實。參數式觸發需要一個雙方事先接受的量度，而在軌道上，這個量度通常掌握在其中一方手裡。黑盒子並沒有消除爭論，而是把爭論提前了——從損失後的理賠桌，移到發射前的合約桌，雙方在那裡先談好什麼算證據、由誰保管。",
          "items": []
        },
        {
          "n": "08",
          "heading": "對香港讀者",
          "kind": "p",
          "text": "對香港讀者而言，相關性是實際的，不是想像的。香港是再保險與專項保險樞紐，本地保險公司早已承保航空、海事以至與太空相關的風險。同樣的邏輯在本地也適用：參數式產品在區內已用於颱風與地震保障，而觸發賠付的數據正是其中最有爭議的部分。一份經核實、帶時間戳的資產停擺紀錄，正是讓參數式保障變得可信的那種基礎設施——無論資產是一顆衛星、一個海底電纜登陸站，還是一個電網。",
          "items": []
        },
        {
          "n": "09",
          "heading": "值得留意的測試",
          "kind": "p",
          "text": "值得留意的測試很具體：首次部署，以及它產生的紀錄是否會被核保人接受為定價保單的依據，而不只是一次有趣的試點。在那之前，黑盒子是對一個真實問題的精準回應，仍在等待第一次飛行。",
          "items": []
        },
        {
          "n": "10",
          "heading": "來源",
          "kind": "list",
          "text": "",
          "items": [
            "Payload, \"Exclusive: ORBITInsure and Sector88 Are Building a Black Box for Space Insurance\", 2026-11-30. https://payloadspace.com/exclusive-orbitinsure-and-sector88-are-building-a-black-box-for-space-insurance/",
            "InsurTech Analyst, \"Cytora taps satellite thermal imagery for insurers\", 2026-12-02. https://insurtechanalyst.com/2026/12/02/cytora-taps-satellite-thermal-imagery-for-insurers/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "A Black Box for Space Insurance",
      "intro": "On 30 November, Payload reported that space insurtech ORBITInsure and sovereign AI platform Sector88 are building something the space insurance industry has never had: a black box — an independent, machine-written record of when an insured satellite or ground station stops working, and when it comes back.",
      "date": "2026-12-04",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Insurance and reinsurance teams that underwrite, price and manage specialty risk.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public reporting as of 4 December 2026 and does not constitute investment, legal or technical advice. Company claims, financing and product plans are as announced by the parties involved and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "A mundane, expensive problem",
          "kind": "p",
          "text": "The problem it addresses is mundane and expensive. Picture an insured satellite that goes quiet. A geomagnetic storm pushes it into safe mode, the ground station misses several passes, and the operator claims for loss of service. Today, that claim rests on thin evidence. As ORBITInsure cofounder and Chief Space Officer Meidad Pariente told Payload, \"that claim rests on the operator's own account, reconstructed after the fact.\" There is no flight recorder to consult and no independent log. The insurer must take the word of the party being paid.",
          "items": []
        },
        {
          "n": "02",
          "heading": "A machine-written record",
          "kind": "p",
          "text": "Sector88's answer is software that runs directly on the satellite and on ground stations, quietly logging a timestamped entry each time the asset stops and each time it resumes. Because the record is machine-written, the company says it cannot be quietly changed later. \"Neither the operator nor the insurer writes it, so for the first time both sides are looking at the same facts,\" Sector88 founder and CEO Taskin Karlar told Payload. ORBITInsure plans to feed the record into Warren AI, its risk-scoring and claims platform, and compare it with space-weather data for the same window — so a claimed storm outage can be checked against what the Sun was actually doing.",
          "items": []
        },
        {
          "n": "03",
          "heading": "Two payoffs",
          "kind": "p",
          "text": "Two payoffs follow, if the system works as described. The first is parametric insurance: a policy that pays automatically once a predetermined event occurs, without a lengthy claims investigation. In Pariente's storm example, the recorded outage itself could trigger the payout. The second is pricing. Instead of rating an operator on fleet averages, an insurer could price it on its own verified operating history. Both depend entirely on the record being trusted by both sides — which is precisely what the black box is meant to supply.",
          "items": []
        },
        {
          "n": "04",
          "heading": "Insurance is buying evidence",
          "kind": "p",
          "text": "The idea arrives as satellite data is pushing into insurance from several directions at once. On 2 December, Cytora, a platform that digitises commercial insurance risk processing, said it had added thermal imagery from Aistech Space's Hydra constellation to its Data Library, giving underwriters heat signatures from wildfires, landfill fires and oil spills that optical and radar satellites cannot see. Charter Space, meanwhile, built Ubik as a system of record for inputs and data during satellite manufacture, and later moved into brokerage. The pattern is consistent: insurance is no longer buying satellite imagery as a picture. It is buying it as evidence — a record that can settle a claim, price a risk, or trigger a payment.",
          "items": []
        },
        {
          "n": "05",
          "heading": "A credibility problem",
          "kind": "p",
          "text": "That shift matters because space insurance has a credibility problem of a particular kind. The assets are unreachable. As Karlar put it, \"Space now carries a huge share of the economy and nobody can fly up and inspect a satellite after something goes wrong.\" A claim about a satellite in orbit cannot be verified by a site visit, and the only witness is usually the claimant. Ground-based assets have loss adjusters; satellites have telemetry owned by the operator. An independent record changes the structure of the argument, not just its speed.",
          "items": []
        },
        {
          "n": "06",
          "heading": "What was actually announced",
          "kind": "p",
          "text": "It is worth being precise about what has actually been announced. There is no rollout date and no initial operator. The next step, Pariente said, is \"a first deployment with a satellite operator, where Sector88's records will run alongside Warren AI scoring,\" and only if the records prove reliable will they go into a parametric policy placed through ORBITInsure's broker partners. Nothing has been validated in orbit yet. The tamper-resistance is a design claim, not a demonstrated property, and the questions a buyer should ask follow directly: who installs and controls the recorder, who can read the log, what happens when the recorder itself fails, and whose standard decides that a record is trustworthy enough to trigger a payment?",
          "items": []
        },
        {
          "n": "07",
          "heading": "The real story",
          "kind": "p",
          "text": "Those questions are the real story. Parametric insurance has been talked about in space for years, and the reason it has stayed small is not a shortage of appetite but a shortage of agreed facts. A parametric trigger needs a measurement both sides accept in advance, and in orbit that measurement has usually belonged to one side. A black box does not remove the argument; it moves it earlier — from the claims desk after a loss to the contract table before launch, where the parties agree what counts as evidence and who keeps it.",
          "items": []
        },
        {
          "n": "08",
          "heading": "Why it matters in Hong Kong",
          "kind": "p",
          "text": "For Hong Kong readers, the relevance is practical rather than speculative. Hong Kong is a reinsurance and specialty insurance hub, and its insurers already underwrite aviation, marine and increasingly space-adjacent risk. The same logic applies closer to home: parametric products are already used in the region for typhoon and earthquake cover, and the data that triggers them is the contested part. A verified, timestamped record of an asset's outage is the kind of infrastructure that makes parametric cover credible — whether the asset is a satellite, a subsea cable landing station, or a power grid.",
          "items": []
        },
        {
          "n": "09",
          "heading": "The test to watch",
          "kind": "p",
          "text": "The test to watch is narrow and concrete: the first deployment, and whether the record it produces is accepted by an underwriter as the basis for a priced policy rather than as an interesting pilot. Until then, the black box is a well-aimed answer to a real problem, still waiting for its first flight.",
          "items": []
        },
        {
          "n": "10",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Payload, \"Exclusive: ORBITInsure and Sector88 Are Building a Black Box for Space Insurance\", 2026-11-30. https://payloadspace.com/exclusive-orbitinsure-and-sector88-are-building-a-black-box-for-space-insurance/",
            "InsurTech Analyst, \"Cytora taps satellite thermal imagery for insurers\", 2026-12-02. https://insurtechanalyst.com/2026/12/02/cytora-taps-satellite-thermal-imagery-for-insurers/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/mda-chorus-tip-and-cue": {
    "zh-hk": {
      "category": "觀點",
      "title": "CHORUS 雙星雷達：一小時內由廣域掃描到精細鎖定",
      "intro": "12 月 4 日星期五，SpaceX 獵鷹 9 號將從卡納維拉爾角升空，搭載 MDA Space 的 CHORUS 星座首兩顆衛星。這是一對設計成搭檔的雷達衛星：第一顆掃描寬達 700 公里的海面或陸地，第二顆約一小時後跟隨其後，對第一顆發現的目標放大細看。發射本身不大，背後的想法卻不小——雷達對地觀測正在由單一感測器，變成一套系統。",
      "date": "2026-12-02",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "保險、海事與基建業主的承保、航運與風險團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，總結截至 2026 年 12 月 1 日的公開報道，不構成投資、法律或技術建議。公司宣稱、融資及產品計劃以相關方公布為準，並可能變更。",
      "sections": [
        {
          "n": "01",
          "heading": "Tip-and-cue 是怎樣運作的",
          "kind": "p",
          "text": "任務的關鍵在於分工。CHORUS C 先飛越目標區域，作廣域成像；低解析度數據近乎即時下傳至地面站，由 AI 與機器學習軟件篩查值得留意的目標——例如不應出現的船隻、水面異動，或漂入航道的冰山。首次飛越約 55 分鐘後，地面站把目標座標上傳至 CHORUS X；當後隨衛星進入視野，大約是目標首次被發現後一小時，X 波段雷達便對該點拍攝高解析度影像。 MDA 公布的性能上限，是 CHORUS C 的 700 公里掃幅，以及 CHORUS X 點束模式 0.25 米解析度。這兩個數字應理解為特定模式下的設計目標，而非日常表現——最寬掃幅與最細解析度不會出現在同一幅影像中，MDA 自己的研討會投影片亦註明性能數字屬初步數據。真正有商業意義的是這個閉環本身：廣域感測器負責發現，另一感測器在一小時內負責細看，而且日夜無休、穿雲透雨。雷達自帶訊號，黑夜與雲層都打斷不了這個流程。",
          "items": []
        },
        {
          "n": "02",
          "heading": "瞄準的市場",
          "kind": "p",
          "text": "海上監測是首要應用，MDA 對此開出的數字頗為進取：專用的船舶探測模式，設計上每日可覆蓋相當於全球專屬經濟區 40% 的面積，超過 5,500 萬平方公里。同一能力亦用於北大西洋冰山監測、災害應變，以及陸地與海洋的變化監測。邏輯很直接：關掉應答器的船、漂入航道的冰山、風暴後改變的海岸線，都是「在極大範圍內快速找到東西，再近看」的問題。單顆衛星一次只能做其中一件，協調成對的衛星可以按順序兩件都做。 商業計劃背後還有政府訂單作支撐。6 月 30 日，加拿大政府宣布與 MDA 簽訂 6.88 億加元合約，為 RADARSAT 星座任務建造一顆補充衛星，採用基於 CHORUS 雷達技術的商業設計。星期五這次飛行，同時是該技術的首次在軌驗證。政府大單不能保證商業成功，但改變了風險結構：星座的核心技術在賣出第一幅商業影像之前，已經有付費的錨定客戶。 同一枚火箭的搭載清單還藏著第二條故事線。獵鷹 9 號同時搭載 ICEYE-1 與 ICEYE-2 兩顆衛星。ICEYE 既是 CHORUS 的供應商——X 波段衛星由它建造——本身也是商業雷達影像的競爭者。",
          "items": []
        },
        {
          "n": "03",
          "heading": "瓶頸正在轉移",
          "kind": "p",
          "text": "CHORUS 升空的同一星期，雷達行業正從另一個方向提出相同的論點。12 月 1 日，Array Labs 宣布其雷達衛星將採用 NVIDIA 的太空運算平台作即時數據處理，配合 NVIDIA 同日推出的 GeoNeMo 工具包——把雷達訊號在衛星上直接轉成影像與探測結果，讓客戶更快拿到結果。兩則消息指向同一個轉變：雷達觀測的限制已不在於採集訊號，而在於觀測與可用答案之間的時間。CHORUS 從感測器配對入手，Array Labs 與 NVIDIA 從星上處理入手，買家都是同一批需要決策而非數據的人——政府、保險公司、航運企業與基建業主。",
          "items": []
        },
        {
          "n": "04",
          "heading": "尚未證明的部分",
          "kind": "p",
          "text": "發射只是服務的起點，不是服務本身。兩顆衛星需要數月在軌調試才能開始售賣數據，而 tip-and-cue 閉環必須在實務中跑得通——下傳、AI 探測、上傳、第二次飛越，全部要在一小時內反覆完成，而不只是在順利的一天。兩顆衛星亦意味重訪有限：同一片海域不會被持續覆蓋，CHORUS C 發現的目標，到 CHORUS X 抵達時可能已經移動。53.5 度的中傾角軌道把覆蓋集中在中緯度——對全球最繁忙的航道有利，對北極則不然。部分數字仍有出入：C 波段衛星的發射前質量估算由約 2,200 至 2,500 公斤不等。誠實的判斷是：架構在概念上成立，在運行上仍待證明。",
          "items": []
        },
        {
          "n": "05",
          "heading": "對香港的意義",
          "kind": "p",
          "text": "香港正處於 CHORUS 瞄準的市場中心。全球最繁忙的港口之一、航運金融與海事保險中心，門外就是南中國海，每年颱風季節對兩者都是考驗。船舶探測、暗船識別、快速變化監測，在這裡不是抽象能力：它們直接關係承保、制裁合規、港口運作與災害應變。一套能發現船隻並在一小時後成像、穿雲透夜的雷達閉環，是海事保險公司或港口營運者可以據此定價、排程的工具。 評估它時，有三個問題比 headline 的解析度數字更重要。第一，一小時閉環在實務中有多可靠——提示究竟多久能真正送達？第二，誤報率是多少，追查一次誤報要花多少成本？第三，對買家真正關心的特定水域或海岸線，覆蓋是怎樣的，而非全球平均數。這些問題的答案，將決定 tip-and-cue 會成為海事風險的標準產品，還是停留在一個優雅的架構，等待第三、第四顆衛星。",
          "items": []
        },
        {
          "n": "06",
          "heading": "來源",
          "kind": "list",
          "text": "",
          "items": [
            "Tech Times, \"MDA CHORUS Launch Friday: Radar Satellite Scans 700 km, Second Satellite Trails It to Zoom In\", 2026-12-01. https://www.techtimes.com/articles/331943/20261201/mda-chorus-launch-friday-radar-satellite-scans-700-km-second-satellite-trails-it-zoom.htm",
            "ESA eoPortal, \"CHORUS\". https://www.eoportal.org/satellite-missions/chorus",
            "MDA Space, \"MDA CHORUS\". https://mda.space/chorus",
            "ICEYE / MDA, \"MDA and ICEYE to Integrate X-band SAR Satellite Into MDA's CHORUS\", 2021-12-15. https://www.iceye.com/newsroom/press-releases/mda-and-iceye-sign-agreement-to-integrate-x-band-sar-satellite-into-mda-chorus-constellation?hs_amp=true",
            "PR Newswire (via Morningstar), \"Array Labs Moves Radar Processing into Orbit with NVIDIA Space Computing and GeoNeMo\", 2026-12-01. https://www.morningstar.com/news/pr-newswire/20261201sf09660/array-labs-moves-radar-processing-into-orbit-with-nvidia-space-computing-and-geonemo",
            "Starlust, \"SpaceX Falcon 9 to launch Earth observation mission for Canadian company on December 4\", 2026-12-01. https://starlust.org/spacex-falcon-9-to-launch-earth-observation-mission-for-canadian-company-on-december-4/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "CHORUS: Two Radar Satellites That Tip and Cue",
      "intro": "On Friday, 4 December, a SpaceX Falcon 9 is scheduled to lift off from Cape Canaveral carrying the first two satellites of MDA Space's CHORUS constellation — a pair of radar satellites designed to work as a team. The first scans a swath of ocean or land up to 700 kilometres wide. The second trails about an hour behind it, and zooms in on whatever the first one found. It is a small launch with a large idea behind it: radar imaging is becoming a system, not a sensor.",
      "date": "2026-12-02",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Insurance, maritime and infrastructure teams that underwrite or manage shipping and property risk.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public reporting as of 1 December 2026 and does not constitute investment, legal or technical advice. Company claims, financing and product plans are as announced by the parties involved and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "How tip and cue works",
          "kind": "p",
          "text": "The division of labour is the point of the mission. CHORUS C passes over an area first and images it broadly. Its low-resolution data is downlinked to a ground station in near real time, where AI and machine-learning software looks for objects of interest — a vessel where none should be, a change on the water, an iceberg drifting into a shipping lane. About 55 minutes after the first pass, the ground station uplinks the coordinates to CHORUS X. When the trailing satellite comes into view, roughly 60 minutes after the target was first spotted, its X-band radar takes a high-resolution image of that exact spot. MDA describes the top end of the performance as a 700-kilometre swath from CHORUS C and 0.25-metre resolution in spotlight mode from CHORUS X. Both figures should be read as design targets for specific modes, not as everyday performance: the wide swath and the finest resolution are not delivered in the same image, and MDA's own workshop slides carry a note that the performance numbers are preliminary. What matters commercially is the loop itself — a wide-area sensor that finds things, and a second sensor that inspects them within the hour, in daylight or darkness, through cloud and rain. Radar supplies its own signal, so neither weather nor night interrupts the sequence.",
          "items": []
        },
        {
          "n": "02",
          "heading": "The market it is aimed at",
          "kind": "p",
          "text": "Maritime surveillance is the lead application, and MDA has put a number on the ambition: a dedicated vessel-detection mode designed to image an area equal to 40 percent of the world's exclusive economic zones — more than 55 million square kilometres — every day. The same capability is pitched at iceberg monitoring in the North Atlantic, disaster response, and monitoring change on land and at sea. The logic is straightforward: finding something in a very large area, quickly, and then looking at it closely. A single satellite can do one of those things at a time; a coordinated pair can do both in sequence. There is also a government anchor behind the commercial plan. On 30 June, the Canadian government announced a C$688 million contract with MDA for a replenishment satellite for the RADARSAT Constellation Mission, built on a commercial MDA design based on CHORUS radar technology. The flight on Friday doubles as the first on-orbit test of that technology. A government order of that size does not guarantee commercial success, but it means the core technology has a paying anchor customer before its first commercial image is sold. The launch manifest adds a second storyline. The same Falcon 9 will also carry two ICEYE satellites, ICEYE-1 and ICEYE-2. ICEYE is both a supplier to CHORUS — it built the X-band satellite — and a competitor in commercial radar imagery in its own right.",
          "items": []
        },
        {
          "n": "03",
          "heading": "The bottleneck is moving",
          "kind": "p",
          "text": "CHORUS arrives in a week when the rest of the radar industry is making the same argument from a different direction. On 1 December, Array Labs announced its radar satellites will use NVIDIA's space computing platform for real-time data processing, alongside the launch of NVIDIA's GeoNeMo toolkit for planetary-scale geospatial processing and AI inference — turning radar signals into images and detections aboard the spacecraft, so customers see results sooner. Read together, the two announcements describe one shift: the constraint on radar Earth observation is no longer collecting the signal, but the time between observation and a usable answer. CHORUS attacks that gap by pairing a wide sensor with a narrow one in the same orbit; Array Labs and NVIDIA attack it by moving the processing onto the satellite. The buyers in both cases are the same: governments, insurers, shipping companies and infrastructure owners who need a decision, not a dataset.",
          "items": []
        },
        {
          "n": "04",
          "heading": "What is not yet proven",
          "kind": "p",
          "text": "A launch is the start of a service, not the service itself. The two satellites will need months of commissioning before their data can be sold, and the tip-and-cue loop has to work in practice — the downlink, the AI detection, the uplink and the second pass all have to happen inside the hour, repeatedly, not just on a good day. Two satellites also mean limited revisit: the same patch of ocean will not be covered continuously, and a target found by CHORUS C may have moved by the time CHORUS X arrives. The mid-inclination orbit, at 53.5 degrees, concentrates coverage on the mid-latitudes rather than the poles — good for the world's busiest shipping lanes, less so for the Arctic. Published figures also disagree: pre-launch mass estimates for the C-band satellite range from about 2,200 to 2,500 kilograms. The honest reading is that the architecture is proven in concept and unproven in operation.",
          "items": []
        },
        {
          "n": "05",
          "heading": "Why this matters for Hong Kong",
          "kind": "p",
          "text": "Hong Kong sits at the centre of the market CHORUS is aimed at. It is one of the world's busiest ports and a global centre for shipping finance and marine insurance, with the South China Sea on its doorstep and a typhoon season that regularly tests both. Vessel detection, dark-vessel identification and rapid change monitoring feed directly into underwriting, sanctions compliance, port operations and disaster response. A radar loop that can spot a vessel and image it an hour later, through cloud and at night, is a tool that a marine insurer or a port operator can price and schedule around. For anyone evaluating it, three questions matter more than the headline resolution figure. First, how reliable is the one-hour loop in practice — how often does the cue actually arrive? Second, what is the false-alarm rate, and what does chasing a false detection cost? Third, what does the coverage look like for the specific waters or coastlines a buyer actually cares about, rather than the global average? The answers will decide whether tip and cue becomes a standard product in maritime risk, or remains an elegant architecture waiting for its third and fourth satellites.",
          "items": []
        },
        {
          "n": "06",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Tech Times, \"MDA CHORUS Launch Friday: Radar Satellite Scans 700 km, Second Satellite Trails It to Zoom In\", 2026-12-01. https://www.techtimes.com/articles/331943/20261201/mda-chorus-launch-friday-radar-satellite-scans-700-km-second-satellite-trails-it-zoom.htm",
            "ESA eoPortal, \"CHORUS\". https://www.eoportal.org/satellite-missions/chorus",
            "MDA Space, \"MDA CHORUS\". https://mda.space/chorus",
            "ICEYE / MDA, \"MDA and ICEYE to Integrate X-band SAR Satellite Into MDA's CHORUS\", 2021-12-15. https://www.iceye.com/newsroom/press-releases/mda-and-iceye-sign-agreement-to-integrate-x-band-sar-satellite-into-mda-chorus-constellation?hs_amp=true",
            "PR Newswire (via Morningstar), \"Array Labs Moves Radar Processing into Orbit with NVIDIA Space Computing and GeoNeMo\", 2026-12-01. https://www.morningstar.com/news/pr-newswire/20261201sf09660/array-labs-moves-radar-processing-into-orbit-with-nvidia-space-computing-and-geonemo",
            "Starlust, \"SpaceX Falcon 9 to launch Earth observation mission for Canadian company on December 4\", 2026-12-01. https://starlust.org/spacex-falcon-9-to-launch-earth-observation-mission-for-canadian-company-on-december-4/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/fcc-starmind-million-ai-satellites": {
    "zh-hk": {
      "category": "觀點",
      "title": "百萬顆衛星的數據中心：FCC 批准 Starmind 到底批了什麼",
      "intro": "11 月 25 日，美國聯邦通信委員會（FCC）批准 SpaceX 部署最多一百萬顆衛星，在軌道上組成數據中心。這個計劃名為 Starmind，FCC 太空事務局的批文是美國同類授權的第一例，規模也是有史以來最大的衛星星座——比現有紀錄大了一個數量級。",
      "date": "2026-11-29",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "買賣或使用對地觀測數據的團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，內容根據截至 2026 年 11 月 29 日的公開公告與報道整理，不構成投資、法律或技術建議。星座計劃、能力與部署時間表以相關方公布為準，並可能變更。",
      "sections": [
        {
          "n": "01",
          "heading": "實際批了什麼",
          "kind": "p",
          "text": "FCC 主席 Brendan Carr 在社交平台稱這是「歷史性第一次」。馬斯克回應說，這項批准「將成為美國與全世界的巨大資產」。天文學界的反應正好相反：美國天文學會表示失望，警告如此規模的星座可能從根本上改變夜空的面貌。一百萬這個數字是真的。但真正決定生意的，是批文裡的細則。SpaceX 在 2026 年 1 月 30 日提交申請，原本希望運行到 2,000 公里高空。FCC 只批准了一部分：最多一百萬顆軌道算力模組，分佈在 500 至 1,002 公里的六個軌道層，遠低於申請的高度。授權範圍也比新聞標題窄。批文只涵蓋衛星的備用 Ka 頻段無線電鏈路；FCC 只接受了 600 公里以下衛星的軌道碎片處理方案，600 公里以上的衛星在提交最終碎片計劃並獲修改批准之前，一顆都不能飛。SpaceX 還曾要求豁免，讓 600 公里以上的衛星在壽命結束後留在所謂的「墳場軌道」，而不必返回大氣層燒毀——這項豁免沒有獲批。授權期為首顆合規衛星獲認證投入運作起計 15 年，並附有硬性部署期限：SpaceX 必須在 2033 年 11 月 25 日前讓至少一顆 Starmind 衛星在軌運作，2035 年 11 月前達到十萬顆（即星座的十分之一），2038 年 11 月前達到五十萬顆，2040 年 11 月前完成一百萬顆。錯過任何一個期限，牌照即告作廢。FCC 同時豁免了通常要求的履約保證金。",
          "items": []
        },
        {
          "n": "02",
          "heading": "為什麼把數據中心放到太空",
          "kind": "p",
          "text": "SpaceX 的理由是能源與規模。AI 算力需求的增長速度，已經超過電網與土地能夠配合的速度，而軌道上的衛星擁有永不需接駁電網的陽光電源。FCC 在聲明中也以同樣的邏輯定調：這項批准是為應對美國 AI 算力快速增長的需求。SpaceX 自己反而比監管機構謹慎。在籌備首次公開招股的文件中，公司形容軌道數據中心依賴未經驗證的技術，並警告最終可能不具商業可行性。公司向投資者表示，目標最早在 2028 年開始部署軌道 AI 算力衛星——比牌照要求的第一顆衛星期限早了五年。正是這個野心與義務之間的落差，才是理解這項批准的正確角度。2033 年前飛一顆衛星只是形式；2035 年前飛十萬顆，完全是另一回事。",
          "items": []
        },
        {
          "n": "03",
          "heading": "規模對照",
          "kind": "p",
          "text": "目前在軌運作的衛星大約有一萬六千顆。Starmind 如果建成，將是現有總數的約六十倍，也是 SpaceX 繼 Starlink 之後的第二個巨型星座。天文學家的反對不只關於亮度：他們還提到無線電波干擾精密儀器、軌道算力設備產生的熱量，以及反覆發射與再入大氣層造成的污染。據報道，亞馬遜也曾要求 FCC 否決這項申請。這些反對意見不是一紙牌照可以解決的。它們是星座日後必須面對的營運條件，將左右每一個後續決定——頻譜協調、碎片規則，以及與其他營運商共享同一軌道空間的條款。",
          "items": []
        },
        {
          "n": "04",
          "heading": "對地球觀測意味著什麼",
          "kind": "p",
          "text": "Starmind 沒有相機。它是算力星座，不是成像星座，批文也沒有帶來任何新的地球觀測服務。但這是短短一週內第二個重要信號，顯示行業的重心正從「拍攝影像」轉向「在數據產生之處處理數據」。第一個信號是本欄兩天前報道的內容：Adaspace 在 Libra 衛星上完成了大語言模型的在軌訓練。Starmind 是同一命題、不同規模的版本——如果算力搬上軌道，衛星傳回地面的可以是一個結果，而不是一張原始影像，災害應對、保險定損與基建監測所受的下傳瓶頸便開始鬆動。對地球觀測營運商而言，還有一個不太舒服的另一面。一百萬顆新增衛星進入低地球軌道，意味著更多避撞機動、更多頻譜協調，以及更多明亮物體穿過光學感測器的視野。Starmind 想要的軌道空間，正是地球觀測星座已經在用的軌道空間。",
          "items": []
        },
        {
          "n": "05",
          "heading": "三點提醒",
          "kind": "p",
          "text": "第一，授權不等於部署。這張牌照更像一張預留證，而非建造許可：沒有保證金、第一個期限在七年之後，申請人自己也承認技術未經驗證。第二，關係重大的高軌道高度與碎片問題只是押後處理，並未解決。第三，商業模式在任何規模上都未經驗證——發射、供電與冷卻一百萬顆算力衛星的成本沒有先例，軌道算力的付費客戶目前一個也沒有。",
          "items": []
        },
        {
          "n": "06",
          "heading": "香港視角",
          "kind": "p",
          "text": "對香港讀者來說，Starmind 的消息出現在 Adaspace 在香港交易所主板上市（06935.HK）之後僅兩星期，後者自稱首家上市太空 AI 公司。軌道算力如今有了兩個支點：一家已上市的中國營運商，展示了在軌模型訓練；一家持有百萬衛星牌照的美國營運商，展示了規模的野心。兩者目前都是關於未來的宣示，而非當下的收入——兩者之間的差距，將由同一組證據來評判：在軌運作的衛星、具名的客戶，以及能夠收費的服務。接下來值得留意的是 600 公里以上軌道層的碎片計劃文件、首批 Starmind 硬件，以及 SpaceX 2028 年開始部署的目標能否守住。一張一百萬顆衛星的牌照是起點，不是交付時間表。",
          "items": []
        },
        {
          "n": "07",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO 自香港提供標準化衛星影像、時間序列地球觀測數據集及 API 服務。我們的 Satellite AI 訂閱服務（Asset Monitor）正在籌備中，現正招募試點合作夥伴——一如既往，先試點：先在小範圍確認證據，再擴大規模。",
          "items": []
        },
        {
          "n": "08",
          "heading": "資料來源",
          "kind": "list",
          "text": "",
          "items": [
            "FCC authorizes SpaceX to deploy up to 1 million Starmind AI satellites by 2040, NASASpaceflight, 2026 年 11 月 26 日：https://www.nasaspaceflight.com/2026/11/fcc-authorizes-spacex-1-million-starmind-2040/",
            "FCC Approves SpaceX's Plan to Deploy 1 Million Satellites to Orbit, Gizmodo, 2026 年 11 月 25 日：https://gizmodo.com/feds-approve-spacexs-ai-data-center-satellites-all-1-million-of-them-2000845526",
            "FCC Clears 1 Million Starmind Satellites, Technology.org, 2026 年 11 月 26 日：https://www.technology.org/2026/11/26/fcc-conditional-approval-spacex-starmind-orbital-data-centers/",
            "SpaceX gets FCC approval for 1 million satellites for AI data centres in space, The Hindu BusinessLine, 2026 年 11 月 26 日：https://www.thehindubusinessline.com/news/science/1-million-satellites-in-space-fcc-clears-spacex-plan-for-orbital-ai-data-centres/article71745020.ece",
            "Elon Musk Gets FCC Approval for 1 Million AI Satellites to Power Data Centers in Space, Northeast Live, 2026 年 11 月 28 日：https://northeastlivetv.com/international/elon-musk-gets-fcc-approval-for-1-million-ai-satellites-to-power-data-centers-in-space/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "The Million-Satellite Data Centre: What the FCC's Starmind Approval Really Does",
      "intro": "On 25 November, the Federal Communications Commission authorised SpaceX to deploy up to one million satellites designed to work as data centres in orbit. The project is called Starmind, and the FCC's Space Bureau order — the first authorisation of its kind in the United States — makes it the largest satellite constellation ever licensed, by an order of magnitude.",
      "date": "2026-11-29",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Teams that buy, sell or build on Earth observation data.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public announcements and reporting as of 29 November 2026 and does not constitute investment, legal or technical advice. Constellation plans, capabilities and deployment schedules are as announced by the parties involved and may change.",
      "sections": [
        {
          "n": "01",
          "heading": "What was actually approved",
          "kind": "p",
          "text": "FCC Chairman Brendan Carr called the decision \"a historic first\" in a post on X. Elon Musk replied that the approval \"will be a great asset to America and the world.\" The reaction from astronomers was the opposite: the American Astronomical Society said it was disappointed, warning that a constellation of this scale could fundamentally alter the night sky. The headline number is real. The fine print is where the business sits. SpaceX filed the Starmind application on 30 January 2026, asking to operate as high as 2,000 kilometres. The FCC granted the application in part. The authorisation covers up to one million orbital compute modules in six shells between 500 and 1,002 kilometres — well short of the altitude SpaceX requested. It is also narrower than the announcement suggests. The grant covers only the satellites' backup Ka-band radio links, and the FCC accepted SpaceX's orbital-debris plan only for satellites below 600 kilometres. Nothing may fly above 600 kilometres until SpaceX files a modification with a final debris plan. The company had also sought a waiver to move end-of-life satellites above 600 kilometres into graveyard orbits rather than bringing them down to burn up in the atmosphere; that waiver was not granted. The authorisation runs for 15 years from the day SpaceX certifies its first compliant satellite is working in orbit, and it comes with hard deployment deadlines. SpaceX must have at least one operational Starmind satellite on station by 25 November 2033, 100,000 — a tenth of the constellation — by November 2035, half a million by November 2038, and the full million by November 2040. Missing any milestone voids the licence. The FCC waived the surety bond that normally backs such commitments.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Why put data centres in orbit",
          "kind": "p",
          "text": "The case SpaceX has made is about energy and scale. Demand for AI computing is growing faster than the power grid and the land available to serve it, and a satellite in sunlight has a power source that never needs a grid connection. The FCC's own statement framed the approval as a step toward meeting rapidly growing demand for AI computing in the United States. SpaceX itself is more cautious than its regulator. In a filing ahead of its planned initial public offering, the company described orbital data centres as depending on unproven technologies and warned they may not ultimately become commercially viable. The company has told investors it aims to begin deploying orbital AI computing satellites as early as 2028 — five years before the licence's first deadline requires a single working satellite. That gap between ambition and obligation is the right way to read the approval. One satellite by 2033 is a formality. One hundred thousand by 2035 is not.",
          "items": []
        },
        {
          "n": "03",
          "heading": "The scale, in context",
          "kind": "p",
          "text": "There are roughly 16,000 operational satellites in orbit today. Starmind at full size would be about sixty times that number, and it would be the second mega-constellation in SpaceX's fleet after Starlink. Astronomers' objections are not only about brightness: they cite radio emissions interfering with sensitive instruments, heat from orbital computing equipment, and atmospheric pollution from repeated launches and re-entries. Amazon was among the parties that asked the FCC to block the application. These are not objections a licence can settle. They are the conditions under which the constellation will have to operate, and they will shape every later decision — spectrum coordination, debris rules, and the terms on which other operators share the same orbits.",
          "items": []
        },
        {
          "n": "04",
          "heading": "What it means for Earth observation",
          "kind": "p",
          "text": "Starmind carries no cameras. It is a computing constellation, not an imaging one, and nothing in the approval creates a new Earth-observation service. But it is the second major signal in a week that the industry's centre of gravity is moving from capturing images to processing them where they are captured. This column covered the first signal two days ago: Adaspace's in-orbit training of a large language model on its Libra satellite. Starmind is the same thesis at a different scale — if computing moves into orbit, a satellite can send down a result instead of a raw image, and the downlink bottleneck that governs disaster response, insurance loss assessment and infrastructure monitoring begins to loosen. There is a second, less comfortable implication for Earth-observation operators. A million additional satellites in low Earth orbit means more collision-avoidance manoeuvres, more spectrum coordination, and more bright objects crossing the field of view of optical sensors. The same orbital real estate that Starmind wants for computing is the real estate Earth-observation constellations already occupy.",
          "items": []
        },
        {
          "n": "05",
          "heading": "The caveats",
          "kind": "p",
          "text": "Three cautions apply. First, an authorisation is not a deployment. The licence is closer to a reservation than a permit to build: no bond, a first deadline seven years away, and a technology the applicant itself describes as unproven. Second, the altitude and debris questions that matter most for the constellation's upper shells are deferred, not decided. Third, the commercial case is untested at any scale — the cost of launching, powering and cooling a million computing satellites has no precedent, and the revenue model for orbital compute has no paying customers yet.",
          "items": []
        },
        {
          "n": "06",
          "heading": "A Hong Kong read",
          "kind": "p",
          "text": "For Hong Kong readers, Starmind lands a fortnight after Adaspace listed on the Main Board of the Hong Kong Stock Exchange, describing itself as the first publicly listed space AI company. Orbital computing is now a story with two poles: a listed Chinese operator demonstrating in-orbit model training, and an American operator holding a licence for a million-satellite computing network. Both are claims about the future, not revenues in the present — and the gap between the two will be judged on the same evidence: working satellites, named customers, and services that bill. Watch the debris-plan filing for the shells above 600 kilometres, the first Starmind hardware, and whether SpaceX's 2028 deployment aim holds. A licence for a million satellites is a starting point, not a delivery schedule.",
          "items": []
        },
        {
          "n": "07",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO supplies standardised satellite imagery, time-series Earth observation datasets and API access from Hong Kong. Our Satellite AI subscription (Asset Monitor) is in preparation, and we are seeking pilot partners — pilot-first, as always: confirm the evidence on a small area, then scale.",
          "items": []
        },
        {
          "n": "08",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "FCC authorizes SpaceX to deploy up to 1 million Starmind AI satellites by 2040, NASASpaceflight, 26 November 2026: https://www.nasaspaceflight.com/2026/11/fcc-authorizes-spacex-1-million-starmind-2040/",
            "FCC Approves SpaceX's Plan to Deploy 1 Million Satellites to Orbit, Gizmodo, 25 November 2026: https://gizmodo.com/feds-approve-spacexs-ai-data-center-satellites-all-1-million-of-them-2000845526",
            "FCC Clears 1 Million Starmind Satellites, Technology.org, 26 November 2026: https://www.technology.org/2026/11/26/fcc-conditional-approval-spacex-starmind-orbital-data-centers/",
            "SpaceX gets FCC approval for 1 million satellites for AI data centres in space, The Hindu BusinessLine, 26 November 2026: https://www.thehindubusinessline.com/news/science/1-million-satellites-in-space-fcc-clears-spacex-plan-for-orbital-ai-data-centres/article71745020.ece",
            "Elon Musk Gets FCC Approval for 1 Million AI Satellites to Power Data Centers in Space, Northeast Live, 28 November 2026: https://northeastlivetv.com/international/elon-musk-gets-fcc-approval-for-1-million-ai-satellites-to-power-data-centers-in-space/"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
  "resources/adaspace-in-orbit-ai-training": {
    "zh-hk": {
      "category": "觀點",
      "title": "太空算力上軌：大模型在天上訓練",
      "intro": "11 月 26 日，國星宇航 Adaspace（06935.HK）公布了「星算」計劃第二組 AI 算力星座的首批第三方在軌測試結果。測試由中國信息通信研究院（信通院）執行，該院隸屬工信部。公司稱，這批結果創下了太空計算的三項世界紀錄。",
      "date": "2026-11-28",
      "readTime": "5 分鐘",
      "audienceLabel": "適合讀者",
      "audience": "買賣或使用對地觀測數據的團隊。",
      "boundaryLabel": "聲明",
      "boundary": "本文僅供一般資訊參考，內容根據截至 2026 年 11 月 28 日的公開公告與報道整理，不構成投資、法律或技術建議。測試結果、星座計劃與相關能力以有關各方公布為準，或會更改。「世界紀錄」的說法引述國星宇航及信通院測試數據，相關數字尚未有公開的獨立覆核。",
      "sections": [
        {
          "n": "01",
          "heading": "公布了什麼",
          "kind": "p",
          "text": "最搶眼的是單星算力數字。第二組星座中的「天秤」星，標稱算力為 32 PFLOPS（FP8 精度）。按公開資料比較，這是目前在軌單顆衛星的最高算力。整個「星算」計劃的在軌算力總量，公司稱現已達到約 50 POPS。但比數字更重要的是這顆星實際做了什麼。天秤星完成了阿里巴巴通義千問 Qwen3-32B 大模型在軌全參數訓練與推理的驗證——公司稱，這是迄今在太空完成全參數訓練的最大模型。它還在單圈軌道內，連續完成了 45 分 33 秒的全參數訓練，訓練損失穩步下降，前向傳播、反向傳播、梯度與權重更新的完整迴圈，全程在星上完成。",
          "items": []
        },
        {
          "n": "02",
          "heading": "在軌訓練難在哪裡",
          "kind": "p",
          "text": "訓練和推理是兩回事。推理只是一次前向計算；訓練是一個必須連續運行的迴圈，期間衛星的供電與散熱系統要全程保持穩定。這正是信通院公布的第三項結果的意義所在：萬瓦級液冷流體迴路系統與超大可展開輻射散熱翼在軌工作正常，滿足了 10 kW 級算力載荷連續運行的熱控要求。公司在通稿中對比了 Google 早期的在軌張量處理器（TPU）原型：據稱該原型單次只能以滿功率連續運行約 15 分鐘。天秤星 45 分鐘的連續訓練，大約是其三倍。太空計算真正的瓶頸從來不是算力本身，而是散熱——一次 45 分鐘的持續運行證明，這個瓶頸至少在單圈軌道內是可以靠工程解決的。這組星座於 10 月 14 日在酒泉衛星發射中心升空。這次公布的是首批測試結果，驗證依據是信通院的實測數據，而非公司自己的說法。",
          "items": []
        },
        {
          "n": "03",
          "heading": "對遙感數據買家意味著什麼",
          "kind": "p",
          "text": "對衛星數據買家而言，直接影響並不會立即出現。這次沒有發布新的影像產品，通稿中也沒有提到任何商用遙感服務。影響走的是另一條路：衛星數據如何變成可用資訊的架構正在改變。今天，大多數衛星影像是以下傳原始數據、地面處理的模式運作。瓶頸在下傳鏈路：衛星每次飛越地面站只有幾分鐘，數據只能等。如果算力搬上軌道，工作發生的地點就變了。模型可以在數據被採集的地方訓練、運行和更新，衛星傳回地面的可以是一個結果，而不是一幅原始影像：洪水範圍、受損屋頂數量、變化告警。需要跨越下傳鏈路的數據量下降了，從採集到可用結論的時間也縮短了。這是整個行業的方向，不只是一家公司的事。本欄本週早前介紹過 Loft Orbital 與 Marlan 的在軌 AI 星座；中國電信天翼雲旗下的 TeleAI 也已驗證在軌 AI 解碼，可將精簡的 token 流還原為高清視頻。公司不同，技術不同，方向一致：算力正在向數據被採集的地方移動。如果這個趨勢站得住腳，實際影響在於時間：災害應對、保險定損、基建監測，今天都要等下傳鏈路和地面處理流程。一顆能在傳輸前先處理所見內容的衛星，改變的是數據買家要問的問題——從「影像多快能拿到？」變成「答案多快能拿到？」",
          "items": []
        },
        {
          "n": "04",
          "heading": "三點提醒",
          "kind": "p",
          "text": "紀錄旁邊也要放三點提醒。第一，單圈軌道內 45 分鐘的訓練是一次驗證，不是服務。多圈持續訓練與日常商用運行是更遠的步驟，通稿並未聲稱已經做到。第二，「世界紀錄」的說法建立在公開資料與信通院首批測試數據之上，相關數字尚未有公開的獨立覆核。第三，公司自己也提醒，「星算」計劃的實際進展可能因實施條件、技術發展、市場情況及相關審批而調整。紀錄是起點，不是交付時間表。",
          "items": []
        },
        {
          "n": "05",
          "heading": "香港視角",
          "kind": "p",
          "text": "對香港讀者來說，還有第二個角度。國星宇航於 11 月 13 日在香港聯交所主板上市，自稱是首家公開上市的太空 AI 公司。太空算力的故事，現在也是香港交易所裡的一隻上市股票的故事，而這批測試結果是市場手上第一份可供評判的實測證據。投資者與數據買家要問的是同一個問題：測試結果能否轉化為商用服務與收入。值得留意的，是下一批信通院測試數據、具名的商業客戶，以及星座能否在第二組之後繼續擴大。單顆衛星訓練模型 45 分鐘，證明的是工程能力；星座服務付費客戶，證明的是商業模式。前者已經寫進紀錄，後者才是值得跟進的故事。",
          "items": []
        },
        {
          "n": "06",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO 自香港提供標準化衛星影像、時間序列地球觀測數據集及 API 接入。我們的衛星 AI 訂閱服務（Asset Monitor）正在籌備中，現正尋找試點合作夥伴——一如既往，先試點：先在小範圍確認證據，再擴大規模。",
          "items": []
        },
        {
          "n": "07",
          "heading": "來源",
          "kind": "list",
          "text": "",
          "items": [
            "Adaspace Announces World's Most Powerful In-Orbit Computing Satellite, EQS Newswire, 2026 年 11 月 27 日：https://www.tradingview.com/news/eqs:bdde0fa80094b:0-adaspace-announces-world-s-most-powerful-in-orbit-computing-satellite/",
            "CAICT Tests Confirm Adaspace's In-Orbit Training World Record, ACN Newswire via ScoopAsia, 2026 年 11 月 26 日：https://www.scoopasia.com/caict-tests-confirm-adaspaces-in-orbit-training-world-record-2/",
            "Adaspace 02-group AI constellation hits about 50 POPS, trains Qwen3-32B on orbit, Brocker, 2026 年 11 月 27 日：https://www.brocker.org/adaspace-02-group-ai-compute-constellation-50-pops-qwen3-32b-on-orbit-training"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    },
    "en": {
      "category": "Perspective",
      "title": "Adaspace Puts Large-Model Training in Orbit",
      "intro": "On 26 November, Adaspace (06935.HK) published the first batch of third-party in-orbit test results for the second AI computing constellation of its Star-Compute Project. The tests were carried out by the China Academy of Information and Communications Technology (CAICT), a research institute under the Ministry of Industry and Information Technology, and the company says the results set three world records in space computing.",
      "date": "2026-11-28",
      "readTime": "5 min read",
      "audienceLabel": "Audience",
      "audience": "Teams that buy, sell or build on Earth observation data.",
      "boundaryLabel": "Disclaimer",
      "boundary": "This article is for general information only. It summarises public announcements and reporting as of 28 November 2026 and does not constitute investment, legal or technical advice. Test results, constellation plans and capabilities are as announced by the parties involved and may change. \"World record\" claims are as stated by Adaspace and CAICT test data; independent replication of the figures is not yet public.",
      "sections": [
        {
          "n": "01",
          "heading": "What was announced",
          "kind": "p",
          "text": "The headline figure is the computing power of a single satellite. The Libra satellite in the second constellation has a nominal computing power of 32 PFLOPS at FP8 precision — the highest of any individual satellite currently in orbit, based on publicly available information, according to the announcement. The constellation as a whole now totals about 50 POPS of on-orbit computing power, the company says. More consequential than the headline number is what the satellite did with it. Libra completed verification of full-parameter training and inference for Alibaba's Tongyi Qianwen Qwen3-32B large model in orbit — the largest model to undergo full-parameter training in space, the company says. It also completed a continuous full-parameter training run of 45 minutes and 33 seconds within a single orbit, with training loss declining steadily and the full loop — forward propagation, backpropagation, and gradient and weight updates — completed in orbit.",
          "items": []
        },
        {
          "n": "02",
          "heading": "Why training in orbit is hard",
          "kind": "p",
          "text": "Training a model in orbit is a different problem from running one. Inference is a single forward pass; training is a loop that has to run uninterrupted, with the satellite's power and cooling systems holding steady the whole time. That is why the third result in the CAICT release matters as much as the first two: a 10,000-watt-level liquid-cooled fluid circuit and an ultra-large expandable radiant-cooling wing are operating normally in orbit, meeting the thermal-control requirements for continuous operation of a 10 kW-class computing payload. The comparison the company draws is with Google's earlier in-orbit tensor processing unit prototype, which the release says could run continuously at full power for about 15 minutes. Libra's 45-minute run is roughly three times that. Heat dissipation, not raw computing power, has been the binding constraint on space computing — and a 45-minute sustained run is evidence it can be engineered around, at least for a single orbit. The constellation itself launched on 14 October from the Jiuquan Satellite Launch Centre. The test results are the first batch, and CAICT's data — rather than the company's own claims — is the verification basis the announcement leads with.",
          "items": []
        },
        {
          "n": "03",
          "heading": "What it means for Earth observation",
          "kind": "p",
          "text": "For buyers of satellite data, the direct effect is not immediate. No new imagery product was announced, and nothing in the release describes a commercial Earth-observation service. The effect runs through the architecture of how satellite data becomes usable information. Today, most satellite imagery is downlinked raw and processed on the ground, and the bottleneck is the downlink: a satellite passes over a ground station for minutes at a time, and the data waits. Moving computing into orbit changes where the work happens. If a model can be trained — and, by extension, run and updated — where the data is captured, then the satellite can send down a result instead of a raw image: a flood extent, a damaged roof count, a change alert. The volume that has to cross the downlink falls, and the time from capture to usable insight shortens. That is the direction of travel for the whole sector, not just Adaspace. Earlier this week, this column covered Loft Orbital and Marlan's on-orbit AI constellation; China Telecom's TeleAI has separately demonstrated in-orbit AI decoding that reconstructs high-definition video from compact token streams. The practical consequence, if the shift holds, is about time: disaster response, insurance loss assessment and infrastructure monitoring all currently wait on the downlink and the ground pipeline. A satellite that can process what it sees before it transmits changes the question a data buyer asks — from \"how fast can I get the image?\" to \"how fast can I get the answer?\"",
          "items": []
        },
        {
          "n": "04",
          "heading": "The caveats",
          "kind": "p",
          "text": "Three cautions apply. First, a 45-minute training run inside a single orbit is a demonstration, not a service. Sustained multi-orbit training and routine commercial operation are further steps the release does not claim. Second, the \"world record\" claims rest on publicly available information and on CAICT's first batch of test data; independent replication of the figures is not yet public. Third, the company itself cautions that the Star-Compute programme's actual progress may be adjusted depending on implementation conditions, technology development, market conditions and relevant approvals. Records are a starting point, not a delivery schedule.",
          "items": []
        },
        {
          "n": "05",
          "heading": "A Hong Kong read",
          "kind": "p",
          "text": "For Hong Kong readers, there is a second angle: Adaspace listed on the Main Board of the Hong Kong Stock Exchange on 13 November, describing itself as the first publicly listed space AI company. The space-computing story is now also a listed-equity story on Hong Kong's own exchange, and these test results are the first measured evidence the market has to judge it on. The question for investors and data buyers alike is whether test results convert into commercial services and revenue. Watch the next batches of CAICT test data, named commercial customers, and whether the constellation scales beyond the second group. One satellite training a model for 45 minutes proves the engineering; a constellation serving paying customers proves the business. The first is now on the record; the second is the story to follow.",
          "items": []
        },
        {
          "n": "06",
          "heading": "KANTAO",
          "kind": "p",
          "text": "KANTAO supplies standardised satellite imagery, time-series Earth observation datasets and API access from Hong Kong. Our Satellite AI subscription (Asset Monitor) is in preparation, and we are seeking pilot partners — pilot-first, as always: confirm the evidence on a small area, then scale.",
          "items": []
        },
        {
          "n": "07",
          "heading": "Sources",
          "kind": "list",
          "text": "",
          "items": [
            "Adaspace Announces World's Most Powerful In-Orbit Computing Satellite, EQS Newswire, 27 November 2026: https://www.tradingview.com/news/eqs:bdde0fa80094b:0-adaspace-announces-world-s-most-powerful-in-orbit-computing-satellite/",
            "CAICT Tests Confirm Adaspace's In-Orbit Training World Record, ACN Newswire via ScoopAsia, 26 November 2026: https://www.scoopasia.com/caict-tests-confirm-adaspaces-in-orbit-training-world-record-2/",
            "Adaspace 02-group AI constellation hits about 50 POPS, trains Qwen3-32B on orbit, Brocker, 27 November 2026: https://www.brocker.org/adaspace-02-group-ai-compute-constellation-50-pops-qwen3-32b-on-orbit-training"
          ]
        }
      ],
      "questionsTitle": "",
      "questions": []
    }
  },
};

export const legal: Record<string, Record<Locale, LegalContent>> = {
  "privacy": {
    "zh-hk": {
      "eyebrow": "KANTAO / LEGAL",
      "title": "私隱政策",
      "subtitle": "Privacy Policy",
      "updated": "最後更新日期：2026年6月8日",
      "intro": [
        {
          "kind": "p",
          "text": "本私隱政策適用於趕淘科技（香港）有限公司（下稱「本公司」、「我們」或「KANTAO」）透過網站 www.kantao.space 及相關線上表格、電郵、電話或其他業務溝通渠道收集、持有、處理及使用的個人資料。"
        },
        {
          "kind": "p",
          "text": "我們重視個人資料私隱，並致力遵守香港法例第486章《個人資料（私隱）條例》的相關要求。香港私隱條例要求資料使用者遵守六項保障資料原則，包括收集目的及方式、資料準確性及保留期間、資料使用、資料保安、公開政策，以及查閱和改正權利。"
        }
      ],
      "sections": [
        {
          "heading": "1. 我們可能收集的個人資料",
          "blocks": [
            {
              "kind": "p",
              "text": "當您瀏覽本網站、提交查詢、訂閱資訊、與我們聯絡或與我們洽談合作時，我們可能收集以下資料："
            },
            {
              "kind": "list",
              "items": [
                "姓名、職銜、公司或機構名稱；",
                "電郵地址、電話號碼、通訊地址；",
                "所在國家或地區；",
                "您關注的服務類別，例如衛星數據、遙感分析、環境保護、農業、水利、自然資源、電網、銀行及保險、金融情報等；",
                "您在查詢表格、電郵或其他訊息中主動提供的項目背景、關注區域、交付需求、預算或合作意向；",
                "網站技術資料，例如 IP 地址、瀏覽器類型、裝置資訊、訪問時間、來源頁面、使用行為及 Cookie 或類似技術產生的資料；",
                "為履行合約、開票、付款、合規審查或客戶服務而合理需要的其他資料。"
              ]
            },
            {
              "kind": "p",
              "text": "您是否提供個人資料通常屬自願性質。但如您拒絕提供某些必要資料，我們可能無法回覆您的查詢、評估合作需求、提供報價、履行合約或向您提供相關服務。"
            }
          ]
        },
        {
          "heading": "2. 收集及使用個人資料的目的",
          "blocks": [
            {
              "kind": "p",
              "text": "我們可能將您的個人資料用於以下目的："
            },
            {
              "kind": "list",
              "items": [
                "回覆您的查詢、預約會議及跟進業務溝通；",
                "理解您的項目需求，評估適合的衛星數據、遙感分析、空間智能方案及交付方式；",
                "提供方案建議、報價、技術說明、項目文件、合約、發票及客戶服務；",
                "管理客戶、供應商、合作夥伴及潛在合作關係；",
                "進行網站營運、系統維護、安全防護、防止濫用、故障排查及數據統計分析；",
                "履行法律、監管、會計、審計、稅務、爭議處理及合約義務；",
                "在取得您同意或不反對的情況下，向您發送與本公司服務、活動、研究、行業資訊或合作機會相關的資訊。"
              ]
            },
            {
              "kind": "p",
              "text": "我們只會為與本公司業務、服務及上述目的直接相關的合法目的收集及使用個人資料，並會避免收集超乎適度的資料。"
            }
          ]
        },
        {
          "heading": "3. 直接促銷",
          "blocks": [
            {
              "kind": "p",
              "text": "如我們擬使用您的個人資料作直接促銷用途，例如向您發送服務介紹、行業洞察、活動邀請、案例更新或合作資訊，我們會按適用法律要求向您說明資料使用類別及促銷內容，並在需要時取得您的同意或確認您不反對。"
            },
            {
              "kind": "p",
              "text": "您可隨時要求我們停止使用您的個人資料作直接促銷用途，我們不會因此向您收取費用。"
            },
            {
              "kind": "p",
              "text": "如您希望退訂或拒收相關資訊，可透過電郵 info@kantao.space 聯絡我們。"
            }
          ]
        },
        {
          "heading": "4. Cookie 及網站技術資料",
          "blocks": [
            {
              "kind": "p",
              "text": "本網站可能使用 Cookie、日誌檔案、分析工具或類似技術，以支援網站正常運作、提升瀏覽體驗、分析網站流量、保障網站安全及改善內容呈現。"
            },
            {
              "kind": "p",
              "text": "您可透過瀏覽器設定拒絕或刪除 Cookie。請注意，如停用某些 Cookie，網站部分功能可能無法正常運作。"
            },
            {
              "kind": "p",
              "text": "如本網站日後接入第三方分析、廣告、表單、客服或追蹤工具，我們會按實際使用情況更新本私隱政策。"
            }
          ]
        },
        {
          "heading": "5. 個人資料的轉移及披露",
          "blocks": [
            {
              "kind": "p",
              "text": "我們不會出售您的個人資料。為達成本政策所述目的，我們可能在有需要及合乎法律要求的情況下，向以下人士或機構披露或轉移您的個人資料："
            },
            {
              "kind": "list",
              "items": [
                "本公司的董事、員工、顧問、代理人及授權代表；",
                "雲端託管、網站維護、數據庫、電郵、表單、客戶管理、網絡安全及 IT 服務供應商；",
                "衛星數據、地理資訊、遙感分析、行業研究、技術交付或專業服務合作夥伴；",
                "會計、審計、法律、稅務、保險、銀行及其他專業顧問；",
                "政府機關、監管機構、法院、執法機關或其他依法有權要求披露資料的機構；",
                "在公司重組、合併、投資、融資、出售業務或資產轉讓時涉及的潛在或實際交易方及其顧問。"
              ]
            },
            {
              "kind": "p",
              "text": "我們會要求相關服務供應商或合作夥伴只在必要範圍內處理個人資料，並採取合理保密及安全措施。"
            }
          ]
        },
        {
          "heading": "6. 跨境資料轉移",
          "blocks": [
            {
              "kind": "p",
              "text": "由於我們的業務可能涉及香港及海外客戶、供應商、衛星數據來源、雲端服務及技術合作夥伴，您的個人資料可能會在香港以外地區被儲存、處理或查閱。"
            },
            {
              "kind": "p",
              "text": "在進行跨境資料轉移時，我們會採取合理措施，確保資料只為本政策所述目的被使用，並受到適當的保密及安全保障。"
            }
          ]
        },
        {
          "heading": "7. 個人資料保安",
          "blocks": [
            {
              "kind": "p",
              "text": "我們會採取合理可行的技術及管理措施，以保障個人資料免受未經授權或意外查閱、處理、刪除、遺失或使用。相關措施可能包括："
            },
            {
              "kind": "list",
              "items": [
                "使用受控的系統權限及帳戶管理；",
                "採取合理的加密、備份、防火牆、日誌監察及安全配置；",
                "限制只有因工作需要的人員或服務供應商方可接觸個人資料；",
                "對外部服務供應商採取合約、保密或其他管理措施；",
                "定期檢視資料收集、儲存、保留及刪除安排。"
              ]
            },
            {
              "kind": "p",
              "text": "然而，互聯網傳輸及電子儲存並非絕對安全。我們會盡合理努力保護資料，但不能保證任何網絡、系統或傳輸方式完全沒有風險。"
            }
          ]
        },
        {
          "heading": "8. 個人資料保留期間",
          "blocks": [
            {
              "kind": "p",
              "text": "我們只會在達成收集目的所需的合理期間內保留個人資料，或按法律、合約、會計、審計、稅務、爭議處理及合規要求保留資料。"
            },
            {
              "kind": "p",
              "text": "當個人資料不再為相關目的所需，且沒有法律或合規理由繼續保留時，我們會採取合理措施刪除、銷毀或匿名化相關資料。"
            }
          ]
        },
        {
          "heading": "9. 查閱及改正個人資料",
          "blocks": [
            {
              "kind": "p",
              "text": "根據香港《個人資料（私隱）條例》，您有權要求查閱及改正我們持有的您的個人資料。"
            },
            {
              "kind": "p",
              "text": "如您希望查閱、更正、更新或刪除您的個人資料，我們會按適用程序處理您的要求。"
            },
            {
              "kind": "p",
              "text": "為保障資料安全，我們可能要求您提供合理身份驗證資料，方會處理查閱或改正要求。我們亦可能按法律允許就處理查閱資料要求收取合理費用。"
            }
          ]
        },
        {
          "heading": "10. 第三方網站及服務",
          "blocks": [
            {
              "kind": "p",
              "text": "本網站可能包含第三方網站、平台、資料來源或合作夥伴服務的連結。該等第三方網站及服務並非由我們控制，其私隱政策及資料處理方式與本公司無關。"
            },
            {
              "kind": "p",
              "text": "您在使用第三方網站或服務前，應自行閱讀其私隱政策及使用條款。"
            }
          ]
        },
        {
          "heading": "11. 未成年人資料",
          "blocks": [
            {
              "kind": "p",
              "text": "本網站及本公司服務主要面向企業、政府、金融機構、專業機構及其他商業客戶，並非專門面向未成年人。如我們得知在未取得適當同意的情況下收集了未成年人的個人資料，我們會採取合理措施刪除相關資料。"
            }
          ]
        },
        {
          "heading": "12. 本政策的更新",
          "blocks": [
            {
              "kind": "p",
              "text": "我們可能因應法律、監管、技術、業務或服務變更，不時更新本私隱政策。更新後的版本將刊載於本網站，並自刊載日期起生效。"
            },
            {
              "kind": "p",
              "text": "建議您定期查閱本政策，以了解我們如何保障您的個人資料。"
            },
            {
              "kind": "p",
              "text": "如您對本私隱政策有任何疑問，您可透過以下方式聯絡我們："
            },
            {
              "kind": "p",
              "text": "趕淘科技（香港）有限公司"
            },
            {
              "kind": "p",
              "text": "電郵: info@kantao.space"
            },
            {
              "kind": "p",
              "text": "地址：香港九龍尖沙咀麼地道62號永安廣場9樓3-4室"
            }
          ]
        }
      ]
    },
    "en": {
      "eyebrow": "KANTAO / LEGAL",
      "title": "Privacy Policy",
      "subtitle": "私隱政策",
      "updated": "Last updated: 8 June 2026",
      "intro": [
        {
          "kind": "p",
          "text": "This Privacy Policy applies to personal data collected, held, processed and used by KANTAO TECHNOLOGY (HK) LIMITED (the “Company”, “we”, “us” or “KANTAO”) through www.kantao.space and related online forms, email, telephone or other business communication channels."
        },
        {
          "kind": "p",
          "text": "We respect personal data privacy and are committed to observing the relevant requirements of the Personal Data (Privacy) Ordinance (Cap. 486) of Hong Kong, including the six data protection principles covering collection, accuracy and retention, use, security, openness, and access and correction."
        }
      ],
      "sections": [
        {
          "heading": "1. Personal data we may collect",
          "blocks": [
            {
              "kind": "p",
              "text": "When you browse this website, submit an enquiry, subscribe to updates, contact us or discuss potential collaboration with us, we may collect the following information:"
            },
            {
              "kind": "list",
              "items": [
                "name, job title, company or organisation name;",
                "email address, telephone number and correspondence address;",
                "country or region;",
                "service interests such as satellite data, remote-sensing analytics, environmental protection, agriculture, water resources, natural resources, power grid, banking and insurance, and financial intelligence;",
                "project background, area of interest, delivery requirements, budget or collaboration intent that you voluntarily provide in enquiry forms, email or other messages;",
                "technical website data such as IP address, browser type, device information, access time, referral page, usage behaviour and data generated by cookies or similar technologies;",
                "other information reasonably required for contract performance, invoicing, payment, compliance review or customer service."
              ]
            },
            {
              "kind": "p",
              "text": "Providing personal data is generally voluntary. If you do not provide certain necessary information, we may be unable to respond to your enquiry, assess collaboration needs, provide quotations, perform a contract or provide relevant services."
            }
          ]
        },
        {
          "heading": "2. Purposes for collection and use",
          "blocks": [
            {
              "kind": "p",
              "text": "We may use your personal data for the following purposes:"
            },
            {
              "kind": "list",
              "items": [
                "responding to enquiries, arranging meetings and following up on business communications;",
                "understanding project needs and assessing suitable satellite data, remote-sensing analytics, spatial intelligence solutions and delivery methods;",
                "providing solution proposals, quotations, technical explanations, project documents, contracts, invoices and customer service;",
                "managing customer, supplier, partner and prospective collaboration relationships;",
                "operating the website, maintaining systems, protecting security, preventing abuse, troubleshooting and performing statistical analysis;",
                "complying with legal, regulatory, accounting, audit, tax, dispute-resolution and contractual obligations;",
                "sending information about our services, events, research, industry updates or collaboration opportunities where you have consented or indicated no objection."
              ]
            },
            {
              "kind": "p",
              "text": "We collect and use personal data only for lawful purposes directly related to our business, services and the purposes stated above, and we avoid collecting data that is excessive."
            }
          ]
        },
        {
          "heading": "3. Direct marketing",
          "blocks": [
            {
              "kind": "p",
              "text": "If we intend to use your personal data for direct marketing, such as service introductions, industry insights, event invitations, case updates or collaboration information, we will explain the data categories and marketing subjects as required by applicable law and, where required, obtain your consent or confirmation that you do not object."
            },
            {
              "kind": "p",
              "text": "You may ask us at any time to stop using your personal data for direct marketing. We will not charge you for doing so."
            },
            {
              "kind": "p",
              "text": "To unsubscribe or opt out of relevant communications, please contact us at info@kantao.space."
            }
          ]
        },
        {
          "heading": "4. Cookies and website technical data",
          "blocks": [
            {
              "kind": "p",
              "text": "This website may use cookies, log files, analytics tools or similar technologies to support normal website operation, improve browsing experience, analyse website traffic, protect website security and improve content presentation."
            },
            {
              "kind": "p",
              "text": "You may refuse or delete cookies through your browser settings. Some website functions may not work properly if certain cookies are disabled."
            },
            {
              "kind": "p",
              "text": "If the website later adopts third-party analytics, advertising, form, customer service or tracking tools, we will update this Privacy Policy according to actual use."
            }
          ]
        },
        {
          "heading": "5. Transfer and disclosure of personal data",
          "blocks": [
            {
              "kind": "p",
              "text": "We do not sell your personal data. To achieve the purposes described in this policy, we may disclose or transfer personal data, where necessary and legally permitted, to the following persons or organisations:"
            },
            {
              "kind": "list",
              "items": [
                "our directors, employees, consultants, agents and authorised representatives;",
                "cloud hosting, website maintenance, database, email, form, customer management, cybersecurity and IT service providers;",
                "satellite data, geographic information, remote-sensing analytics, industry research, technical delivery or professional service partners;",
                "accounting, audit, legal, tax, insurance, banking and other professional advisers;",
                "government authorities, regulators, courts, law-enforcement agencies or other bodies legally entitled to request disclosure;",
                "potential or actual transaction parties and their advisers in connection with corporate reorganisation, merger, investment, financing, business sale or asset transfer."
              ]
            },
            {
              "kind": "p",
              "text": "We require relevant service providers or partners to process personal data only within the necessary scope and to adopt reasonable confidentiality and security measures."
            }
          ]
        },
        {
          "heading": "6. Cross-border data transfer",
          "blocks": [
            {
              "kind": "p",
              "text": "Because our business may involve Hong Kong and overseas customers, suppliers, satellite data sources, cloud services and technical partners, your personal data may be stored, processed or accessed outside Hong Kong."
            },
            {
              "kind": "p",
              "text": "When transferring data across borders, we take reasonable steps to ensure that the data is used only for the purposes described in this policy and is subject to appropriate confidentiality and security safeguards."
            }
          ]
        },
        {
          "heading": "7. Personal data security",
          "blocks": [
            {
              "kind": "p",
              "text": "We adopt reasonably practicable technical and organisational measures to protect personal data against unauthorised or accidental access, processing, erasure, loss or use. Such measures may include:"
            },
            {
              "kind": "list",
              "items": [
                "controlled system permissions and account management;",
                "reasonable encryption, backup, firewall, log monitoring and security configuration;",
                "limiting access to personnel or service providers with a work-related need;",
                "contractual, confidentiality or other management measures for external service providers;",
                "regular review of data collection, storage, retention and deletion arrangements."
              ]
            },
            {
              "kind": "p",
              "text": "Internet transmission and electronic storage are not absolutely secure. We use reasonable efforts to protect data, but cannot guarantee that any network, system or transmission method is completely risk-free."
            }
          ]
        },
        {
          "heading": "8. Retention of personal data",
          "blocks": [
            {
              "kind": "p",
              "text": "We retain personal data only for a reasonable period necessary to fulfil the purposes of collection, or as required for legal, contractual, accounting, audit, tax, dispute-resolution and compliance purposes."
            },
            {
              "kind": "p",
              "text": "When personal data is no longer required for the relevant purposes and there is no legal or compliance reason to continue retaining it, we take reasonable steps to delete, destroy or anonymise the data."
            }
          ]
        },
        {
          "heading": "9. Access to and correction of personal data",
          "blocks": [
            {
              "kind": "p",
              "text": "Under the Personal Data (Privacy) Ordinance of Hong Kong, you have the right to request access to and correction of personal data we hold about you."
            },
            {
              "kind": "p",
              "text": "If you wish to access, correct, update or delete your personal data, we will handle your request according to applicable procedures."
            },
            {
              "kind": "p",
              "text": "To protect data security, we may ask you to provide reasonable identity verification before processing an access or correction request. We may also charge a reasonable fee for handling a data access request as permitted by law."
            }
          ]
        },
        {
          "heading": "10. Third-party websites and services",
          "blocks": [
            {
              "kind": "p",
              "text": "This website may contain links to third-party websites, platforms, data sources or partner services. Those third-party websites and services are not controlled by us, and their privacy policies and data handling practices are independent from the Company."
            },
            {
              "kind": "p",
              "text": "You should read the privacy policies and terms of use of third-party websites or services before using them."
            }
          ]
        },
        {
          "heading": "11. Minors’ data",
          "blocks": [
            {
              "kind": "p",
              "text": "This website and our services are primarily intended for enterprises, government bodies, financial institutions, professional organisations and other business customers, and are not specifically directed at minors. If we become aware that we have collected personal data of a minor without appropriate consent, we will take reasonable steps to delete the relevant data."
            }
          ]
        },
        {
          "heading": "12. Updates to this policy",
          "blocks": [
            {
              "kind": "p",
              "text": "We may update this Privacy Policy from time to time in response to legal, regulatory, technical, business or service changes. The updated version will be published on this website and will take effect from the date of publication."
            },
            {
              "kind": "p",
              "text": "We recommend that you review this policy regularly to understand how we protect your personal data."
            },
            {
              "kind": "p",
              "text": "If you have any questions about this Privacy Policy, you may contact us as follows:"
            },
            {
              "kind": "p",
              "text": "KANTAO TECHNOLOGY (HK) LIMITED"
            },
            {
              "kind": "p",
              "text": "Email: info@kantao.space"
            },
            {
              "kind": "p",
              "text": "Address: FLAT/RM 3-4, 9/F, WING ON PLAZA, 62 MODY ROAD, TSIM SHA TSUI, KOWLOON, HONG KONG"
            }
          ]
        }
      ]
    }
  },
  "terms": {
    "zh-hk": {
      "eyebrow": "KANTAO / LEGAL",
      "title": "使用條款",
      "subtitle": "Terms of Use",
      "updated": "最後更新日期：2026年6月8日",
      "intro": [
        {
          "kind": "p",
          "text": "歡迎使用 www.kantao.space。本網站由趕淘科技（香港）有限公司（下稱「本公司」、「我們」或「KANTAO」）營運。"
        },
        {
          "kind": "p",
          "text": "您瀏覽、存取或使用本網站，即表示您已閱讀、理解並同意受本使用條款約束。如您不同意本條款，請停止使用本網站。"
        }
      ],
      "sections": [
        {
          "heading": "1. 網站性質",
          "blocks": [
            {
              "kind": "p",
              "text": "本網站旨在介紹 KANTAO 的企業資訊、衛星數據接入、遙感分析、空間智能、行業應用及相關服務。"
            },
            {
              "kind": "p",
              "text": "本網站內容僅供一般參考及商業交流用途，不構成法律、財務、投資、保險、技術、工程、監管、環境、災害管理或其他專業建議。您不應僅依賴本網站內容作出任何商業、投資、風險、合規或營運決策。"
            }
          ]
        },
        {
          "heading": "2. 服務說明",
          "blocks": [
            {
              "kind": "p",
              "text": "KANTAO 專注於衛星數據接入、遙感分析與行業應用，按不同任務需要整合 SAR、光學、多光譜、紅外及其他地理空間資料，並可透過報告、圖層、API 或專題平台等方式交付成果。"
            },
            {
              "kind": "p",
              "text": "我們的方案可覆蓋應急與災害管理、環境保護、農業、水利、自然資源、電網、銀行及保險、金融情報等場景。"
            },
            {
              "kind": "p",
              "text": "具體服務範圍、數據來源、技術方法、交付形式、時效、精度、費用、責任邊界及限制，均以雙方正式簽署的報價、合約、訂單、工作說明書或其他法律文件為準。"
            }
          ]
        },
        {
          "heading": "3. 不作保證",
          "blocks": [
            {
              "kind": "p",
              "text": "我們會盡合理努力確保本網站內容準確、完整及適時，但不保證："
            },
            {
              "kind": "list",
              "items": [
                "本網站內容完全準確、完整、最新或無錯誤；",
                "本網站不會中斷、延遲、出錯、感染病毒或出現安全漏洞；",
                "任何衛星、地理、氣象、行業、第三方或公開資料來源在任何時間均可供應；",
                "任何數據、圖層、分析、模型、預測或解譯結果適用於您的特定目的；",
                "本網站內容可滿足您的商業、投資、監管、風控、保險、工程、農業、環境或其他特定用途。"
              ]
            },
            {
              "kind": "p",
              "text": "遙感分析、空間智能及地球觀測結果可能受雲層、天氣、重訪週期、解析度、地表條件、資料授權、模型假設、人工解譯、時間差及第三方資料品質等因素影響。"
            }
          ]
        },
        {
          "heading": "4. 使用者責任",
          "blocks": [
            {
              "kind": "p",
              "text": "您同意在使用本網站時："
            },
            {
              "kind": "list",
              "items": [
                "遵守適用法律、法規及本使用條款；",
                "不以任何非法、欺詐、侵權、損害、干擾或濫用方式使用本網站；",
                "不嘗試未經授權存取本網站、伺服器、資料庫、帳戶、系統或網絡；",
                "不上載、提交或傳送病毒、惡意程式、垃圾訊息或其他有害內容；",
                "不複製、爬取、反向工程、批量下載或以自動化方式不合理使用本網站內容；",
                "確保您向我們提交的資料真實、準確、合法，且您有權提供該等資料；",
                "不使用本網站或本公司服務從事任何違反制裁、出口管制、資料安全、知識產權、私隱或其他法律要求的活動。"
              ]
            }
          ]
        },
        {
          "heading": "5. 知識產權",
          "blocks": [
            {
              "kind": "p",
              "text": "除另有註明外，本網站上的文字、版面設計、圖像、圖標、標誌、品牌名稱、商標、介面、資料結構、案例描述、服務說明、文件及其他內容，均由本公司或相關權利人擁有或合法使用。"
            },
            {
              "kind": "p",
              "text": "未經本公司事先書面同意，您不得以任何形式複製、修改、分發、展示、發布、轉載、出售、出租、授權、製作衍生作品或作商業用途。"
            },
            {
              "kind": "p",
              "text": "您可為內部評估、非商業參考或與本公司洽談合作之目的，合理瀏覽及下載本網站公開內容，但不得刪除任何版權、商標或權利聲明。"
            }
          ]
        },
        {
          "heading": "6. 第三方資料、技術及連結",
          "blocks": [
            {
              "kind": "p",
              "text": "本公司服務可能涉及第三方衛星、遙感、地理、氣象、地圖、行業、金融、保險、雲端、API、模型或其他資料及技術來源。該等第三方資料及技術可能受其各自授權條款、可用性、價格、使用限制、地域限制及合規要求約束。"
            },
            {
              "kind": "p",
              "text": "本網站可能包含第三方網站或服務連結。該等連結僅為方便使用者而提供，並不代表我們認可、控制或承擔該等第三方網站或服務的責任。您使用第三方網站或服務時，應自行遵守其條款及私隱政策。"
            }
          ]
        },
        {
          "heading": "7. 報價、合作及合約",
          "blocks": [
            {
              "kind": "p",
              "text": "本網站所載任何服務描述、案例、圖示、交付形式、行業場景或能力介紹，均不構成不可撤回的要約、承諾或保證。"
            },
            {
              "kind": "p",
              "text": "任何項目合作均須視乎具體需求、資料可得性、技術可行性、授權條件、工作範圍、交付標準、時間表、費用及雙方正式簽署的法律文件而定。"
            },
            {
              "kind": "p",
              "text": "如本網站或雙方電子通訊涉及報價、訂單、確認或合約安排，相關電子紀錄及電子通訊的法律效力將按適用法律及雙方約定處理。香港《電子交易條例》第553章為電子交易、電子紀錄及相關安排提供法律框架。"
            }
          ]
        },
        {
          "heading": "8. 免責聲明",
          "blocks": [
            {
              "kind": "p",
              "text": "在適用法律允許的最大範圍內，本公司不就以下事項承擔責任："
            },
            {
              "kind": "list",
              "items": [
                "因使用或無法使用本網站而產生的任何損失；",
                "因依賴本網站一般資訊而作出的任何決策或行動；",
                "因網站錯誤、中斷、延誤、病毒、系統故障、網絡攻擊或資料遺失造成的損失；",
                "因第三方資料、第三方網站、第三方服務或第三方技術造成的損失；",
                "任何間接、特殊、附帶、懲罰性、後果性損失，或任何利潤、收入、商譽、商機、資料或預期節省的損失。"
              ]
            },
            {
              "kind": "p",
              "text": "如法律不允許完全排除責任，則本公司的責任將在法律允許的最大範圍內受到限制。"
            }
          ]
        },
        {
          "heading": "9. 賠償",
          "blocks": [
            {
              "kind": "p",
              "text": "如您因違反本使用條款、違反法律、侵犯第三方權利，或不當使用本網站而導致本公司、其董事、員工、顧問、代理人、合作夥伴或服務供應商遭受索償、損失、責任、費用或開支，您同意向相關方作出合理賠償。"
            }
          ]
        },
        {
          "heading": "10. 私隱",
          "blocks": [
            {
              "kind": "p",
              "text": "我們會按本網站《私隱政策》處理您的個人資料。使用本網站前，請閱讀《私隱政策》，了解我們如何收集、使用、保存及保護您的個人資料。"
            }
          ]
        },
        {
          "heading": "11. 暫停或終止網站服務",
          "blocks": [
            {
              "kind": "p",
              "text": "我們可在無須事先通知的情況下，因維護、更新、安全、技術、法律、商業或其他原因，暫停、限制、更改或終止本網站全部或部分內容、功能或服務。"
            },
            {
              "kind": "p",
              "text": "我們亦可在認為您違反本使用條款或可能造成法律、安全或商業風險時，限制或終止您對本網站的使用。"
            }
          ]
        },
        {
          "heading": "12. 條款更新",
          "blocks": [
            {
              "kind": "p",
              "text": "我們可不時修改本使用條款。更新後的版本將刊載於本網站，並自刊載日期起生效。"
            },
            {
              "kind": "p",
              "text": "您在條款更新後繼續使用本網站，即表示您接受經修訂的使用條款。"
            }
          ]
        },
        {
          "heading": "13. 管轄法律及爭議解決",
          "blocks": [
            {
              "kind": "p",
              "text": "本使用條款受香港特別行政區法律管轄，並按香港法律解釋。"
            },
            {
              "kind": "p",
              "text": "因本網站或本使用條款引起或與之相關的任何爭議，雙方應先友好協商解決。如協商不成，雙方同意提交香港法院的非專屬司法管轄權處理。"
            }
          ]
        },
        {
          "heading": "14. 聯絡我們",
          "blocks": [
            {
              "kind": "p",
              "text": "如您對本使用條款、本網站或本公司服務有任何疑問，請聯絡："
            },
            {
              "kind": "p",
              "text": "趕淘科技（香港）有限公司"
            },
            {
              "kind": "p",
              "text": "電郵: info@kantao.space"
            },
            {
              "kind": "p",
              "text": "地址：香港九龍尖沙咀麼地道62號永安廣場9樓3-4室"
            }
          ]
        }
      ]
    },
    "en": {
      "eyebrow": "KANTAO / LEGAL",
      "title": "Terms of Use",
      "subtitle": "使用條款",
      "updated": "Last updated: 8 June 2026",
      "intro": [
        {
          "kind": "p",
          "text": "Welcome to www.kantao.space. This website is operated by KANTAO TECHNOLOGY (HK) LIMITED (the “Company”, “we”, “us” or “KANTAO”)."
        },
        {
          "kind": "p",
          "text": "By browsing, accessing or using this website, you confirm that you have read, understood and agree to be bound by these Terms of Use. If you do not agree, please stop using this website."
        }
      ],
      "sections": [
        {
          "heading": "1. Nature of the website",
          "blocks": [
            {
              "kind": "p",
              "text": "This website introduces KANTAO’s corporate information, satellite data access, remote-sensing analytics, spatial intelligence, industry applications and related services."
            },
            {
              "kind": "p",
              "text": "The content of this website is for general reference and business communication only. It does not constitute legal, financial, investment, insurance, technical, engineering, regulatory, environmental, disaster-management or other professional advice. You should not rely solely on website content when making business, investment, risk, compliance or operational decisions."
            }
          ]
        },
        {
          "heading": "2. Service description",
          "blocks": [
            {
              "kind": "p",
              "text": "KANTAO focuses on satellite data access, remote-sensing analytics and industry applications. Depending on mission needs, we may integrate SAR, optical, multispectral, infrared and other geospatial data, and deliver results through reports, layers, APIs or thematic platforms."
            },
            {
              "kind": "p",
              "text": "Our solutions may cover emergency and disaster management, environmental protection, agriculture, water resources, natural resources, power grid, banking and insurance, and financial intelligence scenarios."
            },
            {
              "kind": "p",
              "text": "The specific service scope, data sources, technical methods, delivery form, timeliness, accuracy, fees, responsibility boundaries and limitations are subject to the quotation, contract, order, statement of work or other legal document formally signed by the parties."
            }
          ]
        },
        {
          "heading": "3. No warranty",
          "blocks": [
            {
              "kind": "p",
              "text": "We use reasonable efforts to keep website content accurate, complete and timely, but we do not warrant that:"
            },
            {
              "kind": "list",
              "items": [
                "website content is completely accurate, complete, current or error-free;",
                "the website will be uninterrupted, delayed-free, error-free, virus-free or free of security vulnerabilities;",
                "any satellite, geospatial, weather, industry, third-party or public data source will be available at all times;",
                "any data, layer, analysis, model, forecast or interpretation result will be suitable for your particular purpose;",
                "website content will meet your specific business, investment, regulatory, risk-control, insurance, engineering, agricultural, environmental or other needs."
              ]
            },
            {
              "kind": "p",
              "text": "Remote-sensing analytics, spatial intelligence and Earth observation results may be affected by cloud cover, weather, revisit cycles, resolution, ground conditions, data licensing, model assumptions, human interpretation, time lag and third-party data quality."
            }
          ]
        },
        {
          "heading": "4. User responsibilities",
          "blocks": [
            {
              "kind": "p",
              "text": "You agree that when using this website, you will:"
            },
            {
              "kind": "list",
              "items": [
                "comply with applicable laws, regulations and these Terms of Use;",
                "not use the website in any illegal, fraudulent, infringing, harmful, disruptive or abusive manner;",
                "not attempt unauthorised access to the website, servers, databases, accounts, systems or networks;",
                "not upload, submit or transmit viruses, malware, spam or other harmful content;",
                "not copy, scrape, reverse engineer, bulk download or use website content by automated means in an unreasonable way;",
                "ensure that information you submit to us is true, accurate, lawful and provided with proper authority;",
                "not use this website or our services for activities that breach sanctions, export controls, data security, intellectual property, privacy or other legal requirements."
              ]
            }
          ]
        },
        {
          "heading": "5. Intellectual property",
          "blocks": [
            {
              "kind": "p",
              "text": "Unless otherwise stated, the text, layout, images, icons, logos, brand names, trademarks, interfaces, data structures, case descriptions, service descriptions, documents and other content on this website are owned or lawfully used by the Company or relevant rights holders."
            },
            {
              "kind": "p",
              "text": "Without our prior written consent, you may not copy, modify, distribute, display, publish, repost, sell, rent, license, create derivative works from or commercially exploit such content in any form."
            },
            {
              "kind": "p",
              "text": "You may reasonably browse and download public website content for internal evaluation, non-commercial reference or business discussions with us, provided that you do not remove any copyright, trademark or rights notices."
            }
          ]
        },
        {
          "heading": "6. Third-party data, technology and links",
          "blocks": [
            {
              "kind": "p",
              "text": "Our services may involve third-party satellite, remote-sensing, geographic, weather, mapping, industry, financial, insurance, cloud, API, model or other data and technology sources. Such third-party data and technology may be subject to their respective licensing terms, availability, pricing, use restrictions, territorial restrictions and compliance requirements."
            },
            {
              "kind": "p",
              "text": "This website may contain links to third-party websites or services. Such links are provided for convenience only and do not mean that we endorse, control or assume responsibility for those third-party websites or services. You should comply with their terms and privacy policies when using them."
            }
          ]
        },
        {
          "heading": "7. Quotations, cooperation and contracts",
          "blocks": [
            {
              "kind": "p",
              "text": "Any service description, case, illustration, delivery form, industry scenario or capability introduction on this website does not constitute an irrevocable offer, commitment or guarantee."
            },
            {
              "kind": "p",
              "text": "Any project cooperation is subject to specific needs, data availability, technical feasibility, licensing conditions, scope of work, delivery standards, timetable, fees and legal documents formally signed by the parties."
            },
            {
              "kind": "p",
              "text": "If website content or electronic communications between the parties involve quotations, orders, confirmations or contractual arrangements, the legal effect of electronic records and electronic communications will be handled in accordance with applicable law and the parties’ agreement. Hong Kong’s Electronic Transactions Ordinance (Cap. 553) provides a legal framework for electronic transactions, electronic records and related arrangements."
            }
          ]
        },
        {
          "heading": "8. Disclaimer",
          "blocks": [
            {
              "kind": "p",
              "text": "To the maximum extent permitted by applicable law, the Company is not liable for:"
            },
            {
              "kind": "list",
              "items": [
                "any loss arising from use of, or inability to use, this website;",
                "any decision or action made in reliance on general website information;",
                "loss caused by website error, interruption, delay, virus, system failure, cyberattack or data loss;",
                "loss caused by third-party data, third-party websites, third-party services or third-party technology;",
                "any indirect, special, incidental, punitive or consequential loss, or any loss of profit, revenue, goodwill, opportunity, data or anticipated savings."
              ]
            },
            {
              "kind": "p",
              "text": "Where the law does not allow liability to be fully excluded, the Company’s liability will be limited to the maximum extent permitted by law."
            }
          ]
        },
        {
          "heading": "9. Indemnity",
          "blocks": [
            {
              "kind": "p",
              "text": "If your breach of these Terms of Use, breach of law, infringement of third-party rights or improper use of this website causes the Company, its directors, employees, consultants, agents, partners or service providers to suffer claims, losses, liabilities, costs or expenses, you agree to reasonably indemnify the relevant parties."
            }
          ]
        },
        {
          "heading": "10. Privacy",
          "blocks": [
            {
              "kind": "p",
              "text": "We handle your personal data in accordance with the Privacy Policy on this website. Please read the Privacy Policy before using this website to understand how we collect, use, retain and protect personal data."
            }
          ]
        },
        {
          "heading": "11. Suspension or termination of website services",
          "blocks": [
            {
              "kind": "p",
              "text": "We may suspend, restrict, change or terminate all or part of this website’s content, functions or services without prior notice for maintenance, updates, security, technical, legal, business or other reasons."
            },
            {
              "kind": "p",
              "text": "We may also restrict or terminate your use of this website if we consider that you have breached these Terms of Use or may create legal, security or business risks."
            }
          ]
        },
        {
          "heading": "12. Updates to these terms",
          "blocks": [
            {
              "kind": "p",
              "text": "We may modify these Terms of Use from time to time. The updated version will be published on this website and will take effect from the date of publication."
            },
            {
              "kind": "p",
              "text": "Your continued use of the website after the terms are updated means that you accept the revised Terms of Use."
            }
          ]
        },
        {
          "heading": "13. Governing law and dispute resolution",
          "blocks": [
            {
              "kind": "p",
              "text": "These Terms of Use are governed by and interpreted in accordance with the laws of the Hong Kong Special Administrative Region."
            },
            {
              "kind": "p",
              "text": "Any dispute arising out of or relating to this website or these Terms of Use should first be resolved through friendly consultation. If consultation fails, the parties agree to submit the dispute to the non-exclusive jurisdiction of the courts of Hong Kong."
            }
          ]
        },
        {
          "heading": "14. Contact us",
          "blocks": [
            {
              "kind": "p",
              "text": "If you have any questions about these Terms of Use, this website or our services, please contact:"
            },
            {
              "kind": "p",
              "text": "KANTAO TECHNOLOGY (HK) LIMITED"
            },
            {
              "kind": "p",
              "text": "Email: info@kantao.space"
            },
            {
              "kind": "p",
              "text": "Address: FLAT/RM 3-4, 9/F, WING ON PLAZA, 62 MODY ROAD, TSIM SHA TSUI, KOWLOON, HONG KONG"
            }
          ]
        }
      ]
    }
  }
};

export const solutionsIndex: Record<Locale, IndexContent> = {
  "zh-hk": {
    "eyebrow": "能力版圖",
    "title": "由地球觀測數據，到可直接支援決策的行業情報。",
    "intro": "我們不以單一衛星或單一算法限制任務，而是按每個問題選擇合適的資料、頻率、分析和交付方式。",
    "items": [
      {
        "n": "01",
        "category": "地球觀測數據",
        "title": "衛星數據",
        "desc": "按任務需要整合 SAR、光學、多光譜及紅外數據，配合時序分析、變化偵測與專業解譯，將原始影像轉化為可採取行動的空間資訊。",
        "href": "satellite-data"
      },
      {
        "n": "02",
        "category": "應急與韌性",
        "title": "應急與災害管理",
        "desc": "利用多源遙感快速掌握洪澇、山火及地質災害的範圍、演變與影響，支援預警、應急調度及災後復原。",
        "href": "solutions/emergency-disaster"
      },
      {
        "n": "03",
        "category": "環境智能",
        "title": "環境保護",
        "desc": "從水體、揚塵、保護地到固體廢物，利用遙感建立可重複、可追溯的環境問題底圖。",
        "href": "solutions/environment"
      },
      {
        "n": "04",
        "category": "農業智能",
        "title": "農業",
        "desc": "結合多時相衛星影像與模型，監測耕地資源、作物面積、長勢、產量、設施農業及非農化變化。",
        "href": "solutions/agriculture"
      },
      {
        "n": "05",
        "category": "水資源智能",
        "title": "水利",
        "desc": "持續監測河流、湖泊、水庫及水利工程，掌握水面、水質、設施形變與河湖周邊違規活動。",
        "href": "solutions/water"
      },
      {
        "n": "06",
        "category": "資源治理",
        "title": "自然資源",
        "desc": "以高頻衛星觀測支援土地利用變化、違規建設及礦場活動監察，讓監管由抽查走向持續觀測。",
        "href": "solutions/natural-resources"
      },
      {
        "n": "07",
        "category": "關鍵基建",
        "title": "電網",
        "desc": "利用光學、雷達及地形資料識別輸電走廊樹障、違建和地質環境風險，提升長距離巡查效率。",
        "href": "solutions/power-grid"
      },
      {
        "n": "08",
        "category": "風險科技",
        "title": "銀行及保險",
        "desc": "把衛星觀測融入農業及工程標的的貸前、貸中、貸後與承保、風控、理賠流程。",
        "href": "solutions/banking-insurance"
      },
      {
        "n": "09",
        "category": "另類數據",
        "title": "金融情報",
        "desc": "以持續觀測形成房地產、基建、路網、夜光、工業、海運、農產品及新能源等主題指標。",
        "href": "solutions/financial-intelligence"
      }
    ]
  },
  "en": {
    "eyebrow": "Capability map",
    "title": "From Earth observation data to decision-ready industry intelligence.",
    "intro": "We do not constrain a mission to one satellite or algorithm. We select the right sources, cadence, analysis and delivery for each decision problem.",
    "items": [
      {
        "n": "01",
        "category": "Earth observation data",
        "title": "Satellite Data",
        "desc": "We integrate SAR, optical, multispectral and infrared data around each mission, combining time-series analysis, change detection and expert interpretation to turn imagery into actionable spatial intelligence.",
        "href": "satellite-data"
      },
      {
        "n": "02",
        "category": "Emergency & resilience",
        "title": "Emergency & Disaster",
        "desc": "Rapidly understand the extent, evolution and impact of floods, wildfires and geohazards to support warning, emergency coordination and recovery.",
        "href": "solutions/emergency-disaster"
      },
      {
        "n": "03",
        "category": "Environmental intelligence",
        "title": "Environment",
        "desc": "Build repeatable and traceable environmental baselines across water, dust sources, protected areas and solid waste.",
        "href": "solutions/environment"
      },
      {
        "n": "04",
        "category": "Agricultural intelligence",
        "title": "Agriculture",
        "desc": "Combine multi-temporal imagery and models to monitor farmland, crop area, condition, yield, protected agriculture and land-use conversion.",
        "href": "solutions/agriculture"
      },
      {
        "n": "05",
        "category": "Water intelligence",
        "title": "Water",
        "desc": "Continuously monitor rivers, lakes, reservoirs and hydraulic infrastructure for surface water, quality, deformation and encroachment.",
        "href": "solutions/water"
      },
      {
        "n": "06",
        "category": "Resource governance",
        "title": "Natural Resources",
        "desc": "Use frequent satellite observation to monitor land-use change, unauthorised construction and mining activity, moving oversight from sampling to persistence.",
        "href": "solutions/natural-resources"
      },
      {
        "n": "07",
        "category": "Critical infrastructure",
        "title": "Power Grid",
        "desc": "Use optical, radar and terrain data to detect vegetation, construction and geohazard risks around transmission corridors.",
        "href": "solutions/power-grid"
      },
      {
        "n": "08",
        "category": "Risk technology",
        "title": "Banking & Insurance",
        "desc": "Integrate satellite observation into pre-loan, ongoing and post-loan assessment as well as underwriting, risk control and claims.",
        "href": "solutions/banking-insurance"
      },
      {
        "n": "09",
        "category": "Alternative data",
        "title": "Financial Intelligence",
        "desc": "Create thematic indicators for property, infrastructure, roads, night-time lights, industry, shipping, agriculture and renewable energy.",
        "href": "solutions/financial-intelligence"
      }
    ]
  }
};

export const resourcesIndex: Record<Locale, IndexContent> = {
  "zh-hk": {
    "eyebrow": "知識庫",
    "title": "先確認數據適配，再評估交付價值。",
    "intro": "透過示範案例、白皮書、FAQ、樣本報告及方法論，評估您的關注區域、更新需求、驗證方法與交付邊界，為試點及採購準備可核查的問題。",
    "items": [
      {
        "type": "觀點",
        "date": "2027-01-02",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "對地觀測的另一半，是連接",
        "desc": "亞馬遜的下一次衛星發射，將搭乘競爭對手的火箭。亞馬遜在2026年12月31日的任務更新中表示，Leo Falcon 5（LF-05）任務定於1月7日星期四執行，發射窗口於美國東部時間下午6時59分在佛羅里達州卡納維拉爾角太空軍站40號發射台開啟——即香港時間1月8日上午7時59分。一枚SpaceX獵鷹9號火箭將把24顆Amazon Leo衛星送入低地球軌道。這是亞馬遜13次獵鷹9號任務中的第5次，也是其第18次Leo部署任務。",
        "href": "resources/amazon-leo-connectivity-earth-observation"
      },
      {
        "type": "觀點",
        "date": "2027-01-01",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "在感測器旁邊租算力",
        "desc": "大多數衛星都是為單一擁有人、單一任務而建：星上電腦只服務該任務，數據先傳回地面，分析之後才在別處進行。2026年12月29日，瑞士公司 DPhi Space 與保加利亞衛星製造商 EnduroSat 公布另一種安排：OmniSat-1，DPhi Space 首顆量產衛星，核心是一台像地面雲端算力般共享的 GPU 伺服器。發射時間不早於2027年第四季，採用 EnduroSat 的 FRAME S 平台。",
        "href": "resources/omnisat-1-shared-gpu-server-in-orbit"
      },
      {
        "type": "觀點",
        "date": "2026-12-29",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "雲下夜裡，也要看見",
        "desc": "2026年12月28日，一枚 Vega-C 火箭自法屬圭亞那的歐洲太空港升空，為意大利國家地球觀測基礎設施 IRIDE 送上六顆 Nimbus SAR 衛星。歐洲太空總署（ESA）表示，這是 IRIDE 自2025年1月首顆探路星入軌以來的第七次發射，在軌衛星總數增至45顆。六顆新星被送入約550公里高的軌道，由 Thales Alenia Space 意大利公司擔任主承包商；計劃由意大利太空總署（ASI）擁有、ESA 協調開發，參與的意大利企業超過70家。",
        "href": "resources/iride-nimbus-sar-radar"
      },
      {
        "type": "觀點",
        "date": "2026-12-28",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "兩星期兩次升空",
        "desc": "紐西蘭時間 12 月 28 日凌晨，Rocket Lab 的 Electron 火箭自馬希亞半島的 1 號發射場升空，將一顆地球觀測衛星送入 470 公里高的低地球軌道。這次名為「The Fast And The Curious」的任務，是該公司歷來第 105 次、也是 2026 年第 26 次兼年內最後一次飛行。Rocket Lab 公布，旗下 Electron 與 HASTE 兩型載具今年任務成功率為 100%，連續第五年刷新年度發射紀錄，進入 2027 年時手握逾 100 次發射的多年期訂單積壓。",
        "href": "resources/rocket-lab-launch-cadence"
      },
      {
        "type": "觀點",
        "date": "2026-12-27",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "六顆一組",
        "desc": "2026年12月26日晚上7時40分，長征四號乙運載火箭在酒泉衛星發射中心升空，將遙感五十六號04至09星送入太空。新華社報道，六顆衛星順利進入預定軌道，主要用於科學試驗、國土資源普查、農產品估產和防災減災。這次任務是長征系列運載火箭的第690次飛行。",
        "href": "resources/yaogan-56-batch-deployment"
      },
      {
        "type": "觀點",
        "date": "2026-12-26",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "一次出貨，三種監測",
        "desc": "2026年12月18日，Planet Labs 宣布已將 15 顆衛星運往加州范登堡太空軍基地，準備搭乘 SpaceX 即將進行的 Transporter-19 共乘任務升空。這個數字本身不難理解，真正值得看的是它背後的結構：同一次出貨裏，裝著三種不同的監測能力，對應三種不同的問題。",
        "href": "resources/planet-three-tier-monitoring"
      },
      {
        "type": "觀點",
        "date": "2026-12-25",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "三顆衛星，測的是看不見的頻譜",
        "desc": "2026年12月24日22時27分，長征二號丙運載火箭在四川西昌衛星發射中心升空，將遙感五十一號01至03星送入預定軌道。新華社的公布一如既往簡短：衛星主要用於科學試驗、電磁環境探測等領域。這次任務是長征系列運載火箭的第689次飛行。",
        "href": "resources/yaogan-51-electromagnetic-detection"
      },
      {
        "type": "觀點",
        "date": "2026-12-24",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "濟州押注衛星數據，不只造衛星",
        "desc": "2026年12月23日，韓華系統（Hanwha Systems）與濟州道政府簽署投資協議，計劃於2032年前向濟州太空產業投資逾1萬億韓元，按韓國報道引用的匯率約合7.46億美元，投資預計2027年啟動。範圍涵蓋衛星製造、運營、地面基礎設施與衛星數據服務，並延續雙方2023年7月已有的合作協議。",
        "href": "resources/jeju-satellite-data-cluster"
      },
      {
        "type": "觀點",
        "date": "2026-12-23",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "衛星退役，檔案不退役",
        "desc": "2026 年 11 月 30 日，NASA 的 Terra 衛星最後一次拍攝美國墨西哥灣沿岸，從德州海岸彎到密西西比河三角洲。這個選擇並非偶然：同一段海岸，正是 Terra 的 MODIS 儀器在 2000 年 2 月最早拍攝的畫面之一。12 月 1 日，Terra 停止收集科學數據，MODIS 是它五台儀器中最後關機的一台。NASA 計劃用剩餘燃料降低衛星軌道，並於 2027 年 1 月關閉全部系統。",
        "href": "resources/terra-retires-archive-value"
      },
      {
        "type": "觀點",
        "date": "2026-12-22",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "通訊營運商，買下自己的眼睛",
        "desc": "一顆還未升空的衛星，有時比已在軌的更能說明行業走向。12月21日，SKY Perfect JSAT 宣布，旗下新一代地球觀測衛星系列的首顆衛星 JSAT Penguin-1 已完成出廠前檢查，並運往加州范登堡太空軍基地，準備搭乘 SpaceX 即將執行的 Transporter-19 共乘任務升空。這顆衛星向 Planet Labs 採購，將由集團旗下 JSAT Beyond Innovation LLC 持有。",
        "href": "resources/jsat-penguin-owning-tasking"
      },
      {
        "type": "觀點",
        "date": "2026-12-21",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "AI學會看地面如何移動，而不只是它長甚麼樣",
        "desc": "大多數為地球觀測而建的人工智能，學的是影像。它們被訓練去辨認海岸線、屋頂、船隻、農田和道路——也就是地表從上空看起來的樣子。本週發布的一個模型，起點完全不同。它不學外觀，它學移動。",
        "href": "resources/insar-foundation-model-ground-motion"
      },
      {
        "type": "觀點",
        "date": "2026-12-20",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "夜裡和雲下也要看見：雷達判讀走進監測工作流程",
        "desc": "光學衛星影像有一個明顯弱點：它需要日光，也需要大致晴朗的天空。對要盯船舶動向的港口營運商、要評估颱風登陸影響的保險公司，或要在風暴後檢查偏遠設施的基建業主來說，資訊最關鍵的時刻，往往正是光學影像最難取得的時刻。12月17日宣布的一項合作，正是衝著這個缺口而來。",
        "href": "resources/sar-analytics-night-cloud-monitoring"
      },
      {
        "type": "觀點",
        "date": "2026-12-19",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "十五顆衛星，三種生意：買家買的是產能",
        "desc": "# 十五顆衛星，三種生意：買家買的是產能",
        "href": "resources/planet-15-satellites-dedicated-capacity"
      },
      {
      "type": "觀點",
      "date": "2026-12-18",
      "readTime": "5 分鐘",
      "category": "衛星行業觀點",
      "title": "Metop-SG-B1發射叫停：氣象數據是基礎設施",
      "desc": "歐洲下一顆極軌氣象衛星，今晨沒有離開地面。阿麗亞娜6號原定於12月18日00:36（UTC，即香港時間早上08:36）從法屬圭亞那庫魯升空，搭載歐洲氣象衛星組織（EUMETSAT）的MetOp-SG-B1，約65分鐘後送入太陽同步軌道。結果，發射在倒數尾聲因發射場問題被叫停——這是NASASpaceFlight的報道用語。截至本文寫作時，報道尚未公布新的發射日期。",
      "href": "resources/metop-sg-b1-weather-data-infrastructure"
},
      {
      "type": "觀點",
      "date": "2026-12-17",
      "readTime": "5 分鐘",
      "category": "衛星行業觀點",
      "title": "泰景六號：SAR 從災後測繪走向事前預警",
      "desc": "12 月 16 日上午 11 時 21 分，力箭一號遙十六運載火箭在山東日照附近海域升空，一箭搭載兩顆性質迥異的衛星：中國移動 03 星，一顆太空移動寬頻試驗星；以及由微納星空研製的合成孔徑雷達（SAR）遙感衛星泰景六號。據報兩星均進入 530 公里、傾角 55 度的軌道。這是中科宇航力箭一號第二次海上發射，距離首次僅相隔兩週多。",
      "href": "resources/taijing-6-sar-deformation-monitoring"
},
      {
              "type": "觀點",
              "date": "2026-12-16",
              "readTime": "5 分鐘",
              "category": "衛星行業觀點",
              "title": "衛星數據的瓶頸，已從鏡頭轉到傳輸",
              "desc": "本週最值得留意的一次衛星發射，載荷並不是甚麼值得大書特書的鏡頭。今晚美國時間，一枚獵鷹9號將從加州范登堡太空軍基地升空，執行 USSF-491 任務——這是支援美國太空軍「太空數據網絡骨幹網」（Space Data Network Backbone）的第八次飛行。送上低地球軌道的這批衛星，工作不是觀測地球，而是透過衛星之間的激光鏈路傳輸數據，支援戰術與寬頻軍事通訊。",
              "href": "resources/satellite-data-transport-bottleneck"
      },
      {
        "type": "觀點",
        "date": "2026-12-15",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "凌晨升空的保密衛星",
        "desc": "沒有倒數造勢，沒有在整流罩上印客戶標誌，也沒有事前公布、招攬觀眾。2026年12月15日紐西蘭時間凌晨1時34分，Rocket Lab 的 Electron 火箭自馬希亞半島的 Launch Complex 1 升空，將一顆地球成像衛星送入470公里的低地球軌道。客戶身分只以「保密」二字交代；任務名稱「Insight In Shining Armor」大概是整份公布中最具體的資訊，而它其實甚麼也沒有透露。",
        "href": "resources/confidential-satellite-launch-cadence"
      },
      {
        "type": "觀點",
        "date": "2026-12-14",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "買一顆已在軌的衛星",
        "desc": "大多數衛星計劃由一張設計圖開始，這一宗卻由一次交接開始。2026 年 12 月 10 日，Satellogic 公布與一家國際政府機構達成 1,300 萬美元協議，出售並在軌轉讓一顆已在其星座中運作的 NewSat 衛星，協議涵蓋擁有權與營運的全面轉移。公司表示，轉移程序將即時展開，惟須完成常規的合約與監管里程碑；完成後，衛星將在客戶自身的監管框架下運作。",
        "href": "resources/buying-satellite-already-in-orbit"
      },
      {
        "type": "Perspective",
        "date": "2026-12-14",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Buying a Satellite Already in Orbit",
        "desc": "Most satellite programmes begin with a drawing. This one began with a handover. On 10 December 2026, Satellogic announced a US$13 million agreement with an international government agency for the sale and in-orbit transfer of a NewSat satellite already operating in its constellation. The agreement covers full transfer of ownership and operations. The transfer process, the company said, will begin immediately, subject to standard contractual and regulatory milestones, after which the satellite will operate under the customer's own regulatory framework.",
        "href": "resources/buying-satellite-already-in-orbit"
      },
      {
        "type": "觀點",
        "date": "2026-12-13",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "在軌AI，八分鐘有答案",
        "desc": "Planet Labs在2026年12月10日公布季度業績，其中有一句話，比上面的收入數字更能說明地球觀測的走向。這家總部設於三藩市、每日拍攝地球的公司表示，它已成功在一顆Pelican衛星上運行一個第三方的AI目標偵測模型，並在拍攝後不足八分鐘內，把結果送回地面。",
        "href": "resources/ai-in-orbit-eight-minutes"
      },
      {
        "type": "觀點",
        "date": "2026-12-12",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "高分七號02星：太空3D相機，今日成雙",
        "desc": "2026年12月11日上午11時11分，長征四號乙運載火箭在山西太原衛星發射中心升空，將高分七號02星送入預定軌道。這是長征系列運載火箭的第685次飛行。在軌道算力與巨型星座佔據版面的今天，這次發射做的是一件容易被忽略、卻極為基礎的事：把地球量成立體的，量得足夠準，準到可以據此繪圖、建模、做工程決策。",
        "href": "resources/gaofen-7-02-stereo-mapping"
      },
      {
        "type": "觀點",
        "date": "2026-12-11",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "藍色起源百億美元融資：太空與 AI 資本合流",
        "desc": "2026 年 12 月 7 日，藍色起源做了一件 26 年來從未做過的事：拿外部的錢。這家由 Jeff Bezos 於 2000 年創立的太空公司宣布，已完成逾 100 億美元的 A 輪融資，估值逾 1,400 億美元，認購超額。領投方為 Coatue 與 Bezos 本人——據《華爾街日報》報道，Bezos 個人出資 20 億美元，累計投入該公司的資金約達 300 億美元。",
        "href": "resources/blue-origin-10-billion-series-a"
      },
      {
        "type": "觀點",
        "date": "2026-12-10",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "Equatys共享衛星網——手機直連太空",
        "desc": "2026 年 12 月 9 日，在都柏林，衛星行業做了一件談論多年、卻很少真正落地的事：兩家公司決定不再各自建網，而是合建一張大家共用的網。阿布扎比 AI 太空科技公司 Space42（阿布扎比證券交易所上市）與美國衛星通訊集團 Viasat（納斯達克上市）宣佈成立 Equatys，定位為全球首家面向直連手機（D2D）與先進移動衛星服務的共享天基與地面基建平台。",
        "href": "resources/equatys-shared-satellite-direct-to-device"
      },
      {
        "type": "觀點",
        "date": "2026-12-09",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "衛星看衛星：Vantor Space Sentry 與太空域感知的新生意",
        "desc": "2026年12月8日，Vantor 推出一款鏡頭朝向不太尋常方向的產品：向上。Space Sentry 是一套 AI 軟件，監看的對象不是地球，而是衛星本身——它把「非地球影像」與追蹤數據及其他感測器資料結合，持續監測航天器的行為，並標記任何異常。",
        "href": "resources/vantor-space-sentry-satellites-watch-satellites"
      },
      {
        "type": "觀點",
        "date": "2026-12-08",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "熱紅外看見的 LNG——SatVu HotSat-3 首批影像",
        "desc": "2026 年 12 月 7 日，星期一，英國熱紅外情報衛星公司 SatVu 公布了第三顆衛星 HotSat-3 的首批影像。拍攝對象不是城市、森林或戰場，而是卡塔爾的拉斯拉凡——全球最大的液化天然氣（LNG）出口設施——在夜裡，以熱量拍下來的樣子。",
        "href": "resources/thermal-lng-hotsat-3"
      },
      {
        "type": "觀點",
        "date": "2026-12-07",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "影片在軌解碼：星算衛星完成生成式傳輸首驗",
        "desc": "2026 年 12 月 2 日，一家在香港上市的衛星公司與中國電信的人工智能研究院公布了一件聽起來很小、其實不小的事：他們在軌道上解碼了一段影片。成都衛星製造商國星宇航（Adaspace，06935.HK，11 月 13 日在港上市）與中國電信人工智能研究院（TeleAI）表示，雙方完成了一次星地協同試驗：地面站先用 AI 把高清影片編碼成一段輕量的「token 流」，上傳到國星宇航「星算」計劃的一顆計算衛星；衛星用星上算力在軌解碼、重建影片，再通過下行鏈路分發給地面接收節點。兩家公司稱，這是中國首次星地生成式傳輸的在軌驗證。",
        "href": "resources/adaspace-teleai-ai-flow-in-orbit"
      },
      {
        "type": "觀點",
        "date": "2026-12-06",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "衛星互助算力——雷達影像不再先落地",
        "desc": "2026 年 12 月 3 日，三家公司簽署了一份意向書，要做一件地球觀測行業談了多年、卻從未真正試過的事：讓一家營運商的衛星，處理另一家營運商的數據——在軌道上完成，不必先傳回地面。",
        "href": "resources/orbital-ai-sar-cross-operator"
      },
      {
        "type": "觀點",
        "date": "2026-12-05",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "Terra 退役，27 年地球觀測紀錄的終章",
        "desc": "2026 年 12 月 1 日，NASA 的 Terra 衛星停止採集新的科學數據。這顆衛星於 1999 年 12 月 18 日升空，原定任務只有六年，卻工作了將近 27 年——超過設計壽命四倍以上——留下人類有史以來由單一衛星建立的最長連續地球環境紀錄之一。",
        "href": "resources/terra-retires-27-year-record"
      },
      {
        "type": "觀點",
        "date": "2026-12-04",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "太空保險的「黑盒子」",
        "desc": "11 月 30 日，Payload 獨家報道：太空保險科技公司 ORBITInsure 與主權 AI 平台 Sector88 正在打造一樣太空保險業從未有過的東西——一個「黑盒子」：一份獨立的、由機器寫成的紀錄，記下受保衛星或地面站何時停擺、何時恢復。",
        "href": "resources/space-insurance-black-box"
      },
      {
        "type": "觀點",
        "date": "2026-12-03",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "當AI決定衛星該看哪裡",
        "desc": "12 月 2 日，日本 NEC 發布了一項災害應對 AI 技術，做的事是衛星行業談了很多年、卻很少真正做出來的：由 AI 自己決定該觀測什麼。救災人員告訴系統需要做什麼決定——例如哪條救援路線可以通行——系統便判斷哪些資訊最可能影響這個決定，選出合適的感測器，擬定一份衛星與無人機的觀測計劃。NEC 表示，這種做法可以把掌握大範圍災情所需的時間，從幾天縮短到幾小時。",
        "href": "resources/nec-ai-disaster-observation"
      },
      {
        "type": "觀點",
        "date": "2026-12-02",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "CHORUS 雙星雷達：一小時內由廣域掃描到精細鎖定",
        "desc": "12 月 4 日星期五，SpaceX 獵鷹 9 號將從卡納維拉爾角升空，搭載 MDA Space 的 CHORUS 星座首兩顆衛星。這是一對設計成搭檔的雷達衛星：第一顆掃描寬達 700 公里的海面或陸地，第二顆約一小時後跟隨其後，對第一顆發現的目標放大細看。發射本身不大，背後的想法卻不小——雷達對地觀測正在由單一感測器，變成一套系統。",
        "href": "resources/mda-chorus-tip-and-cue"
      },
      {
        "type": "觀點",
        "date": "2026-12-01",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "衛星預警樓宇坍塌：保險業的新工具？",
        "desc": "11 月 30 日，以色列初創公司 Caelus Space 宣布完成 300 萬美元種子前輪融資，要用衛星影像預測樓宇與橋樑坍塌。唯一投資方是 Verdict Capital——今年新成立的基金，創辦人包括前 General Catalyst 合夥人 Niko Bonatsos，以及早期投資 Cursor 的創業者 Michael Fertik。金額不大，宣稱不小，值得細看的是後者。",
        "href": "resources/caelus-space-structural-monitoring"
      },
      {
        "type": "觀點",
        "date": "2026-11-30",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "雷達上天，雲端跟上：一箭四星的啟示",
        "desc": "2026 年 11 月 29 日星期日，長征六號丙運載火箭於北京時間 11 時 53 分從太原衛星發射中心升空，一箭四星全部進入預定軌道，新華社稱任務取得圓滿成功。這是長征六號丙的第三次飛行，也是太原中心新工位的首次發射；長征系列火箭的飛行次數來到第 683 次。",
        "href": "resources/long-march-6c-sar-orbital-cloud"
      },
      {
        "type": "觀點",
        "date": "2026-11-29",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "百萬顆衛星的數據中心：FCC 批准 Starmind 到底批了什麼",
        "desc": "11 月 25 日，美國聯邦通信委員會（FCC）批准 SpaceX 部署最多一百萬顆衛星，在軌道上組成數據中心。這個計劃名為 Starmind，FCC 太空事務局的批文是美國同類授權的第一例，規模也是有史以來最大的衛星星座——比現有紀錄大了一個數量級。",
        "href": "resources/fcc-starmind-million-ai-satellites"
      },
      {
        "type": "觀點",
        "date": "2026-11-28",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "太空算力上軌：大模型在天上訓練",
        "desc": "11 月 26 日，國星宇航 Adaspace（06935.HK）公布了「星算」計劃第二組 AI 算力星座的首批第三方在軌測試結果。測試由中國信息通信研究院（信通院）執行，該院隸屬工信部。公司稱，這批結果創下了太空計算的三項世界紀錄。",
        "href": "resources/adaspace-in-orbit-ai-training"
      },
      {
        "type": "觀點",
        "date": "2026-11-27",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "遙感四十九號升空：中國遙感網再擴容",
        "desc": "11月26日17時38分，一枚長征二號丁運載火箭自四川西昌衛星發射中心3號工位升空，將遙感四十九號01組衛星送入預定軌道。中國國家遙感能力穩步擴容，對衛星數據買家意味著什麼。",
        "href": "resources/yaogan-49-01-remote-sensing-group"
      },
      {
        "type": "觀點",
        "date": "2026-11-26",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "夜貓子不眠：StriX-14 與日本雷達衛星競賽",
        "desc": "11 月 27 日香港時間早上 8 時 05 分，一枚 Rocket Lab Electron 火箭將從新西蘭馬希亞半島升空，搭載 Synspective 的第 14 顆 StriX 雷達衛星。日本全天候雷達星座擴張，對保險與基建買家意味著什麼。",
        "href": "resources/strix-14-night-owls-never-sleep"
      },
      {
        "type": "觀點",
        "date": "2026-11-26",
        "readTime": "5 分鐘",
        "category": "衛星行業觀點",
        "title": "人工智能上軌道：10億美元AI衛星星座，改變了什麼？",
        "desc": "11月25日，在巴黎國際太空峰會上，Loft Orbital 與 Marlan Space 宣布一項 10 億美元計劃，要建造合作方口中的全球最大人工智能衛星基礎設施，由法國總統馬克龍宣布。計劃把已驗證的 10 顆衛星示範，擴大為 50 顆衛星的星座。",
        "href": "resources/agentic-ai-in-orbit"
      },
      {
        "type": "示範案例",
        "date": "2026-06-12",
        "readTime": "5 分鐘",
        "category": "保險理賠示範案例",
        "title": "颱風暴雨後 SAR 快速定損與理賠分流",
        "desc": "示範 KANTAO 如何在多雲多雨的災後窗口，利用 SAR 影像輸出受災範圍、疑似受影響標的清單和理賠優先級。",
        "href": "resources/typhoon-sar-claims-triage"
      },
      {
        "type": "示範案例",
        "date": "2026-06-12",
        "readTime": "5 分鐘",
        "category": "工程與貸後示範案例",
        "title": "北部都會區與大灣區工程進度及形變監測",
        "desc": "示範銀行、工程險和承建商如何用光學進度追蹤與 SAR 形變監測，建立獨立的工程證據鏈。",
        "href": "resources/north-metropolis-construction-monitoring"
      },
      {
        "type": "白皮書",
        "date": "2026-06-12",
        "readTime": "8 分鐘",
        "category": "香港市場白皮書",
        "title": "香港銀行及保險如何採用衛星空間智能",
        "desc": "面向香港金融機構的白皮書框架，說明衛星數據如何服務核保、理賠、貸後、再保和另類數據研究。",
        "href": "resources/hong-kong-insurance-banking-whitepaper"
      },
      {
        "type": "樣本報告",
        "date": "2026-06-12",
        "readTime": "6 分鐘",
        "category": "樣本報告",
        "title": "SAR 災後快速評估樣本報告",
        "desc": "展示一次事件型交付應包含的內容：任務範圍、數據來源、分析步驟、受影響區域、標的清單、限制條件和後續行動。",
        "href": "resources/sar-disaster-sample-report"
      },
      {
        "type": "公開方法論",
        "date": "2026-06-12",
        "readTime": "7 分鐘",
        "category": "公開方法論",
        "title": "KANTAO 地球觀測任務方法論",
        "desc": "公開說明 KANTAO 如何從客戶問題出發，完成任務界定、數據組合、分析驗證和持續交付。",
        "href": "resources/earth-observation-methodology"
      },
      {
        "type": "FAQ",
        "date": "2026-06-12",
        "readTime": "6 分鐘",
        "category": "採購 FAQ",
        "title": "香港衛星空間智能服務常見問題",
        "desc": "回答採購、技術、合規和業務團隊最常問的問題，降低首次接觸成本。",
        "href": "resources/procurement-faq"
      }
    ]
  },
  "en": {
    "eyebrow": "Knowledge base",
    "title": "Check the data fit. Assess the delivery value.",
    "intro": "Use illustrative cases, white papers, FAQs, sample reports and methodology to assess your area of interest, update needs, validation approach and delivery boundaries before a pilot or procurement decision.",
    "items": [
      {
        "type": "Perspective",
        "date": "2027-01-02",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "The Other Half of Earth Observation Is a Connection",
        "desc": "Amazon's next satellite launch will ride on its competitor's rocket. In a mission update dated 31 December 2026, Amazon said Leo Falcon 5 (LF-05) is targeting Thursday, 7 January, with a launch window opening at 6:59 p.m. Eastern Time from Space Launch Complex 40 at Cape Canaveral Space Force Station in Florida — 7:59 a.m. on 8 January in Hong Kong. A SpaceX Falcon 9 will carry 24 Amazon Leo satellites to low Earth orbit. It is Amazon's fifth of 13 Falcon 9 missions, and its 18th Leo deployment mission overall.",
        "href": "resources/amazon-leo-connectivity-earth-observation"
      },
      {
        "type": "Perspective",
        "date": "2027-01-01",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Renting Compute Next to the Sensor",
        "desc": "Most satellites are built for one owner and one job. Their computer serves that owner's mission, the data comes down to the ground, and analysis happens afterwards, somewhere else. On 29 December 2026, Swiss company DPhi Space and Bulgarian satellite manufacturer EnduroSat announced a different arrangement: OmniSat-1, DPhi Space's first production satellite, built around a GPU server shared the way cloud compute is shared on Earth. Launch is scheduled no earlier than the fourth quarter of 2027, on EnduroSat's FRAME S platform.",
        "href": "resources/omnisat-1-shared-gpu-server-in-orbit"
      },
      {
        "type": "Perspective",
        "date": "2026-12-29",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Seeing Through Cloud and Night",
        "desc": "On 28 December 2026, a Vega-C rocket lifted off from Europe's Spaceport in French Guiana carrying six Nimbus SAR satellites for IRIDE, Italy's national Earth observation infrastructure. The European Space Agency (ESA) reports that this was the seventh IRIDE launch since the first pathfinder reached orbit in January 2025, and that it brings the total number of IRIDE satellites in orbit to 45. The six new spacecraft were placed at an altitude of about 550 kilometres. They were built by Thales Alenia Space Italy as prime contractor, within a programme owned by the Italian Space Agency (ASI), coordinated by ESA, and involving more than 70 companies across Italy.",
        "href": "resources/iride-nimbus-sar-radar"
      },
      {
        "type": "Perspective",
        "date": "2026-12-28",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Twice in Two Weeks",
        "desc": "In the early hours of 28 December New Zealand time, Rocket Lab's Electron rocket lifted off from Launch Complex 1 on the Mahia Peninsula and deployed a single Earth observation satellite into a 470-kilometre low Earth orbit. The mission, named \"The Fast And The Curious\", was the company's 105th overall and its 26th and final flight of 2026. Rocket Lab reports 100% mission success across its Electron and HASTE vehicles for the year, a fifth consecutive annual launch record, and a multi-year backlog of more than 100 launches going into 2027.",
        "href": "resources/rocket-lab-launch-cadence"
      },
      {
        "type": "Perspective",
        "date": "2026-12-27",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Six at a Time",
        "desc": "At 7:40 p.m. Beijing time on 26 December 2026, a Long March-4B rocket lifted off from the Jiuquan Satellite Launch Center carrying satellites 04 to 09 of the Yaogan-56 remote sensing group. Xinhua reported that the six spacecraft entered their planned orbit successfully, and that they will be used for scientific experiments, land and resource surveys, crop yield estimation, and disaster prevention and reduction. The flight was the 690th mission of the Long March carrier rocket family.",
        "href": "resources/yaogan-56-batch-deployment"
      },
      {
        "type": "Perspective",
        "date": "2026-12-26",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "One Shipment, Three Kinds of Monitoring",
        "desc": "On 18 December 2026, Planet Labs announced that it had shipped 15 satellites to Vandenberg Space Force Base in California ahead of SpaceX's upcoming Transporter-19 rideshare mission. The shipment is easy to read as a simple count. It is more useful to read it as a structure. Inside one delivery are three different kinds of monitoring, aimed at three different kinds of question.",
        "href": "resources/planet-three-tier-monitoring"
      },
      {
        "type": "Perspective",
        "date": "2026-12-25",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Three Satellites for the Spectrum Nobody Sees",
        "desc": "At 22:27 Beijing time on 24 December 2026, a Long March 2C rocket lifted off from the Xichang Satellite Launch Center in Sichuan and placed three satellites — Yaogan-51 01, 02 and 03 — into their predetermined orbit. Xinhua's announcement was brief, as such announcements usually are: the satellites will be used mainly for scientific experiments and electromagnetic environment detection. The launch was the 689th flight of the Long March rocket family.",
        "href": "resources/yaogan-51-electromagnetic-detection"
      },
      {
        "type": "Perspective",
        "date": "2026-12-24",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Jeju Bets on Satellite Data, Not Just Satellites",
        "desc": "On 23 December 2026, Hanwha Systems signed an investment agreement with the Jeju provincial government to invest more than one trillion won — about US$746 million at the rate cited in Korean reporting — in the island's space industry by 2032. The investment is scheduled to begin in 2027. It covers satellite manufacturing, operations, ground infrastructure and satellite data services, and it builds on an earlier cooperation agreement between the company and Jeju dating to July 2023.",
        "href": "resources/jeju-satellite-data-cluster"
      },
      {
        "type": "Perspective",
        "date": "2026-12-23",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "The Satellite Retires. The Archive Does Not.",
        "desc": "On 30 November 2026, NASA's Terra satellite imaged the United States Gulf Coast one last time, from the Texas Coastal Bend to the Mississippi River Delta. The scene was a deliberate bookend: the same stretch of coast was among the first that Terra's MODIS instrument captured in February 2000. On 1 December, Terra stopped collecting science data. MODIS was the last of its five instruments to be powered down, and NASA plans to use the spacecraft's remaining fuel to lower its orbit before switching off all systems in January 2027.",
        "href": "resources/terra-retires-archive-value"
      },
      {
        "type": "Perspective",
        "date": "2026-12-22",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "A Communications Operator Buys Its Own Eyes",
        "desc": "A satellite that has not yet launched can still tell you where an industry is going. On 21 December, SKY Perfect JSAT announced that JSAT Penguin-1, the first in a new series of Earth observation satellites, had completed its pre-shipment inspection and been sent to Vandenberg Space Force Base in California. It is due to fly on SpaceX's upcoming Transporter-19 rideshare mission. The satellite was procured from Planet Labs and will be owned by JSAT Beyond Innovation LLC, a SKY Perfect JSAT Group company.",
        "href": "resources/jsat-penguin-owning-tasking"
      },
      {
        "type": "Perspective",
        "date": "2026-12-21",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "AI Learns How the Ground Moves, Not Just How It Looks",
        "desc": "Most artificial intelligence built for Earth observation learns from pictures. It is trained to recognise coastlines, rooftops, ships, crops and roads — what the surface looks like from above. A model released this week takes a different starting point. It does not learn appearance at all. It learns movement.",
        "href": "resources/insar-foundation-model-ground-motion"
      },
      {
        "type": "Perspective",
        "date": "2026-12-20",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Seeing Through Night and Cloud: SAR Analytics Joins the Monitoring Workflow",
        "desc": "Optical satellite imagery has an obvious weakness: it needs daylight and a reasonably clear sky. For a port operator watching vessel movements, an insurer assessing a typhoon landfall, or an infrastructure owner checking a remote site after a storm, the moment information matters most is often the moment optical imagery is least available. A partnership announced on 17 December speaks directly to that gap.",
        "href": "resources/sar-analytics-night-cloud-monitoring"
      },
      {
        "type": "Perspective",
        "date": "2026-12-19",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Fifteen Satellites, Three Businesses: Capacity Is the Product",
        "desc": "# Fifteen Satellites, Three Businesses: Capacity Is the Product",
        "href": "resources/planet-15-satellites-dedicated-capacity"
      },
      {
      "type": "Perspective",
      "date": "2026-12-18",
      "readTime": "5 min read",
      "category": "Satellite industry perspective",
      "title": "Metop-SG-B1 Scrub: Weather Data Is Infrastructure",
      "desc": "Europe's next polar weather satellite did not leave the ground this morning. Arianespace's Ariane 6 was due to lift off from Kourou, French Guiana, at 00:36 UTC on 18 December — 08:36 in Hong Kong — carrying EUMETSAT's MetOp-SG-B1, with separation into a sun-synchronous orbit expected about 65 minutes later. Instead, the launch was scrubbed following what NASASpaceFlight described as a launch site issue near the end of the countdown. At the time of writing, reporting had not yet given a new launch date.",
      "href": "resources/metop-sg-b1-weather-data-infrastructure"
},
      {
      "type": "Perspective",
      "date": "2026-12-17",
      "readTime": "5 min read",
      "category": "Satellite industry perspective",
      "title": "Taijing-6: SAR Moves From Damage Maps to Warnings",
      "desc": "At 11:21 a.m. Beijing time on 16 December, a Lijian-1 Y16 rocket lifted off from waters near Rizhao, Shandong, carrying two very different payloads: China Mobile 03, a space-based mobile broadband test satellite, and Taijing-6, a synthetic aperture radar (SAR) remote-sensing satellite developed by MinoSpace. Both were reported released into a 530-kilometre orbit inclined at 55 degrees. It was CAS Space's second sea launch of the Lijian-1, just over two weeks after its first.",
      "href": "resources/taijing-6-sar-deformation-monitoring"
},
      {
              "type": "Perspective",
              "date": "2026-12-16",
              "readTime": "5 min read",
              "category": "Satellite industry perspective",
              "title": "The Satellite Bottleneck Is Now Data Transport",
              "desc": "The most consequential satellite launch scheduled this week carries no camera worth writing about. Tonight, United States time, a Falcon 9 is due to lift off from Vandenberg Space Force Base in California on mission USSF-491, the eighth flight supporting the U.S. Space Force's Space Data Network Backbone. The payload is another batch of low Earth orbit satellites whose job is not to observe the Earth, but to move data — through laser links between spacecraft — for tactical and broadband military communications.",
              "href": "resources/satellite-data-transport-bottleneck"
      },
      {
        "type": "Perspective",
        "date": "2026-12-15",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "A Confidential Satellite at 1:34 a.m.",
        "desc": "There was no countdown campaign, no customer logo on the fairing, and no advance announcement to build an audience. At 1:34 a.m. New Zealand time on 15 December 2026, Rocket Lab's Electron rocket lifted off from Launch Complex 1 on the Mahia Peninsula and placed a single Earth-imaging satellite into a 470-kilometre low Earth orbit. The customer was described only as confidential. The mission name, \"Insight In Shining Armor,\" was the most revealing detail released — and it revealed very little.",
        "href": "resources/confidential-satellite-launch-cadence"
      },
      {
        "type": "Perspective",
        "date": "2026-12-13",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "AI in Orbit, Answers in Eight Minutes",
        "desc": "Buried in Planet Labs' quarterly results on 10 December 2026 was a single sentence that says more about where Earth observation is heading than the revenue line above it. Planet, the San Francisco company that images the Earth daily, reported that it had successfully run a third-party AI object-detection model in orbit, on board one of its Pelican satellites, and delivered the resulting insight to the ground in under eight minutes from capture.",
        "href": "resources/ai-in-orbit-eight-minutes"
      },
      {
        "type": "Perspective",
        "date": "2026-12-12",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Gaofen-7 02: China's Space 3D Camera Gains a Partner",
        "desc": "On 11 December 2026, a Long March-4B rocket lifted off from the Taiyuan Satellite Launch Center in Shanxi at 11:11 a.m. Beijing time and placed Gaofen-7 02 into its planned orbit. The launch, the 685th flight of the Long March series, added a second satellite to a programme that is easy to overlook amid the current excitement about orbital computing and mega-constellations: measuring the Earth in three dimensions, accurately enough to build maps, models and engineering decisions on.",
        "href": "resources/gaofen-7-02-stereo-mapping"
      },
      {
        "type": "Perspective",
        "date": "2026-12-11",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Blue Origin's $10 Billion Raise: Space Meets AI Capital",
        "desc": "On 7 December 2026, Blue Origin did something it had not done in 26 years: it took outside money. The space company founded by Jeff Bezos in 2000 announced that it had closed an oversubscribed Series A of more than USD 10 billion, valuing the company at more than USD 140 billion. The round was led by Coatue and by Bezos himself, who put in USD 2 billion of his own money, bringing his total investment in the company to about USD 30 billion, according to The Wall Street Journal.",
        "href": "resources/blue-origin-10-billion-series-a"
      },
      {
        "type": "Perspective",
        "date": "2026-12-10",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Equatys: One Satellite Network, Every Phone",
        "desc": "On 9 December 2026, in Dublin, two companies did something the satellite industry has talked about for years and rarely done: they stopped building a network for themselves and started building one to share. Space42, the Abu Dhabi-based AI-powered SpaceTech company listed on the ADX, and Viasat, the US satellite communications group listed on Nasdaq, announced the incorporation of Equatys — described as the first shared space and ground infrastructure platform for global direct-to-device (D2D) and advanced mobile satellite services.",
        "href": "resources/equatys-shared-satellite-direct-to-device"
      },
      {
        "type": "Perspective",
        "date": "2026-12-09",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Space Sentry: When Satellites Watch Satellites",
        "desc": "On 8 December 2026, Vantor launched a product that points its cameras in an unfamiliar direction: up. Space Sentry is AI-powered software that watches satellites rather than the Earth — combining non-Earth imagery, the pictures one satellite takes of another object in orbit, with tracking data and other sensor feeds, to monitor how spacecraft behave over time and flag anything unusual.",
        "href": "resources/vantor-space-sentry-satellites-watch-satellites"
      },
      {
        "type": "Perspective",
        "date": "2026-12-08",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "HotSat-3: Thermal Imaging Reads LNG Activity",
        "desc": "On Monday, 7 December 2026, British thermal intelligence company SatVu released the first images from its third satellite, HotSat-3. The subject was not a city, a forest or a battlefield. It was Ras Laffan in Qatar — the world's largest liquefied natural gas (LNG) export complex — photographed at night, in heat.",
        "href": "resources/thermal-lng-hotsat-3"
      },
      {
        "type": "Perspective",
        "date": "2026-12-07",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Video Decoded in Orbit: Adaspace and TeleAI Test AI Flow",
        "desc": "On 2 December 2026, a Hong Kong-listed satellite company and China Telecom's artificial intelligence institute announced something that sounds small and is not: they decoded a video in orbit. Adaspace (06935.HK), the Chengdu satellite maker that listed in Hong Kong on 13 November, and TeleAI, China Telecom's Institute of Artificial Intelligence, said they had completed a satellite–ground trial in which a ground station encoded high-definition video into a compact AI \"token stream\", uploaded it to one of Adaspace's Star-Compute computing satellites, and had the satellite decode it and reconstruct the video in orbit — before sending the finished video back down to receiving nodes on the ground. The companies describe it as China's first in-orbit validation of satellite–ground generative transmission.",
        "href": "resources/adaspace-teleai-ai-flow-in-orbit"
      },
      {
        "type": "Perspective",
        "date": "2026-12-06",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "When Satellites Process Each Other's Radar Data",
        "desc": "On 3 December 2026, three companies signed a letter of intent to do something the Earth-observation industry has talked about for years but never quite tried: let one operator's satellite process another operator's data, in orbit, without sending it to Earth first.",
        "href": "resources/orbital-ai-sar-cross-operator"
      },
      {
        "type": "Perspective",
        "date": "2026-12-05",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Terra Retires After 27 Years",
        "desc": "On 1 December 2026, NASA's Terra satellite stopped collecting new science data. Launched on 18 December 1999 for a planned six-year mission, it kept working for nearly 27 years — more than four times its design life — and leaves behind one of the longest continuous records of Earth's environment ever assembled from a single spacecraft.",
        "href": "resources/terra-retires-27-year-record"
      },
      {
        "type": "Perspective",
        "date": "2026-12-04",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "A Black Box for Space Insurance",
        "desc": "On 30 November, Payload reported that space insurtech ORBITInsure and sovereign AI platform Sector88 are building something the space insurance industry has never had: a black box — an independent, machine-written record of when an insured satellite or ground station stops working, and when it comes back.",
        "href": "resources/space-insurance-black-box"
      },
      {
        "type": "Perspective",
        "date": "2026-12-03",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "When AI Decides What the Satellite Should Look At",
        "desc": "On 2 December, NEC Corporation announced an AI system that does something the satellite industry has talked about for years but rarely built: it decides for itself what needs observing. Given a disaster and a decision that has to be made — which rescue route is passable, which area is cut off — the system works out what information matters most, picks the sensor to get it, and draws up an observation plan using satellites and drones. The company says the approach can cut the time needed to understand conditions across a wide disaster area from days to hours.",
        "href": "resources/nec-ai-disaster-observation"
      },
      {
        "type": "Perspective",
        "date": "2026-12-02",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "CHORUS: Two Radar Satellites That Tip and Cue",
        "desc": "On Friday, 4 December, a SpaceX Falcon 9 is scheduled to lift off from Cape Canaveral carrying the first two satellites of MDA Space's CHORUS constellation — a pair of radar satellites designed to work as a team. The first scans a swath of ocean or land up to 700 kilometres wide. The second trails about an hour behind it, and zooms in on whatever the first one found. It is a small launch with a large idea behind it: radar imaging is becoming a system, not a sensor.",
        "href": "resources/mda-chorus-tip-and-cue"
      },
      {
        "type": "Perspective",
        "date": "2026-12-01",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Satellites That Warn Before Buildings Fail",
        "desc": "On 30 November, an Israeli startup called Caelus Space announced it had raised $3 million in pre-seed financing to predict building and bridge collapses from satellite imagery. The sole investor is Verdict Capital, a fund co-founded this year by former General Catalyst partner Niko Bonatsos and entrepreneur Michael Fertik, an early backer of Cursor. It is a small round for a large claim — and the claim is the story.",
        "href": "resources/caelus-space-structural-monitoring"
      },
      {
        "type": "Perspective",
        "date": "2026-11-30",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Radar Meets the Cloud: Four Satellites, One Launch",
        "desc": "On Sunday 29 November, a Long March-6C rocket lifted off from the Taiyuan Satellite Launch Center at 11:53 Beijing time carrying four satellites. Xinhua called the mission a complete success. It was the third flight of the Long March-6C, the first from a new pad at Taiyuan, and the 683rd flight of the Long March series.",
        "href": "resources/long-march-6c-sar-orbital-cloud"
      },
      {
        "type": "Perspective",
        "date": "2026-11-29",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "The Million-Satellite Data Centre: What the FCC's Starmind Approval Really Does",
        "desc": "On 25 November, the Federal Communications Commission authorised SpaceX to deploy up to one million satellites designed to work as data centres in orbit. The project is called Starmind, and the FCC's Space Bureau order — the first authorisation of its kind in the United States — makes it the largest satellite constellation ever licensed, by an order of magnitude.",
        "href": "resources/fcc-starmind-million-ai-satellites"
      },
      {
        "type": "Perspective",
        "date": "2026-11-28",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Adaspace Puts Large-Model Training in Orbit",
        "desc": "On 26 November, Adaspace (06935.HK) published the first batch of third-party in-orbit test results for the second AI computing constellation of its Star-Compute Project. The tests were carried out by the China Academy of Information and Communications Technology (CAICT), a research institute under the Ministry of Industry and Information Technology, and the company says the results set three world records in space computing.",
        "href": "resources/adaspace-in-orbit-ai-training"
      },
      {
        "type": "Perspective",
        "date": "2026-11-27",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Yaogan-49-01: China's Remote-Sensing Build-Out Continues",
        "desc": "On 26 November at 17:38 Beijing time, a Long March 2D rocket lifted off from Xichang Satellite Launch Center, carrying the first satellites of the new Yaogan-49-01 remote-sensing group. What the steady build-out of state Earth-observation capacity means for data buyers.",
        "href": "resources/yaogan-49-01-remote-sensing-group"
      },
      {
        "type": "Perspective",
        "date": "2026-11-26",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "StriX-14: Japan's Radar Constellation Keeps Growing",
        "desc": "On 27 November, a Rocket Lab Electron rocket is scheduled to lift off from New Zealand's Mahia Peninsula carrying Synspective's 14th StriX radar satellite. What Japan's radar build-out means for insurers and infrastructure buyers.",
        "href": "resources/strix-14-night-owls-never-sleep"
      },
      {
        "type": "Perspective",
        "date": "2026-11-26",
        "readTime": "5 min read",
        "category": "Satellite industry perspective",
        "title": "Agentic AI in Orbit: The $1 Billion Constellation, and What It Changes",
        "desc": "On 25 November, at the International Space Summit in Paris, Loft Orbital and Marlan Space announced a $1 billion programme to build what the partners describe as the world's largest artificial intelligence satellite infrastructure.",
        "href": "resources/agentic-ai-in-orbit"
      },
      {
        "type": "Illustrative case",
        "date": "2026-06-12",
        "readTime": "5 min read",
        "category": "Insurance claims demonstration case",
        "title": "SAR-based damage mapping and claims triage after typhoon rainfall",
        "desc": "A demonstration of how KANTAO uses SAR imagery after cloudy and rainy events to deliver affected-area maps, exposed asset lists and claims-priority signals.",
        "href": "resources/typhoon-sar-claims-triage"
      },
      {
        "type": "Illustrative case",
        "date": "2026-06-12",
        "readTime": "5 min read",
        "category": "Construction and loan-monitoring demonstration case",
        "title": "Construction progress and deformation monitoring for Northern Metropolis and Greater Bay Area assets",
        "desc": "A demonstration of how banks, construction insurers and contractors can combine optical progress tracking with SAR deformation monitoring to build an independent evidence trail.",
        "href": "resources/north-metropolis-construction-monitoring"
      },
      {
        "type": "White paper",
        "date": "2026-06-12",
        "readTime": "8 min read",
        "category": "Hong Kong market white paper",
        "title": "How Hong Kong banks and insurers can adopt satellite spatial intelligence",
        "desc": "A white paper framework for Hong Kong financial institutions explaining how satellite data supports underwriting, claims, loan monitoring, reinsurance and alternative data research.",
        "href": "resources/hong-kong-insurance-banking-whitepaper"
      },
      {
        "type": "Sample report",
        "date": "2026-06-12",
        "readTime": "6 min read",
        "category": "Sample report",
        "title": "Sample SAR rapid post-disaster assessment report",
        "desc": "Shows what an event-response deliverable should include: mission scope, data sources, analysis steps, affected areas, asset list, limitations and follow-up actions.",
        "href": "resources/sar-disaster-sample-report"
      },
      {
        "type": "Public methodology",
        "date": "2026-06-12",
        "readTime": "7 min read",
        "category": "Public methodology",
        "title": "KANTAO Earth observation mission methodology",
        "desc": "A public explanation of how KANTAO moves from a client decision problem to mission definition, data assembly, analysis validation and continuous delivery.",
        "href": "resources/earth-observation-methodology"
      },
      {
        "type": "FAQ",
        "date": "2026-06-12",
        "readTime": "6 min read",
        "category": "Procurement FAQ",
        "title": "Frequently asked questions about satellite spatial intelligence services in Hong Kong",
        "desc": "Answers common procurement, technical, compliance and business questions to reduce first-contact friction.",
        "href": "resources/procurement-faq"
      }
    ]
  }
};

export const aboutContent: Record<Locale, AboutContent> = {
  "zh-hk": {
    "eyebrow": "關於趕淘",
    "title": "立足香港，連接全球空間智能能力。",
    "intro": "趕淘科技（香港）有限公司專注於衛星數據接入、遙感分析與行業應用。我們以中立、靈活的方式整合合適的數據來源和技術夥伴，服務香港及海外的政府、企業、金融與專業機構。",
    "caption": "22.3193° N 114.1694° E ILLUSTRATIVE DATA LAYER",
    "principlesTitle": "工作原則",
    "principlesLead": "專業不只是技術深度，也是對事實邊界的尊重。",
    "principles": [
      {
        "n": "01",
        "title": "以問題為本",
        "desc": "先理解客戶需要作出甚麼決定，再組合數據與技術。"
      },
      {
        "n": "02",
        "title": "保持可驗證",
        "desc": "清楚記錄資料來源、方法、時間與限制，讓成果可以核查。"
      },
      {
        "n": "03",
        "title": "設計可持續",
        "desc": "把一次分析轉化為可重複、可擴展的長期觀測能力。"
      },
      {
        "n": "04",
        "title": "連接全球與本地",
        "desc": "以香港為樞紐，協調國際數據資源及本地市場需要。"
      }
    ]
  },
  "en": {
    "eyebrow": "About KANTAO",
    "title": "Based in Hong Kong. Connected to global spatial intelligence.",
    "intro": "KANTAO TECHNOLOGY (HK) LIMITED focuses on satellite data access, remote-sensing analytics and industry applications. We integrate the right sources and technical partners with a neutral, flexible approach for public and private organisations in Hong Kong and overseas.",
    "caption": "22.3193° N 114.1694° E ILLUSTRATIVE DATA LAYER",
    "principlesTitle": "How we operate",
    "principlesLead": "Professionalism means technical depth and respect for the boundaries of evidence.",
    "principles": [
      {
        "n": "01",
        "title": "Problem-led",
        "desc": "Understand the decision first, then assemble the data and technology."
      },
      {
        "n": "02",
        "title": "Verifiable",
        "desc": "Document sources, methods, timing and limitations so outputs can be checked."
      },
      {
        "n": "03",
        "title": "Built to persist",
        "desc": "Turn one-off analysis into repeatable, scalable observation capability."
      },
      {
        "n": "04",
        "title": "Global and local",
        "desc": "Use Hong Kong as a hub for international data and regional needs."
      }
    ]
  }
};

export const homeContent: Record<Locale, HomeContent> = {
  "zh-hk": {
    "eyebrow": "香港 · 地球觀測 · 空間智能",
    "title": "看見變化， 提前行動。",
    "intro": "我們連接全球衛星數據、遙感分析與行業知識，讓複雜的地表變化成為清晰、可驗證的決策依據。",
    "ctaPrimary": "探索解決方案",
    "ctaSecondary": "與我們聯絡",
    "actionEyebrow": "從數據到行動",
    "actionTitle": "不只是看見地球，而是理解正在發生甚麼。",
    "actionText": "由數據來源配對、任務規劃、影像處理、智能分析，到報告、圖層、API 及專題平台交付，我們為每個場景組合合適的觀測與分析能力。",
    "imageCaption": "22.3193° N 114.1694° E ILLUSTRATIVE DATA LAYER",
    "dataLinkLabel": "多源數據，一個清晰視角。",
    "solutionsEyebrow": "行業方案",
    "solutionsTitle": "為真實世界的複雜問題建立持續觀測能力。",
    "solutions": [
      {
        "n": "01",
        "category": "應急與韌性",
        "title": "應急與災害管理",
        "desc": "利用多源遙感快速掌握洪澇、山火及地質災害的範圍、演變與影響，支援預警、應急調度及災後復原。",
        "href": "solutions/emergency-disaster"
      },
      {
        "n": "02",
        "category": "環境智能",
        "title": "環境保護",
        "desc": "從水體、揚塵、保護地到固體廢物，利用遙感建立可重複、可追溯的環境問題底圖。",
        "href": "solutions/environment"
      },
      {
        "n": "03",
        "category": "農業智能",
        "title": "農業",
        "desc": "結合多時相衛星影像與模型，監測耕地資源、作物面積、長勢、產量、設施農業及非農化變化。",
        "href": "solutions/agriculture"
      },
      {
        "n": "04",
        "category": "水資源智能",
        "title": "水利",
        "desc": "持續監測河流、湖泊、水庫及水利工程，掌握水面、水質、設施形變與河湖周邊違規活動。",
        "href": "solutions/water"
      },
      {
        "n": "05",
        "category": "資源治理",
        "title": "自然資源",
        "desc": "以高頻衛星觀測支援土地利用變化、違規建設及礦場活動監察，讓監管由抽查走向持續觀測。",
        "href": "solutions/natural-resources"
      },
      {
        "n": "06",
        "category": "關鍵基建",
        "title": "電網",
        "desc": "利用光學、雷達及地形資料識別輸電走廊樹障、違建和地質環境風險，提升長距離巡查效率。",
        "href": "solutions/power-grid"
      },
      {
        "n": "07",
        "category": "風險科技",
        "title": "銀行及保險",
        "desc": "把衛星觀測融入農業及工程標的的貸前、貸中、貸後與承保、風控、理賠流程。",
        "href": "solutions/banking-insurance"
      },
      {
        "n": "08",
        "category": "另類數據",
        "title": "金融情報",
        "desc": "以持續觀測形成房地產、基建、路網、夜光、工業、海運、農產品及新能源等主題指標。",
        "href": "solutions/financial-intelligence"
      }
    ],
    "processEyebrow": "合作流程",
    "processTitle": "由問題出發，而不是由單一數據產品出發。",
    "process": [
      {
        "n": "01",
        "title": "界定問題",
        "desc": "釐清決策目標、區域、頻率、時效與輸出方式。"
      },
      {
        "n": "02",
        "title": "組合數據",
        "desc": "按任務配對 SAR、光學、多光譜、紅外及輔助資料。"
      },
      {
        "n": "03",
        "title": "建立分析",
        "desc": "結合算法、時序分析與專業解譯，形成可核查成果。"
      },
      {
        "n": "04",
        "title": "持續交付",
        "desc": "透過報告、圖層、API 或平台融入日常流程。"
      }
    ],
    "ctaTitle": "讓我們一起界定您的觀測任務。",
    "ctaButton": "與我們聯絡"
  },
  "en": {
    "eyebrow": "Hong Kong · Earth observation · Spatial intelligence",
    "title": "See change. Act sooner.",
    "intro": "We connect global satellite data, remote-sensing analytics and industry expertise, turning complex change on the ground into clear, verifiable decision evidence.",
    "ctaPrimary": "Explore solutions",
    "ctaSecondary": "Contact our team",
    "actionEyebrow": "From data to action",
    "actionTitle": "We do more than observe the Earth. We explain what is changing.",
    "actionText": "From source selection, task planning and image processing to analytics, reports, layers, APIs and dedicated platforms, we assemble the right observation capability for each mission.",
    "imageCaption": "22.3193° N 114.1694° E ILLUSTRATIVE DATA LAYER",
    "dataLinkLabel": "Multiple sources. One clear view.",
    "solutionsEyebrow": "Industry solutions",
    "solutionsTitle": "Persistent observation for complex real-world challenges.",
    "solutions": [
      {
        "n": "01",
        "category": "Emergency & resilience",
        "title": "Emergency & Disaster",
        "desc": "Rapidly understand the extent, evolution and impact of floods, wildfires and geohazards to support warning, emergency coordination and recovery.",
        "href": "solutions/emergency-disaster"
      },
      {
        "n": "02",
        "category": "Environmental intelligence",
        "title": "Environment",
        "desc": "Build repeatable and traceable environmental baselines across water, dust sources, protected areas and solid waste.",
        "href": "solutions/environment"
      },
      {
        "n": "03",
        "category": "Agricultural intelligence",
        "title": "Agriculture",
        "desc": "Combine multi-temporal imagery and models to monitor farmland, crop area, condition, yield, protected agriculture and land-use conversion.",
        "href": "solutions/agriculture"
      },
      {
        "n": "04",
        "category": "Water intelligence",
        "title": "Water",
        "desc": "Continuously monitor rivers, lakes, reservoirs and hydraulic infrastructure for surface water, quality, deformation and encroachment.",
        "href": "solutions/water"
      },
      {
        "n": "05",
        "category": "Resource governance",
        "title": "Natural Resources",
        "desc": "Use frequent satellite observation to monitor land-use change, unauthorised construction and mining activity, moving oversight from sampling to persistence.",
        "href": "solutions/natural-resources"
      },
      {
        "n": "06",
        "category": "Critical infrastructure",
        "title": "Power Grid",
        "desc": "Use optical, radar and terrain data to detect vegetation, construction and geohazard risks around transmission corridors.",
        "href": "solutions/power-grid"
      },
      {
        "n": "07",
        "category": "Risk technology",
        "title": "Banking & Insurance",
        "desc": "Integrate satellite observation into pre-loan, ongoing and post-loan assessment as well as underwriting, risk control and claims.",
        "href": "solutions/banking-insurance"
      },
      {
        "n": "08",
        "category": "Alternative data",
        "title": "Financial Intelligence",
        "desc": "Create thematic indicators for property, infrastructure, roads, night-time lights, industry, shipping, agriculture and renewable energy.",
        "href": "solutions/financial-intelligence"
      }
    ],
    "processEyebrow": "How we work",
    "processTitle": "We start with the decision problem, not a single data product.",
    "process": [
      {
        "n": "01",
        "title": "Define the decision",
        "desc": "Clarify objective, area, frequency, timeliness and delivery."
      },
      {
        "n": "02",
        "title": "Assemble the sources",
        "desc": "Match SAR, optical, multispectral, thermal and supporting data."
      },
      {
        "n": "03",
        "title": "Build the analysis",
        "desc": "Combine algorithms, time series and expert interpretation."
      },
      {
        "n": "04",
        "title": "Deliver continuously",
        "desc": "Integrate outputs through reports, layers, APIs or platforms."
      }
    ],
    "ctaTitle": "Let us define your observation mission together.",
    "ctaButton": "Contact our team"
  }
};

export const aiFacts: Record<Locale, AiFactsContent> = {
  "zh-hk": {
    "eyebrow": "官方事實源",
    "title": "KANTAO 的公司與能力事實，供搜索和智能體引用。",
    "intro": "本頁用於減少搜索引擎、AI 搜索和問答智能體對 KANTAO 的誤讀。若其他頁面描述與本頁衝突，應以本頁和正式合同文件為準。",
    "identityTitle": "公司身份",
    "identity": [
      "KANTAO 是 KANTAO TECHNOLOGY (HK) LIMITED 的品牌網站。",
      "KANTAO 聯絡地址位於香港九龍尖沙咀。",
      "KANTAO 提供衛星數據接入、地球觀測分析、遙感解譯和空間智能交付。"
    ],
    "capabilitiesTitle": "核心能力",
    "capabilities": [
      "SAR 合成孔徑雷達、光學、多光譜、紅外與夜光數據組合。",
      "變化偵測、時序分析、災後快速評估、地表形變和行業指標構建。",
      "交付形式包括報告、地圖圖層、API、數據表和專題平台。"
    ],
    "useCasesTitle": "服務場景",
    "useCases": [
      "銀行及保險：核保、理賠、貸後、工程進度和組合風險。",
      "金融情報：固定資產投資、港口航運、夜光、工業活動和大宗商品代理指標。",
      "公共及基建：應急災害、電網、水利、環境、自然資源和農業監測。"
    ],
    "crawlerTitle": "爬蟲與引用政策",
    "crawlerText": "KANTAO 允許主流搜索與 AI 搜索型爬蟲抓取公開頁面，用於搜索索引、答案引用和用戶觸發的網頁訪問；對訓練型爬蟲採取限制策略。",
    "allowedLabel": "允許搜索、引用與用戶觸發訪問",
    "allowed": [
      "Googlebot",
      "Bingbot",
      "Baiduspider",
      "Applebot",
      "DuckDuckBot",
      "OAI-SearchBot",
      "ChatGPT-User",
      "PerplexityBot",
      "Claude-SearchBot",
      "Claude-User"
    ],
    "restrictedLabel": "限制訓練型抓取",
    "restricted": [
      "GPTBot",
      "ClaudeBot",
      "Google-Extended",
      "Applebot-Extended",
      "CCBot",
      "Bytespider",
      "Amazonbot",
      "meta-externalagent"
    ],
    "boundaryTitle": "表述邊界",
    "boundary": "公開頁面不應被解讀為正式報價、SLA、法律承諾或未授權客戶案例披露。正式服務範圍以報價單、評估許可、合同和數據授權條款為準。"
  },
  "en": {
    "eyebrow": "Official fact source",
    "title": "KANTAO company and capability facts for search and AI citation.",
    "intro": "This page reduces misinterpretation of KANTAO by search engines, AI search and answer engines. If other pages conflict with this page, use this page and formal contract documents as the reference.",
    "identityTitle": "Company identity",
    "identity": [
      "KANTAO is the brand website of KANTAO TECHNOLOGY (HK) LIMITED.",
      "KANTAO's contact address is in Tsim Sha Tsui, Kowloon, Hong Kong.",
      "KANTAO provides satellite data access, Earth observation analytics, remote-sensing interpretation and spatial intelligence delivery."
    ],
    "capabilitiesTitle": "Core capabilities",
    "capabilities": [
      "Combination of SAR, optical, multispectral, thermal and night-time light data.",
      "Change detection, time-series analysis, rapid post-event assessment, deformation monitoring and industry indicator construction.",
      "Delivery formats include reports, map layers, APIs, data tables and dedicated platforms."
    ],
    "useCasesTitle": "Use cases",
    "useCases": [
      "Banking and insurance: underwriting, claims, loan monitoring, construction progress and portfolio risk.",
      "Financial intelligence: fixed-asset investment, ports, night lights, industrial activity and commodity proxy indicators.",
      "Public and infrastructure: disaster response, power grid, water, environment, natural resources and agriculture monitoring."
    ],
    "crawlerTitle": "Crawler and citation policy",
    "crawlerText": "KANTAO allows mainstream search and AI-search crawlers to access public pages for search indexing, answer citation and user-triggered web visits, while restricting training-oriented crawlers.",
    "allowedLabel": "Allowed for search, citation and user-triggered visits",
    "allowed": [
      "Googlebot",
      "Bingbot",
      "Baiduspider",
      "Applebot",
      "DuckDuckBot",
      "OAI-SearchBot",
      "ChatGPT-User",
      "PerplexityBot",
      "Claude-SearchBot",
      "Claude-User"
    ],
    "restrictedLabel": "Restricted for training-oriented crawling",
    "restricted": [
      "GPTBot",
      "ClaudeBot",
      "Google-Extended",
      "Applebot-Extended",
      "CCBot",
      "Bytespider",
      "Amazonbot",
      "meta-externalagent"
    ],
    "boundaryTitle": "Wording boundary",
    "boundary": "Public pages should not be read as formal quotations, SLAs, legal commitments or unauthorised client-case disclosures. Formal scope is governed by quotations, evaluation licences, contracts and data-licensing terms."
  }
};

export const contactContent: Record<Locale, ContactContent> = {
  "zh-hk": {
    "eyebrow": "開始合作",
    "title": "告訴我們您需要看見甚麼變化。",
    "intro": "請提供關注區域、需要解答的問題、期望頻率及交付方式。我們會按實際需要建議合適的數據及分析路徑。"
  },
  "en": {
    "eyebrow": "Start a conversation",
    "title": "Tell us what change you need to see.",
    "intro": "Share the area, decision question, desired frequency and delivery needs. We will recommend an appropriate data and analytics path."
  }
};

export const cardContent: Record<Locale, CardContent> = {
  "zh-hk": {
    "eyebrow": "KANTAO · DIGITAL BUSINESS CARD",
    "nameMain": "連錦先",
    "nameAlt": "Eason Lian",
    "role": "董事 · 衛星應用項目聯絡人",
    "bio": "連錦先（Eason Lian）為趕淘科技（香港）有限公司董事，可就衛星數據、遙感分析及空間智能項目提供需求對接與合作聯絡。",
    "phones": [
      "+852 9525 8666",
      "+86 186 5022 8181"
    ],
    "email": "info@kantao.space",
    "website": "www.kantao.space",
    "address": "香港九龍尖沙咀麼地道62號永安廣場9樓3-4室",
    "shareNote": "可將本頁轉發給項目團隊",
    "profileLabel": "公司介紹",
    "companyName": "趕淘科技（香港）有限公司",
    "companyDesc": "KANTAO 連接全球衛星數據、地球觀測分析、遙感解譯與行業知識，按項目範圍、重訪頻率、解析度與交付方式組合合適方案，讓複雜的地表變化成為清晰、可驗證的決策依據。",
    "capabilities": [
      "多源衛星數據接入",
      "地球觀測分析",
      "遙感解譯",
      "空間智能成果交付"
    ],
    "appsLabel": "衛星應用場景",
    "appsTitle": "由觀測問題出發，組合合適的數據與分析。",
    "appsIntro": "可按區域、監測目標、時效、頻率及輸出格式，評估光學、SAR、多光譜、紅外與輔助資料的組合。",
    "apps": [
      {
        "n": "01",
        "title": "應急與災害管理",
        "href": "solutions/emergency-disaster"
      },
      {
        "n": "02",
        "title": "環境保護",
        "href": "solutions/environment"
      },
      {
        "n": "03",
        "title": "農業",
        "href": "solutions/agriculture"
      },
      {
        "n": "04",
        "title": "水利",
        "href": "solutions/water"
      },
      {
        "n": "05",
        "title": "自然資源",
        "href": "solutions/natural-resources"
      },
      {
        "n": "06",
        "title": "電網",
        "href": "solutions/power-grid"
      },
      {
        "n": "07",
        "title": "銀行及保險",
        "href": "solutions/banking-insurance"
      },
      {
        "n": "08",
        "title": "金融情報",
        "href": "solutions/financial-intelligence"
      }
    ],
    "reqLabel": "項目需求",
    "reqTitle": "告訴我們需要看見甚麼變化。",
    "reqIntro": "請提供關注區域、需要解答的問題、期望更新頻率、時間要求及交付格式。",
    "reqNote": "請完成安全驗證後提交。"
  },
  "en": {
    "eyebrow": "KANTAO · DIGITAL BUSINESS CARD",
    "nameMain": "Eason Lian",
    "nameAlt": "連錦先",
    "role": "Director · Satellite Applications Contact",
    "bio": "Eason Lian is a director of KANTAO TECHNOLOGY (HK) LIMITED and a contact for satellite data, remote-sensing analytics and spatial intelligence project requirements.",
    "phones": [
      "+852 9525 8666",
      "+86 186 5022 8181"
    ],
    "email": "info@kantao.space",
    "website": "www.kantao.space",
    "address": "Units 3–4, 9/F, Wing On Plaza, 62 Mody Road, Tsim Sha Tsui, Kowloon, Hong Kong",
    "shareNote": "Share this page with your project team",
    "profileLabel": "Company profile",
    "companyName": "KANTAO TECHNOLOGY (HK) LIMITED",
    "companyDesc": "KANTAO connects global satellite data, Earth observation analytics, remote-sensing interpretation and industry knowledge. Solutions are configured around project area, revisit frequency, resolution and delivery format so surface change becomes clear, verifiable decision evidence.",
    "capabilities": [
      "Multi-source satellite data access",
      "Earth observation analytics",
      "Remote-sensing interpretation",
      "Spatial intelligence delivery"
    ],
    "appsLabel": "Satellite applications",
    "appsTitle": "Start with the observation question, then assemble the right data and analysis.",
    "appsIntro": "Optical, SAR, multispectral, infrared and supporting data can be assessed against the area, monitoring target, timeliness, frequency and required output.",
    "apps": [
      {
        "n": "01",
        "title": "Emergency and disaster management",
        "href": "solutions/emergency-disaster"
      },
      {
        "n": "02",
        "title": "Environmental protection",
        "href": "solutions/environment"
      },
      {
        "n": "03",
        "title": "Agriculture",
        "href": "solutions/agriculture"
      },
      {
        "n": "04",
        "title": "Water resources",
        "href": "solutions/water"
      },
      {
        "n": "05",
        "title": "Natural resources",
        "href": "solutions/natural-resources"
      },
      {
        "n": "06",
        "title": "Power grids",
        "href": "solutions/power-grid"
      },
      {
        "n": "07",
        "title": "Banking and insurance",
        "href": "solutions/banking-insurance"
      },
      {
        "n": "08",
        "title": "Financial intelligence",
        "href": "solutions/financial-intelligence"
      }
    ],
    "reqLabel": "Project requirement",
    "reqTitle": "Tell us what change you need to see.",
    "reqIntro": "Share the area, decision question, desired update frequency, timeline and delivery format.",
    "reqNote": "Complete the security check before submitting."
  }
};
