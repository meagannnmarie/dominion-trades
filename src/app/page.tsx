import { Header } from "@/components/header";
import { ScrollToTop } from "@/components/scroll-to-top";
import { Hero } from "@/components/sections/hero";
import { Paths } from "@/components/sections/paths";
import { WhyDominion } from "@/components/sections/why-dominion";
import { MeetEmond } from "@/components/sections/meet-emond";
import { MemberBenefits } from "@/components/sections/member-benefits";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Hero />
        <Paths />
        <WhyDominion />
        <MeetEmond />
        <MemberBenefits />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
