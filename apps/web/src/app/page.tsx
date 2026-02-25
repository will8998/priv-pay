import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Problem from "@/components/problem";
import Reframe from "@/components/reframe";
import Features from "@/components/features";
import HowItWorks from "@/components/how-it-works";
import Telegram from "@/components/telegram";
import Trust from "@/components/trust";
import UseCases from "@/components/use-cases";
import Developers from "@/components/developers";
import StatsBar from "@/components/stats-bar";
import FAQ from "@/components/faq";
import FinalCta from "@/components/final-cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Reframe />
        <Features />
        <HowItWorks />
        <Telegram />
        <Trust />
        <UseCases />
        <Developers />
        <StatsBar />
        <FAQ />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
