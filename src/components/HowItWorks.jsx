import React from 'react';
import { UserPlus, FileText, MessageCircle, Wallet } from 'lucide-react';
import { useLang } from '../context/LangContext';

const STEPS = [
  { icon: UserPlus,      titleKey: 'how_s1_title', descKey: 'how_s1_desc', step: '1', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
  { icon: FileText,      titleKey: 'how_s2_title', descKey: 'how_s2_desc', step: '2', color: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400' },
  { icon: MessageCircle, titleKey: 'how_s3_title', descKey: 'how_s3_desc', step: '3', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' },
  { icon: Wallet,        titleKey: 'how_s4_title', descKey: 'how_s4_desc', step: '4', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' },
];

const HowItWorks = () => {
  const { t } = useLang();
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('how_title')}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">{t('how_sub')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, idx) => (
            <div key={idx} className="relative text-center group">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg z-10 shadow-lg">
                {step.step}
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 pt-12 card-hover border border-gray-100 dark:border-gray-700">
                <div className={`w-16 h-16 rounded-xl ${step.color} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform`}>
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{t(step.titleKey)}</h3>
                <p className="text-gray-600 dark:text-gray-400">{t(step.descKey)}</p>
              </div>
              {idx < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-300 dark:bg-gray-600" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
