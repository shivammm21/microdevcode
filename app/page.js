import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import SupportedFrameworks from "./components/SupportedFrameworks";
import ProblemShowcase from "./components/ProblemShowcase";
import WhyMicroDev from "./components/WhyMicroDev";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <SupportedFrameworks />
      <ProblemShowcase />
      <WhyMicroDev />
      <Footer />
    </main>
  );
}
