import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import UnitCard from './components/UnitCard';
import { Message, Sender, ChatState } from './types';
import { sendMessageToGemini } from './services/geminiService';
import { COMPETENCY_UNITS } from './constants';

const App: React.FC = () => {
  const [chatState, setChatState] = useState<ChatState>({
    messages: [
      {
        id: 'welcome',
        text: "Halo! Saya adalah asisten virtual untuk Sertifikasi AI Engineer (LSP Sertifa). Ada yang bisa saya bantu terkait persyaratan, unit kompetensi, atau proses sertifikasi?",
        sender: Sender.Bot,
        timestamp: new Date()
      }
    ],
    isLoading: false
  });

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatState.messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || chatState.isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: text,
      sender: Sender.User,
      timestamp: new Date()
    };

    setChatState(prev => ({
      ...prev,
      messages: [...prev.messages, userMsg],
      isLoading: true
    }));
    setInput('');

    const responseText = await sendMessageToGemini(text);

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      text: responseText,
      sender: Sender.Bot,
      timestamp: new Date()
    };

    setChatState(prev => ({
      messages: [...prev.messages, botMsg],
      isLoading: false
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 gap-6 grid grid-cols-1 lg:grid-cols-12 h-[calc(100vh-4rem)] overflow-hidden">
        
        {/* Left Sidebar: Context & Units */}
        <aside className="lg:col-span-4 xl:col-span-3 hidden lg:flex flex-col gap-4 overflow-hidden h-full">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 flex-shrink-0">
            <h2 className="text-lg font-semibold text-white mb-2">Tentang Sertifikasi</h2>
            <p className="text-sm text-slate-400 mb-4">
              Panduan lengkap uji kompetensi untuk okupasi Insinyur Kecerdasan Artificial berdasarkan standar SKKNI dan BNSP.
            </p>
            <div className="flex flex-wrap gap-2">
               <button 
                onClick={() => handleSend("Apa saja persyaratan dasar untuk sertifikasi ini?")}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-cyan-400 px-3 py-2 rounded-lg transition-colors border border-slate-700"
               >
                 📜 Persyaratan
               </button>
               <button 
                onClick={() => handleSend("Bagaimana alur proses sertifikasinya?")}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-cyan-400 px-3 py-2 rounded-lg transition-colors border border-slate-700"
               >
                 🔄 Alur Proses
               </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 sticky top-0 bg-slate-950 py-2 z-10">
              Daftar Unit Kompetensi
            </h3>
            <div className="grid gap-3">
              {COMPETENCY_UNITS.map((unit) => (
                <UnitCard key={unit.code} unit={unit} onClick={handleSend} />
              ))}
            </div>
          </div>
        </aside>

        {/* Right Section: Chat Interface */}
        <section className="lg:col-span-8 xl:col-span-9 flex flex-col bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden h-full relative">
          
          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-700">
            {chatState.messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            
            {chatState.isLoading && (
              <div className="flex justify-start animate-pulse">
                 <div className="bg-slate-800 px-4 py-3 rounded-2xl rounded-tl-none flex gap-1 items-center">
                   <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                   <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                   <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-slate-900 border-t border-slate-800">
            <div className="relative flex items-center max-w-4xl mx-auto">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Tanyakan tentang sertifikasi AI Engineer..."
                disabled={chatState.isLoading}
                className="w-full bg-slate-950 border border-slate-700 text-white placeholder-slate-500 rounded-xl py-3.5 pl-5 pr-14 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || chatState.isLoading}
                className="absolute right-2 p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg disabled:opacity-50 disabled:hover:bg-cyan-600 transition-colors"
              >
                <svg className="w-5 h-5 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            
            {/* Mobile Quick Actions (Visible only on mobile) */}
            <div className="lg:hidden flex gap-2 mt-3 overflow-x-auto pb-2 scrollbar-none">
               <button onClick={() => handleSend("Syarat sertifikasi")} className="whitespace-nowrap text-xs bg-slate-800 text-cyan-400 px-3 py-1.5 rounded-full border border-slate-700">Syarat</button>
               <button onClick={() => handleSend("Unit kompetensi")} className="whitespace-nowrap text-xs bg-slate-800 text-cyan-400 px-3 py-1.5 rounded-full border border-slate-700">Unit Kompetensi</button>
               <button onClick={() => handleSend("Proses uji")} className="whitespace-nowrap text-xs bg-slate-800 text-cyan-400 px-3 py-1.5 rounded-full border border-slate-700">Proses</button>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default App;
