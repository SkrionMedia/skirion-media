
import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';

// Lazy-loaded pages for optimal page load speed & code splitting
const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const Resources = lazy(() => import('./pages/Resources'));
const Contact = lazy(() => import('./pages/Contact'));
const Checklist = lazy(() => import('./pages/Checklist'));
const Agents = lazy(() => import('./pages/Agents'));
const Plans = lazy(() => import('./pages/Plans'));
const AutomationGuide = lazy(() => import('./pages/AutomationGuide'));
const Masterclass = lazy(() => import('./pages/Masterclass'));
const SectorsDetail = lazy(() => import('./pages/SectorsDetail'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-brand-primary/20 border-t-brand-primary animate-spin" />
    </div>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicios" element={<Services />} />
            <Route path="/serveis" element={<Services />} />
            <Route path="/services" element={<Services />} />
            <Route path="/recursos" element={<Resources />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/contacte" element={<Contact />} />
            <Route path="/checklist" element={<Checklist />} />
            <Route path="/diagnostic" element={<Checklist />} />
            <Route path="/diagnostico" element={<Checklist />} />
            <Route path="/agentes-digitales" element={<Agents />} />
            <Route path="/agents-digitals" element={<Agents />} />
            <Route path="/sectors" element={<Agents />} />
            <Route path="/sectores" element={<Agents />} />
            <Route path="/sectors/:sectorId" element={<SectorsDetail />} />
            <Route path="/sectores/:sectorId" element={<SectorsDetail />} />
            <Route path="/planes" element={<Plans />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/recursos/guia-automatizacion" element={<AutomationGuide />} />
            <Route path="/recursos/masterclass-content-engine" element={<Masterclass />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
