import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  capabilities,
  homeContent,
  resourcesIndex,
} from "../../lib/content";
import { metaFor, toLocale } from "../../lib/meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metaFor("", locale);
}

/**
 * Homepage copy introduced by the widescreen redesign lives here, not in
 * lib/content.ts (that file is generated from the live site — do not edit
 * it by hand). Every fact below comes from a verified source: the SiXiang
 * authorisation (2026-07-10 – 2031-07-10), the satellite-data capability,
 * the resources index and the 2027 marketing plan V1.1. Mailto links use
 * the existing contact address info@kantao.space; there is no signup form
 * yet (Brevo is not set up), so the pilot and briefing entries are email
 * links with a prefilled subject.
 */
type ChainStep = {
  tag: string;
  title: string;
  desc: string;
  cta: string;
  href: string;
};

type HomeSections = {
  heroTitle: string;
  heroIntro: string;
  heroPrimary: string;
  heroSecondary: string;
  trustEyebrow: string;
  trustTitle: string;
  trustIntro: string;
  trustLeadBefore: string;
  trustLeadStrong: string;
  trustLeadAfter: string;
  sourcesLabel: string;
  sourcesLinkLabel: string;
  deliverLabel: string;
  deliverables: { title: string; desc: string }[];
  chainEyebrow: string;
  chainTitle: string;
  chainIntro: string;
  chain: ChainStep[];
  chainFoot: string;
  scenariosEyebrow: string;
  scenariosTitle: string;
  scenariosIntro: string;
  plannedTag: string;
  scenarioTyphoonTitle: string;
  scenarioEngTitle: string;
  scenarioLandslideTitle: string;
  scenarioDemoLabel: string;
  scenarioSolutionLabel: string;
  scenariosAllLabel: string;
  resourcesEyebrow: string;
  resourcesTitle: string;
  resourcesIntro: string;
  resourcesAllLabel: string;
  pilotEyebrow: string;
  pilotTitle: string;
  pilotText: string;
  pilotPrimary: string;
  pilotSecondary: string;
  privateEyebrow: string;
  privateTitle: string;
  privateIntro: string;
  privateCardTitle: string;
  privateCardText: string;
  privateCta: string;
  privateNote: string;
  mailL0: string;
  mailL1: string;
  mailBrief: string;
};

