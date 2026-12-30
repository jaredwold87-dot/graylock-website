import { Link } from "wouter";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CTAButton } from "@/components/ui/CTAButton";

type Client = { name: string; url: string };
type Industry = { title: string; description: string; clients: Client[] };

const industries: Industry[] = [
  {
    title: "Home Services & Contractors",
    description: "Homeowners gather several quotes and hire the company that looks established, organized, and easy to work with.",
    clients: [
      { name: "Meagher Builders", url: "https://meagherbuilders.com/" },
      { name: "Legacy Outdoor Living", url: "https://legacyoutdoorlivingnv.com/" },
      { name: "Champion Water Well Service", url: "https://championwaterwellservice.com/" },
    ],
  },
  {
    title: "Medical & Wellness Practices",
    description: "Patients research providers before booking and choose the one that feels credible and easy to reach.",
    clients: [
      { name: "West Coast Eye Institute", url: "https://westcoasteye.com/" },
      { name: "Kingsbury Chiropractic", url: "https://kingsburychiropractictahoe.com/" },
      { name: "Montana Counseling Solutions", url: "https://mtcounselingsolutions.com/" },
    ],
  },
  {
    title: "Real Estate",
    description: "Buyers and sellers pick the agent who looks established in their market and easy to contact.",
    clients: [
      { name: "Willow Realty Group", url: "https://willowrealestategroup.com/" },
      { name: "Erin Sells 775", url: "https://erinsells775.com/" },
    ],
  },
  {
    title: "Professional Services",
    description: "Clients compare advisors, attorneys, and CPAs on credibility long before the first consultation.",
    clients: [
      { name: "Waymarker Financial Advisors", url: "https://waymarkeradvisors.com/" },
      { name: "Heritage Law", url: "https://canvlaw.co/" },
      { name: "Southpaw CPA Services", url: "https://southpawcpas.com/" },
    ],
  },
  {
    title: "Associations & Industry",
    description: "Members, partners, and buyers decide whether your organization looks like the leader in its field.",
    clients: [
      { name: "L.A. Perks Petroleum Specialists", url: "https://www.perkspetroleum.com/" },
      { name: "The Brothers' Dream Foundation", url: "https://thebrothersdream.org/" },
      { name: "TekMark Industries", url: "https://www.tekmarkwellcasingtools.com/" },
    ],
  },
];

const specialty: Industry = {
  title: "Anesthesia & CRNA Businesses, Education & Associations",
  description: "Anesthesia providers, CRNA educators, and anesthesia organizations that need to earn trust from dentists, surgery centers, and members before the first contact.",
  clients: [
    { name: "Atlas Anesthesia", url: "https://atlasanesthesia.co/" },
    { name: "Bent on Education", url: "https://bentoneducation.com/" },
    { name: "Kansas Association of Nurse Anesthetists", url: "https://kana.org/" },
    { name: "Smart Tax CRNA", url: "https://www.smarttaxcrna.com/" },
  ],
};

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B23E16] focus-visible:ring-offset-2";
const cardTitle = "text-xl md:text-2xl font-display font-medium text-[#292B2E] mb-3 tracking-tight";
const cardText = "text-[#292B2E]/70 leading-relaxed text-base md:text-lg";

function ClientLinks({ clients, className = "" }: { clients: Client[]; className?: string }) {
  return (
    <div className="pt-6">
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#B23E16]">Built for</p>
      <ul className={className}>
        {clients.map((client) => (
          <li key={client.url} className="border-t border-black/10">
            <a
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${client.name} website (opens in a new tab)`}
              className={`flex min-h-11 items-center rounded-sm py-2 text-base font-semibold text-[#292B2E] [font-variant-caps:small-caps] tracking-wide transition-colors hover:text-[#B23E16] ${focusRing}`}
            >
              {client.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WhoWeBuildForSection() {
  return (
    <section className="bg-[#FDFCFB] py-16 md:py-24 border-t border-black/5" aria-labelledby="who-we-build-for-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <ScrollReveal>
          <span className="text-[#B23E16] font-bold tracking-wider text-sm uppercase mb-4 block">Who We Build For</span>
          <h2
            id="who-we-build-for-heading"
            className="max-w-4xl text-4xl md:text-5xl lg:text-[52px] lg:leading-[1.1] font-display font-medium text-[#292B2E] tracking-tight mb-6 text-balance"
          >
            Websites for Businesses and Practices Whose Customers Compare Before They Call.
          </h2>
          <p className="max-w-[70ch] text-lg md:text-xl text-[#292B2E]/70 leading-relaxed mb-10 md:mb-12">
            We build custom websites for contractors, medical and wellness practices, real estate, professional services, associations, and anesthesia and CRNA businesses across the United States. These are businesses whose customers decide whether to reach out before they ever contact you.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {industries.map((industry) => (
              <article key={industry.title} className="flex flex-col rounded-xl border border-black/10 bg-white p-6 lg:p-8 shadow-sm">
                <h3 className={cardTitle}>{industry.title}</h3>
                <p className={`flex-1 ${cardText}`}>{industry.description}</p>
                <ClientLinks clients={industry.clients} />
              </article>
            ))}
            <div className="flex flex-col items-start justify-center rounded-xl border border-black/10 bg-white p-6 lg:p-8 shadow-sm">
              <p className="mb-6 text-xl md:text-2xl font-display font-medium text-[#292B2E] tracking-tight">
                Don't see your industry? If your customers compare you online before reaching out, we're probably a fit.
              </p>
              <CTAButton href="/get-started" variant="funnel" className="w-full text-center px-4">
                Get Your Free Homepage Direction
              </CTAButton>
              <Link
                href="/featured-projects"
                className={`mt-3 inline-flex min-h-11 items-center rounded-sm text-base font-semibold text-[#B23E16] underline underline-offset-4 ${focusRing}`}
              >
                See client websites →
              </Link>
            </div>
          </div>

          <article className="mt-5 lg:mt-6 rounded-xl border border-[#E85D26]/40 bg-[#E85D26]/[0.06] p-6 lg:p-8">
            <span className="mb-4 inline-block rounded-full bg-[#B23E16] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Specialty
            </span>
            <h3 className={cardTitle}>{specialty.title}</h3>
            <p className={`max-w-[70ch] ${cardText}`}>{specialty.description}</p>
            <ClientLinks clients={specialty.clients} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6" />
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
