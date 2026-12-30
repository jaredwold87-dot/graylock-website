import { Link } from "wouter";
import { portfolioFilterSlugs, type PortfolioCategory } from "@/data/portfolioCategories";

const links: { label: string; category: PortfolioCategory; specialty?: boolean }[] = [
  { label: "Home Services & Contractors", category: "Home Services & Contractors" },
  { label: "Medical & Wellness", category: "Medical & Wellness" },
  { label: "Real Estate", category: "Real Estate" },
  { label: "Professional Services", category: "Professional Services" },
  { label: "Associations & Nonprofits", category: "Associations & Nonprofits" },
  { label: "Anesthesia & CRNA", category: "Anesthesia & CRNA", specialty: true },
];

export function WhoWeBuildForSection() {
  return (
    <section className="bg-[#FDFCFB] py-6 border-t border-black/5" aria-labelledby="who-we-build-for-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="text-[#B23E16] font-bold tracking-wider text-sm uppercase mb-2 block">Who We Build For</span>
        <h2
          id="who-we-build-for-heading"
          className="text-[1.75rem] leading-tight xl:text-[2.125rem] font-display font-medium text-[#292B2E] tracking-tight mb-1 text-balance"
        >
          Websites for Businesses and Practices Whose Customers Compare Before They Call.
        </h2>
        <p className="text-base md:text-lg text-[#292B2E]/70 mb-3">
          Select a business type to see the websites we've built for them.
        </p>
        {/* Each item draws its dot to the left; the clip hides it at the start of a wrapped row. */}
        <div className="overflow-hidden">
          <ul className="flex flex-col sm:flex-row sm:flex-wrap sm:-ml-6">
            {links.map(({ label, category, specialty }) => (
              <li
                key={category}
                className="relative flex sm:pl-6 sm:before:absolute sm:before:left-2.5 sm:before:top-1/2 sm:before:h-1 sm:before:w-1 sm:before:-translate-y-1/2 sm:before:rounded-full sm:before:bg-[#292B2E]/30"
              >
                <Link
                  href={`/featured-projects?filter=${portfolioFilterSlugs[category]}`}
                  aria-label={`See ${label} websites in our portfolio`}
                  className="group flex min-h-11 items-center gap-2 rounded-sm text-lg xl:text-[1.1875rem] font-semibold text-[#292B2E] transition-colors hover:text-[#B23E16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B23E16]"
                >
                  <span className="underline-offset-4 group-hover:underline">{label}</span>
                  {specialty && <span className="text-[0.7rem] font-bold uppercase tracking-wider text-[#B23E16]">Specialty</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
