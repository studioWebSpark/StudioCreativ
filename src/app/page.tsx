import Header from "@/components/Header";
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
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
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
          <Comparison />
        </Reveal>
        <Reveal>
          <Realisations />
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
        <Reveal>
          <FinalCta />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
