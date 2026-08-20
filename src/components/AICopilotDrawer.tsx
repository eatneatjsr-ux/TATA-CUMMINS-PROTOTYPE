import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  ShieldAlert,
  HelpCircle,
  Layers,
  Search,
  BookOpen,
  CornerDownLeft,
} from 'lucide-react';

interface AICopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'copilot';
  text: string;
  timestamp: string;
  isSimulated?: boolean;
}

export const AICopilotDrawer: React.FC<AICopilotDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'copilot',
      text: `Hello! I am **Safety Copilot**, your digital industrial HSE AI assistant.\n\nI can assist you with:\n- **Hazard Classification & Auto-Triage**\n- **Hierarchy of Controls Selection** (Elimination to PPE)\n- **Structuring 5-Why & Fishbone Root Cause Analyses**\n- **Drafting Near-Miss & Incident Investigation Questions**\n- **Recommending Relevant Safety Training Modules**\n\n*Important: AI guidance is informational. Always follow site-approved procedures and consult your designated safety officer for critical risks.*`,
      timestamp: 'Just now',
    },
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const handleSend = async (customText?: string) => {
    const textToSend = customText || inputPrompt;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputPrompt('');
    setLoading(true);

    try {
      const response = await fetch('/api/gemini/copilot-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          context: 'Automotive Engine Manufacturing & Assembly Plant, Health Safety & Environmental (HSE)',
        }),
      });
      const data = await response.json();

      const copilotMsg: ChatMessage = {
        id: `c-${Date.now()}`,
        sender: 'copilot',
        text: data.reply || 'No response generated.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSimulated: data.isSimulated,
      };
      setMessages((prev) => [...prev, copilotMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          sender: 'copilot',
          text: 'Unable to connect to Safety Copilot service. Please verify your connection or consult standard HSE manual.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    'I saw oil leaking near a pedestrian walkway.',
    'Suggest 5-Why questions for a broken crane hoist latch.',
    'Explain Hierarchy of Controls for robotic welding fume exposure.',
    'What are the 3 critical pre-job checks for LOTO Zero Energy?',
    'Help classify an electrical near-miss with frayed insulation.',
  ];

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[480px] bg-slate-900 border-l border-slate-700 shadow-2xl flex flex-col animate-in slide-in-from-right duration-200 text-slate-100">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-[#0d121e] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-white">SAFETY COPILOT</h3>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/30">
                GEMINI 3.7 FLASH
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Intelligent Industrial HSE Decision Support</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Safety Notice Warning */}
      <div className="px-4 py-2 bg-amber-950/40 border-b border-amber-500/20 text-[11px] text-amber-300 flex items-start gap-2">
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <span>
          <strong>AI Safety Advisory:</strong> Guidance is informational. Follow site-approved procedures and contact the responsible safety professional.
        </span>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 text-xs leading-relaxed ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'copilot' && (
              <div className="w-7 h-7 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4" />
              </div>
            )}
            <div
              className={`max-w-[85%] p-3.5 rounded-xl border ${
                m.sender === 'user'
                  ? 'bg-amber-500/15 border-amber-500/30 text-amber-100 rounded-tr-none'
                  : 'bg-slate-800/80 border-slate-700/80 text-slate-200 rounded-tl-none'
              }`}
            >
              <div className="whitespace-pre-wrap font-sans">{m.text}</div>
              <div className="text-[10px] text-slate-500 mt-1 text-right font-mono">{m.timestamp}</div>
            </div>
            {m.sender === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-cyan-400 bg-slate-800/60 p-3 rounded-xl border border-slate-700 w-fit">
            <Sparkles className="w-4 h-4 animate-spin text-cyan-400" />
            <span>Safety Copilot is analyzing industrial HSE safety frameworks...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Fast Prompts */}
      <div className="p-3 border-t border-slate-800 bg-[#0d121e] shrink-0">
        <div className="text-[10px] text-slate-400 font-mono uppercase font-semibold mb-1.5">
          Quick HSE Prompts:
        </div>
        <div className="flex flex-wrap gap-1.5">
          {samplePrompts.slice(0, 3).map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors truncate max-w-full text-left"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <div className="p-3 border-t border-slate-800 bg-slate-950 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Ask Safety Copilot (e.g. 'Classify oil spill on walkway')..."
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500"
          />
          <button
            type="submit"
            disabled={!inputPrompt.trim() || loading}
            className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-slate-950 font-bold text-xs flex items-center justify-center transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
