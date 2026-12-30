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
      const t = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return () => clearTimeout(t);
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
