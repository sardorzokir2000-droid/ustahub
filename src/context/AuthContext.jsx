import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const STORAGE_KEY = 'UstaJon_user';
const POSTS_KEY   = 'UstaJon_posts';

export const AuthProvider = ({ children }) => {
  const [user, setUser]   = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; }
    catch { return null; }
  });

  const [posts, setPosts] = useState(() => {
    try { return JSON.parse(localStorage.getItem(POSTS_KEY)) || []; }
    catch { return []; }
  });

  // Persist whenever state changes
  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  }, [posts]);

  /** Called after registration form submit */
  const register = (data) => {
    // Use phone digits as stable unique key вЂ” survives logout/login
    const ownerKey = (data.phone || '').replace(/\D/g, '') || String(Date.now());
    const initials = data.userType === 'doKon'
      ? (data.shopName || 'XX').slice(0, 2).toUpperCase()
      : ((data.fullName || 'XX').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase());

    const newUser = {
      ...data,
      id: ownerKey,
      registeredAt: new Date().toISOString(),
      initials,
    };
    setUser(newUser);

    // Migrate any old posts that belong to this phone number
    const ownerName = data.userType === 'doKon' ? data.shopName : data.fullName;
    setPosts(prev => prev.map(p =>
      p.ownerName === ownerName && p.ownerPhone === undefined
        ? { ...p, ownerId: ownerKey, ownerPhone: data.phone }
        : p
    ));

    return newUser;
  };

  /** Update profile fields */
  const updateUser = (data) => setUser(prev => ({ ...prev, ...data }));

  /** Logout */
  const logout = () => {
    setUser(null);
  };

  /** Add a new listing post */
  const addPost = (postData) => {
    const ownerKey = user.id; // already phone-based
    const post = {
      ...postData,
      id: Date.now(),
      ownerId: ownerKey,
      ownerPhone: user.phone,
      ownerName: user.userType === 'doKon' ? user.shopName : user.fullName,
      ownerInitials: user.initials,
      ownerType: user.userType,
      rating: 5.0,
      location: user.region,
      createdAt: new Date().toISOString(),
    };
    setPosts(prev => [post, ...prev]);
    return post;
  };

  /** Update a post */
  const updatePost = (id, data) =>
    setPosts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));

  /** Delete a post */
  const deletePost = (id) =>
    setPosts(prev => prev.filter(p => p.id !== id));

  /** Posts belonging to current user вЂ” match by phone-based id OR ownerPhone */
  const myPosts = user
    ? posts.filter(p => p.ownerId === user.id || p.ownerPhone === user.phone)
    : [];

  return (
    <AuthContext.Provider value={{ user, posts, myPosts, register, updateUser, logout, addPost, updatePost, deletePost }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

