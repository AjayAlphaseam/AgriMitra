import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import MissionVision from "./components/MissionVision";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <MissionVision />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
