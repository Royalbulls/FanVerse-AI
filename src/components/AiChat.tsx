import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, CornerDownLeft, AlertCircle } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface AiChatProps {
  language: 'en' | 'es' | 'pt' | 'fr' | 'de';
  favoriteTeam: string | null;
  translations: any;
}

export default function AiChat({ language, favoriteTeam, translations }: AiChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: translations.chatInitial
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const SUGGESTIONS = [
    { en: 'Transit to MetLife Stadium Final', es: 'Tránsito al MetLife Stadium Final', pt: 'Transporte para a Final no MetLife', fr: 'Transport pour la finale au MetLife', de: 'Transit zum MetLife Stadium Finale' },
    { en: 'Where is Estadio Azteca street food?', es: '¿Dónde hay comida callejera en el Azteca?', pt: 'Onde comer perto do Estádio Azteca?', fr: 'Où manger près de l\'Estadio Azteca?', de: 'Wo gibt es Street Food am Azteca?' },
    { en: 'Help me find hotels in Los Angeles', es: 'Hoteles en Los Ángeles cerca de SoFi', pt: 'Hotéis em LA perto do SoFi', fr: 'Hôtels à LA près du SoFi', de: 'Hotels in LA nahe SoFi finden' },
    { en: 'Show World Cup Group Stage games', es: 'Partidos de fase de grupos', pt: 'Jogos da fase de grupos', fr: 'Matchs de la phase de groupes', de: 'Spiele der Gruppenphase anzeigen' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          language,
          favoriteTeam,
          currentCity: 'Host Cities'
        })
      });

      const data = await response.json();
      if (data.response) {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.response
        }]);
      } else {
        throw new Error('No response content');
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Sorry, I am having trouble connecting to the FanVerse backend. Please check your network connection or double-check your Gemini API Key in the Secrets panel."
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 rounded-2xl border border-slate-900 overflow-hidden relative">
      {/* Header */}
      <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-white text-sm">{translations.chatTitle}</h3>
            <p className="text-xs text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Powered by Gemini 2.5
            </p>
          </div>
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-3 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-emerald-500 text-slate-950 rounded-tr-none font-medium'
                  : 'bg-slate-900 text-slate-100 rounded-tl-none border border-slate-800'
              }`}
            >
              {/* If it starts with [Simulated Assistant], display a subtle info tip */}
              {msg.content.includes('[Simulated Assistant') && (
                <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold mb-1.5 pb-1 border-b border-slate-800/50">
                  <AlertCircle className="w-3.5 h-3.5" />
                  API KEY NOT CONFIGURED
                </div>
              )}
              <p className="whitespace-pre-line">{msg.content.replace(/\[Simulated Assistant.*\]\n/g, '')}</p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-900 border border-slate-800 text-slate-400 rounded-2xl rounded-tl-none p-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      {messages.length === 1 && (
        <div className="p-3 bg-slate-950/90 border-t border-slate-900 overflow-x-auto flex gap-2 no-scrollbar">
          {SUGGESTIONS.map((s, idx) => {
            const label = s[language] || s['en'];
            return (
              <button
                key={idx}
                onClick={() => handleSendMessage(label)}
                className="whitespace-nowrap bg-slate-900 hover:bg-slate-850 active:bg-slate-800 border border-slate-800 hover:border-emerald-500/30 text-xs text-slate-300 rounded-full px-3.5 py-2 transition-all cursor-pointer flex items-center gap-1"
              >
                <MessageSquare className="w-3 h-3 text-emerald-400" />
                {label}
              </button>
            );
          })}
        </div>
      )}

      {/* Input Tray */}
      <div className="p-3 bg-slate-900 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(input);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={translations.chatPlaceholder}
            className="flex-1 bg-slate-950 border border-slate-800 focus:border-emerald-500/50 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-slate-950 p-2.5 rounded-xl transition-all flex items-center justify-center cursor-pointer shadow-lg shadow-emerald-500/10"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
