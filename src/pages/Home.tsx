import { Hero } from "../components/Hero";
import { Showcase } from "../components/Showcase";
import { Process } from "../components/Process";
import { Proof } from "../components/Proof";
import { CTA } from "../components/CTA";
import { OfferTrust } from "../components/home/OfferTrust";
import { Products } from "../components/home/Products";
import { Industries, WhyUs } from "../components/home/WhyIndustries";
import { Faq } from "../components/home/Faq";
import { HealthCheck } from "../components/home/HealthCheck";

export function Home() {
  return (
    <>
      <Hero />
      <OfferTrust />
      <Showcase />
      <Products />
      <Process />
      <HealthCheck />
      <Industries />
      <WhyUs />
      <Proof />
      <Faq />
      <CTA />
    </>
  );
}
