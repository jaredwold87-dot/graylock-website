import { clientLogos } from "@/data/clientLogos";

/** Scrolling row of client logos directly beneath the homepage hero. */
export function ClientTrustBar() {
  return (
      <section aria-labelledby="client-trust-heading" className="bg-white pt-4 pb-6 md:pt-5 md:pb-7">
        <h2
          id="client-trust-heading"
          className="mb-2 md:mb-3 text-center font-sans text-[0.7rem] md:text-xs font-semibold uppercase tracking-[0.25em] text-[#6b6f75]"
        >
          Businesses We’ve Built For
        </h2>
        <div className="client-marquee">
          <div className="client-marquee-track">
            {[false, true].map((duplicate) => (
              <ul
                key={String(duplicate)}
                aria-hidden={duplicate || undefined}
                className={`flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16 ${duplicate ? "client-marquee-copy" : ""}`}
              >
                {clientLogos.map((logo) => (
                  <li key={logo.name} className="flex h-12 md:h-14 shrink-0 items-center">
                    <img
                      src={logo.src}
                      alt={duplicate ? "" : logo.name}
                      width={logo.width}
                      height={logo.height}
                      decoding="async"
                      className="h-auto max-w-none opacity-80 [zoom:0.8] md:[zoom:1]"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-7 md:mt-9 px-6 md:px-12 grid md:grid-cols-2 md:items-center gap-3 md:gap-10">
          <div>
            <span className="text-[#B23E16] font-bold tracking-wider text-sm uppercase mb-2 block">Who We Work With</span>
            <h2 className="text-2xl lg:text-[2rem] leading-tight font-display font-medium text-[#292B2E] tracking-tight text-balance">
              Built for businesses that run on reputation.
            </h2>
          </div>
          <p className="max-w-[75ch] font-sans text-base lg:text-[1.0625rem] leading-normal lg:leading-relaxed text-[#292B2E]/70">
            Whether you run a contracting company, a healthcare or anesthesia &amp; CRNA practice, a real estate team, a professional firm, or an association, your website is usually the first thing a referral or prospect sees. We work with established businesses and organizations across the country that want a site that actually reflects the quality of their work.
          </p>
        </div>
      </section>
  );
}
