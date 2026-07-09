import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Briefcase, Sun, Moon, ChevronDown, Plus, LogOut, User, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLang }  from '../context/LangContext';
import { useAuth }  from '../context/AuthContext';

const LANGS = [
  { code: 'uz', label: "O'zbekcha", flag: '🇺🇿' },
  { code: 'ru', label: 'Русский',   flag: '🇷🇺' },
  { code: 'en', label: 'English',   flag: '🇬🇧' },
];

const LangSwitcher = () => {
  const { lang, changeLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGS.find(l => l.code === lang);

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 transition text-sm font-medium text-gray-700 dark:text-gray-200"
      >
        <span>{current.flag}</span>
        <span className="hidden sm:inline">{current.code.toUpperCase()}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden z-50">
          {LANGS.map(l => (
            <button key={l.code} onClick={() => { changeLang(l.code); setOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                lang === l.code
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}>
              <span className="text-base">{l.flag}</span>
              {l.label}
              {lang === l.code && <span className="ml-auto text-blue-500">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const UserMenu = () => {
  const { user, logout } = useAuth();
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const displayName = user.userType === 'doKon' ? user.shopName : user.fullName;

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-400 transition">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
          {user.initials}
        </div>
        <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden sm:inline max-w-[100px] truncate">{displayName}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">{user.initials}</div>
              <div className="min-w-0">
                <div className="font-semibold text-gray-800 dark:text-white text-sm truncate">{displayName}</div>
                <div className="text-xs text-gray-400">{user.phone}</div>
              </div>
            </div>
          </div>
          <button onClick={() => { navigate('/profil'); setOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
            <User className="w-4 h-4 text-gray-400" />{t('profile_view')}
          </button>
          <button onClick={() => { navigate('/post-qoshish'); setOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
            <Plus className="w-4 h-4 text-gray-400" />{t('post_add')}
          </button>
          <button onClick={() => { navigate('/inbox'); setOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
            <MessageCircle className="w-4 h-4 text-gray-400" />{t('chat_inbox')}
          </button>
          <div className="border-t border-gray-100 dark:border-gray-700 mt-1">
            <button onClick={() => { logout(); setOpen(false); navigate('/'); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition">
              <LogOut className="w-4 h-4" />{t('logout')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const { t } = useLang();
  const { user } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { key: 'nav_home',       path: '/' },
    { key: 'nav_masters',    path: '/ustalar' },
    { key: 'nav_shops',      path: '/dokonlar' },
    { key: 'nav_commission', path: '/komissiya' },
    { key: 'nav_contact',    path: '/aloqa' },
  ];

  const linkClass = ({ isActive }) =>
    `text-base font-medium transition-colors duration-200 px-1 py-0.5 border-b-2 whitespace-nowrap ${
      isActive
        ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
        : 'border-transparent text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800">
      <div className="container-custom py-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center space-x-2 cursor-pointer shrink-0" onClick={() => navigate('/')}>
            <Briefcase className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">UstaJon</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map(item => (
              <NavLink key={item.path} to={item.path} end={item.path === '/'} className={linkClass}>{t(item.key)}</NavLink>
            ))}
            {user && (
              <NavLink to="/post-qoshish" className={linkClass}>
                <span className="flex items-center gap-1"><Plus className="w-4 h-4" />{t('post_add')}</span>
              </NavLink>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <LangSwitcher />
            <button onClick={toggle} className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition" aria-label="Toggle dark mode">
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            {user
              ? <UserMenu />
              : <NavLink to="/royxatdan" className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-md text-sm whitespace-nowrap">{t('nav_register')}</NavLink>
            }
          </div>

          <div className="md:hidden flex items-center gap-2">
            <LangSwitcher />
            <button onClick={toggle} className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition">
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-1 text-gray-700 dark:text-gray-200">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-1 border-t border-gray-100 dark:border-gray-800 pt-4 animate-fade-in-up">
            {navItems.map(item => (
              <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={() => setIsOpen(false)}
                className={({ isActive }) => `block px-4 py-2.5 rounded-xl font-medium transition-colors ${isActive ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                {t(item.key)}
              </NavLink>
            ))}
            {user ? (
              <>
                <NavLink to="/post-qoshish" onClick={() => setIsOpen(false)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                  <Plus className="w-4 h-4" />{t('post_add')}
                </NavLink>
                <NavLink to="/profil" onClick={() => setIsOpen(false)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                  <User className="w-4 h-4" />{t('profile_view')}
                </NavLink>
              </>
            ) : (
              <NavLink to="/royxatdan" onClick={() => setIsOpen(false)} className="block w-full text-center bg-blue-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition mt-2">
                {t('nav_register')}
              </NavLink>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
