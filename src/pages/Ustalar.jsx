import React, { useState } from 'react';
import { mastersData } from '../data/mastersData';
import MasterCard from '../components/MasterCard';
import { Search } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { useAuth } from '../context/AuthContext';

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

const staticMasters = mastersData.filter(m => m.category !== 'doKon');

const Ustalar = () => {
  const { t } = useLang();
  const { posts } = useAuth();
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filterCategories = [
    { id: "all",            labelKey: "ms_all" },
    { id: "mebelUstasi",    labelKey: "ms_mebel" },
    { id: "qurilishUstasi", labelKey: "ms_qurilish" },
    { id: "elektrik",       labelKey: "ms_elektrik" },
    { id: "santehnik",      labelKey: "ms_santexnik" },
  ];

  const dynamicMasters = posts
    .filter(p => p.ownerType !== 'doKon')
    .map(postToCard);

  const allMasters = [...dynamicMasters, ...staticMasters];

  const filtered = allMasters.filter(m => {
    const matchCat = activeFilter === "all" || m.category === activeFilter;
    const q = search.toLowerCase();
    const matchSearch = m.name.toLowerCase().includes(q) || m.location.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3">{t('ust_title')}</h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">{t('ust_sub')}</p>
        </div>

        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input type="text" placeholder={t('ust_search')} value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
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
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl">
            <p className="text-gray-500 dark:text-gray-400 text-lg">{t('ust_empty')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
            {filtered.map(master => <MasterCard key={master.id} master={master} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Ustalar;
