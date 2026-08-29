
import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import BackgroundGrid from './BackgroundGrid';
import VirtualAssistant from './VirtualAssistant';
import LoadingScreen from './LoadingScreen';
import BookVisitModal from './BookVisitModal';
import CVModal from './CVModal';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, ArrowLeft, Briefcase, Send, Sparkles, Copy, Check, ExternalLink, X, MessageSquare } from 'lucide-react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleOpenBookModal = () => setIsBookModalOpen(true);
    const handleOpenCVModal = () => setIsCVModalOpen(true);
    window.addEventListener('open-book-modal', handleOpenBookModal);
    window.addEventListener('open-cv-modal', handleOpenCVModal);
    return () => {
      window.removeEventListener('open-book-modal', handleOpenBookModal);
      window.removeEventListener('open-cv-modal', handleOpenCVModal);
    };
  }, []);

  const email = t('footer.email', 'info@skirionmedia.com');
  const subject = t('footer.careers.subject', 'VULL TREBALLAR AMB VOSALTRES');
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCVButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsCVModalOpen(true);
  };
  
  return (
    <div className="min-h-screen text-white selection:bg-brand-primary/30">
      <LoadingScreen />
      <BackgroundGrid />
      <Navbar />
      <VirtualAssistant />
      <main className="relative z-10 transition-[padding-top] duration-300 ease-in-out" style={{ paddingTop: 'var(--navbar-height, 140px)' }}>{children}</main>
      
      {/* Persistant Global Watermark */}
      <div className="fixed inset-0 flex items-center justify-center opacity-[0.12] pointer-events-none z-0">
        <img 
          src="/logok.png" 
          alt="" 
          className="w-[80%] max-w-5xl h-auto object-contain drop-shadow-[0_0_80px_rgba(0,82,255,0.4)]"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Back Button for Mobile */}
      {!isHome && (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => {
            if (window.history.length > 2 && window.history.state?.idx > 0) {
              navigate(-1);
            } else {
              navigate('/');
            }
          }}
          className="fixed bottom-6 left-4 z-[99] px-4 py-3 bg-brand-primary text-black rounded-full shadow-[0_10px_30px_rgba(0,82,255,0.5)] lg:hidden flex items-center justify-center gap-2 font-black uppercase text-xs tracking-wider border border-white/20 active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>{t('common.back', 'Tornar')}</span>
        </motion.button>
      )}

      <footer className="py-20 md:py-24 border-t border-white/10 px-6 bg-black relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
          {/* LEFT: LOGO & PHRASE & SOCIALS */}
          <div className="flex flex-col items-start space-y-8 lg:w-1/3">
            <Link to="/" className="flex items-center space-x-5 group">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/5 rounded-2xl md:rounded-3xl flex items-center justify-center overflow-hidden border border-white/10 shadow-2xl group-hover:border-brand-primary/40 transition-colors">
                <img 
                  src="/logok.png" 
                  alt="SKIRION Media Group Logo" 
                  className="w-full h-full object-contain p-1.5"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xl md:text-2xl font-black tracking-tighter uppercase text-white group-hover:text-brand-primary transition-colors">
                SKIRION<span className="text-brand-primary">.MEDIA</span>
              </span>
            </Link>
            
            <div className="text-neutral-300 font-medium text-lg md:text-xl tracking-tight leading-relaxed whitespace-pre-line w-full max-w-md">
              {t('footer.phrase')}
            </div>

            {/* SOCIAL PROFILES (CRITICAL FOR GOOGLE BRAND ENTITY RECOGNITION & SAMEAS) */}
            <div className="flex flex-col space-y-3 pt-2">
              <span className="text-xs uppercase tracking-[0.2em] font-black text-brand-primary">
                {t('footer.follow_us', 'Xarxes Oficials')}
              </span>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <a 
                  href="https://www.linkedin.com/in/skirion-media-71ab39427/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="LinkedIn SKIRION Media Group"
                  className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-brand-primary/50 hover:bg-brand-primary/10 text-neutral-300 hover:text-white transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-wider shrink-0"
                >
                  <svg className="w-4 h-4 fill-current text-brand-primary shrink-0" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 0 0-1.6 1.6 1.6 1.6 0 0 0 1.6 1.6 1.6 1.6 0 0 0 1.6-1.6 1.6 1.6 0 0 0-1.6-1.6Z"/>
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a 
                  href="https://www.instagram.com/skirionmedia/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Instagram SKIRION Media Group"
                  className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-pink-500/50 hover:bg-pink-500/10 text-neutral-300 hover:text-white transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-wider shrink-0"
                >
                  <svg className="w-4 h-4 fill-current text-pink-400 shrink-0" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span>Instagram</span>
                </a>
                <a 
                  href="https://wa.me/34644869615" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="WhatsApp SKIRION"
                  className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-green-500/50 hover:bg-green-500/10 text-neutral-300 hover:text-white transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-wider shrink-0"
                >
                  <MessageSquare size={16} className="text-green-400 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
          
          {/* RIGHT: MENU GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-16 lg:w-2/3 lg:pt-4">
            {/* SOLUTIONS */}
            <div className="flex flex-col space-y-5">
              <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] border-b border-brand-primary/30 pb-3 inline-block">
                <span>{t('footer.menu.solutions.title')}</span>
              </h4>
              <ul className="flex flex-col space-y-2.5">
                {[
                  { label: t('nav.services', 'Què Fem? / Serveis'), path: '/servicios' },
                  { label: t('nav.agents', 'Agents Digitals IA 24/7'), path: '/agentes-digitales' },
                  { label: t('verticals.hotels.name', 'Hotels i Càmpings'), path: '/sectors/hotels' },
                  { label: t('verticals.real_estate.name', 'Immobiliària & Tours 3D'), path: '/sectors/real-estate' },
                  { label: t('verticals.clinics.name', 'Clíniques Privades'), path: '/sectors/clinics' },
                ].map((item, i) => (
                  <li key={i}>
                    <Link 
                      to={item.path} 
                      className="text-neutral-400 hover:text-white hover:translate-x-1 transition-all text-sm font-medium tracking-tight block py-0.5"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COMPANY */}
            <div className="flex flex-col space-y-5">
              <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] border-b border-brand-primary/30 pb-3 inline-block">
                <span>{t('footer.menu.company.title')}</span>
              </h4>
              <ul className="flex flex-col space-y-2.5">
                {[
                  { label: t('nav.plans', 'Mètode i Plans d\'Activació'), path: '/planes' },
                  { label: t('nav.diagnostic', 'Diagnòstic de Fugues'), path: '/checklist' },
                  { label: t('nav.resources', 'Recursos i Guies'), path: '/recursos' },
                  { label: 'Guia d\'Automatització', path: '/recursos/guia-automatizacion' },
                  { label: 'Masterclass Content Engine', path: '/recursos/masterclass-content-engine' },
                ].map((item, i) => (
                  <li key={i}>
                    <Link 
                      to={item.path} 
                      className="text-neutral-400 hover:text-white hover:translate-x-1 transition-all text-sm font-medium tracking-tight block py-0.5"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT & DIRECT ACTION */}
            <div className="flex flex-col space-y-5">
              <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] border-b border-brand-primary/30 pb-3 inline-block">
                <span>{t('footer.menu.contact.title')}</span>
              </h4>
              <ul className="flex flex-col space-y-3">
                <li>
                  <Link 
                    to="/contacto"
                    className="text-neutral-400 hover:text-white hover:translate-x-1 transition-all text-sm font-medium tracking-tight block"
                  >
                    {t('nav.contact', 'Formulari de Contacte')}
                  </Link>
                </li>
                <li>
                  <button 
                    onClick={() => setIsBookModalOpen(true)}
                    className="text-brand-primary hover:text-white hover:translate-x-1 transition-all text-sm font-bold tracking-tight block text-left cursor-pointer"
                  >
                    {t('contact.calendar_title', 'Reservar Anàlisi 1 a 1')}
                  </button>
                </li>
                <li className="pt-2 border-t border-white/5 flex flex-col space-y-2">
                  <a 
                    href="tel:+34644869615"
                    className="text-xs text-neutral-300 hover:text-brand-primary font-mono tracking-tighter flex items-center gap-2 transition-colors"
                  >
                    <Phone size={13} className="text-brand-primary" />
                    <span>+34 644 86 96 15</span>
                  </a>
                  <a 
                    href="mailto:info@skirionmedia.com"
                    className="text-xs text-neutral-300 hover:text-brand-primary font-mono tracking-tighter flex items-center gap-2 transition-colors"
                  >
                    <Mail size={13} className="text-brand-primary" />
                    <span>info@skirionmedia.com</span>
                  </a>
                  <div className="text-[11px] text-neutral-500 font-mono pt-1">
                    Barcelona · Girona · Catalunya
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CAREERS / WORK WITH US BANNER */}
        <div className="max-w-7xl mx-auto mt-16 pt-12 border-t border-white/10">
          <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-r from-brand-primary/15 via-white/[0.04] to-white/[0.01] border border-brand-primary/30 flex flex-col lg:flex-row items-center justify-between gap-8 group hover:border-brand-primary/60 transition-all duration-300 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="flex flex-col space-y-3 max-w-2xl text-center lg:text-left z-10">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-brand-primary text-xs font-mono font-bold uppercase tracking-widest">
                <Sparkles size={14} className="animate-pulse" />
                <span>{t('footer.careers.badge', 'Úneix-te al nostre equip')}</span>
              </div>
              <h3 className="text-xl md:text-2xl font-black tracking-tight text-white uppercase">
                {t('footer.careers.title', 'VOLS TREBALLAR AMB NOSALTRES?')}
              </h3>
              <p className="text-neutral-200 text-sm md:text-base font-normal leading-relaxed">
                {t('footer.careers.desc', 'No ens interessa la teva experiència professional, sinó que valorem la teva actitud i coneixements.')}
              </p>
            </div>
            <button
              onClick={handleCVButtonClick}
              className="z-10 px-8 py-4 rounded-full bg-brand-primary text-black font-black text-xs md:text-sm uppercase tracking-widest hover:bg-white hover:scale-[1.03] active:scale-95 transition-all shadow-xl flex items-center gap-3 shrink-0 cursor-pointer"
            >
              <Briefcase size={18} />
              <span>{t('footer.careers.button', "DEIXA'NS EL TEU CV")}</span>
              <Send size={16} />
            </button>
          </div>
        </div>

        {/* BOTTOM NOTE & INDEXING BADGES */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="text-neutral-400 font-medium text-xs tracking-wider">
            SKIRION.MEDIA · Agencia Digital de IA & Automatización · © {new Date().getFullYear()}
          </div>
          <div className="flex items-center gap-6 text-xs text-neutral-400">
            <Link to="/servicios" className="hover:text-white transition-colors font-medium">Serveis</Link>
            <Link to="/agentes-digitales" className="hover:text-white transition-colors font-medium">Agents Digitals</Link>
            <Link to="/planes" className="hover:text-white transition-colors font-medium">Plans</Link>
            <Link to="/contacto" className="hover:text-white transition-colors font-medium">Contacte</Link>
          </div>
        </div>
      </footer>

      {/* CV / CAREERS SUBMISSION MODAL */}
      <CVModal 
        isOpen={isCVModalOpen} 
        onClose={() => setIsCVModalOpen(false)} 
      />

      <BookVisitModal 
        isOpen={isBookModalOpen} 
        onClose={() => setIsBookModalOpen(false)} 
      />
    </div>
  );
};

export default Layout;
