import Hero from "@/components/Hero";
import JourneyMap from "@/components/JourneyMap";
import Problems from "@/components/Problems";
import WorksForYou from "@/components/WorksForYou";
import Pricing from "@/components/Pricing";
import WhatYouPay from "@/components/WhatYouPay";
import Steps from "@/components/Steps";
import Comparison from "@/components/Comparison";
import Realisations from "@/components/Realisations";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Reveal from "@/components/Reveal";
import { faqs } from "@/data/faqs";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <Reveal>
        <JourneyMap />
      </Reveal>
      <Reveal>
        <Problems />
      </Reveal>
      <Reveal>
        <WorksForYou />
      </Reveal>
      <Reveal>
        <Pricing />
      </Reveal>
      <Reveal>
        <WhatYouPay />
      </Reveal>
      <Reveal>
        <Steps />
      </Reveal>
      <Reveal>
        <Realisations />
      </Reveal>
      <Reveal>
        <Comparison />
      </Reveal>
      <Reveal>
        <Faq />
      </Reveal>
      <Reveal>
        <FinalCta />
      </Reveal>
    </>
  );
}