const homeSections: Record<"zh-hk" | "en", HomeSections> = {
  "zh-hk": {
    heroTitle: "不賣影像，賣可驗證的決策依據。",
    heroIntro:
      "KANTAO 把衛星數據轉化為保險與銀行可以核查的決策依據——每一個結論都有影像與方法留痕，可核查、可追溯。KANTAO 是四象科技在中國大陸以外地區的海外授權合作伙伴。",
    heroPrimary: "申請 L0 評估",
    heroSecondary: "探索解決方案",
    trustEyebrow: "品牌信任 · 憑什麼可信",
    trustTitle: "授權、數據與交付，全部可以核查。",
    trustIntro:
      "先確認 KANTAO 是誰、憑什麼可信，再談合作。授權有書面依據，數據有來源，交付有方法留痕。",
    trustLeadBefore: "",
    trustLeadStrong: "授權合作方四象科技自有星座。",
    trustLeadAfter:
      " KANTAO 是四象科技在中國大陸以外地區的海外授權合作伙伴，授權期 2026 年 7 月 10 日至 2031 年 7 月 10 日。",
    sourcesLabel: "三類數據來源",
    sourcesLinkLabel: "查看衛星數據 →",
    deliverLabel: "四種交付形式",
    deliverables: [
      {
        title: "報告",
        desc: "按任務範圍、分析方法與限制寫明的結論，可直接進入核保、理賠或貸後流程。",
      },
      {
        title: "圖層",
        desc: "可疊加到客戶作業系統的地圖圖層，讓觀測結果融入日常工作。",
      },
      {
        title: "API",
        desc: "供客戶系統按合約調用的數據接口，把觀測變成日常調用。",
      },
      {
        title: "專題平台",
        desc: "為持續監測而設的專題工作台，把多次觀測沉澱為可追溯的記錄。",
      },
    ],
    chainEyebrow: "產品鏈路 · 一級一級走",
    chainTitle: "先在小範圍確認證據質素，再擴大使用。",
    chainIntro:
      "客戶不會一步買到年訂閱。鏈路由評估到試點、再到訂閱與夥伴，每一級都有明確的下一步。",
    chain: [
      {
        tag: "L0 · 評估",
        title: "評估",
        desc: "樣例數據 30 天授權，僅限評估用途。先界定決策問題，再看數據是否適配。",
        cta: "申請評估",
        href: "mailto:info@kantao.space?subject=%E7%94%B3%E8%AB%8B%20L0%20%E8%A9%95%E4%BC%B0",
      },
      {
        tag: "L1 · 試點",
        title: "付費試點",
        desc: "示例周期 2 至 6 週，費用可抵扣正式合同。先在小範圍驗證證據質素，再決定是否擴大；實際周期按任務評估，並非保證 SLA。",
        cta: "申請試點",
        href: "mailto:info@kantao.space?subject=%E7%94%B3%E8%AB%8B%20L1%20%E4%BB%98%E8%B2%BB%E8%A9%A6%E9%BB%9E",
      },
      {
        tag: "L2 · 訂閱與監測",
        title: "訂閱與監測",
        desc: "試點確認後，可轉為數據訂閱或持續監測服務；指數、圖層與 API 按年訂閱，或按區域與周期持續監測。具體條款以合約為準。",
        cta: "查詢訂閱安排",
        href: "CONTACT",
      },
      {
        tag: "L3 · 夥伴",
        title: "長期夥伴",
        desc: "長期合作關係不在官網公開招募，走一對一溝通。合作範圍、授權與服務等級經法務審核後寫入合約。",
        cta: "一對一溝通",
        href: "CONTACT",
      },
    ],
    chainFoot:
      "具體項目（產品、價格、技術方案、合同、收付款）一律另簽正式協議；正式條款以報價單及合同為準。",
    scenariosEyebrow: "場景 · 計劃中的落地",
    scenariosTitle: "授權合作方成熟方案，在香港的三個落地計劃。",
    scenariosIntro:
      "以下三個場景，均為授權合作方四象科技成熟方案在香港的落地計劃，以試點形式推進；具體範圍按任務評估，不稱為已交付項目。",
    plannedTag: "計劃中 · 試點推進",
    scenarioTyphoonTitle: "颱風災後快速定損試點",
    scenarioEngTitle: "北部都會區與大灣區工程監測",
    scenarioLandslideTitle: "山泥傾瀉風險底圖",
    scenarioDemoLabel: "查看示範案例 →",
    scenarioSolutionLabel: "查看應急與災害方案 →",
    scenariosAllLabel: "查看全部解決方案 →",
    resourcesEyebrow: "內容 · 觀點",
    resourcesTitle: "系統化內容，先建立認同。",
    resourcesIntro:
      "客戶在見到銷售之前，已經先見過 KANTAO 的內容。需求產生之後，檢索到的系統化內容才能讓客戶產生認同——零散的文字換不來信任。",
    resourcesAllLabel: "查看全部資源 →",
    pilotEyebrow: "試點 · L1",
    pilotTitle: "申請一次付費試點。",
    pilotText:
      "付費試點示例周期 2 至 6 週，費用可抵扣正式合同；具體範圍與條款按任務評估並在合約中約定，並非保證 SLA。付費這一步本身就是篩選——先在小範圍確認證據質素，再擴大使用。",
    pilotPrimary: "申請試點",
    pilotSecondary: "先申請 L0 評估",
    privateEyebrow: "私域 · 季度簡報",
    privateTitle: "加入郵件名單，收到季度簡報與閉門簡報邀請。",
    privateIntro:
      "內容與郵件帶來的每一個有效聯繫，都沉澱進我們自己的私域池，點對點可觸達，不依賴第三方媒體渠道。一個保險客戶的決策鏈有核保、理賠、風控、創新、數據多個崗位，池子裡要存的是這張關係網。",
    privateCardTitle: "KANTAO 季度簡報",
    privateCardText:
      "每季度一份：當季文章精選、支柱專題進度，以及閉門簡報的邀請。如需一對一會談，請在郵件中註明。",
    privateCta: "加入郵件名單",
    privateNote: "名單不向任何第三方提供；退訂與拒絕觸達立即執行並記錄。",
    mailL0:
      "mailto:info@kantao.space?subject=%E7%94%B3%E8%AB%8B%20L0%20%E8%A9%95%E4%BC%B0",
    mailL1:
      "mailto:info@kantao.space?subject=%E7%94%B3%E8%AB%8B%20L1%20%E4%BB%98%E8%B2%BB%E8%A9%A6%E9%BB%9E",
    mailBrief:
      "mailto:info@kantao.space?subject=%E8%A8%82%E9%96%B1%20KANTAO%20%E5%AD%A3%E5%BA%A6%E7%B0%A1%E5%A0%B1",
  },
  en: {
    heroTitle: "We don't sell imagery. We sell verifiable decision evidence.",
    heroIntro:
      "KANTAO turns satellite data into decision evidence insurers and banks can verify — every conclusion leaves imagery and method behind it, checkable and traceable. KANTAO is the authorised overseas partner of SiXiang Technology (SkySight) outside mainland China.",
    heroPrimary: "Apply for an L0 assessment",
    heroSecondary: "Explore solutions",
    trustEyebrow: "Trust · Why KANTAO can be checked",
    trustTitle: "Authorisation, data and delivery — all checkable.",
    trustIntro:
      "Confirm who KANTAO is and why it can be trusted before talking about working together. The authorisation is documented, the data has sources, and every delivery leaves its method behind.",
    trustLeadBefore: "",
    trustLeadStrong:
      "The constellation is the authorised partner SiXiang Technology's own constellation.",
    trustLeadAfter:
      " KANTAO is SiXiang Technology (SkySight)'s authorised overseas partner outside mainland China (authorisation 10 July 2026 – 10 July 2031).",
    sourcesLabel: "Three data sources",
    sourcesLinkLabel: "View satellite data →",
    deliverLabel: "Four delivery formats",
    deliverables: [
      {
        title: "Report",
        desc: "Conclusions written to the mission scope, method and limitations — ready for underwriting, claims or post-loan review.",
      },
      {
        title: "Layer",
        desc: "Map layers that drop into the client's working systems, so observation becomes part of daily work.",
      },
      {
        title: "API",
        desc: "Data interfaces the client's systems call under contract, turning observation into a routine call.",
      },
      {
        title: "Platform",
        desc: "A dedicated workspace for continuous monitoring, where repeated observations accumulate into a traceable record.",
      },
    ],
    chainEyebrow: "Product chain · One step at a time",
    chainTitle: "Confirm the evidence at small scale first, then scale up.",
    chainIntro:
      "No client buys an annual subscription in one step. The chain runs from assessment to pilot, then to subscription and partnership — each step with a clear next move.",
    chain: [
      {
        tag: "L0 · Assessment",
        title: "Assessment",
        desc: "Sample data under a 30-day authorisation, for evaluation only. We define the decision question first, then check whether the data fits.",
        cta: "Apply for assessment",
        href: "mailto:info@kantao.space?subject=Apply%20for%20an%20L0%20assessment",
      },
      {
        tag: "L1 · Pilot",
        title: "Paid pilot",
        desc: "An example cycle of 2 to 6 weeks; the pilot fee can be credited against the formal contract. Verify the evidence at small scale before scaling up. The actual cycle is assessed per mission and is not a guaranteed SLA.",
        cta: "Apply for a pilot",
        href: "mailto:info@kantao.space?subject=Apply%20for%20a%20paid%20pilot%20%28L1%29",
      },
      {
        tag: "L2 · Subscription",
        title: "Subscription & monitoring",
        desc: "After a confirmed pilot, move to a data subscription or continuous monitoring service — indices, layers and APIs by annual subscription, or monitoring by area and period. Terms are set in the contract.",
        cta: "Subscription enquiry",
        href: "CONTACT",
      },
      {
        tag: "L3 · Partnership",
        title: "Long-term partnership",
        desc: "Long-term partnerships are not recruited publicly; they are discussed one to one. Scope, authorisation and service levels are reviewed by legal counsel and written into the contract.",
        cta: "Talk one to one",
        href: "CONTACT",
      },
    ],
    chainFoot:
      "Each project — product, price, technical scope, contract and payment — is covered by its own formal agreement; formal terms are set out in the quotation and the contract.",
    scenariosEyebrow: "Scenarios · Planned landings",
    scenariosTitle:
      "Three landing plans in Hong Kong, from our authorised partner's proven solutions.",
    scenariosIntro:
      "All three scenarios below are landing plans in Hong Kong based on the authorised partner SiXiang Technology's proven solutions, advanced as pilots. Scope is assessed per mission; none is presented as a delivered Hong Kong project.",
    plannedTag: "Planned · Pilot in progress",
    scenarioTyphoonTitle: "Rapid post-typhoon loss-assessment pilot",
    scenarioEngTitle: "North Metropolis & Greater Bay Area engineering monitoring",
    scenarioLandslideTitle: "Landslide-risk base map",
    scenarioDemoLabel: "View the demonstration case →",
    scenarioSolutionLabel: "View the emergency & disaster solution →",
    scenariosAllLabel: "View all solutions →",
    resourcesEyebrow: "Content · Perspectives",
    resourcesTitle: "Systematic content builds recognition first.",
    resourcesIntro:
      "Before a client meets sales, they have already met KANTAO's content. Once a need exists, only systematic content found in search earns recognition — scattered words do not build trust.",
    resourcesAllLabel: "View all resources →",
    pilotEyebrow: "Pilot · L1",
    pilotTitle: "Apply for one paid pilot.",
    pilotText:
      "A paid pilot runs an example cycle of 2 to 6 weeks, and the fee can be credited against the formal contract. Scope and terms are assessed per mission and set in the contract; the cycle is not a guaranteed SLA. Paying for the pilot is itself a filter — confirm the evidence at small scale, then scale up.",
    pilotPrimary: "Apply for a pilot",
    pilotSecondary: "Apply for an L0 assessment first",
    privateEyebrow: "Private list · Quarterly briefing",
    privateTitle:
      "Join the mailing list for the quarterly briefing and closed-briefing invitations.",
    privateIntro:
      "Every useful contact that content and email bring in settles into our own private list — reachable point to point, without depending on third-party media. One insurer's decision chain spans underwriting, claims, risk, innovation and data; the list holds that network, not just an inbox.",
    privateCardTitle: "KANTAO quarterly briefing",
    privateCardText:
      "One briefing a quarter: the season's selected articles, pillar-topic progress, and invitations to closed briefings. For a one-to-one meeting, say so in your email.",
    privateCta: "Join the mailing list",
    privateNote:
      "The list is never shared with any third party. Unsubscribes and refusals of contact are actioned immediately and recorded.",
    mailL0:
      "mailto:info@kantao.space?subject=Apply%20for%20an%20L0%20assessment",
    mailL1:
      "mailto:info@kantao.space?subject=Apply%20for%20a%20paid%20pilot%20%28L1%29",
    mailBrief:
      "mailto:info@kantao.space?subject=Subscribe%20to%20the%20KANTAO%20quarterly%20briefing",
  },
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = toLocale(locale);
  const t = homeContent[loc];
  const s = homeSections[loc];
  const titleLines = s.heroTitle.split(/(?<=[.，])\s/);

  // Data wired from the existing content library — no article data is
  // changed here. The resources band shows the three latest Perspective
  // articles; the scenario cards reuse the two demonstration cases and
  // the geohazard capability card.
  const dataSources = capabilities["satellite-data"][loc].cards;
  const geoCard = capabilities["solutions/emergency-disaster"][loc].cards[2];
  const resourceItems = resourcesIndex[loc].items;
  const demoTyphoon = resourceItems.find(
    (item) => item.href === "resources/typhoon-sar-claims-triage",
  );
  const demoEng = resourceItems.find(
    (item) =>
      item.href === "resources/north-metropolis-construction-monitoring",
  );
  const perspectiveType = loc === "zh-hk" ? "觀點" : "Perspective";
  const latestArticles = resourceItems
    .filter((item) => item.type === perspectiveType)
    .slice(0, 3);

  const chainHref = (href: string) =>
    href === "CONTACT" ? `/${loc}/contact` : href;

  return (
    <div className="container">
      {/* 1 · Hero — the positioning line, then the trust anchor. */}
      <section className="hero">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1>
          {titleLines.map((line, i) => (
            <span key={i} className="hero-line">
              {line}
            </span>
          ))}
        </h1>
        <p className="lead">{s.heroIntro}</p>
        <p className="hero-cta">
          <a href={s.mailL0} className="btn btn-primary">
            {s.heroPrimary}
          </a>{" "}
          <Link href={`/${loc}/solutions`} className="btn btn-ghost">
            {s.heroSecondary}
          </Link>
        </p>
        <figure className="hero-figure">
          <Image
            src="/images/earth-intelligence.jpg"
            alt={
              loc === "zh-hk"
                ? "夜間地球影像：東亞城市燈光與衛星數據圖層示意"
                : "Night-time Earth imagery over East Asia with illustrative satellite data layers"
            }
            width={1821}
            height={864}
            priority
          />
          <figcaption>{t.imageCaption}</figcaption>
        </figure>
      </section>

      {/* 2 · Trust — authorisation, data sources, delivery formats. */}
      <section className="band" id="trust">
        <div className="section-head">
          <span className="eyebrow">{s.trustEyebrow}</span>
          <h2>{s.trustTitle}</h2>
          <p className="section-intro">{s.trustIntro}</p>
        </div>
        <div className="trust-lead">
          <p>
            {s.trustLeadBefore}
            <strong>{s.trustLeadStrong}</strong>
            {s.trustLeadAfter}
          </p>
        </div>
        <span className="subhead">{s.sourcesLabel}</span>
        <div className="cards">
          {dataSources.map((card) => (
            <div className="card" key={card.n}>
              <span className="card-number">{card.n}</span>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
        <span className="subhead">{s.deliverLabel}</span>
        <div className="cards">
          {s.deliverables.map((item) => (
            <div className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="band-foot">
          <Link href={`/${loc}/satellite-data`}>{s.sourcesLinkLabel}</Link>
        </p>
      </section>

      {/* 3 · Product chain — L0 assessment, L1 pilot, L2 subscription, L3 partnership. */}
      <section className="band">
        <div className="section-head">
          <span className="eyebrow">{s.chainEyebrow}</span>
          <h2>{s.chainTitle}</h2>
          <p className="section-intro">{s.chainIntro}</p>
        </div>
        <div className="chain-grid">
          {s.chain.map((step) => (
            <div className="card chain-card" key={step.tag}>
              <span className="step-tag">{step.tag}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <p className="card-cta">
                {step.href.startsWith("mailto:") ? (
                  <a className="btn btn-ghost" href={step.href}>
                    {step.cta}
                  </a>
                ) : (
                  <Link className="btn btn-ghost" href={chainHref(step.href)}>
                    {step.cta}
                  </Link>
                )}
              </p>
            </div>
          ))}
        </div>
        <p className="band-foot section-intro">{s.chainFoot}</p>
      </section>

      {/* 4 · Scenarios — reserve projects as planned landings, not deliveries. */}
      <section className="band">
        <div className="section-head">
          <span className="eyebrow">{s.scenariosEyebrow}</span>
          <h2>{s.scenariosTitle}</h2>
          <p className="section-intro">{s.scenariosIntro}</p>
        </div>
        <div className="cards">
          {demoTyphoon && (
            <div className="card scenario-card">
              <span className="tag-planned">{s.plannedTag}</span>
              <p className="card-category">{demoTyphoon.category}</p>
              <h3>
                <Link href={`/${loc}/${demoTyphoon.href}`}>
                  {s.scenarioTyphoonTitle}
                </Link>
              </h3>
              <p>{demoTyphoon.desc}</p>
              <p className="card-cta">
                <Link href={`/${loc}/${demoTyphoon.href}`}>
                  {s.scenarioDemoLabel}
                </Link>
              </p>
            </div>
          )}
          {demoEng && (
            <div className="card scenario-card">
              <span className="tag-planned">{s.plannedTag}</span>
              <p className="card-category">{demoEng.category}</p>
              <h3>
                <Link href={`/${loc}/${demoEng.href}`}>
                  {s.scenarioEngTitle}
                </Link>
              </h3>
              <p>{demoEng.desc}</p>
              <p className="card-cta">
                <Link href={`/${loc}/${demoEng.href}`}>
                  {s.scenarioDemoLabel}
                </Link>
              </p>
            </div>
          )}
          {geoCard && (
            <div className="card scenario-card">
              <span className="tag-planned">{s.plannedTag}</span>
              <p className="card-category">
                {loc === "zh-hk" ? "應急與韌性" : "Emergency & resilience"}
              </p>
              <h3>
                <Link href={`/${loc}/solutions/emergency-disaster`}>
                  {s.scenarioLandslideTitle}
                </Link>
              </h3>
              <p>{geoCard.desc}</p>
              <p className="card-cta">
                <Link href={`/${loc}/solutions/emergency-disaster`}>
                  {s.scenarioSolutionLabel}
                </Link>
              </p>
            </div>
          )}
        </div>
        <p className="band-foot">
          <Link href={`/${loc}/solutions`}>{s.scenariosAllLabel}</Link>
        </p>
      </section>

      {/* 5 · Content — the latest Perspective articles, wired to lib/content.ts. */}
      <section className="band">
        <div className="section-head">
          <span className="eyebrow">{s.resourcesEyebrow}</span>
          <h2>{s.resourcesTitle}</h2>
          <p className="section-intro">{s.resourcesIntro}</p>
        </div>
        <div className="cards">
          {latestArticles.map((item) => (
            <div className="card" key={item.href}>
              <span className="card-number">{item.type}</span>
              <p className="meta-line">
                {item.date} / {item.readTime}
              </p>
              <p className="card-category">{item.category}</p>
              <h3>
                <Link href={`/${loc}/${item.href}`}>{item.title}</Link>
              </h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="band-foot">
          <Link href={`/${loc}/resources`}>{s.resourcesAllLabel}</Link>
        </p>
      </section>

      {/* 6 · Pilot entry — L1, mailto only. */}
      <section>
        <div className="pilot-band">
          <span className="eyebrow">{s.pilotEyebrow}</span>
          <h2>{s.pilotTitle}</h2>
          <p>{s.pilotText}</p>
          <p className="pilot-cta">
            <a href={s.mailL1} className="btn btn-primary btn-lg">
              {s.pilotPrimary}
            </a>{" "}
            <a href={s.mailL0} className="btn btn-ghost btn-lg">
              {s.pilotSecondary}
            </a>
          </p>
        </div>
      </section>

      {/* 7 · Private domain — briefing list, mailto only for now. */}
      <section className="band">
        <div className="private-grid">
          <div>
            <span className="eyebrow">{s.privateEyebrow}</span>
            <h2>{s.privateTitle}</h2>
            <p className="section-intro">{s.privateIntro}</p>
          </div>
          <div className="private-card">
            <h3>{s.privateCardTitle}</h3>
            <p>{s.privateCardText}</p>
            <p>
              <a href={s.mailBrief} className="btn btn-primary">
                {s.privateCta}
              </a>
            </p>
            <p className="private-note">{s.privateNote}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
