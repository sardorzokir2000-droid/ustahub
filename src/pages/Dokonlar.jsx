import React, { useState } from 'react';
import { mastersData } from '../data/mastersData';
import MasterCard from '../components/MasterCard';
import { Search, Store } from 'lucide-react';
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

const staticShops = mastersData.filter(m => m.category === 'doKon');

const Dokonlar = () => {
  const { t } = useLang();
  const { posts } = useAuth();
  const [search, setSearch] = useState("");

  const dynamicShops = posts.filter(p => p.ownerType === 'doKon').map(postToCard);
  const allShops = [...dynamicShops, ...staticShops];

  const filtered = allShops.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-2xl mb-4">
            <Store className="w-8 h-8 text-orange-500" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3">{t('dok_title')}</h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">{t('dok_sub')}</p>
        </div>

        <div className="relative max-w-md mx-auto mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input type="text" placeholder={t('dok_search')} value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl">
            <p className="text-gray-500 dark:text-gray-400 text-lg">{t('dok_empty')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
            {filtered.map(d => <MasterCard key={d.id} master={d} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dokonlar;
