
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, User, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I'm your Karima Care Assistant. How can I help you find the right support today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent, presetText?: string) => {
    e?.preventDefault();
    const textToSend = presetText || input;
    if (!textToSend.trim() || isLoading) return;

    const newMessages: Message[] = [...messages, { role: 'user', text: textToSend }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-pro-preview',
        config: {
          systemInstruction: `You are the Karima Care Concierge. Karima is a premium platform for human caregiving services.
          We offer four main services: Personal Care, Companionship, Nursing Support, and Recovery Assist.
          We have moved away from elderly-only or pet-focused niches to provide high-quality care for any adult or family in need.
          Help users find specialists, explain our vetting process (100% verified), and guide them through the booking flow.
          Be professional, empathetic, and clear. Theme color: rgba(0, 79, 218).`,
        },
      });

      const result = await chat.sendMessageStream({ message: textToSend });
      let fullText = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of result) {
        fullText += chunk.text;
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1].text = fullText;
          return updated;
        });
      }
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting. Please try again or call our 24/7 hotline." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[90vw] sm:w-[420px] h-[600px] bg-white dark:bg-gray-900 rounded-[3rem] shadow-2xl border border-white/10 flex flex-col overflow-hidden animate-in slide-in-from-bottom-6 duration-500">
          <div className="p-8 bg-brand text-white flex justify-between items-center shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10"><Sparkles size={80} fill="currentColor"/></div>
            <div className="flex items-center space-x-4 relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                <Bot size={24} className="text-white" />
              </div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-widest">Care Concierge</h4>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-bold opacity-80 uppercase tracking-tighter">Verified Care Expert</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors relative z-10">
              <X size={20} />
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-8 space-y-6 bg-gray-50/50 dark:bg-gray-950/50 custom-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-500`}>
                <div className={`flex items-start space-x-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-1 ${msg.role === 'user' ? 'bg-brand text-white' : 'bg-white dark:bg-gray-800 text-brand shadow-sm border border-gray-100 dark:border-gray-700'}`}>
                    {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={`p-5 rounded-3xl text-sm font-medium leading-relaxed ${
                    msg.role === 'user' 
                    ? 'bg-brand text-white shadow-xl shadow-brand/10 rounded-tr-none' 
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-sm border border-gray-100 dark:border-gray-700 rounded-tl-none'
                  }`}>
                    {msg.text || (isLoading && idx === messages.length - 1 ? <Loader2 size={16} className="animate-spin opacity-50" /> : '')}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-6 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex items-center space-x-4">
            <input 
              type="text" value={input} onChange={(e) => setInput(e.target.value)}
              placeholder="How can we help today?"
              className="flex-grow bg-gray-50 dark:bg-gray-800 border-none rounded-[1.5rem] py-4 px-6 text-sm font-bold dark:text-white focus:ring-2 ring-brand/10 outline-none transition-all"
            />
            <button 
              type="submit" disabled={isLoading || !input.trim()}
              className="w-14 h-14 bg-brand text-white rounded-2xl flex items-center justify-center shadow-xl shadow-brand/20 hover:scale-110 active:scale-90 transition-all disabled:opacity-50"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-[2rem] flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-90 ${
          isOpen ? 'bg-gray-900 dark:bg-gray-800 text-white rotate-90' : 'bg-brand text-white'
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} fill="currentColor" />}
      </button>
    </div>
  );
};
