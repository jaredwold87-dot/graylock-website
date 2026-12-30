import { clientLogos } from "@/data/clientLogos";

const businessTypes = [
  "Home Services & Contractors",
  "Medical & Wellness Practices",
  "Real Estate",
  "Professional Services",
  "Associations & Nonprofits",
  "Anesthesia & CRNA",
];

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
        <div className="max-w-7xl mx-auto mt-7 md:mt-9 px-6 md:px-12">
          <p className="font-sans text-[0.7rem] md:text-xs font-semibold uppercase tracking-[0.25em] text-[#6b6f75]">
            Who We Build For
          </p>
          {/* Each name draws its dot to the left; the clip hides it at the start of a wrapped row. */}
          <div className="overflow-hidden">
            <ul className="-ml-4 flex flex-wrap">
              {businessTypes.map((type) => (
                <li
                  key={type}
                  className={`relative whitespace-nowrap pl-4 font-sans text-base sm:text-lg font-semibold leading-7 before:absolute before:left-1 before:text-[#E85D26] before:content-['·'] before:font-bold ${
                    type === "Anesthesia & CRNA" ? "text-[#B23E16]" : "text-[#292B2E]"
                  }`}
                >
                  {type}
                </li>
              ))}
            </ul>
          </div>
          <p className="font-sans text-[0.9375rem] md:text-base text-[#6b6f75]">
            If your customers compare you online before they contact you, you're in the right place.
          </p>
        </div>
      </section>
  );
}
