import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/contact";
import { SocialLinks } from "./SocialLinks";
import { REALTOR_LANDING_PATH, realtorGetStartedHref } from "@/lib/realtorLinks";
import { useBookingCtaClick } from "@/components/booking/BookCallContext";
import { WELL_DRILLER_LANDING_PATH, wellDrillerGetStartedHref } from "@/lib/wellDrillerLinks";
import { trackWellDrillerEvent } from "@/lib/wellDrillerAnalytics";
import { CABINET_MAKER_LANDING_PATH, cabinetMakerGetStartedHref } from "@/lib/cabinetMakerLinks";
import { trackCabinetMakerEvent } from "@/lib/cabinetMakerAnalytics";
import { AUCTIONEER_LANDING_PATH, auctioneerGetStartedHref } from "@/lib/auctioneerLinks";
import { trackAuctioneerEvent } from "@/lib/auctioneerAnalytics";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Your Website", path: "/services" },
  { name: "Our Process", path: "/how-it-works" },
  { name: "Portfolio", path: "/featured-projects" },
  { name: "Pricing", path: "/pricing" },
  { name: "About", path: "/about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // On campaign landing pages only, the booking CTA is context-specific;
  // every other page keeps the standard label and destination.
  const isRealtorLanding = location === REALTOR_LANDING_PATH;
  const isWellDrillerLanding = location === WELL_DRILLER_LANDING_PATH;
  const isCabinetMakerLanding = location === CABINET_MAKER_LANDING_PATH;
  const isAuctioneerLanding = location === AUCTIONEER_LANDING_PATH;
  const bookingHref = isRealtorLanding
    ? realtorGetStartedHref("header")
    : isWellDrillerLanding
      ? wellDrillerGetStartedHref("header_cta")
      : isCabinetMakerLanding
        ? cabinetMakerGetStartedHref("header")
        : isAuctioneerLanding
          ? auctioneerGetStartedHref("header")
          : "/get-started";
  const bookingLabel = isRealtorLanding
    ? "Get Your Real Estate Website + IDX Plan"
    : isWellDrillerLanding || isCabinetMakerLanding || isAuctioneerLanding
      ? "Request My Free Custom Demo"
      : "Get Your Free Homepage Direction";
  // The navbar CTA counts as a demo CTA on the campaign landing pages.
  const trackBookingCta = () => {
    if (isWellDrillerLanding) {
      trackWellDrillerEvent("well_driller_demo_cta_click", {
        cta_placement: "header_cta",
      });
    }
    if (isCabinetMakerLanding) {
      trackCabinetMakerEvent("cabinet_maker_hero_cta_click", {
        cta_placement: "header",
      });
    }
    if (isAuctioneerLanding) {
      trackAuctioneerEvent("auctioneer_hero_cta_click", {
        cta_placement: "header",
      });
    }
  };
  // Opens the quick booking modal in place; falls back to navigation for
  // middle/modifier clicks (and when the provider is absent).
  const bookingClick = useBookingCtaClick(bookingHref);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-[#0F0F0F] shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
            : "bg-transparent"
        )}
      >
        {/* Top row: brand, social, contact and booking */}
        <div
          className={cn(
            "px-6 md:px-12 transition-all duration-300",
            isScrolled ? "py-3 md:py-1.5" : "py-4 md:py-3"
          )}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center group flex-shrink-0">
              <img
                src={`${import.meta.env.BASE_URL}logo-horizontal.png`}
                alt="Graylock Digital"
                className={cn(
                  "h-8 w-auto group-hover:opacity-90 transition-all duration-300",
                  isScrolled ? "md:h-9" : "md:h-11"
                )}
              />
            </Link>

            <div className="hidden md:flex items-center gap-4 lg:gap-6 flex-shrink-0">
              <SocialLinks />
              <span className="hidden lg:block h-7 w-px bg-white/15" aria-hidden="true" />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="hidden xl:block text-offwhite/90 hover:text-orange font-sans text-sm transition-colors whitespace-nowrap"
              >
                {CONTACT_EMAIL}
              </a>
              <a
                href={`tel:${CONTACT_PHONE_TEL}`}
                className="hidden lg:flex items-center gap-2 text-offwhite hover:text-orange font-sans font-bold text-base transition-colors whitespace-nowrap"
              >
                <Phone size={15} aria-hidden="true" />
                {CONTACT_PHONE_DISPLAY}
              </a>
              <Link
                href={bookingHref}
                onClick={(e) => {
                  trackBookingCta();
                  bookingClick?.(e);
                }}
                className="cta-shimmer bg-orange text-white text-sm font-bold px-5 py-2.5 rounded hover:bg-orange/90 transition-all duration-300 shadow-[0_2px_12px_rgba(232,93,38,0.25)] hover:shadow-[0_4px_20px_rgba(232,93,38,0.4)] hover:-translate-y-0.5 whitespace-nowrap"
              >
                {bookingLabel}
              </Link>
            </div>

            <button
              className="md:hidden text-offwhite hover:text-orange transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Second row: page links (desktop and tablet) */}
        <div className="hidden md:block border-y border-white/10 bg-white/[0.05] px-6 md:px-12">
          <div
            className={cn(
              "max-w-7xl mx-auto flex items-center justify-center gap-7 lg:gap-12 transition-all duration-300",
              isScrolled ? "h-9" : "h-11"
            )}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={cn(
                  "text-[15px] font-sans font-semibold tracking-[0.01em] transition-all duration-300 relative whitespace-nowrap",
                  location === link.path
                    ? "text-orange"
                    : "text-offwhite/90 hover:text-orange"
                )}
              >
                {link.name}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-0.5 bg-orange transition-all duration-300",
                    location === link.path ? "w-full" : "w-0"
                  )}
                />
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div
        className={cn(
          "fixed inset-0 bg-[#0F0F0F]/95 backdrop-blur-xl z-40 flex flex-col items-center justify-start pt-24 overflow-y-auto transition-all duration-300 md:hidden",
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col items-center gap-6 text-center pb-12 w-full px-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={cn(
                "text-2xl font-display uppercase tracking-widest",
                location === link.path
                  ? "text-orange"
                  : "text-offwhite hover:text-orange transition-colors"
              )}
            >
              {link.name}
            </Link>
          ))}

          <Link
            href={bookingHref}
            onClick={(e) => {
              trackBookingCta();
              bookingClick?.(e);
              // Intercepted → close the menu ourselves (no navigation happens).
              if (e.defaultPrevented) setMobileMenuOpen(false);
            }}
            className="mt-6 cta-shimmer bg-orange text-white font-sans font-bold px-8 py-4 rounded shadow-xl shadow-orange/20"
          >
            {bookingLabel}
          </Link>
          <a
            href={`tel:${CONTACT_PHONE_TEL}`}
            className="mt-2 flex items-center gap-2 text-offwhite/90 hover:text-orange font-sans font-semibold text-lg transition-colors"
          >
            <Phone size={18} aria-hidden="true" />
            Tap to Call
          </a>
          <SocialLinks className="gap-4" />
        </div>
      </div>
    </>
  );
}
