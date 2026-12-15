import Brand from "@/components/Brand";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Pipeline from "@/components/Pipeline";
import Team from "@/components/Team";
import Technology from "@/components/Technology";
import Vision from "@/components/Vision";

export default function Home() {
  return (
    <main className="pt-24 md:pt-28">
      <Hero />
      <Vision />
      <Technology />
      <Pipeline />
      <Brand />
      <Team />
      <Contact />
      <Footer />
    </main>
  );
}