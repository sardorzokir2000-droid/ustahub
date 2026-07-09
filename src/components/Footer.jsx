import React from 'react';
import { Briefcase, Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useLang } from '../context/LangContext';

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="h-7 w-7 text-blue-400" />
              <span className="text-2xl font-bold text-white">UstaJon</span>
            </div>
            <p className="text-sm leading-relaxed">{t('footer_desc')}</p>
            <div className="flex gap-4 mt-6">
              <Facebook className="w-5 h-5 hover:text-blue-400 cursor-pointer transition" />
              <Instagram className="w-5 h-5 hover:text-pink-400 cursor-pointer transition" />
              <Youtube className="w-5 h-5 hover:text-red-500 cursor-pointer transition" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">{t('footer_menu')}</h4>
            <ul className="space-y-2">
              <li><NavLink to="/"           className="hover:text-blue-400 transition">{t('nav_home')}</NavLink></li>
              <li><NavLink to="/ustalar"    className="hover:text-blue-400 transition">{t('nav_masters')}</NavLink></li>
              <li><NavLink to="/dokonlar"   className="hover:text-blue-400 transition">{t('nav_shops')}</NavLink></li>
              <li><NavLink to="/komissiya"  className="hover:text-blue-400 transition">{t('nav_commission')}</NavLink></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">{t('footer_contact')}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3"><Phone className="w-4 h-4" /><span>+998 71 123 45 67</span></li>
              <li className="flex items-center gap-3"><Mail className="w-4 h-4" /><span>info@UstaJon.uz</span></li>
              <li className="flex items-center gap-3"><MapPin className="w-4 h-4" /><span>Toshkent sh., Navoiy ko'chasi 15</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">{t('footer_hours')}</h4>
            <p>{t('footer_hours_week')}</p>
            <p className="mt-2">{t('footer_hours_sun')}</p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>{t('footer_rights')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

