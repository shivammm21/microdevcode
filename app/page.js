import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import ProblemShowcase from "./components/ProblemShowcase";
import WhyMicroDev from "./components/WhyMicroDev";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <ProblemShowcase />
      <WhyMicroDev />
      <Footer />
    </main>
  );
}
