import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { useLang } from '../context/LangContext';
import { MessageCircle, ArrowLeft } from 'lucide-react';

const formatTime = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  const now = new Date();
  if (d.toDateString() === now.toDateString())
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return d.toLocaleDateString([], { day: '2-digit', month: 'short' });
};

const Inbox = () => {
  const { user } = useAuth();
  const { getInbox } = useChat();
  const { t } = useLang();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 gap-4">
        <p className="text-gray-500 dark:text-gray-400">{t('profile_not_logged')}</p>
        <button onClick={() => navigate('/royxatdan')}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition">
          {t('nav_register')}
        </button>
      </div>
    );
  }

  const inbox = getInbox(user.id);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="container-custom max-w-2xl py-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(-1)}
            className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-600 dark:text-gray-300">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">{t('chat_inbox')}</h1>
        </div>

        {inbox.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-blue-500" />
            </div>
            <p className="text-gray-500 dark:text-gray-400">{t('chat_no_chats')}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {inbox.map(({ chatId, otherId, otherMeta, last, unread }) => (
              <button key={chatId} onClick={() => navigate(`/chat/${otherId}`)}
                className="w-full flex items-center gap-4 bg-white dark:bg-gray-800 rounded-2xl px-4 py-3.5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition text-left">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold shrink-0">
                  {otherMeta.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-semibold text-gray-900 dark:text-white text-sm truncate">{otherMeta.name}</span>
                    <span className="text-xs text-gray-400 shrink-0 ml-2">{formatTime(last?.ts)}</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{last?.text || '...'}</p>
                </div>
                {unread > 0 && (
                  <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {unread}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Inbox;
