import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Send, CheckCircle2, Phone } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";

export default function Hire() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: t('hire_page.form.service_options.cleaning'),
    neighborhood: "",
    frequency: t('hire_page.form.frequency_options.live_in'),
    details: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construction du message WhatsApp
    const message = `*${t('hire_page.whatsapp_template.header')}*%0A%0A` +
      `*${t('hire_page.whatsapp_template.name')}:* ${formData.name}%0A` +
      `*${t('hire_page.whatsapp_template.phone')}:* ${formData.phone}%0A` +
      `*${t('hire_page.whatsapp_template.service')}:* ${formData.service}%0A` +
      `*${t('hire_page.whatsapp_template.neighborhood')}:* ${formData.neighborhood}%0A` +
      `*${t('hire_page.whatsapp_template.frequency')}:* ${formData.frequency}%0A` +
      `*${t('hire_page.whatsapp_template.details')}:* ${formData.details}`;
    
    const whatsappNumber = "237690000000"; // Numéro Omega Horizon
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    // Ouvrir WhatsApp
    window.open(whatsappUrl, "_blank");
    
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col">
        <SEO 
          title={t('meta.hire.title')} 
          description={t('meta.hire.description')} 
          path="/hire" 
        />
        <Navbar />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-grow flex items-center justify-center p-6"
        >
          <div className="card max-w-lg text-center p-12 shadow-2xl">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 size={48} />
            </motion.div>
            <h2 className="text-3xl font-bold mb-4 text-slate-900">{t('hire_page.success.title')}</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              {t('hire_page.success.desc')}
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="btn-primary w-full"
            >
              {t('hire_page.success.button')}
            </button>
          </div>
        </motion.div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <SEO 
        title={t('meta.hire.title')} 
        description={t('meta.hire.description')} 
        path="/hire" 
      />
      <Navbar />
      
      <div className="section-padding max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            {t('hire_page.hero.title_part1')} <span className="text-green-600">{t('hire_page.hero.title_part2')}</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t('hire_page.hero.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="card space-y-6 shadow-xl border-none">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t('hire_page.form.name_label')}</label>
                  <input 
                    required 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" 
                    placeholder={t('hire_page.form.name_placeholder')}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t('hire_page.form.phone_label')}</label>
                  <input 
                    required 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" 
                    placeholder={t('hire_page.form.phone_placeholder')}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">{t('hire_page.form.service_label')}</label>
                <select 
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all bg-white"
                >
                  <option value={t('hire_page.form.service_options.cleaning')}>{t('hire_page.form.service_options.cleaning')}</option>
                  <option value={t('hire_page.form.service_options.babysitting')}>{t('hire_page.form.service_options.babysitting')}</option>
                  <option value={t('hire_page.form.service_options.cooking')}>{t('hire_page.form.service_options.cooking')}</option>
                  <option value={t('hire_page.form.service_options.seniors')}>{t('hire_page.form.service_options.seniors')}</option>
                  <option value={t('hire_page.form.service_options.guarding')}>{t('hire_page.form.service_options.guarding')}</option>
                  <option value={t('hire_page.form.service_options.other')}>{t('hire_page.form.service_options.other')}</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t('hire_page.form.neighborhood_label')}</label>
                  <input 
                    required 
                    type="text" 
                    name="neighborhood"
                    value={formData.neighborhood}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" 
                    placeholder={t('hire_page.form.neighborhood_placeholder')}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t('hire_page.form.frequency_label')}</label>
                  <select 
                    name="frequency"
                    value={formData.frequency}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value={t('hire_page.form.frequency_options.live_in')}>{t('hire_page.form.frequency_options.live_in')}</option>
                    <option value={t('hire_page.form.frequency_options.live_out')}>{t('hire_page.form.frequency_options.live_out')}</option>
                    <option value={t('hire_page.form.frequency_options.part_time')}>{t('hire_page.form.frequency_options.part_time')}</option>
                    <option value={t('hire_page.form.frequency_options.occasional')}>{t('hire_page.form.frequency_options.occasional')}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">{t('hire_page.form.details_label')}</label>
                <textarea 
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  rows={4} 
                  className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" 
                  placeholder={t('hire_page.form.details_placeholder')}
                ></textarea>
              </div>

              <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2 group py-4 text-lg">
                {t('hire_page.form.submit_button')}
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-slate-900 p-8 rounded-2xl text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl font-bold mb-6 relative z-10">{t('hire_page.process.title')}</h3>
              <ul className="space-y-6 relative z-10">
                {[
                  { step: 1, title: t('hire_page.process.step1.title'), desc: t('hire_page.process.step1.desc') },
                  { step: 2, title: t('hire_page.process.step2.title'), desc: t('hire_page.process.step2.desc') },
                  { step: 3, title: t('hire_page.process.step3.title'), desc: t('hire_page.process.step3.desc') },
                  { step: 4, title: t('hire_page.process.step4.title'), desc: t('hire_page.process.step4.desc') }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center shrink-0 font-bold text-sm">
                      {item.step}
                    </div>
                    <div>
                      <p className="font-bold text-green-400">{item.title}</p>
                      <p className="text-sm text-slate-300">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="card bg-orange-50 border-orange-100 flex items-center gap-4 p-6">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{t('hire_page.help.title')}</h4>
                <a href="tel:+237690000000" className="text-lg font-bold text-orange-600 hover:underline">
                  +237 690 00 00 00
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

