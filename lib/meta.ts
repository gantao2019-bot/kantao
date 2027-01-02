import type { Metadata } from "next";
import type { Locale } from "./content";

/** Public site origin (same value as BASE_URL in app/sitemap.ts). */
export const SITE_URL = "https://www.kantao.space";

/** Resolve the active locale from a route param (unknown values fall back to zh-hk). */
export function toLocale(locale: string): Locale {
  return locale === "en" ? "en" : "zh-hk";
}

/** Per-page metadata for a route key (see pageMeta). */
export function metaFor(route: string, locale: string): Metadata {
  const loc = toLocale(locale);
  const m = pageMeta[route][loc];
  const url = route ? `${SITE_URL}/${loc}/${route}` : `${SITE_URL}/${loc}`;
  const zhUrl = route ? `${SITE_URL}/zh-hk/${route}` : `${SITE_URL}/zh-hk`;
  const enUrl = route ? `${SITE_URL}/en/${route}` : `${SITE_URL}/en`;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: url,
      languages: { "zh-HK": zhUrl, en: enUrl },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      siteName: "KANTAO",
      locale: loc === "zh-hk" ? "zh_HK" : "en_US",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: ["/og.jpg"],
    },
  };
}

// Page titles and meta descriptions transcribed from the live site fetch.
// No /satellite-ai entry exists by design.

