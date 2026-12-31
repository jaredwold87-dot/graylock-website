import type { FeaturedProject } from "./portfolioTypes";

export const portfolioCategories = [
  "Home Services & Contractors",
  "Medical & Wellness",
  "Professional Services",
  "Associations & Nonprofits",
  "Anesthesia & CRNA",
  "Real Estate",
  "Retail & Creative",
] as const;
export type PortfolioCategory = typeof portfolioCategories[number];

const domains: Record<PortfolioCategory, string[]> = {
  "Home Services & Contractors": [
    "greenfieldweldingandrepair.com",
    "cowboyexteriorservices.com", "rickistevensdesign.com",
    "myelectrician618.com",
    "spokanekitchenconcierge.com", "championwaterwellservice.com", "legacyoutdoorlivingnv.com",
    "camascreeklumber.com", "meagherbuilders.com", "interiorfinishesreno.com",
    "wicklandandyard.com", "perkspetroleum.com", "rosenlunddrilling.com", "tekmarkwellcasingtools.com",
    "jcswellservices.com", "a2zvpm.com", "doublerwaterwellservice.com", "kellerdrillingandpump.com",
    "newviewmovers.com", "polelinecontractorsinc.com", "rmbstuccoandstone.com", "rubymtnh2o.com",
    "sagebrushnv.com", "superiordrilling.net", "thecabinetfactoryeugene.com", "weekendwarriorequipmentrental.com",
  ],
  "Medical & Wellness": [
    "mtcounselingsolutions.com",
    "citrusmmc.com", "liquidsoulhydration.com", "backroads-beauty.com", "kingsburychiropractictahoe.com",
    "bluegrassanes.com", "atlasanesthesia.co", "westcoasteye.com", "anesthesiamhk.com",
    "citrusmedicalweightloss.com", "highpeaksanesthesia.com",
    "renewedvitalityandwellness.com", "summitviewtf.com", "thesnoozesociety.com", "vitalityehealth.com", "yogasolrising.com",
  ],
  "Professional Services": [
    "waymarkeradvisors.com",
    "aalainc.com",
    "sayreandjonesauctioneers.com",
    "benevolentauctions.com", "smarttaxcrna.com", "bentoneducation.com", "crnamentor.com",
    "beymerauctions.com", "canvlaw.co", "southpawcpas.com", "whiskerscreek.com",
  ],
  "Associations & Nonprofits": ["hasnaanesthesia.org", "ilcrnapac.com", "kana.org", "thebrothersdream.org"],
  "Anesthesia & CRNA": [
    "atlasanesthesia.co", "highpeaksanesthesia.com", "bluegrassanes.com", "anesthesiamhk.com",
    "bentoneducation.com", "ilcrnapac.com", "kana.org", "hasnaanesthesia.org", "smarttaxcrna.com", "crnamentor.com",
  ],
  "Real Estate": ["willowrealestategroup.com", "erinsells775.com"],
  "Retail & Creative": ["shanecampcomedian.com", "emboxed.com", "olivecreeknursery.com", "shootingperformanceinstitute.com", "desertmfg.com"],
};

export const portfolioFilterSlugs: Record<PortfolioCategory, string> = {
  "Home Services & Contractors": "home-services-contractors",
  "Medical & Wellness": "medical-wellness",
  "Professional Services": "professional-services",
  "Associations & Nonprofits": "associations-nonprofits",
  "Anesthesia & CRNA": "anesthesia-crna",
  "Real Estate": "real-estate",
  "Retail & Creative": "retail-creative",
};

/** A project can appear under more than one category. */
export function isInPortfolioCategory(project: FeaturedProject, category: PortfolioCategory) {
  if (!project.url) return false;
  return domains[category].includes(new URL(project.url).hostname.replace(/^www\./, ""));
}
