import React from 'react';
import { Users, MapPin, TrendingUp, Store, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';

const Hero = () => {
  const navigate = useNavigate();
  const { t } = useLang();

  const stats = [
    { icon: Users,      value: "1200+", labelKey: "hero_stat_masters", iconColor: "text-blue-500",   bg: "bg-blue-100 dark:bg-blue-900/30" },
    { icon: MapPin,     value: "14",    labelKey: "hero_stat_regions", iconColor: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30" },
    { icon: TrendingUp, value: "95%",   labelKey: "hero_stat_share",   iconColor: "text-purple-500",  bg: "bg-purple-100 dark:bg-purple-900/30" },
    { icon: Store,      value: "340+",  labelKey: "hero_stat_shops",   iconColor: "text-orange-500",  bg: "bg-orange-100 dark:bg-orange-900/30" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-20 md:py-28">
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-200 dark:bg-blue-900 rounded-full blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-cyan-200 dark:bg-cyan-900 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              <span className="gradient-text">UstaJon</span>
              <br />
              <span className="text-gray-800 dark:text-white">{t('hero_title')}</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto lg:mx-0">
              {t('hero_sub')}
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mt-8">
              <button
                onClick={() => navigate('/royxatdan')}
                className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                {t('hero_btn_register')}
              </button>
              <button
                onClick={() => navigate('/ustalar')}
                className="border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 px-8 py-3 rounded-full font-bold text-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all flex items-center gap-2"
              >
                {t('hero_btn_find')} <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-5">
            {stats.map(({ icon: Icon, value, labelKey, iconColor, bg }) => (
              <div
                key={labelKey}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center"
              >
                <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <div className="text-3xl font-bold text-gray-800 dark:text-white">{value}</div>
                <div className="text-gray-500 dark:text-gray-400 font-medium text-sm mt-1">{t(labelKey)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