export const pageMeta: Record<string, Record<Locale, { title: string; description: string }>> = {
  "": {
    "zh-hk": {
      "title": "由地球數據到決策 | KANTAO",
      "description": "趕淘科技為香港及海外客戶提供衛星數據接入、地球觀測分析及行業解決方案。"
    },
    "en": {
      "title": "From Earth data to decisions | KANTAO",
      "description": "KANTAO provides satellite data access, Earth observation analytics and industry solutions for Hong Kong and international clients."
    }
  },
  "satellite-data": {
    "zh-hk": {
      "title": "衛星數據 | KANTAO",
      "description": "按任務需要整合 SAR、光學、多光譜及紅外數據，配合時序分析、變化偵測與專業解譯，將原始影像轉化為可採取行動的空間資訊。"
    },
    "en": {
      "title": "Satellite Data | KANTAO",
      "description": "We integrate SAR, optical, multispectral and infrared data around each mission, combining time-series analysis, change detection and expert interpretation to turn imagery into actionable spatial intelligence."
    }
  },
  "solutions": {
    "zh-hk": {
      "title": "解決方案 | KANTAO",
      "description": "由衛星數據到八大行業應用的完整空間智能能力。"
    },
    "en": {
      "title": "Solutions | KANTAO",
      "description": "Spatial intelligence across satellite data and eight industry domains."
    }
  },
  "solutions/agriculture": {
    "zh-hk": {
      "title": "農業 | KANTAO",
      "description": "結合多時相衛星影像與模型，監測耕地資源、作物面積、長勢、產量、設施農業及非農化變化。"
    },
    "en": {
      "title": "Agriculture | KANTAO",
      "description": "Combine multi-temporal imagery and models to monitor farmland, crop area, condition, yield, protected agriculture and land-use conversion."
    }
  },
  "solutions/banking-insurance": {
    "zh-hk": {
      "title": "銀行及保險 | KANTAO",
      "description": "把衛星觀測融入農業及工程標的的貸前、貸中、貸後與承保、風控、理賠流程。"
    },
    "en": {
      "title": "Banking & Insurance | KANTAO",
      "description": "Integrate satellite observation into pre-loan, ongoing and post-loan assessment as well as underwriting, risk control and claims."
    }
  },
  "solutions/emergency-disaster": {
    "zh-hk": {
      "title": "應急與災害管理 | KANTAO",
      "description": "利用多源遙感快速掌握洪澇、山火及地質災害的範圍、演變與影響，支援預警、應急調度及災後復原。"
    },
    "en": {
      "title": "Emergency & Disaster | KANTAO",
      "description": "Rapidly understand the extent, evolution and impact of floods, wildfires and geohazards to support warning, emergency coordination and recovery."
    }
  },
  "solutions/environment": {
    "zh-hk": {
      "title": "環境保護 | KANTAO",
      "description": "從水體、揚塵、保護地到固體廢物，利用遙感建立可重複、可追溯的環境問題底圖。"
    },
    "en": {
      "title": "Environment | KANTAO",
      "description": "Build repeatable and traceable environmental baselines across water, dust sources, protected areas and solid waste."
    }
  },
  "solutions/financial-intelligence": {
    "zh-hk": {
      "title": "金融情報 | KANTAO",
      "description": "以持續觀測形成房地產、基建、路網、夜光、工業、海運、農產品及新能源等主題指標。"
    },
    "en": {
      "title": "Financial Intelligence | KANTAO",
      "description": "Create thematic indicators for property, infrastructure, roads, night-time lights, industry, shipping, agriculture and renewable energy."
    }
  },
  "solutions/natural-resources": {
    "zh-hk": {
      "title": "自然資源 | KANTAO",
      "description": "以高頻衛星觀測支援土地利用變化、違規建設及礦場活動監察，讓監管由抽查走向持續觀測。"
    },
    "en": {
      "title": "Natural Resources | KANTAO",
      "description": "Use frequent satellite observation to monitor land-use change, unauthorised construction and mining activity, moving oversight from sampling to persistence."
    }
  },
  "solutions/power-grid": {
    "zh-hk": {
      "title": "電網 | KANTAO",
      "description": "利用光學、雷達及地形資料識別輸電走廊樹障、違建和地質環境風險，提升長距離巡查效率。"
    },
    "en": {
      "title": "Power Grid | KANTAO",
      "description": "Use optical, radar and terrain data to detect vegetation, construction and geohazard risks around transmission corridors."
    }
  },
  "solutions/water": {
    "zh-hk": {
      "title": "水利 | KANTAO",
      "description": "持續監測河流、湖泊、水庫及水利工程，掌握水面、水質、設施形變與河湖周邊違規活動。"
    },
    "en": {
      "title": "Water | KANTAO",
      "description": "Continuously monitor rivers, lakes, reservoirs and hydraulic infrastructure for surface water, quality, deformation and encroachment."
    }
  },
  "about": {
    "zh-hk": {
      "title": "關於趕淘 | KANTAO",
      "description": "趕淘科技（香港）有限公司連接全球地球觀測能力與亞洲及海外市場。"
    },
    "en": {
      "title": "About KANTAO | KANTAO",
      "description": "KANTAO TECHNOLOGY (HK) LIMITED connects global Earth observation capability with Asian and international markets."
    }
  },
  "resources": {
    "zh-hk": {
      "title": "資源中心 | KANTAO",
      "description": "透過 KANTAO 示範案例、白皮書、FAQ、樣本報告與方法論，評估衛星數據適配與交付邊界。"
    },
    "en": {
      "title": "Resources | KANTAO",
      "description": "Assess satellite data fit and delivery boundaries through KANTAO illustrative cases, white papers, FAQs, sample reports and methodology."
    }
  },
  "resources/earth-observation-methodology": {
    "zh-hk": {
      "title": "KANTAO 地球觀測任務方法論 | KANTAO",
      "description": "公開說明 KANTAO 如何從客戶問題出發，完成任務界定、數據組合、分析驗證和持續交付。"
    },
    "en": {
      "title": "KANTAO Earth observation mission methodology | KANTAO",
      "description": "A public explanation of how KANTAO moves from a client decision problem to mission definition, data assembly, analysis validation and continuous delivery."
    }
  },
  "resources/hong-kong-insurance-banking-whitepaper": {
    "zh-hk": {
      "title": "香港銀行及保險如何採用衛星空間智能 | KANTAO",
      "description": "面向香港金融機構的白皮書框架，說明衛星數據如何服務核保、理賠、貸後、再保和另類數據研究。"
    },
    "en": {
      "title": "How Hong Kong banks and insurers can adopt satellite spatial intelligence | KANTAO",
      "description": "A white paper framework for Hong Kong financial institutions explaining how satellite data supports underwriting, claims, loan monitoring, reinsurance and alternative data research."
    }
  },
  "resources/north-metropolis-construction-monitoring": {
    "zh-hk": {
      "title": "北部都會區與大灣區工程進度及形變監測 | KANTAO",
      "description": "示範銀行、工程險和承建商如何用光學進度追蹤與 SAR 形變監測，建立獨立的工程證據鏈。"
    },
    "en": {
      "title": "Construction progress and deformation monitoring for Northern Metropolis and Greater Bay Area assets | KANTAO",
      "description": "A demonstration of how banks, construction insurers and contractors can combine optical progress tracking with SAR deformation monitoring to build an independent evidence trail."
    }
  },
  "resources/procurement-faq": {
    "zh-hk": {
      "title": "香港衛星空間智能服務常見問題 | KANTAO",
      "description": "回答採購、技術、合規和業務團隊最常問的問題，降低首次接觸成本。"
    },
    "en": {
      "title": "Frequently asked questions about satellite spatial intelligence services in Hong Kong | KANTAO",
      "description": "Answers common procurement, technical, compliance and business questions to reduce first-contact friction."
    }
  },
  "resources/sar-disaster-sample-report": {
    "zh-hk": {
      "title": "SAR 災後快速評估樣本報告 | KANTAO",
      "description": "展示一次事件型交付應包含的內容：任務範圍、數據來源、分析步驟、受影響區域、標的清單、限制條件和後續行動。"
    },
    "en": {
      "title": "Sample SAR rapid post-disaster assessment report | KANTAO",
      "description": "Shows what an event-response deliverable should include: mission scope, data sources, analysis steps, affected areas, asset list, limitations and follow-up actions."
    }
  },
  "resources/typhoon-sar-claims-triage": {
    "zh-hk": {
      "title": "颱風暴雨後 SAR 快速定損與理賠分流 | KANTAO",
      "description": "示範 KANTAO 如何在多雲多雨的災後窗口，利用 SAR 影像輸出受災範圍、疑似受影響標的清單和理賠優先級。"
    },
    "en": {
      "title": "SAR-based damage mapping and claims triage after typhoon rainfall | KANTAO",
      "description": "A demonstration of how KANTAO uses SAR imagery after cloudy and rainy events to deliver affected-area maps, exposed asset lists and claims-priority signals."
    }
  },
  "resources/agentic-ai-in-orbit": {
    "zh-hk": {
      "title": "人工智能上軌道：10億美元AI衛星星座 | KANTAO",
      "description": "Marlan Space 與 Loft Orbital 在巴黎宣布 10 億美元、50 顆衛星的 AI 星座：智能搬上軌道之後，衛星數據買家該關注什麼，又有什麼不會變。"
    },
    "en": {
      "title": "Agentic AI in Orbit: The $1B Satellite Fleet | KANTAO",
      "description": "Marlan Space and Loft Orbital unveiled a $1B, 50-satellite AI constellation in Paris. What onboard intelligence changes for data buyers — and what it does not."
    }
  },
  "resources/strix-14-night-owls-never-sleep": {
    "zh-hk": {
      "title": "夜貓子不眠：StriX-14 雷達衛星升空 | KANTAO",
      "description": "Synspective 第 14 顆 StriX 雷達衛星 11 月 27 日搭乘 Rocket Lab Electron 升空。日本全天候雷達星座擴張，對保險與基建買家意味著什麼。"
    },
    "en": {
      "title": "StriX-14: Japan's Radar Constellation Grows | KANTAO",
      "description": "Synspective's 14th StriX radar satellite launches 27 Nov on Rocket Lab's Electron. What Japan's radar build-out means for insurers and infrastructure buyers."
    }
  },
  "resources/yaogan-49-01-remote-sensing-group": {
    "zh-hk": {
      "title": "遙感四十九號升空：中國遙感網再擴容 | KANTAO",
      "description": "遙感四十九號01組衛星11月26日自西昌升空。中國國家遙感能力穩步擴容，對衛星數據買家意味著什麼。"
    },
    "en": {
      "title": "Yaogan-49-01: China's Remote-Sensing Build-Out | KANTAO",
      "description": "China's Yaogan-49-01 remote-sensing group launched 26 Nov from Xichang. What the steady build-out of state Earth-observation capacity means for data buyers."
    }
  },
  "resources/adaspace-in-orbit-ai-training": {
    "zh-hk": {
      "title": "Adaspace 太空算力：在軌訓練大模型 | KANTAO",
      "description": "國星宇航（06935.HK）公布信通院第三方在軌測試：天秤星完成通義千問 Qwen3-32B 全參數訓練。太空算力對遙感數據買家意味著什麼。"
    },
    "en": {
      "title": "Adaspace: AI Training Moves Into Orbit | KANTAO",
      "description": "Adaspace (06935.HK) says CAICT tests confirm its Libra satellite trained Alibaba's Qwen3-32B in orbit. What that means for Earth-observation data buyers."
    }
  },
  "resources/long-march-6c-sar-orbital-cloud": {
    "zh-hk": {
      "title": "雷達上天，雲端跟上：一箭四星的啟示 | KANTAO",
      "description": "2026年11月29日，長征六號丙一箭四星：兩顆銀河航天X波段雷達衛星與兩顆天基雲驗證衛星同批升空。雷達成像與軌道算力，正在同一條軌道上匯合。"
    },
    "en": {
      "title": "Radar Meets the Cloud: Four Satellites, One Launch | KANTAO",
      "description": "A Long March-6C carried two GalaxySpace radar satellites and two orbital cloud test satellites on 29 November. What the pairing says about Earth observation."
    }
  },
  "resources/caelus-space-structural-monitoring": {
    "zh-hk": {
      "title": "衛星預警樓宇坍塌：保險業的新工具？ | KANTAO",
      "description": "以色列初創 Caelus Space 獲 300 萬美元融資，聲稱以衛星影像預測建築結構風險。對保險公司與基建業主而言，這項技術能信多少？"
    },
    "en": {
      "title": "Satellites That Warn Before Buildings Fail | KANTAO",
      "description": "Caelus Space raised $3M to predict structural failure from orbit, claiming 2mm accuracy. What insurers should make of it — and what it cannot yet prove."
    }
  },
  "resources/nec-ai-disaster-observation": {
    "zh-hk": {
      "title": "當AI決定衛星該看哪裡 | KANTAO",
      "description": "NEC 12月2日發布災害應對AI：由AI決定該用哪顆衛星、哪架無人機觀測災區。對亞洲保險與基建業者的意義。"
    },
    "en": {
      "title": "When AI Decides What the Satellite Should Look At | KANTAO",
      "description": "NEC's new AI picks which satellite or drone observes a disaster zone — and why. What it means for insurers and infrastructure owners in Asia."
    }
  },
  "resources/space-insurance-black-box": {
    "zh-hk": {
      "title": "太空保險黑盒子：衛星停擺的獨立紀錄 | KANTAO",
      "description": "ORBITInsure 與 Sector88 正在打造太空保險的「黑盒子」：一份獨立紀錄，記下衛星何時停擺。對參數式賠付與定價意味著什麼。"
    },
    "en": {
      "title": "A Black Box for Space Insurance | KANTAO",
      "description": "ORBITInsure and Sector88 are building an independent record of satellite outages. What it means for parametric cover and space insurance pricing."
    }
  },
  "resources/terra-retires-27-year-record": {
    "zh-hk": {
      "title": "Terra 退役：27 年地球觀測紀錄的終章 | KANTAO",
      "description": "NASA Terra 衛星於 12 月 1 日結束 27 年科學觀測。MODIS 時代落幕，對氣候紀錄、保險與資產監測用戶意味著什麼。"
    },
    "en": {
      "title": "Terra Retires After 27 Years | KANTAO",
      "description": "NASA's Terra satellite stopped collecting science data on 1 December after 27 years. What the end of the MODIS era means for climate records and EO users."
    }
  },
  "resources/adaspace-teleai-ai-flow-in-orbit": {
    "zh-hk": {
      "title": "影片在軌解碼：星算衛星完成生成式傳輸首驗 | KANTAO",
      "description": "香港上市衛星公司與中國電信在軌解碼高清影片：一次真實試驗證明了甚麼，又未證明甚麼。"
    },
    "en": {
      "title": "Video Decoded in Orbit: Adaspace Tests AI Flow | KANTAO",
      "description": "A Hong Kong-listed satellite maker and China Telecom decoded HD video in orbit from an AI token stream. What the test proves — and what it doesn't."
    }
  },
  "resources/thermal-lng-hotsat-3": {
    "zh-hk": {
      "title": "HotSat-3：熱紅外影像讀懂 LNG 產線動態 | KANTAO",
      "description": "SatVu 第三顆熱紅外衛星首批影像公布，拍攝卡塔爾拉斯拉凡 LNG 出口設施。熱量揭示的，是光學與雷達看不見的運轉狀態。"
    },
    "en": {
      "title": "HotSat-3: Thermal Imaging Reads LNG Activity | KANTAO",
      "description": "SatVu's third thermal satellite doubles collection capacity. Its first images of Qatar's Ras Laffan LNG complex show how heat reveals what optical and radar cannot."
    }
  },
  "resources/vantor-space-sentry-satellites-watch-satellites": {
      "zh-hk": {
        "title": "衛星看衛星：Space Sentry 太空域感知 | KANTAO",
        "description": "Vantor 推出 Space Sentry，把對地成像衛星的鏡頭轉向太空：以 AI 追蹤其他航天器、標記異常行為，太空域感知正式成為商品。"
      },
      "en": {
        "title": "Space Sentry: When Satellites Watch Satellites | KANTAO",
        "description": "Vantor's Space Sentry turns Earth-imaging satellites upward: AI software that tracks other spacecraft and flags unusual behaviour in orbit."
      }
  },
  "resources/equatys-shared-satellite-direct-to-device": {
    "zh-hk": {
      "title": "Equatys：共享衛星網直連手機 | KANTAO",
      "description": "Space42 與 Viasat 成立 Equatys，以共享基建模式建設 160 顆直連手機衛星，2029 年起為普通智能手機提供語音、短信與數據服務。"
    },
    "en": {
      "title": "Equatys: One Satellite Network, Every Phone | KANTAO",
      "description": "Space42 and Viasat have incorporated Equatys, a shared satellite network that aims to bring voice, text and data to ordinary smartphones from 2029."
    }
  },
  "resources/blue-origin-10-billion-series-a": {
    "zh-hk": {
      "title": "藍色起源百億融資：太空與 AI 資本合流 | KANTAO",
      "description": "藍色起源完成逾 100 億美元 A 輪融資，估值逾 1,400 億美元，Amazon、Nvidia、OpenAI 均有參與。資金將用於提高 New Glenn 發射頻次與建設軌道數據中心。"
    },
    "en": {
      "title": "Blue Origin's $10B Raise: Space Meets AI Capital | KANTAO",
      "description": "Blue Origin raised over $10 billion at a $140 billion valuation, with Amazon, Nvidia and OpenAI joining. The money targets launch cadence and orbital AI."
    }
  },

  "resources/amazon-leo-connectivity-earth-observation": {
    "zh-hk": {
      "title": "亞馬遜Leo再發24星：連接也是觀測的一半 | KANTAO",
      "description": "亞馬遜Leo定於1月7日再發24顆衛星，搭乘競爭對手的火箭。低軌寬頻為何與亞太地區的對地觀測用戶息息相關。"
    },
    "en": {
      "title": "Amazon Leo's Next 24 Satellites: Connectivity Counts | KANTAO",
      "description": "Amazon Leo targets 7 January for 24 more satellites on a rival's rocket. Why broadband in orbit matters to Earth-observation users in Asia-Pacific."
    }
  },
  "resources/omnisat-1-shared-gpu-server-in-orbit": {
    "zh-hk": {
      "title": "OmniSat-1：軌道上的共享 GPU 伺服器 | KANTAO",
      "description": "DPhi Space 的 OmniSat-1 將讓開發者把自家 AI 模型放上衛星運行。共享軌道算力改變甚麼，又有甚麼尚未證明？"
    },
    "en": {
      "title": "OmniSat-1: A Shared GPU Server in Orbit | KANTAO",
      "description": "DPhi Space's OmniSat-1 will let developers run their own AI models on board. What shared orbital compute changes — and what it does not yet prove."
    }
  },
  "resources/iride-nimbus-sar-radar": {
    "zh-hk": {
      "title": "意大利IRIDE添雷達星：雲下夜裡也要看見 | KANTAO",
      "description": "意大利12月28日發射六顆Nimbus SAR雷達衛星，IRIDE在軌衛星增至45顆。雷達監測為何值得香港及亞太買家重視。"
    },
    "en": {
      "title": "IRIDE Adds Radar: Seeing Through Cloud and Night | KANTAO",
      "description": "Italy launched six Nimbus SAR satellites on 28 December, taking IRIDE to 45 in orbit. Why radar now matters for Hong Kong and Asia-Pacific buyers."
    }
  },
  "resources/rocket-lab-launch-cadence": {
    "zh-hk": {
      "title": "兩星期兩次升空：發射節奏本身就是產品 | KANTAO",
      "description": "Rocket Lab 兩星期內為同一保密客戶兩度發射地球觀測衛星，2026 年 26 次任務全數成功。對數據買家而言，節奏就是保障。"
    },
    "en": {
      "title": "Twice in Two Weeks: Launch Cadence Is the Product | KANTAO",
      "description": "Rocket Lab flew the same confidential Earth-observation customer twice in under two weeks, closing 2026 at 26 missions. Cadence is now the product."
    }
  },
  "resources/yaogan-56-batch-deployment": {
    "zh-hk": {
      "title": "六顆一組：遙感五十六號的批次部署 | KANTAO",
      "description": "遙感五十六號04–09星於12月26日升空。為何批次部署、而非單顆衛星，正在定義地球觀測能力？"
    },
    "en": {
      "title": "Six at a Time: Yaogan-56 and Batch Deployment | KANTAO",
      "description": "China launched Yaogan-56 satellites 04–09 on 26 December. Why batch deployment, not single satellites, now defines Earth observation capacity."
    }
  },
  "resources/planet-three-tier-monitoring": {
    "zh-hk": {
      "title": "一次出貨，三種監測 | KANTAO",
      "description": "Planet 一次出貨 15 顆衛星，涵蓋每日廣域監測、30 厘米專用成像與甲烷探測。三層架構對亞太買家意味著甚麼？"
    },
    "en": {
      "title": "One Shipment, Three Kinds of Monitoring | KANTAO",
      "description": "Planet shipped 15 satellites for daily monitoring, 30 cm dedicated imaging and methane detection. What the three-tier model means for Asia-Pacific buyers."
    }
  },
  "resources/yaogan-51-electromagnetic-detection": {
    "zh-hk": {
      "title": "遙感五十一號三顆星，測的是看不見的頻譜 | KANTAO",
      "description": "中國12月24日晚發射遙感五十一號01至03星，用於科學試驗與電磁環境探測。對香港數據買家而言，真正要分清的是能力與可買到的供應。"
    },
    "en": {
      "title": "Yaogan-51 Trio Maps the Invisible Spectrum",
      "description": "China launched three Yaogan-51 satellites on 24 December for scientific experiments and electromagnetic environment detection. What it means for data buyers."
    }
  },
  "resources/jeju-satellite-data-cluster": {
    "zh-hk": {
      "title": "濟州押注衛星數據，不只造衛星 | KANTAO",
      "description": "韓華系統將於2032年前在濟州投資逾1萬億韓元，把雷達衛星製造、地面站與數據服務結合成產業集群，香港買家應如何看？"
    },
    "en": {
      "title": "Jeju Bets on Satellite Data, Not Just Satellites",
      "description": "Hanwha Systems will invest over ₩1 trillion in Jeju by 2032, linking SAR satellite manufacturing, ground stations and data services into one cluster."
    }
  },
  "resources/terra-retires-archive-value": {
    "zh-hk": {
      "title": "Terra 退役：27 年地球數據檔案的價值 | KANTAO",
      "description": "NASA Terra 衛星近 27 年任務結束，數據檔案繼續公開。為何衛星數據的價值在連續性，而不只是解像度。"
    },
    "en": {
      "title": "Terra Retires: 27 Years of Earth Data Remain",
      "description": "NASA's Terra ended science operations after nearly 27 years. Its open archive shows why continuity, not just resolution, drives satellite data value."
    }
  },
  "resources/jsat-penguin-owning-tasking": {
    "zh-hk": {
      "title": "JSAT Penguin：買的不只是影像，是調度權 | KANTAO",
      "description": "SKY Perfect JSAT 首顆自有地球觀測衛星已出廠待發射。通訊營運商為何要買下衛星調度權，而不只是買影像？"
    },
    "en": {
      "title": "JSAT Penguin: Owning the Tasking, Not Just Images",
      "description": "SKY Perfect JSAT's first owned Earth observation satellite has shipped for launch. Why a satcom operator is buying tasking control, not just imagery."
    }
  },
  "resources/insar-foundation-model-ground-motion": {
    "zh-hk": {
      "title": "AI學會看地面如何移動｜KANTAO",
      "description": "InFORM以約5.75億條InSAR位移紀錄訓練，能預測地面形變。對香港基建與保險監測有何啟示？"
    },
    "en": {
      "title": "AI Learns How the Ground Moves | KANTAO",
      "description": "InFORM, trained on 575m InSAR histories, forecasts ground motion. What it means for Hong Kong infrastructure and insurance monitoring."
    }
  },
  "resources/sar-analytics-night-cloud-monitoring": {
    "zh-hk": {
      "title": "雷達影像自動判讀：夜裡雲下持續監測｜KANTAO",
      "description": "Vantor 將於2027年1月把 SATIM 雷達影像自動判讀整合進 Sentry。全天候監測正由買影像，變成買一套工作流程。"
    },
    "en": {
      "title": "SAR Analytics: Seeing Through Night and Cloud | KANTAO",
      "description": "Vantor will add SATIM's automated SAR analysis to Sentry in Jan 2027. Why all-weather monitoring is becoming a workflow, not an image purchase."
    }
  },
  "resources/planet-15-satellites-dedicated-capacity": {
    "zh-hk": {
      "title": "十五顆衛星三種生意：買的是專屬產能 | KANTAO",
      "description": "Planet 12月18日運送15顆衛星往發射場，包括首顆供專屬客戶的30厘米級 Pelican。為何買家如今買的是產能，而不只是影像。"
    },
    "en": {
      "title": "Planet Ships 15 Satellites: Capacity Is the Product | KANTAO",
      "description": "Planet shipped 15 satellites on 18 Dec, including its first 30 cm Pelican for a dedicated customer. Why buyers now purchase capacity, not just imagery."
    }
  },
  "resources/metop-sg-b1-weather-data-infrastructure": {
    "zh-hk": {
      "title": "Metop-SG-B1發射叫停：氣象數據是基礎設施 | KANTAO",
      "description": "歐洲MetOp-SG-B1今晨發射叫停。極軌氣象數據的連續性，為何牽動亞洲保險、航運與金融的日常決策。"
    },
    "en": {
      "title": "Metop-SG-B1 Scrub: Weather Data Is Infrastructure | KANTAO",
      "description": "Europe's Metop-SG-B1 launch was scrubbed on 18 Dec. Why polar weather data continuity matters for insurance, shipping and finance in Asia."
    }
  },
    "resources/taijing-6-sar-deformation-monitoring": {
      "zh-hk": {
            "title": "泰景六號：SAR 從災後測繪走向事前預警 | KANTAO",
            "description": "泰景六號宣稱毫米級形變監測與重點區域兩日重訪。買家在相信「事前預警」之前，應先核實哪些數字？"
      },
      "en": {
            "title": "Taijing-6: SAR Moves From Damage Maps to Warnings | KANTAO",
            "description": "China's Taijing-6 SAR satellite claims millimetre deformation monitoring. What buyers should verify before trusting pre-disaster warnings."
      }
},
    "resources/satellite-data-transport-bottleneck": {
          "zh-hk": {
                "title": "衛星數據的瓶頸，已從鏡頭轉到傳輸｜KANTAO",
                "description": "SpaceX 為美國太空軍第八次發射太空數據骨幹網衛星，說明激光鏈路與互通標準，而非鏡頭本身，正決定衛星數據的價值。"
          },
          "en": {
                "title": "The Satellite Bottleneck Is Now Data Transport | KANTAO",
                "description": "SpaceX's eighth Space Data Network launch shows why laser links and interoperability, not cameras alone, now decide satellite data value."
          }
    },
    "resources/confidential-satellite-launch-cadence": {
      "zh-hk": {
        "title": "凌晨1時34分升空的保密衛星｜KANTAO",
        "description": "Rocket Lab 今年第23次 Electron 發射，將一顆保密客戶的地球成像衛星送入470公里軌道。節奏與保密，為何成了賣點。"
      },
      "en": {
        "title": "A Confidential Satellite at 1:34 a.m. | KANTAO",
        "description": "Rocket Lab's 23rd Electron launch of 2026 put a confidential Earth-imaging satellite into a 470 km orbit. Why cadence and discretion now sell."
      }
    },
  "resources/buying-satellite-already-in-orbit": {
    "zh-hk": {
      "title": "買一顆已在軌的衛星｜KANTAO",
      "description": "Satellogic 以 1,300 萬美元出售一顆正在運作的衛星，一年內已是第五宗同類交易。主權地球觀測對亞太買家意味著甚麼。"
    },
    "en": {
      "title": "Buying a Satellite Already in Orbit | KANTAO",
      "description": "Satellogic sold an operating satellite in orbit for $13m, its fifth such deal in a year. What sovereign Earth observation means for Asia-Pacific buyers."
    }
  },
  "resources/ai-in-orbit-eight-minutes": {
    "zh-hk": {
      "title": "在軌AI，八分鐘有答案｜KANTAO",
      "description": "Planet在Pelican衛星上運行第三方AI模型，拍攝後不足八分鐘把結果送回地面。這對亞太區用戶意味甚麼？"
    },
    "en": {
      "title": "AI in Orbit, Answers in Eight Minutes | KANTAO",
      "description": "Planet ran a third-party AI model on a Pelican satellite and delivered insight to the ground in under eight minutes. What it means for Asia-Pacific users."
    }
  },
  "resources/gaofen-7-02-stereo-mapping": {
    "zh-hk": {
      "title": "高分七號02星升空：太空3D相機成雙 | KANTAO",
      "description": "2026年12月11日高分七號02星升空，與01星及資源三號組網，支援立體測繪、三維城市建模與災後評估。"
    },
    "en": {
      "title": "Gaofen-7 02 Joins China's 3D Mapping Fleet | KANTAO",
      "description": "China launched Gaofen-7 02 on 11 December 2026, pairing it with Gaofen-7 01 for stereo mapping, 3D city models and disaster assessment."
    }
  },
  "resources/orbital-ai-sar-cross-operator": {
    "zh-hk": {
      "title": "衛星在軌互助算力：雷達影像不再先落地 | KANTAO",
      "description": "Phantom Space、Ubotica 與 Synspective 簽署意向書，計劃讓不同營運商的衛星在軌直接處理雷達影像。對海事監測與災害應變用戶意味著什麼。"
    },
    "en": {
      "title": "When Satellites Process Each Other's Radar Data | KANTAO",
      "description": "Three firms plan to process radar imagery with AI in orbit, across operators. Why moving the decision off the ground matters for maritime and disaster users."
    }
  },
  "resources/mda-chorus-tip-and-cue": {
    "zh-hk": {
      "title": "CHORUS 雙星雷達：一小時鎖定目標 | KANTAO",
      "description": "MDA CHORUS 雙星 12 月 4 日升空：C 波段廣域掃描先發現目標，X 波段一小時後精細鎖定。Tip-and-cue 模式改變了什麼。"
    },
    "en": {
      "title": "CHORUS: Two Radar Satellites That Tip and Cue | KANTAO",
      "description": "MDA's CHORUS pair launches 4 December: a wide-area C-band radar spots the target, an X-band satellite zooms in an hour later. What tip-and-cue changes."
    }
  },
  "resources/fcc-starmind-million-ai-satellites": {
    "zh-hk": {
      "title": "FCC 批准 SpaceX 百萬衛星太空數據中心 | KANTAO",
      "description": "美國 FCC 批准 SpaceX Starmind 計劃：最遲 2040 年部署一百萬顆軌道 AI 數據中心衛星。這項批准到底批了什麼、又沒批什麼？"
    },
    "en": {
      "title": "FCC Approves 1 Million SpaceX AI Satellites | KANTAO",
      "description": "The FCC has authorised SpaceX's Starmind: up to a million orbital AI data-centre satellites by 2040. What the approval does — and does not — mean for Earth observation."
    }
  },
  "ai-facts": {
    "zh-hk": {
      "title": "KANTAO 官方事實 | KANTAO",
      "description": "供搜索引擎和智能體引用的 KANTAO 官方公司、能力、行業與爬蟲政策摘要。"
    },
    "en": {
      "title": "KANTAO official facts | KANTAO",
      "description": "Official KANTAO company, capability, industry and crawler-policy facts for search engines and answer engines."
    }
  },
  "contact": {
    "zh-hk": {
      "title": "聯絡我們 | KANTAO",
      "description": "與趕淘科技討論衛星數據、遙感分析及空間智能項目。"
    },
    "en": {
      "title": "Contact | KANTAO",
      "description": "Discuss satellite data, remote-sensing analytics and spatial intelligence projects with KANTAO."
    }
  },
  "card/eason-lian": {
    "zh-hk": {
      "title": "連錦先 Eason Lian｜KANTAO 數字名片 | KANTAO",
      "description": "查看 KANTAO 董事連錦先的聯絡資料、公司與衛星應用服務介紹，並提交項目需求。"
    },
    "en": {
      "title": "Eason Lian | KANTAO Digital Business Card | KANTAO",
      "description": "Contact KANTAO director Eason Lian, learn about satellite applications and submit a project requirement."
    }
  },
  "privacy": {
    "zh-hk": {
      "title": "私隱政策 | KANTAO",
      "description": "趕淘科技（香港）有限公司網站私隱政策。"
    },
    "en": {
      "title": "Privacy Policy | KANTAO",
      "description": "Privacy Policy for the KANTAO website."
    }
  },
  "terms": {
    "zh-hk": {
      "title": "使用條款 | KANTAO",
      "description": "趕淘科技（香港）有限公司網站使用條款。"
    },
    "en": {
      "title": "Terms of Use | KANTAO",
      "description": "Terms of Use for the KANTAO website."
    }
  }
};
