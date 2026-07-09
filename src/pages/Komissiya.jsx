import React from 'react';
import { Percent, CreditCard, Wallet, Building2, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';

const Komissiya = () => {
  const navigate = useNavigate();
  const { t } = useLang();

  const features = [t('kom_f1'), t('kom_f2'), t('kom_f3'), t('kom_f4'), t('kom_f5')];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-20">
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full px-5 py-2 mb-6 text-sm font-semibold">
            <Percent className="w-4 h-4" />
            {t('kom_badge')}
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">{t('kom_title')}</h1>
          <p className="text-xl text-gray-500 dark:text-gray-400">{t('kom_sub')}</p>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-10 text-center text-white shadow-xl">
            <div className="text-7xl font-black mb-2">95%</div>
            <div className="text-lg font-semibold opacity-90">{t('kom_master_share')}</div>
            <p className="text-sm opacity-75 mt-2">{t('kom_master_per')}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-10 text-center shadow-xl border border-gray-100 dark:border-gray-700">
            <div className="text-7xl font-black text-gray-300 dark:text-gray-600 mb-2">5%</div>
            <div className="text-lg font-semibold text-gray-700 dark:text-gray-300">{t('kom_platform_share')}</div>
            <p className="text-sm text-gray-400 mt-2">{t('kom_platform_per')}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('kom_why')}</h2>
          <ul className="space-y-4">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gray-900 dark:bg-gray-800 rounded-3xl p-8 text-white mb-10">
          <h2 className="text-xl font-bold mb-6 text-center">{t('kom_payments')}</h2>
          <div className="flex justify-center gap-8">
            {[
              { icon: CreditCard, label: "Payme",  color: "text-blue-500" },
              { icon: Wallet,     label: "Click",   color: "text-green-500" },
              { icon: Building2,  label: "Naqd",    color: "text-gray-400" },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="text-center">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-2 shadow">
                  <Icon className={`w-8 h-8 ${color}`} />
                </div>
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => navigate('/royxatdan')}
            className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-lg"
          >
            {t('kom_btn')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Komissiya;
