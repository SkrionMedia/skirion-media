
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Loader2, Send, Calendar, Phone, User, Mail, ExternalLink, Clock, Video } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { submitToFormspree } from '../src/services/formService';
import { GOOGLE_CALENDAR_BOOKING_URL } from '../src/config/calendar';

interface BookVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookVisitModal: React.FC<BookVisitModalProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'calendar' | 'form'>('calendar');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await submitToFormspree({
        _subject: t('forms.subject_visit', 'Reserva de Plaça / Diagnòstic'),
        source: 'Modal de Reserva',
        ...formData
      });
      setIsSent(true);
      setTimeout(() => {
        onClose();
        setIsSent(false);
        setFormData({ name: '', email: '', phone: '', company: '' });
      }, 3000);
    } catch (error: any) {
      alert(error.message || t('common.error_generic', 'S\'ha produït un error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-xl"
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 16 }}
            className="relative w-full max-w-4xl bg-brand-surface border border-white/10 rounded-[1.75rem] sm:rounded-[2.5rem] p-4 sm:p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[92vh] my-auto scrollbar-thin z-10"
          >
            <div className="absolute top-0 right-0 w-full h-full bg-brand-primary/5 blur-[100px] pointer-events-none"></div>
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-gray-400 hover:text-white transition-colors z-20 p-2 rounded-full bg-white/5 hover:bg-white/10"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            
            <div className="relative z-10 space-y-5 sm:space-y-6">
              {/* Header */}
              <div className="text-center space-y-3 max-w-2xl mx-auto pt-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/30 text-brand-primary text-xs font-mono font-bold tracking-wider">
                  <Video size={14} className="animate-pulse" />
                  <span>Google Meet & Calendar Sincronitzat</span>
                </div>
                
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight">
                  {t('contact.calendar_title', 'Reserva la teva trucada')}
                </h3>
                
                <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                  {t('launch.phase_text', "Tria directament dia i hora al nostre Google Calendar per fer una sessió estratègica de diagnòstic.")}
                </p>

                {/* View Tabs */}
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('calendar')}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                      activeTab === 'calendar'
                        ? 'bg-brand-primary text-black shadow-lg shadow-brand-primary/20'
                        : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Calendar size={15} />
                    <span>Google Calendar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('form')}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                      activeTab === 'form'
                        ? 'bg-brand-primary text-black shadow-lg shadow-brand-primary/20'
                        : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Mail size={15} />
                    <span>Formulari Directe</span>
                  </button>
                </div>
              </div>

              {/* Tab 1: Google Calendar Embed & Direct Link */}
              {activeTab === 'calendar' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-gray-300">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-brand-primary shrink-0" />
                      <span>Sessió online de 30-45 minuts via Google Meet</span>
                    </div>
                    <a
                      href={GOOGLE_CALENDAR_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-brand-primary hover:underline font-bold"
                    >
                      <span>Obrir en pestanya nova</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>

                  <div className="w-full h-[520px] sm:h-[580px] bg-white rounded-2xl overflow-hidden shadow-2xl border border-white/20 relative">
                    <iframe
                      src={GOOGLE_CALENDAR_BOOKING_URL}
                      title="Google Calendar Appointment Scheduling"
                      className="w-full h-full border-0"
                      loading="lazy"
                    />
                  </div>
                </div>
              )}

              {/* Tab 2: Quick Form */}
              {activeTab === 'form' && (
                <div className="max-w-xl mx-auto">
                  {!isSent ? (
                    <form onSubmit={handleSubmit} className="space-y-4 text-left">
                      <div className="space-y-2">
                        <label className="text-[11px] sm:text-[12px] uppercase tracking-[0.3em] text-gray-400 font-black ml-1 block">
                          {t('contact.form.name', 'Nom complet *')}
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                          <input 
                            required 
                            type="text" 
                            name="name" 
                            value={formData.name} 
                            onChange={handleChange} 
                            className="w-full bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl pl-12 pr-4 py-3.5 text-sm sm:text-base focus:outline-none focus:border-brand-primary transition-colors text-white" 
                            placeholder={t('contact.form.name_placeholder', 'El teu nom')} 
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[11px] sm:text-[12px] uppercase tracking-[0.3em] text-gray-400 font-black ml-1 block">
                          {t('contact.form.email', 'Correu electrònic *')}
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                          <input 
                            required 
                            type="email" 
                            name="email" 
                            value={formData.email} 
                            onChange={handleChange} 
                            className="w-full bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl pl-12 pr-4 py-3.5 text-sm sm:text-base focus:outline-none focus:border-brand-primary transition-colors text-white" 
                            placeholder={t('contact.form.email_placeholder', 'el-teu-email@empresa.com')} 
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[11px] sm:text-[12px] uppercase tracking-[0.3em] text-gray-400 font-black ml-1 block">
                          {t('contact.form.phone_label', 'Telèfon (opcional)')}
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                          <input 
                            type="tel" 
                            name="phone" 
                            value={formData.phone} 
                            onChange={handleChange} 
                            className="w-full bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl pl-12 pr-4 py-3.5 text-sm sm:text-base focus:outline-none focus:border-brand-primary transition-colors text-white" 
                            placeholder={t('contact.form.phone_placeholder', '+34 600 000 000')} 
                          />
                        </div>
                      </div>

                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full py-4 sm:py-5 bg-brand-primary text-black rounded-xl sm:rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:scale-[1.01] active:scale-98 transition-all duration-300 shadow-xl shadow-brand-primary/20 disabled:opacity-50 mt-4 cursor-pointer"
                      >
                        {isSubmitting ? <Loader2 className="animate-spin" /> : <>{t('contact.form.send', 'Enviar Sol·licitud')} <Send size={16} /></>}
                      </button>
                    </form>
                  ) : (
                    <div className="py-8 space-y-4 text-center">
                      <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary mx-auto">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                        {t('contact.success_title', 'Sol·licitud Rebutda')}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {t('contact.success_subtitle', 'Ens posarem en contacte amb tu amb una proposta d\'horari.')}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookVisitModal;

