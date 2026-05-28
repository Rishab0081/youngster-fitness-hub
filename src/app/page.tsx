import { AboutSection } from "@/components/sections/AboutSection";
import { BmiCalculator } from "@/components/sections/BmiCalculator";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CustomCursor } from "@/components/site/CustomCursor";
import { Footer } from "@/components/site/Footer";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import { Navbar } from "@/components/site/Navbar";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { brand } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: brand.name,
  description:
    "Premium fitness training, cardio, crossfit, strength and transformation programs.",
  telephone: brand.phones,
  priceRange: "\u20B9\u20B9",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "101 1st Floor Govind Apartment, Near Tandool Bazar",
      addressLocality: "Chandansar, Virar East",
      addressRegion: "Maharashtra",
      addressCountry: "IN"
    },
    {
      "@type": "PostalAddress",
      streetAddress: "101 1st Floor Parth Plaza, Gaskopri Naka",
      addressLocality: "Narayan Nagar, Gaskopri",
      addressRegion: "Maharashtra",
      addressCountry: "IN"
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <GallerySection />
        <AboutSection />
        <PricingSection />
        <BmiCalculator />
        <TestimonialsSection />
        <BranchesSection />
        <CtaBanner />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
