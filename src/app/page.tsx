import Header from "@/components/Header";
import Hero from "@/components/Hero";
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

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Problems />
        <WorksForYou />
        <Pricing />
        <WhatYouPay />
        <Steps />
        <Comparison />
        <Realisations />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
