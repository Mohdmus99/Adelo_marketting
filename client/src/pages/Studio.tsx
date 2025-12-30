import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { useCreatePost, useGenerateContent } from "@/hooks/use-posts";
import { Sparkles, Image as ImageIcon, Send, Loader2 } from "lucide-react";

export default function Studio() {
  const [content, setContent] = useState("");
  const [platform, setPlatform] = useState("linkedin");
  const [prompt, setPrompt] = useState("");
  
  const createPost = useCreatePost();
  const generate = useGenerateContent();

  const handleGenerate = async () => {
    if (!prompt) return;
    const res = await generate.mutateAsync({ prompt, platform });
    setContent(res.content);
  };

  const handleSave = async () => {
    if (!content) return;
    await createPost.mutateAsync({
      userId: 1, // handled by backend auth in real app
      platform,
      content,
      status: "draft",
      aiOptimized: true,
    });
    // Reset or show toast
    setContent("");
    setPrompt("");
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-display font-bold text-white">Content Studio</h1>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors">
              Save Draft
            </button>
            <button 
              onClick={handleSave}
              disabled={createPost.isPending || !content}
              className="px-6 py-2 bg-primary text-white rounded-xl font-medium shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {createPost.isPending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              Schedule Post
            </button>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
          
          {/* Editor Panel */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* AI Prompt Input */}
            <div className="bg-[#161821] p-4 rounded-2xl border border-white/5">
              <label className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block flex items-center gap-2">
                <Sparkles size={14} /> AI Assistant
              </label>
              <div className="flex gap-2">
                <input 
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  placeholder="Describe what you want to post about..."
                  className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50"
                />
                <button 
                  onClick={handleGenerate}
                  disabled={generate.isPending || !prompt}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-white text-sm font-medium transition-colors disabled:opacity-50"
                >
                  {generate.isPending ? "Generating..." : "Generate"}
                </button>
              </div>
            </div>

            {/* Main Editor */}
            <div className="flex-1 bg-[#161821] rounded-2xl border border-white/5 p-6 flex flex-col">
              <div className="flex gap-2 mb-4">
                {['linkedin', 'instagram', 'twitter'].map(p => (
                  <button
                    key={p}
                    onClick={() => setPlatform(p)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${
                      platform === p 
                        ? 'bg-white text-black' 
                        : 'bg-white/5 text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="Start writing or use AI to generate a draft..."
                className="flex-1 bg-transparent resize-none focus:outline-none text-lg leading-relaxed text-gray-200 placeholder:text-gray-700"
              />
              <div className="pt-4 border-t border-white/5 flex justify-between items-center text-gray-500 text-sm">
                <span>{content.length} characters</span>
                <button className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors">
                  <ImageIcon size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="bg-[#0B0C10] rounded-2xl border border-white/5 p-6 flex flex-col items-center justify-center text-center">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-8">Preview</h3>
            
            <div className="w-full max-w-xs bg-white text-black rounded-xl p-4 text-left shadow-xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full" />
                <div>
                  <div className="h-2 w-20 bg-gray-200 rounded mb-1" />
                  <div className="h-2 w-12 bg-gray-200 rounded" />
                </div>
              </div>
              <div className="space-y-2 mb-4">
                {content ? (
                  <p className="text-sm text-gray-800 whitespace-pre-wrap">{content}</p>
                ) : (
                  <>
                    <div className="h-2 w-full bg-gray-100 rounded" />
                    <div className="h-2 w-full bg-gray-100 rounded" />
                    <div className="h-2 w-2/3 bg-gray-100 rounded" />
                  </>
                )}
              </div>
              <div className="h-32 bg-gray-100 rounded-lg w-full flex items-center justify-center text-gray-300">
                <ImageIcon size={32} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}
