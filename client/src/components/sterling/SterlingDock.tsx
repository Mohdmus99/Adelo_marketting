import { useState } from "react";
import { Bot, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSterlingChat, useSterlingHistory } from "@/hooks/use-sterling";
import ReactMarkdown from "react-markdown";

export function SterlingDock() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const { data: history } = useSterlingHistory();
  const { mutate: sendMessage, isPending } = useSterlingChat();

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;
    sendMessage(input, {
      onSuccess: () => setInput(""),
    });
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-8 w-96 h-[600px] bg-[#0A0C14] border border-white/10 rounded-3xl shadow-2xl shadow-black/50 flex flex-col z-50 overflow-hidden"
          >
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-gradient-to-b from-[#11141D] to-[#0A0C14]">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
                    <Sparkles size={20} className="text-primary" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-[#11141D] shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight leading-none">Consulting <br/>Sterling</h3>
                  <p className="text-[10px] text-slate-400 mt-1 font-medium uppercase tracking-widest">Marketing Intelligence • Active</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {history?.length === 0 && (
                <div className="text-center text-slate-500 mt-20 px-8">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
                    <Bot className="w-8 h-8 opacity-20" />
                  </div>
                  <p className="text-sm font-medium text-slate-300 mb-1">How can I help you grow today?</p>
                  <p className="text-xs opacity-60">Ask Sterling about campaign strategy, ROI forecasting, or market analysis.</p>
                </div>
              )}
              {history?.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-primary text-white rounded-br-none shadow-lg shadow-primary/20"
                        : "bg-white/5 text-slate-200 rounded-bl-none border border-white/10 backdrop-blur-sm"
                    }`}
                  >
                    <ReactMarkdown 
                      className="prose prose-sm prose-invert prose-headings:text-white prose-strong:text-white prose-p:mb-3 last:prose-p:mb-0"
                    >
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                </div>
              ))}
              {isPending && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-4 rounded-2xl rounded-bl-none border border-white/10">
                    <div className="flex gap-1.5">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSend} className="p-6 bg-[#0A0C14] border-t border-white/5">
              <div className="relative flex gap-3">
                <div className="relative flex-1">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Describe your next marketing challenge..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-primary/50 text-white placeholder:text-slate-600 transition-all shadow-inner"
                  />
                  <button 
                    type="submit"
                    disabled={!input.trim() || isPending}
                    className="absolute right-2 top-2 h-10 w-10 bg-primary/20 text-primary rounded-xl hover:bg-primary hover:text-white transition-all disabled:opacity-30 flex items-center justify-center shadow-lg"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 right-8 w-16 h-16 rounded-2xl shadow-2xl shadow-primary/25 flex items-center justify-center text-white z-50 transition-all border border-white/10 ${
          isOpen ? "bg-slate-800" : "bg-gradient-to-tr from-primary to-blue-600"
        }`}
      >
        {isOpen ? <X size={28} /> : (
          <div className="relative">
            <Bot size={32} />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-primary animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
          </div>
        )}
      </motion.button>
    </>
  );
}
