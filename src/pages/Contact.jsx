import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `*${t('contact_page.whatsapp_template.header')}*%0A%0A*${t('contact_page.whatsapp_template.name')}:* ${formData.name}%0A*${t('contact_page.whatsapp_template.contact')}:* ${formData.contact}%0A*${t('contact_page.whatsapp_template.subject')}:* ${formData.subject}%0A*${t('contact_page.whatsapp_template.message')}:* ${formData.message}`;
    window.open(`https://wa.me/237690000000?text=${text}`, "_blank");
  };

  return (
    <main className="min-h-screen bg-white">
      <SEO 
        title={t('meta.contact.title')} 
        description={t('meta.contact.description')} 
        path="/contact" 
      />
      <Navbar />
      
      <div className="bg-slate-900 text-white py-24 px-6 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">{t('contact_page.hero.title')}</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            {t('contact_page.hero.subtitle')}
          </p>
        </motion.div>
      </div>

      <div className="section-padding max-w-7xl mx-auto -mt-16 relative z-20">
        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1 space-y-6"
          >
            {[
              { 
                icon: <MapPin size={24} />, 
                title: t('contact_page.office.title'), 
                content: t('contact_page.office.content'),
                color: "bg-green-600"
              },
              { 
                icon: <Phone size={24} />, 
                title: t('contact_page.phone.title'), 
                content: t('contact_page.phone.content'),
                color: "bg-orange-500"
              },
              { 
                icon: <Mail size={24} />, 
                title: t('contact_page.email.title'), 
                content: t('contact_page.email.content'),
                color: "bg-green-700"
              }
            ].map((item, i) => (
              <div key={i} className="card p-8 flex items-start gap-6 hover:shadow-2xl transition-shadow border-none shadow-xl">
                <div className={`${item.color} text-white p-4 rounded-2xl shrink-0`}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.content}</p>
                </div>
              </div>
            ))}

            <div className="bg-green-50 p-8 rounded-3xl border border-green-100">
              <h3 className="text-xl font-black text-green-900 mb-4 flex items-center gap-2">
                <MessageCircle size={20} />
                {t('contact_page.fast_support.title')}
              </h3>
              <p className="text-green-800/70 text-sm mb-6">
                {t('contact_page.fast_support.desc')}
              </p>
              <a 
                href="https://wa.me/237690000000" 
                className="btn-primary w-full inline-block text-center shadow-lg shadow-blue-200"
              >
                {t('contact_page.fast_support.button')}
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="card shadow-2xl p-8 md:p-12 border-none">
              <h3 className="text-3xl font-black mb-8 text-slate-900">{t('contact_page.form.title')}</h3>
              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t('contact_page.form.name_label')}</label>
                  <input 
                    required 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                    placeholder={t('contact_page.form.name_placeholder')}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t('contact_page.form.contact_label')}</label>
                  <input 
                    required 
                    type="text" 
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                    placeholder={t('contact_page.form.contact_placeholder')}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-slate-700">{t('contact_page.form.subject_label')}</label>
                  <input 
                    required 
                    type="text" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                    placeholder={t('contact_page.form.subject_placeholder')}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-slate-700">{t('contact_page.form.message_label')}</label>
                  <textarea 
                    required 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6} 
                    className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                    placeholder={t('contact_page.form.message_placeholder')}
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="w-full btn-primary py-5 text-lg flex items-center justify-center gap-3 group">
                    <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    {t('contact_page.form.submit_button')}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

