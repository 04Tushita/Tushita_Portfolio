import React, { useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import Home from './pages/Home';
import CaseStudy from './pages/CaseStudy';
import About from './pages/About';
import { Nav, Footer } from './components/Layout';
import { LightboxProvider, Sparkles } from './components/ui';
import Intro from './components/Intro';

// Old URLs (/project/...) keep working after the redesign.
const legacy = { merlin: 'merlin', 'butterfly-project': 'silent-wings', 'library-project': 'design-library' };
function LegacyRedirect() {
  const { id } = useParams();
  return <Navigate to={legacy[id] ? `/work/${legacy[id]}` : '/'} replace />;
}

// Scroll to top on page change, or to #section when the link has a hash.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (hash) {
      // land on the section directly (under the nav), and re-aim while images above it load
      const aim = () => {
        const el = document.getElementById(hash.slice(1));
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'instant' });
      };
      const ts = [60, 400, 1000].map((ms) => setTimeout(aim, ms));
      const stop = () => ts.forEach(clearTimeout);
      window.addEventListener('wheel', stop, { once: true, passive: true });
      window.addEventListener('touchstart', stop, { once: true, passive: true });
      return () => { stop(); window.removeEventListener('wheel', stop); window.removeEventListener('touchstart', stop); };
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function Page() {
  const { pathname } = useLocation();
  return (
    <main key={pathname} className="page">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:id" element={<CaseStudy />} />
        <Route path="/about" element={<About />} />
        <Route path="/project/:id" element={<LegacyRedirect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LightboxProvider>
        <ScrollManager />
        <Sparkles />
        <a href="#work" className="skip">Skip to work</a>
        <Nav />
        <Intro />
        <Page />
        <Footer />
      </LightboxProvider>
    </BrowserRouter>
  );
}
