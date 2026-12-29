import { clientLogos } from "@/data/clientLogos";

/** Scrolling row of client logos directly beneath the header menu. */
export function ClientTrustBar() {
  return (
    <>
      {/* Keeps the fixed header on its dark backdrop, above the light bar. */}
      <div className="h-16 md:h-[77px] bg-[#0F0F0F]" aria-hidden="true" />
      <section aria-labelledby="client-trust-heading" className="bg-white py-4 md:py-5">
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
      </section>
    </>
  );
}
