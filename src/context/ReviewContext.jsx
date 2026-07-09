import React, { createContext, useContext, useState, useEffect } from 'react';

const ReviewContext = createContext();
const KEY = 'UstaJon_reviews';

export const ReviewProvider = ({ children }) => {
  const [reviews, setReviews] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch { return {}; }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(reviews));
  }, [reviews]);

  // masterId -> array of { id, userId, userName, userInitials, rating, text, ts }
  const getReviews = (masterId) => reviews[masterId] || [];

  const getAvgRating = (masterId) => {
    const list = reviews[masterId];
    if (!list || list.length === 0) return null;
    return (list.reduce((s, r) => s + r.rating, 0) / list.length).toFixed(1);
  };

  const addReview = (masterId, userId, userName, userInitials, rating, text) => {
    setReviews(prev => {
      const existing = prev[masterId] || [];
      // one review per user per master
      const filtered = existing.filter(r => r.userId !== userId);
      return {
        ...prev,
        [masterId]: [
          ...filtered,
          { id: Date.now(), userId, userName, userInitials, rating, text, ts: new Date().toISOString() },
        ],
      };
    });
  };

  const myReview = (masterId, userId) =>
    (reviews[masterId] || []).find(r => r.userId === userId) || null;

  return (
    <ReviewContext.Provider value={{ getReviews, getAvgRating, addReview, myReview }}>
      {children}
    </ReviewContext.Provider>
  );
};

export const useReview = () => useContext(ReviewContext);

