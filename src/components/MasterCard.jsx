import React, { useState } from 'react';
import { Star, MapPin, Phone, Briefcase, Store, Zap, Wrench, Hammer, HardHat } from 'lucide-react';
import { useLang }   from '../context/LangContext';
import { useReview } from '../context/ReviewContext';
import MasterModal   from './MasterModal';

const categoryIcons = {
  mebelUstasi:    { icon: Hammer,  bg: "bg-amber-100 dark:bg-amber-900/30",   color: "text-amber-600 dark:text-amber-400" },
  qurilishUstasi: { icon: HardHat, bg: "bg-orange-100 dark:bg-orange-900/30", color: "text-orange-600 dark:text-orange-400" },
  elektrik:       { icon: Zap,     bg: "bg-yellow-100 dark:bg-yellow-900/30", color: "text-yellow-500 dark:text-yellow-400" },
  santehnik:      { icon: Wrench,  bg: "bg-cyan-100 dark:bg-cyan-900/30",     color: "text-cyan-600 dark:text-cyan-400" },
  doKon:          { icon: Store,   bg: "bg-purple-100 dark:bg-purple-900/30", color: "text-purple-600 dark:text-purple-400" },
};

const MasterCard = ({ master }) => {
  const { t }    = useLang();
  const { getAvgRating, getReviews } = useReview();
  const [open, setOpen] = useState(false);

  const cat = categoryIcons[master.category] || { icon: Briefcase, bg: "bg-gray-100", color: "text-gray-500" };
  const CatIcon = cat.icon;

  // Use review-based avg if exists, otherwise fall back to static rating
  const reviewAvg  = getAvgRating(master.id);
  const reviewCount = getReviews(master.id).length;
  const displayRating = reviewAvg ? parseFloat(reviewAvg) : master.rating;

  return (
    <>
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 card-hover flex flex-col h-full cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <div className="p-5 flex flex-col flex-1">
          {/* Top */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-base shadow-md">
                {master.initials}
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-gray-800 dark:text-white leading-snug">{master.name}</h3>
                <div className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${cat.bg} ${cat.color}`}>
                  <CatIcon className="w-3 h-3" />
                  {master.categoryLabel}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1 shrink-0">
              <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-lg">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-gray-800 dark:text-white text-sm">{displayRating}</span>
              </div>
              {reviewCount > 0 && (
                <span className="text-xs text-gray-400">({reviewCount})</span>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="mt-4 space-y-2 flex-1">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
              <MapPin className="w-4 h-4 shrink-0 text-gray-400" />
              <span>{master.location}</span>
            </div>
            {master.priceFrom ? (
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                <span className="text-[9px] font-bold text-gray-400 leading-none w-4 shrink-0">UZS</span>
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  {master.priceFrom.toLocaleString()} {t('card_from')}
                </span>
              </div>
            ) : (
              <div className="h-5" />
            )}
            <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 min-h-[2.5rem]">
              {master.description}
            </p>
          </div>

          {/* Button */}
          <button
            onClick={e => { e.stopPropagation(); setOpen(true); }}
            className="mt-5 w-full bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-blue-700 dark:text-blue-400 font-semibold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <Phone className="w-4 h-4" />
            {t('card_contact')}
          </button>
        </div>
      </div>

      {open && <MasterModal master={master} onClose={() => setOpen(false)} />}
    </>
  );
};

export default MasterCard;
