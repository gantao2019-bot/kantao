import type { MetadataRoute } from "next";

const BASE_URL = "https://www.kantao.space";

const LOCALES = ["zh-hk", "en"] as const;

const PATHS = [
  "",
  "/satellite-data",
  "/solutions",
  "/solutions/agriculture",
  "/solutions/banking-insurance",
  "/solutions/emergency-disaster",
  "/solutions/environment",
  "/solutions/financial-intelligence",
  "/solutions/natural-resources",
  "/solutions/power-grid",
  "/solutions/water",
  "/about",
  "/resources",
  "/resources/earth-observation-methodology",
  "/resources/hong-kong-insurance-banking-whitepaper",
  "/resources/north-metropolis-construction-monitoring",
  "/resources/procurement-faq",
  "/resources/sar-disaster-sample-report",
  "/resources/typhoon-sar-claims-triage",
  "/resources/agentic-ai-in-orbit",
  "/resources/strix-14-night-owls-never-sleep",
  "/resources/yaogan-49-01-remote-sensing-group",
  "/resources/adaspace-in-orbit-ai-training",
  "/resources/fcc-starmind-million-ai-satellites",
  "/resources/long-march-6c-sar-orbital-cloud",
  "/resources/caelus-space-structural-monitoring",
  "/resources/mda-chorus-tip-and-cue",
  "/resources/nec-ai-disaster-observation",
  "/resources/space-insurance-black-box",
  "/resources/terra-retires-27-year-record",
  "/resources/orbital-ai-sar-cross-operator",
  "/resources/adaspace-teleai-ai-flow-in-orbit",
  "/resources/thermal-lng-hotsat-3",
  "/resources/vantor-space-sentry-satellites-watch-satellites",
  "/resources/equatys-shared-satellite-direct-to-device",
  "/resources/blue-origin-10-billion-series-a",
  "/resources/gaofen-7-02-stereo-mapping",
  "/resources/ai-in-orbit-eight-minutes",
  "/resources/buying-satellite-already-in-orbit",
  "/resources/confidential-satellite-launch-cadence",
  "/resources/satellite-data-transport-bottleneck",
  "/resources/taijing-6-sar-deformation-monitoring",
  "/resources/metop-sg-b1-weather-data-infrastructure",
  "/resources/planet-15-satellites-dedicated-capacity",
  "/resources/amazon-leo-connectivity-earth-observation",
  "/resources/omnisat-1-shared-gpu-server-in-orbit",
  "/resources/iride-nimbus-sar-radar",
  "/resources/rocket-lab-launch-cadence",
  "/resources/yaogan-56-batch-deployment",
  "/resources/planet-three-tier-monitoring",
  "/resources/yaogan-51-electromagnetic-detection",
  "/resources/jeju-satellite-data-cluster",
  "/resources/terra-retires-archive-value",
  "/resources/jsat-penguin-owning-tasking",
  "/resources/insar-foundation-model-ground-motion",
  "/resources/sar-analytics-night-cloud-monitoring",
  "/ai-facts",
  "/contact",
  "/privacy",
  "/terms",
] as const;

/** Per-path lastModified. Daily articles use their publish date from
 *  lib/content.ts; everything else keeps the 2026-11-29 rebuild date. */
const LAST_MODIFIED: Record<string, string> = {
  "/resources/agentic-ai-in-orbit": "2026-11-26",
  "/resources/strix-14-night-owls-never-sleep": "2026-11-26",
  "/resources/yaogan-49-01-remote-sensing-group": "2026-11-27",
  "/resources/adaspace-in-orbit-ai-training": "2026-11-28",
  "/resources/fcc-starmind-million-ai-satellites": "2026-11-29",
  "/resources/long-march-6c-sar-orbital-cloud": "2026-11-30",
  "/resources/caelus-space-structural-monitoring": "2026-12-01",
  "/resources/mda-chorus-tip-and-cue": "2026-12-02",
  "/resources/nec-ai-disaster-observation": "2026-12-03",
  "/resources/space-insurance-black-box": "2026-12-04",
  "/resources/terra-retires-27-year-record": "2026-12-05",
  "/resources/orbital-ai-sar-cross-operator": "2026-12-06",
  "/resources/adaspace-teleai-ai-flow-in-orbit": "2026-12-07",
  "/resources/thermal-lng-hotsat-3": "2026-12-08",
  "/resources/vantor-space-sentry-satellites-watch-satellites": "2026-12-09",
  "/resources/equatys-shared-satellite-direct-to-device": "2026-12-10",
  "/resources/blue-origin-10-billion-series-a": "2026-12-11",
  "/resources/gaofen-7-02-stereo-mapping": "2026-12-12",
  "/resources/ai-in-orbit-eight-minutes": "2026-12-13",
  "/resources/buying-satellite-already-in-orbit": "2026-12-14",
  "/resources/confidential-satellite-launch-cadence": "2026-12-15",
  "/resources/satellite-data-transport-bottleneck": "2026-12-16",
  "/resources/taijing-6-sar-deformation-monitoring": "2026-12-17",
  "/resources/metop-sg-b1-weather-data-infrastructure": "2026-12-18",
  "/resources/planet-15-satellites-dedicated-capacity": "2026-12-19",
  "/resources/amazon-leo-connectivity-earth-observation": "2027-01-02",
  "/resources/omnisat-1-shared-gpu-server-in-orbit": "2027-01-01",
  "/resources/iride-nimbus-sar-radar": "2026-12-29",
  "/resources/rocket-lab-launch-cadence": "2026-12-28",
  "/resources/yaogan-56-batch-deployment": "2026-12-27",
  "/resources/planet-three-tier-monitoring": "2026-12-26",
  "/resources/yaogan-51-electromagnetic-detection": "2026-12-25",
  "/resources/jeju-satellite-data-cluster": "2026-12-24",
  "/resources/terra-retires-archive-value": "2026-12-23",
  "/resources/jsat-penguin-owning-tasking": "2026-12-22",
  "/resources/insar-foundation-model-ground-motion": "2026-12-21",
  "/resources/sar-analytics-night-cloud-monitoring": "2026-12-20",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of LOCALES) {
    for (const path of PATHS) {
      entries.push({
        url: `${BASE_URL}/${locale}${path}`,
        lastModified: new Date(LAST_MODIFIED[path] ?? "2026-11-29"),
      });
    }
  }
  return entries;
}
