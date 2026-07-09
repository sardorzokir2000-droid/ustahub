import React, { createContext, useContext, useState, useEffect } from 'react';

const ChatContext = createContext();
const STORAGE_KEY = 'UstaJon_chats';

export const ChatProvider = ({ children }) => {
  const [chats, setChats] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  // chatId = sorted pair of userIds joined by '_'
  const getChatId = (a, b) => [a, b].sort().join('_');

  const getMessages = (myId, otherId) => {
    const id = getChatId(myId, otherId);
    return chats[id] || [];
  };

  const sendMessage = (myId, myName, myInitials, otherId, otherName, otherInitials, text) => {
    if (!text.trim()) return;
    const id = getChatId(myId, otherId);
    const msg = {
      id: Date.now(),
      senderId: myId,
      senderName: myName,
      senderInitials: myInitials,
      text: text.trim(),
      ts: new Date().toISOString(),
    };
    setChats(prev => ({
      ...prev,
      [id]: [
        ...(prev[id] || []),
        msg,
      ],
      // store participants meta for inbox listing
      [`${id}__meta`]: { participants: { [myId]: { name: myName, initials: myInitials }, [otherId]: { name: otherName, initials: otherInitials } } },
    }));
  };

  // list all chat threads for a user
  const getInbox = (myId) => {
    return Object.entries(chats)
      .filter(([key]) => !key.endsWith('__meta') && key.includes(myId))
      .map(([key, messages]) => {
        const meta = chats[`${key}__meta`];
        const otherId = key.split('_').find(id => id !== myId);
        const otherMeta = meta?.participants?.[otherId] || { name: 'User', initials: '?' };
        const last = messages[messages.length - 1];
        return { chatId: key, otherId, otherMeta, last, unread: messages.filter(m => m.senderId !== myId && !m.read).length };
      })
      .sort((a, b) => (b.last?.ts || '').localeCompare(a.last?.ts || ''));
  };

  return (
    <ChatContext.Provider value={{ getMessages, sendMessage, getInbox, getChatId }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);

