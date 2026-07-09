import React from 'react';
import { Percent, Building2, CreditCard, Wallet } from 'lucide-react';
import { useLang } from '../context/LangContext';

const CommissionBanner = () => {
  const { t } = useLang();
  return (
    <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 rounded-full px-4 py-1.5 mb-4">
              <Percent className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-white">{t('comm_badge')}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t('comm_title')}</h2>
            <div className="flex items-center gap-8 flex-wrap">
              <div className="text-center">
                <div className="text-5xl font-extrabold text-blue-400">95%</div>
                <div className="text-gray-300 font-medium mt-2">{t('comm_master')}</div>
              </div>
              <div className="text-3xl font-light text-gray-400">+</div>
              <div className="text-center">
                <div className="text-5xl font-extrabold text-gray-400">5%</div>
                <div className="text-gray-300 font-medium mt-2">{t('comm_platform')}</div>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold mb-4 text-center text-white">{t('comm_payments')}</h3>
            <div className="flex justify-center gap-8">
              {[
                { icon: CreditCard, label: "Payme", color: "text-blue-600" },
                { icon: Wallet,     label: "Click",  color: "text-green-600" },
                { icon: Building2,  label: "Naqd",   color: "text-gray-700" },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="text-center">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-2 shadow-lg">
                    <Icon className={`w-8 h-8 ${color}`} />
                  </div>
                  <span className="text-sm font-medium text-white">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommissionBanner;
