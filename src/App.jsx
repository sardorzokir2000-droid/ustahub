import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider }  from './context/ThemeContext';
import { LangProvider }   from './context/LangContext';
import { AuthProvider }   from './context/AuthContext';
import { ChatProvider }   from './context/ChatContext';
import { ReviewProvider } from './context/ReviewContext';
import Header      from './components/Header';
import Footer      from './components/Footer';
import Home        from './pages/Home';
import Ustalar     from './pages/Ustalar';
import Dokonlar    from './pages/Dokonlar';
import Komissiya   from './pages/Komissiya';
import Aloqa       from './pages/Aloqa';
import Royxatdan   from './pages/Royxatdan';
import Profil      from './pages/Profil';
import PostQoshish from './pages/PostQoshish';
import Chat        from './pages/Chat';
import Inbox       from './pages/Inbox';

function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <AuthProvider>
          <ChatProvider>
            <ReviewProvider>
            <BrowserRouter>
              <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col">
                <Header />
                <main className="flex-1">
                  <Routes>
                    <Route path="/"             element={<Home />} />
                    <Route path="/ustalar"      element={<Ustalar />} />
                    <Route path="/dokonlar"     element={<Dokonlar />} />
                    <Route path="/komissiya"    element={<Komissiya />} />
                    <Route path="/aloqa"        element={<Aloqa />} />
                    <Route path="/royxatdan"    element={<Royxatdan />} />
                    <Route path="/profil"       element={<Profil />} />
                    <Route path="/post-qoshish" element={<PostQoshish />} />
                    <Route path="/chat/:otherId" element={<Chat />} />
                    <Route path="/inbox"        element={<Inbox />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            </BrowserRouter>
            </ReviewProvider>
          </ChatProvider>
        </AuthProvider>
      </LangProvider>
    </ThemeProvider>
  );
}

export default App;
