import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "../assets/Omega Horizon Company LTD logo.jpeg";

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-3 mb-6 group">
            <div className="w-10 h-10 overflow-hidden rounded-lg border border-white/10 shadow-lg">
              <img 
                src={logo} 
                alt="Omega Horizon Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl font-bold text-white">OMEGA HORIZON</span>
          </Link>
          <p className="text-slate-400 leading-relaxed mb-6">
            {t('footer.description')}
          </p>
          <div className="flex gap-4">
            {/* Social links removed due to icon unavailability */}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">{t('footer.nav_title')}</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="hover:text-green-500 transition-colors">{t('nav.home')}</Link></li>
            <li><Link to="/services" className="hover:text-green-500 transition-colors">{t('footer.services_title')}</Link></li>
            <li><Link to="/hire" className="hover:text-green-500 transition-colors">{t('nav.find_worker')}</Link></li>
            <li><Link to="/worker" className="hover:text-green-500 transition-colors">{t('nav.worker')}</Link></li>
            <li><Link to="/security" className="hover:text-green-500 transition-colors">{t('nav.security')}</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">{t('footer.services_title')}</h4>
          <ul className="space-y-4">
            <li><Link to="/services" className="hover:text-green-500 transition-colors">{t('services.items.cleaning.title')}</Link></li>
            <li><Link to="/services" className="hover:text-green-500 transition-colors">{t('services.items.babysitting.title')}</Link></li>
            <li><Link to="/services" className="hover:text-green-500 transition-colors">{t('services.items.cooking.title')}</Link></li>
            <li><Link to="/services" className="hover:text-green-500 transition-colors">{t('services.items.seniors.title')}</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">{t('footer.contact_title')}</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin size={20} className="text-green-500 shrink-0" />
              <span>{t('footer.address')}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-orange-500 shrink-0" />
              <span>+237 690 00 00 00</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-green-500 shrink-0" />
              <span>contact@omegahorizon.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <p>{t('footer.rights', { year: currentYear })}</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">{t('footer.legal')}</a>
          <a href="#" className="hover:text-white transition-colors">{t('footer.privacy')}</a>
        </div>
      </div>
    </footer>
  );
}
