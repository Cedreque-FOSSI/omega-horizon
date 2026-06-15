import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { UserPlus, ShieldAlert, Award, TrendingUp, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";

export default function Worker() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    neighborhood: "",
    skills: [],
    experience: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSkillChange = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const message = `*${t('worker_page.whatsapp_template.header')}*%0A%0A` +
      `*${t('worker_page.whatsapp_template.name')}:* ${formData.name}%0A` +
      `*${t('worker_page.whatsapp_template.phone')}:* ${formData.phone}%0A` +
      `*${t('worker_page.whatsapp_template.age')}:* ${formData.age} ${t('worker_page.whatsapp_template.age_unit')}%0A` +
      `*${t('worker_page.whatsapp_template.neighborhood')}:* ${formData.neighborhood}%0A` +
      `*${t('worker_page.whatsapp_template.skills')}:* ${formData.skills.join(", ")}%0A` +
      `*${t('worker_page.whatsapp_template.experience')}:* ${formData.experience}`;
    
    const whatsappNumber = "237690000000";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col">
        <SEO 
          title={t('meta.worker.title')} 
          description={t('meta.worker.description')} 
          path="/worker" 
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
              className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 size={48} />
            </motion.div>
            <h2 className="text-3xl font-bold mb-4 text-slate-900">{t('worker_page.success.title')}</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              {t('worker_page.success.desc')}
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="btn-secondary w-full"
            >
              {t('worker_page.success.button')}
            </button>
          </div>
        </motion.div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <SEO 
        title={t('meta.worker.title')} 
        description={t('meta.worker.description')} 
        path="/worker" 
      />
      <Navbar />
      
      <section className="bg-slate-900 text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581578731548-c64695ce6958?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] opacity-10 bg-cover bg-center" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold mb-6 italic text-emerald-400"
          >
            {t('worker_page.hero.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-300 max-w-2xl mx-auto mb-10"
          >
            {t('worker_page.hero.subtitle')}
          </motion.p>
          <motion.a 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            href="#form" 
            className="btn-secondary inline-block px-10 py-4 text-lg"
          >
            {t('worker_page.hero.button')}
          </motion.a>
        </div>
      </section>

      <section className="section-padding max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { 
              icon: <ShieldAlert size={32} />, 
              title: t('worker_page.benefits.protection.title'), 
              desc: t('worker_page.benefits.protection.desc'),
              color: "bg-green-100 text-green-600"
            },
            { 
              icon: <Award size={32} />, 
              title: t('worker_page.benefits.salary.title'), 
              desc: t('worker_page.benefits.salary.desc'),
              color: "bg-orange-100 text-orange-600"
            },
            { 
              icon: <TrendingUp size={32} />, 
              title: t('worker_page.benefits.evolution.title'), 
              desc: t('worker_page.benefits.evolution.desc'),
              color: "bg-orange-200 text-orange-700"
            }
          ].map((benefit, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center space-y-4 p-6 rounded-2xl hover:bg-slate-50 transition-colors"
            >
              <div className={`w-16 h-16 ${benefit.color} rounded-full flex items-center justify-center mx-auto`}>
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{benefit.title}</h3>
              <p className="text-slate-600 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="form" className="section-padding bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card shadow-2xl p-8 md:p-12 relative overflow-hidden border-none"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="text-center mb-10 relative z-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">{t('worker_page.form.title')}</h2>
              <p className="text-slate-600">{t('worker_page.form.subtitle')}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t('worker_page.form.name_label')}</label>
                  <input 
                    required 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all" 
                    placeholder={t('worker_page.form.name_placeholder')}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t('worker_page.form.phone_label')}</label>
                  <input 
                    required 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all" 
                    placeholder={t('worker_page.form.phone_placeholder')}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t('worker_page.form.age_label')}</label>
                  <input 
                    required 
                    type="number" 
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    min="18" 
                    className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all" 
                    placeholder={t('worker_page.form.age_placeholder')}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t('worker_page.form.neighborhood_label')}</label>
                  <input 
                    required 
                    type="text" 
                    name="neighborhood"
                    value={formData.neighborhood}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all" 
                    placeholder={t('worker_page.form.neighborhood_placeholder')}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">{t('worker_page.form.skills_label')}</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { key: 'cleaning', label: t('worker_page.form.skills_options.cleaning') },
                    { key: 'cooking', label: t('worker_page.form.skills_options.cooking') },
                    { key: 'babysitting', label: t('worker_page.form.skills_options.babysitting') },
                    { key: 'seniors', label: t('worker_page.form.skills_options.seniors') }
                  ].map((skill) => (
                    <label 
                      key={skill.key} 
                      className={`flex items-center justify-center gap-2 p-3 border rounded-xl cursor-pointer transition-all ${
                        formData.skills.includes(skill.label) 
                        ? "bg-green-500 border-green-500 text-white shadow-md" 
                        : "bg-white border-slate-200 text-slate-600 hover:border-green-300"
                      }`}
                    >
                      <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={formData.skills.includes(skill.label)}
                        onChange={() => handleSkillChange(skill.label)}
                      />
                      <span className="text-sm font-medium">{skill.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">{t('worker_page.form.experience_label')}</label>
                <textarea 
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  rows={3} 
                  className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all" 
                  placeholder={t('worker_page.form.experience_placeholder')}
                ></textarea>
              </div>

              <button type="submit" className="w-full btn-secondary py-5 text-lg flex items-center justify-center gap-3">
                <UserPlus size={24} />
                {t('worker_page.form.submit_button')}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

