import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { useLang } from '../context/LangContext';
import { ArrowLeft, Send } from 'lucide-react';

const formatTime = (iso) => {
  try { return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }
  catch { return ''; }
};

const Chat = () => {
  const { otherId } = useParams();
  const { user } = useAuth();
  const { getMessages, sendMessage, getInbox } = useChat();
  const { t } = useLang();
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const bottomRef = useRef(null);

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

  const messages = getMessages(user.id, otherId);
  // find other user name from messages
  const otherMsg = messages.find(m => m.senderId === otherId);
  const otherName = otherMsg?.senderName || 'User';
  const otherInitials = otherMsg?.senderInitials || otherName.slice(0, 2).toUpperCase();

  const myName = user.userType === 'doKon' ? user.shopName : user.fullName;

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(user.id, myName, user.initials, otherId, otherName, otherInitials, text);
    setText('');
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 flex items-center gap-3 shadow-sm">
        <button onClick={() => navigate(-1)}
          className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-600 dark:text-gray-300">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
          {otherInitials}
        </div>
        <div>
          <div className="font-semibold text-gray-900 dark:text-white text-sm">{otherName}</div>
          <div className="text-xs text-green-500">online</div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 max-w-2xl mx-auto w-full">
        {messages.length === 0 && (
          <div className="text-center py-16 text-gray-400 dark:text-gray-600 text-sm">
            {t('chat_empty')}
          </div>
        )}
        {messages.map(msg => {
          const isMe = msg.senderId === user.id;
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              {!isMe && (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold mr-2 mt-1 shrink-0">
                  {msg.senderInitials}
                </div>
              )}
              <div className={`max-w-[72%] px-4 py-2.5 rounded-2xl text-sm shadow-sm ${
                isMe
                  ? 'bg-blue-600 text-white rounded-br-sm'
                  : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-bl-sm border border-gray-100 dark:border-gray-700'
              }`}>
                <p className="leading-relaxed">{msg.text}</p>
                <p className={`text-xs mt-1 ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>{formatTime(msg.ts)}</p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="sticky bottom-0 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-4 py-3">
        <form onSubmit={handleSend} className="flex gap-2 max-w-2xl mx-auto">
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder={t('chat_placeholder')}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <button type="submit"
            className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center transition shadow-md">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
