import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X, Phone, MapPin, Star, Briefcase, Tag, Store,
  Zap, Wrench, Hammer, HardHat, MessageCircle, ChevronDown, ChevronUp
} from 'lucide-react';
import { useLang }   from '../context/LangContext';
import { useAuth }   from '../context/AuthContext';
import { useChat }   from '../context/ChatContext';
import { useReview } from '../context/ReviewContext';

const categoryMeta = {
  mebelUstasi:    { icon: Hammer,  bg: "bg-amber-100 dark:bg-amber-900/30",   color: "text-amber-600 dark:text-amber-400" },
  qurilishUstasi: { icon: HardHat, bg: "bg-orange-100 dark:bg-orange-900/30", color: "text-orange-600 dark:text-orange-400" },
  elektrik:       { icon: Zap,     bg: "bg-yellow-100 dark:bg-yellow-900/30", color: "text-yellow-500 dark:text-yellow-400" },
  santehnik:      { icon: Wrench,  bg: "bg-cyan-100 dark:bg-cyan-900/30",     color: "text-cyan-600 dark:text-cyan-400" },
  doKon:          { icon: Store,   bg: "bg-purple-100 dark:bg-purple-900/30", color: "text-purple-600 dark:text-purple-400" },
};

/* ── Star picker ──────────────────────────────────────────────────── */
const StarPicker = ({ value, onChange }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map(n => (
      <button key={n} type="button" onClick={() => onChange(n)}>
        <Star className={`w-6 h-6 transition-colors ${n <= value ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
      </button>
    ))}
  </div>
);

/* ── Single review row ────────────────────────────────────────────── */
const ReviewRow = ({ review }) => {
  const date = new Date(review.ts).toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' });
  return (
    <div className="flex gap-3 py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
        {review.userInitials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-gray-800 dark:text-white truncate">{review.userName}</span>
          <span className="text-xs text-gray-400 shrink-0">{date}</span>
        </div>
        <div className="flex gap-0.5 mt-0.5 mb-1">
          {[1,2,3,4,5].map(n => (
            <Star key={n} className={`w-3.5 h-3.5 ${n <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
          ))}
        </div>
        {review.text && <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{review.text}</p>}
      </div>
    </div>
  );
};

