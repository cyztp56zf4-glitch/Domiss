import { JsonLd } from "@/components/json-ld";
import { Audience } from "@/components/sections/audience";
import { Calculator } from "@/components/sections/calculator";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Included } from "@/components/sections/included";
import { Industries } from "@/components/sections/industries";
import { Portfolio } from "@/components/sections/portfolio";
import { Pricing } from "@/components/sections/pricing";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { faqLd, serviceLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <Hero />
      <Audience />
      <Included />
      <Pricing />
      <Industries />
      <Calculator />
      <Process />
      <Portfolio />
      <Testimonials />
      <Faq />
      <Contact />
      <JsonLd data={[serviceLd(), faqLd()]} />
    </>
  );
}
