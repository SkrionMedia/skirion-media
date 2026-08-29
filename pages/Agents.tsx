import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import SEO from '../components/SEO';
import { 
  Building2, 
  Stethoscope, 
  Hotel, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Layers, 
  Clock, 
  HelpCircle,
  Compass
} from 'lucide-react';
import BackgroundGrid from '../components/BackgroundGrid';

interface SectorItem {
  id: string;
  tag: string;
  title: string;
  path: string;
  pain: string;
  solution: string;
  metrics: string;
  cta: string;
}

const sectorImages: Record<string, string> = {
  hotels: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
  real_estate: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  clinics: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop"
};

const sectorIcons: Record<string, React.ReactNode> = {
  hotels: <Hotel className="w-6 h-6 text-brand-primary" />,
  real_estate: <Building2 className="w-6 h-6 text-brand-primary" />,
  clinics: <Stethoscope className="w-6 h-6 text-brand-primary" />
};

const Agents: React.FC = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const rawSectors = t('agents_page.sectors_section.items', { returnObjects: true });
  const sectors: SectorItem[] = Array.isArray(rawSectors) ? rawSectors : [];

  return (
    <div className="relative text-white pt-4 pb-12 md:pt-8 md:pb-16 min-h-screen">
      <SEO 
        title={t('seo.sectors_title')}
        description={t('seo.sectors_description')}
        keywords={t('seo.sectors_keywords')}
        path="/sectors"
      />
      
      <BackgroundGrid />
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-0">
        <div className="absolute top-[8%] left-[15%] w-[500px] h-[500px] bg-brand-primary/5 blur-[160px] rounded-full" />
        <div className="absolute top-[45%] right-[10%] w-[600px] h-[600px] bg-brand-primary/8 blur-[200px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* HERO SECTION */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="text-center mb-12 md:mb-16 max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-primary text-xs font-black uppercase tracking-widest mb-6">
            <Compass className="w-3.5 h-3.5" />
            <span>{t('agents_page.badge', 'ESPECIALIZACIÓN SECTORIAL')}</span>
          </motion.div>

          <motion.h1 
            variants={itemVariants} 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 uppercase tracking-tight leading-[1.1] text-white"
          >
            {t('agents_page.hero.title')}
          </motion.h1>

          <motion.p 
            variants={itemVariants} 
            className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light"
          >
            {t('agents_page.hero.subtitle')}
          </motion.p>
        </motion.div>

        {/* 3 CORE SECTORS GRID */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="mb-16 md:mb-24"
        >
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-3">
              {t('agents_page.sectors_section.title', 'Els 3 Sectors On Generem Màxim Impacte')}
            </h2>
            <p className="text-gray-400 text-sm sm:text-base font-light max-w-2xl mx-auto">
              {t('agents_page.sectors_section.subtitle', 'Descobreix les nostres solucions verticals amb pàgina d\'especialització i arquitectura dedicada.')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {sectors.map((sector) => {
              const imgUrl = sectorImages[sector.id] || sectorImages.hotels;
              const icon = sectorIcons[sector.id] || <Sparkles className="w-6 h-6 text-brand-primary" />;

              return (
                <motion.div 
                  key={sector.id}
                  variants={itemVariants}
                  className="group relative rounded-3xl bg-[#0d1117] border border-white/10 hover:border-brand-primary/40 transition-all duration-500 overflow-hidden flex flex-col justify-between shadow-2xl hover:shadow-[0_0_30px_rgba(0,82,255,0.15)]"
                >
                  {/* Card Header with Real Photo & Overlay */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden shrink-0">
                    <img 
                      src={imgUrl} 
                      alt={sector.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-90"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/60 to-transparent" />
                    
                    {/* Badge top-left */}
                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-black/75 backdrop-blur-md rounded-full border border-white/15 text-[11px] font-bold tracking-wider uppercase text-white">
                      {icon}
                      <span>{sector.tag}</span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-4 group-hover:text-brand-primary transition-colors">
                        {sector.title}
                      </h3>

                      {/* Pain Point */}
                      <div className="mb-4 pb-4 border-b border-white/5">
                        <span className="text-[11px] font-black uppercase tracking-widest text-red-400/90 block mb-1">
                          El Colze d'Ampolla
                        </span>
                        <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                          {sector.pain}
                        </p>
                      </div>

                      {/* Solution */}
                      <div className="mb-6">
                        <span className="text-[11px] font-black uppercase tracking-widest text-brand-primary block mb-1">
                          Solució Integrada SKIRION
                        </span>
                        <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                          {sector.solution}
                        </p>
                      </div>
                    </div>

                    <div>
                      {/* Metric Tag */}
                      <div className="p-3 bg-brand-primary/10 border border-brand-primary/25 rounded-xl flex items-center gap-2 text-brand-primary text-xs font-bold mb-6">
                        <TrendingUp className="w-4 h-4 shrink-0" />
                        <span className="leading-snug">{sector.metrics}</span>
                      </div>

                      {/* Action Link */}
                      <Link 
                        to={sector.path}
                        className="w-full py-3.5 px-5 bg-white/10 hover:bg-brand-primary hover:text-black rounded-xl text-white text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-between group/btn cursor-pointer"
                      >
                        <span>{sector.cta}</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* OTHER SECTORS SECTION */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="mb-16 md:mb-24 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-white/[0.03] to-white/[0.01] border border-white/10 relative overflow-hidden"
        >
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-brand-primary/10 blur-[100px] pointer-events-none" />
          
          <div className="grid lg:grid-cols-3 gap-8 items-center relative z-10">
            <div className="lg:col-span-2 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-brand-primary text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Sectorització a Mida</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                {t('agents_page.other_sectors.title', '¿Tu negocio pertenece a otro sector?')}
              </h3>
              <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed max-w-2xl">
                {t('agents_page.other_sectors.desc', 'El nostre nucli d\'automatització, agents digitals i enginyeria web s\'adapta a despatxos professionals, concessions, e-commerce, acadèmies i empreses de serveis B2B.')}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row lg:flex-col gap-4">
              <Link 
                to="/contacto"
                className="px-6 py-4 bg-brand-primary text-black rounded-full font-black text-xs uppercase tracking-widest text-center hover:scale-105 transition-all shadow-lg shadow-brand-primary/25 cursor-pointer"
              >
                {t('agents_page.other_sectors.cta', 'Demanar estudi a mida')}
              </Link>
              <Link 
                to="/checklist"
                className="px-6 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-black text-xs uppercase tracking-widest text-center border border-white/10 transition-colors cursor-pointer"
              >
                {t('agents_page.connectors.audit_cta', 'Fer Diagnòstic')}
              </Link>
            </div>
          </div>
        </motion.div>

        {/* CONNECTORS TO CORE SERVICES & METHOD */}
        <div className="mb-16 md:mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link 
              to="/servicios"
              className="p-6 md:p-8 bg-white/[0.02] border border-white/10 hover:border-brand-primary/40 rounded-3xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-brand-primary text-[10px] font-black uppercase tracking-widest block mb-2">
                  {t('agents_page.connectors.services_cta', 'Veure Què Fem')}
                </span>
                <h4 className="text-lg font-bold text-white group-hover:text-brand-primary transition-colors">
                  {t('agents_page.connectors.services_title', '¿Vols veure el catàleg complet de serveis?')}
                </h4>
                <p className="text-gray-400 text-xs sm:text-sm mt-2 font-light leading-relaxed">
                  {t('agents_page.connectors.services_desc', 'Descobreix els nostres serveis d\'agents autònoms, automatització de processos, disseny web GEO i produccions 3D.')}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand-primary">
                <span>{t('agents_page.connectors.services_cta', 'Veure Què Fem')}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link 
              to="/planes"
              className="p-6 md:p-8 bg-white/[0.02] border border-white/10 hover:border-brand-primary/40 rounded-3xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-brand-primary text-[10px] font-black uppercase tracking-widest block mb-2">
                  {t('agents_page.connectors.method_cta', 'Veure Plans i Mètode')}
                </span>
                <h4 className="text-lg font-bold text-white group-hover:text-brand-primary transition-colors">
                  {t('agents_page.connectors.method_title', 'Com és el procés d\'activació?')}
                </h4>
                <p className="text-gray-400 text-xs sm:text-sm mt-2 font-light leading-relaxed">
                  {t('agents_page.connectors.method_desc', 'Coneix el nostre mètode de treball estructurat en 30 dies.')}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand-primary">
                <span>{t('agents_page.connectors.method_cta', 'Veure Plans i Mètode')}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link 
              to="/checklist"
              className="p-6 md:p-8 bg-white/[0.02] border border-white/10 hover:border-brand-primary/40 rounded-3xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-brand-primary text-[10px] font-black uppercase tracking-widest block mb-2">
                  {t('agents_page.connectors.audit_cta', 'Fes el Diagnòstic')}
                </span>
                <h4 className="text-lg font-bold text-white group-hover:text-brand-primary transition-colors">
                  {t('agents_page.connectors.audit_title', 'Avalua el teu negoci gratis')}
                </h4>
                <p className="text-gray-400 text-xs sm:text-sm mt-2 font-light leading-relaxed">
                  {t('agents_page.connectors.audit_desc', 'Descobreix els punts de fuga del teu negoci amb el nostre checklist de diagnòstic.')}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand-primary">
                <span>{t('agents_page.connectors.audit_cta', 'Fes el Diagnòstic')}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>

        {/* FINAL CTA SECTION */}
        <motion.div 
          id="diagnostico"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-6 uppercase tracking-tight leading-tight text-white">
            {t('agents_page.final_cta.title', 'PREPARAT PER ESCALAR LA RENDIBILITAT DEL TEU SECTOR?')}
          </motion.h2>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link 
              to="/contacto"
              className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-brand-primary text-black rounded-full font-black text-xs sm:text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-brand-primary/20 cursor-pointer"
            >
              {t('agents_page.final_cta.button1', 'Sol·licitar Diagnòstic')}
            </Link>
          </motion.div>
          
          <motion.div variants={itemVariants} className="pt-8 border-t border-white/5">
            <p className="text-gray-500 font-black text-xs uppercase tracking-widest mb-4">
              {t('agents_page.final_cta.direct_title', 'O PARLA DIRECTAMENT AMB EL NOSTRE EQUIP')}
            </p>
            <a 
              href="mailto:info@skirionmedia.com"
              className="inline-flex w-full sm:w-auto items-center justify-center space-x-3 text-white hover:text-brand-primary transition-colors group px-6 py-3.5 border border-white/10 rounded-full hover:border-brand-primary/50 text-center text-xs uppercase tracking-widest font-black"
            >
              <span>{t('agents_page.final_cta.button2', 'Contactar per Correu')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Agents;
