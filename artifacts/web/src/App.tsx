import { Switch, Route, Router as WouterRouter, useLocation, Redirect } from "wouter";
import { useEffect, Suspense } from "react";
import { lazyPage } from "@/lib/lazyPage";
import { prerenderBoot } from "@/lib/prerenderBoot";
import { usePageTracking } from "@/hooks/usePageTracking";
import { SiteSettingsProvider } from "@/hooks/SiteSettingsContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Layout } from "@/components/layout/Layout";
import { prefetchNavAssets } from "@/lib/prefetchNavAssets";
import { GlobalSchema } from "@/components/GlobalSchema";
import { BookCallProvider } from "@/components/booking/BookCallContext";
import { BookCallModal } from "@/components/booking/BookCallModal";
import { PromotionProvider } from "@/components/promotion";
import Home from "@/pages/Home";
import HowItWorks from "@/pages/HowItWorks";
import Pricing from "@/pages/Pricing";
import Work from "@/pages/Work";
import About from "@/pages/About";
import FAQ from "@/pages/FAQ";
import GetStarted from "@/pages/GetStarted";
import ContactRedirect from "@/pages/Contact";
import ThankYou from "@/pages/ThankYou";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import AcceptableUsePolicy from "@/pages/AcceptableUsePolicy";
import Sitemap from "@/pages/Sitemap";
import NotFound from "@/pages/not-found";

const AccountantsIndustry = lazyPage(() => import("@/pages/industries/Accountants"));
const Chiropractors = lazyPage(() => import("@/pages/industries/Chiropractors"));
const Dentists = lazyPage(() => import("@/pages/industries/Dentists"));
const Optometrists = lazyPage(() => import("@/pages/industries/Optometrists"));
const PhysicalTherapists = lazyPage(() => import("@/pages/industries/PhysicalTherapists"));
const Physicians = lazyPage(() => import("@/pages/industries/Physicians"));
const Psychologists = lazyPage(() => import("@/pages/industries/Psychologists"));
const IndustrialConstruction = lazyPage(() => import("@/pages/industries/IndustrialConstruction"));
const LocalServiceBusinesses = lazyPage(() => import("@/pages/industries/LocalServiceBusinesses"));
const HomeBuilders = lazyPage(() => import("@/pages/industries/HomeBuilders"));
import Realtors from "@/pages/industries/Realtors";

const WellDrillers = lazyPage(() => import("@/pages/industries/WellDrillers"));
const CabinetMakers = lazyPage(() => import("@/pages/industries/CabinetMakers"));
const Auctioneers = lazyPage(() => import("@/pages/industries/Auctioneers"));
const WebsiteDesignOverview = lazyPage(() => import("@/pages/WebsiteDesignOverview"));
const OurStrategy = lazyPage(() => import("@/pages/strategy/OurStrategy"));
const WebsiteDesign = lazyPage(() => import("@/pages/strategy/WebsiteDesign"));
const SEOPage = lazyPage(() => import("@/pages/strategy/SEO"));
const GoogleBusinessProfilePage = lazyPage(() => import("@/pages/strategy/GoogleBusinessProfile"));
const LeadGenerationPage = lazyPage(() => import("@/pages/strategy/LeadGeneration"));
const BuildFeeWaiverDashboard = lazyPage(() => import("@/pages/admin/BuildFeeWaiverDashboard"));

const lazyRoutes: Record<string, { preload: () => Promise<unknown> }> = {
  "/websites-for-accountants": AccountantsIndustry,
  "/websites-for-chiropractors": Chiropractors,
  "/websites-for-dentists": Dentists,
  "/websites-for-optometrists": Optometrists,
  "/websites-for-physical-therapists": PhysicalTherapists,
  "/websites-for-physicians": Physicians,
  "/websites-for-psychologists": Psychologists,
  "/websites-for-industrial-construction": IndustrialConstruction,
  "/other-service-businesses": LocalServiceBusinesses,
  "/websites-for-home-builders": HomeBuilders,
  "/websites-for-well-drillers": WellDrillers,
  "/websites-for-cabinet-makers": CabinetMakers,
  "/websites-for-auctioneers": Auctioneers,
  "/services": WebsiteDesignOverview,
  "/our-strategy": OurStrategy,
  "/website-design": WebsiteDesign,
  "/seo-for-small-business": SEOPage,
  "/google-business-profile": GoogleBusinessProfilePage,
  "/lead-generation-for-small-business": LeadGenerationPage,
  "/admin/experiments/build-fee-waiver": BuildFeeWaiverDashboard,
};

