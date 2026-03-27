import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import VisionMission from './components/VisionMission';
import Solutions from './components/Solutions';
import HowItWorks from './components/HowItWorks';
import TechShowcase from './components/TechShowcase';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

function App() {
  return (
    <>
      {/* Background Grid */}
      <div className="fixed inset-0 z-[-1] bg-grid-pattern pointer-events-none" />

      {/* Top Gradient Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-azure-500/10 blur-[120px] pointer-events-none z-[-1]" />
      <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent-500/10 blur-[120px] pointer-events-none z-[-1]" />

      <Navbar />
      <Hero />
      <Stats />
      <VisionMission />
      <Solutions />
      <HowItWorks />
      <TechShowcase />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
    </>
  );
}

export default App;