/* ── Main modal ───────────────────────────────────────────────────── */
const MasterModal = ({ master, onClose }) => {
  const { t }          = useLang();
  const { user }       = useAuth();
  const { sendMessage } = useChat();
  const { getReviews, getAvgRating, addReview, myReview } = useReview();
  const navigate = useNavigate();

  const [showReviews, setShowReviews] = useState(false);
  const [editMode,    setEditMode]    = useState(false);
  const [starVal,     setStarVal]     = useState(5);
  const [reviewText,  setReviewText]  = useState('');

  if (!master) return null;

  const cat     = categoryMeta[master.category] || { icon: Briefcase, bg: "bg-gray-100", color: "text-gray-500" };
  const CatIcon = cat.icon;

  const phone   = master.phone || master.ownerPhone || null;
  const otherId = master.ownerId || master.id || (phone ? phone.replace(/\D/g, '') : null);

  const reviews  = getReviews(master.id);
  const avgRaw   = getAvgRating(master.id);
  const avgRating = avgRaw ? parseFloat(avgRaw) : master.rating;
  const myRev    = user ? myReview(master.id, user.id) : null;

  const handleChat = () => {
    if (!user) { navigate('/royxatdan'); onClose(); return; }
    if (!otherId) return;
    const myName = user.userType === 'doKon' ? user.shopName : user.fullName;
    sendMessage(user.id, myName, user.initials, otherId, master.name, master.initials, t('chat_first_message'));
    onClose();
    navigate(`/chat/${otherId}`);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!user || !reviewText.trim()) return;
    const myName = user.userType === 'doKon' ? user.shopName : user.fullName;
    addReview(master.id, user.id, myName, user.initials, starVal, reviewText.trim());
    setReviewText('');
    setEditMode(false);
    setShowReviews(true);
  };

  const startEdit = () => {
    if (myRev) { setStarVal(myRev.rating); setReviewText(myRev.text || ''); }
    else       { setStarVal(5); setReviewText(''); }
    setEditMode(true);
    setShowReviews(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <div
        className="relative bg-white dark:bg-gray-800 rounded-t-3xl sm:rounded-3xl shadow-2xl w-full max-w-md overflow-y-auto max-h-[95vh] animate-fade-in-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white/20 hover:bg-white/30 transition z-10">
          <X className="w-4 h-4 text-white" />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 px-6 pt-8 pb-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-white font-bold text-xl shadow-lg shrink-0">
              {master.initials}
            </div>
            <div className="min-w-0">
              <h2 className="text-white font-bold text-xl leading-tight truncate">{master.name}</h2>
              <div className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/20 text-white">
                <CatIcon className="w-3.5 h-3.5" />
                {master.categoryLabel}
              </div>
            </div>
            <div className="ml-auto flex items-center gap-1 bg-white/20 px-2.5 py-1.5 rounded-xl shrink-0">
              <Star className="w-4 h-4 fill-yellow-300 text-yellow-300" />
              <span className="text-white font-bold">{avgRating}</span>
              {reviews.length > 0 && (
                <span className="text-white/70 text-xs">({reviews.length})</span>
              )}
            </div>
          </div>
        </div>

        {/* Info card */}
        <div className="px-6 -mt-4">
          <div className="bg-white dark:bg-gray-700 rounded-2xl shadow-md p-4 space-y-3 border border-gray-100 dark:border-gray-600">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-blue-500" />
              </div>
              <div>
                <div className="text-xs text-gray-400 dark:text-gray-500">{t('reg_region')}</div>
                <div className="font-medium text-gray-800 dark:text-white">{master.location}</div>
              </div>
            </div>

            {master.priceFrom && (
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 bg-green-50 dark:bg-green-900/30 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-[9px] font-bold text-green-600 dark:text-green-400">UZS</span>
                </div>
                <div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">{t('reg_price')}</div>
                  <div className="font-semibold text-gray-800 dark:text-white">
                    {master.priceFrom.toLocaleString()} {t('card_from')}
                  </div>
                </div>
              </div>
            )}

            {master.description && (
              <div className="flex items-start gap-3 text-sm">
                <div className="w-8 h-8 bg-purple-50 dark:bg-purple-900/30 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <Tag className="w-4 h-4 text-purple-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">{t('reg_desc')}</div>
                  <div className="text-gray-700 dark:text-gray-300 leading-relaxed">{master.description}</div>
                </div>
              </div>
            )}

            {phone && (
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-emerald-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">{t('reg_phone')}</div>
                  <div className="font-semibold text-gray-800 dark:text-white">{phone}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reviews section */}
        <div className="px-6 mt-4">
          <button
            onClick={() => setShowReviews(v => !v)}
            className="w-full flex items-center justify-between py-2.5 text-sm font-semibold text-gray-800 dark:text-white"
          >
            <span className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              {t('review_title')}
              {reviews.length > 0 && (
                <span className="text-xs text-gray-400 font-normal">({reviews.length})</span>
              )}
            </span>
            {showReviews ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
          </button>

          {showReviews && (
            <div className="mb-2">
              {/* Add / edit review form */}
              {user ? (
                editMode ? (
                  <form onSubmit={handleReviewSubmit} className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-4 mb-3 space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">{t('review_your')}</p>
                      <StarPicker value={starVal} onChange={setStarVal} />
                    </div>
                    <textarea
                      value={reviewText}
                      onChange={e => setReviewText(e.target.value)}
                      placeholder={t('review_placeholder')}
                      rows={3}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder:text-gray-400"
                    />
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setEditMode(false)}
                        className="flex-1 py-2 rounded-xl border border-gray-200 dark:border-gray-600 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                        {t('cancel')}
                      </button>
                      <button type="submit"
                        className="flex-1 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition">
                        {t('review_submit')}
                      </button>
                    </div>
                  </form>
                ) : (
                  <button onClick={startEdit}
                    className="w-full mb-3 py-2.5 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 text-sm text-blue-600 dark:text-blue-400 font-medium hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition flex items-center justify-center gap-2">
                    <Star className="w-4 h-4" />
                    {myRev ? t('review_edit') : t('review_add')}
                  </button>
                )
              ) : (
                <p className="text-xs text-gray-400 text-center mb-3">{t('review_login')}</p>
              )}

              {/* Reviews list */}
              {reviews.length === 0 ? (
                <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-4">{t('review_empty')}</p>
              ) : (
                <div className="bg-white dark:bg-gray-700 rounded-2xl px-4 border border-gray-100 dark:border-gray-600">
                  {reviews.map(r => <ReviewRow key={r.id} review={r} />)}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="px-6 py-5 flex gap-3">
          {phone ? (
            <a href={`tel:${phone}`}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-md">
              <Phone className="w-4 h-4" />
              {t('card_contact')}
            </a>
          ) : (
            <button disabled
              className="flex-1 bg-blue-600/40 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed">
              <Phone className="w-4 h-4" />
              {t('card_contact')}
            </button>
          )}

          <button onClick={handleChat} title={t('chat_start')}
            className="w-12 h-12 bg-sky-500 hover:bg-sky-600 text-white rounded-xl flex items-center justify-center transition shadow-md shrink-0">
            <MessageCircle className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MasterModal;