/** Loads a route's code before the first render (no-op for eager pages). */
export function preloadRoute(path: string) {
  return lazyRoutes[path]?.preload() ?? Promise.resolve();
}

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      // Lazy-loaded pages may not have rendered the target yet — retry briefly.
      let attempts = 0;
      const tryScroll = () => {
        const el = document.getElementById(hash.slice(1));
        if (el) {
          el.scrollIntoView();
        } else if (attempts < 20) {
          attempts += 1;
          setTimeout(tryScroll, 100);
        }
      };
      tryScroll();
    } else if (!prerenderBoot.active) {
      // A visitor may already be reading the prerendered page; don't jump them.
      window.scrollTo(0, 0);
    }
  }, [location]);
  return null;
}

function PageTracker() {
  usePageTracking();
  return null;
}

function NavPrefetcher() {
  useEffect(() => {
    prefetchNavAssets();
  }, []);
  return null;
}

function Router() {
  return (
    <Suspense
      fallback={
        <main className="app-fade-in flex min-h-screen items-center justify-center bg-[#0e1117] px-5 py-16 text-[#f3f1ed]">
          <div className="border border-white/10 bg-[#171b23] px-6 py-5 text-sm text-[#d8dce3] shadow-xl">
            Loading page…
          </div>
        </main>
      }
    >
      <Switch>
        <Route path="/admin/experiments/build-fee-waiver" component={BuildFeeWaiverDashboard} />
        <Route path="/" component={Home} />
        <Route path="/how-it-works" component={HowItWorks} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/featured-projects" component={Work} />
        <Route path="/about" component={About} />
        <Route path="/faq" component={FAQ} />
        <Route path="/get-started" component={GetStarted} />
        <Route path="/contact" component={ContactRedirect} />
        <Route path="/thank-you" component={ThankYou} />
        <Route path="/websites-for-accountants" component={AccountantsIndustry} />
        <Route path="/other-service-businesses" component={LocalServiceBusinesses} />
        <Route path="/websites-for-chiropractors" component={Chiropractors} />
        <Route path="/websites-for-dentists" component={Dentists} />
        <Route path="/websites-for-optometrists" component={Optometrists} />
        <Route path="/websites-for-physical-therapists" component={PhysicalTherapists} />
        <Route path="/websites-for-physicians" component={Physicians} />
        <Route path="/websites-for-psychologists" component={Psychologists} />
        <Route path="/websites-for-industrial-construction" component={IndustrialConstruction} />
        <Route path="/websites-for-home-builders" component={HomeBuilders} />
        <Route path="/websites-for-realtors" component={Realtors} />
        <Route path="/websites-for-well-drillers" component={WellDrillers} />
        <Route path="/websites-for-cabinet-makers" component={CabinetMakers} />
        <Route path="/websites-for-auctioneers" component={Auctioneers} />
        <Route path="/services" component={WebsiteDesignOverview} />
        <Route path="/our-strategy" component={OurStrategy} />
        <Route path="/website-design" component={WebsiteDesign} />
        <Route path="/seo-for-small-business" component={SEOPage} />
        <Route path="/google-business-profile" component={GoogleBusinessProfilePage} />
        <Route path="/lead-generation-for-small-business" component={LeadGenerationPage} />
        <Route path="/terms" component={TermsOfService} />
        <Route path="/privacy" component={PrivacyPolicy} />
        <Route path="/aup" component={AcceptableUsePolicy} />
        <Route path="/sitemap" component={Sitemap} />

        <Route path="/work">{() => <Redirect to="/featured-projects" />}</Route>
        <Route path="/our-work">{() => <Redirect to="/featured-projects" />}</Route>
        <Route path="/strategy">{() => <Redirect to="/our-strategy" />}</Route>
        <Route path="/terms-of-service">{() => <Redirect to="/terms" />}</Route>
        <Route path="/privacy-policy">{() => <Redirect to="/privacy" />}</Route>
        <Route path="/acceptable-use-policy">{() => <Redirect to="/aup" />}</Route>

        <Route path="/home-builders">{() => <Redirect to="/websites-for-home-builders" />}</Route>
        <Route path="/contractors">{() => <Redirect to="/websites-for-industrial-construction" />}</Route>
        <Route path="/accountants">{() => <Redirect to="/websites-for-accountants" />}</Route>
        <Route path="/funnel-pages">{() => <Redirect to="/our-strategy" />}</Route>
        <Route path="/home-builders-playbook/thank-you">{() => <Redirect to="/" />}</Route>
        <Route path="/home-builders-playbook">{() => <Redirect to="/" />}</Route>

        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function SiteContent() {
  const [location] = useLocation();
  if (location.startsWith("/admin/")) {
    return <Router />;
  }
  return (
    <PromotionProvider>
      <PageTracker />
      <NavPrefetcher />
      <Layout>
        <Router />
      </Layout>
      <BookCallModal />
    </PromotionProvider>
  );
}

function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")} ssrPath={ssrPath}>
            <GlobalSchema />
            <ScrollToTop />
            <SiteSettingsProvider>
              <BookCallProvider>
                <SiteContent />
              </BookCallProvider>
            </SiteSettingsProvider>
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
