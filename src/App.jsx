
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from "./components/gallery";
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';

import VoiceProcess from './pages/VoiceProcess';
import Internships from './pages/Internships';

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Process />
      <Contact />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/voice-process" element={<VoiceProcess />} />
      <Route path="/internships" element={<Internships />} />
    </Routes>
  );
}

export default App;
