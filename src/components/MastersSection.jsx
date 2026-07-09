import React, { useState } from 'react';
import { mastersData } from '../data/mastersData';
import MasterCard from './MasterCard';
import { useLang } from '../context/LangContext';
import { useAuth } from '../context/AuthContext';

// Convert a user post to MasterCard-compatible shape
const postToCard = (post) => ({
  id: `post-${post.id}`,
  name: post.ownerName,
  initials: post.ownerInitials,
  category: post.ownerType,
  categoryLabel: post.ownerType,
  rating: post.rating || 5.0,
  location: post.region || post.location,
  priceFrom: post.price ? parseInt(post.price.replace(/\s/g, ''), 10) || null : null,
  description: post.specialty + (post.description ? ` — ${post.description}` : ''),
  ownerPhone: post.ownerPhone || null,
});

const MastersSection = () => {
  const { t } = useLang();
  const { posts } = useAuth();
  const [activeFilter, setActiveFilter] = useState("all");

  const filterCategories = [
    { id: "all",            labelKey: "ms_all" },
    { id: "mebelUstasi",    labelKey: "ms_mebel" },
    { id: "qurilishUstasi", labelKey: "ms_qurilish" },
    { id: "elektrik",       labelKey: "ms_elektrik" },
    { id: "santehnik",      labelKey: "ms_santexnik" },
    { id: "doKon",          labelKey: "ms_shop" },
  ];

  // Merge static + dynamic, dynamic first
  const allItems = [...posts.map(postToCard), ...mastersData];

  const filtered = activeFilter === "all"
    ? allItems
    : allItems.filter(m => m.category === activeFilter);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">{t('ms_title')}</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">{t('ms_sub')}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filterCategories.map(cat => (
            <button key={cat.id} onClick={() => setActiveFilter(cat.id)}
              className={`px-5 py-2 rounded-full font-medium transition-all text-sm ${
                activeFilter === cat.id
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700"
              }`}>
              {t(cat.labelKey)}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl">
            <p className="text-gray-500 dark:text-gray-400 text-lg">{t('ms_empty')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
            {filtered.map(master => <MasterCard key={master.id} master={master} />)}
          </div>
        )}
      </div>
    </section>
  );
};

export default MastersSection;
