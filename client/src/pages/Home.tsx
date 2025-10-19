import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutFounder from "@/components/AboutFounder";
import PortfolioCompanies from "@/components/PortfolioCompanies";
import PricingPlans from "@/components/PricingPlans";
import TrustedPartners from "@/components/TrustedPartners";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <AboutFounder />
        <PortfolioCompanies />
        <PricingPlans />
        <TrustedPartners />
        <ContactSection />
      </main>
      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; 2025 BrandVentures. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
