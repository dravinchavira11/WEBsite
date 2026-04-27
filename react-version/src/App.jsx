import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import MobileCallButton from './components/MobileCallButton.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import SignalAnalyzer from './pages/SignalAnalyzer.jsx';

export default function App() {
  const { pathname } = useLocation();
  const isAnalyzer = pathname === '/signal-analyzer';

  return (
    <div className="bg-slate-50 text-slate-900">
      {!isAnalyzer && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signal-analyzer" element={<SignalAnalyzer />} />
      </Routes>
      {!isAnalyzer && <Footer />}
      {!isAnalyzer && <MobileCallButton />}
    </div>
  );
}
