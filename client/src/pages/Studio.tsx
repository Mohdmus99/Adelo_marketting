import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Copy, Calendar, Loader2, Instagram, Linkedin, Video, Upload, FileSearch, RefreshCw, Image as ImageIcon, Film } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useSharedState, triggerSharedUpdate } from "@/hooks/use-shared-state";

export default function Studio() {
  const { toast } = useToast();
  const { drafts, settings } = useSharedState();
  const [isGenerating, setIsGenerating] = useState(false);
  const [variations, setVariations] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("create");

  const connectedPlatforms = settings?.connectedAccounts 
    ? Object.entries(settings.connectedAccounts)
        .filter(([_, data]: any) => data.connected)
        .map(([key]) => key)
    : [];

  const [formData, setFormData] = useState({
    platform: connectedPlatforms[0] || "instagram",
    format: "post",
    tone: "professional",
    topic: "",
    cta: ""
  });

  const handleNewDraft = () => {
    const draft = {
      id: Date.now(),
      title: `Draft ${drafts.length + 1}`,
      content: "",
      platform: "instagram"
    };
    const updated = [draft, ...drafts];
    localStorage.setItem("adelo_drafts", JSON.stringify(updated));
    triggerSharedUpdate();
    toast({ title: "New Draft Created" });
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Mocking 3 variations based on tone
    setTimeout(() => {
      const tonePrefix = formData.tone === "professional" ? "[Authored Tone: Professional] " : formData.tone === "bold" ? "[Authored Tone: Bold & Witty] " : "[Authored Tone: Friendly] ";
      setVariations([
        {
          id: 1,
          title: "Variation A: The Authority Hook",
          caption: tonePrefix + "Consistency is the foundation of growth. Here is how Adelo's Sterling AI manages your brand voice at scale. #Marketing #AI"
        },
        {
          id: 2,
          title: "Variation B: Direct Value",
          caption: tonePrefix + "Stop manually scheduling posts. Sterling handles the complexity while you focus on high-level strategy. #Efficiency #Growth"
        },
        {
          id: 3,
          title: "Variation C: The Repurposed Angle",
          caption: tonePrefix + "We've analyzed your best performing content to generate this high-impact variation. Ready for your audience? #Strategy #Brand"
        }
      ]);
      setIsGenerating(false);
    }, 1500);
  };

  const handleAIAction = (action: "hook" | "cta" | "optimize") => {
    const actions = {
      hook: " [AI Hook: Why is everyone talking about Adelo? Here's the truth.]",
      cta: " [AI CTA: Claim your free audit today by clicking the link!]",
      optimize: " [AI Optimized for " + formData.platform + " algorithm]"
    };
    setFormData(prev => ({ ...prev, topic: prev.topic + actions[action] }));
  };

  const handleAddToCalendar = async (variant: any) => {
    const savedPosts = localStorage.getItem("adelo_posts");
    const posts = savedPosts ? JSON.parse(savedPosts) : [];
    const newPost = {
      id: Date.now(),
      platform: formData.platform,
      content: variant.caption,
      status: "scheduled",
      scheduledDate: new Date(Date.now() + 86400000).toISOString(),
      aiOptimized: true
    };
    localStorage.setItem("adelo_posts", JSON.stringify([newPost, ...posts]));
    triggerSharedUpdate();
    toast({
      title: "Added to Calendar",
      description: "Post scheduled for tomorrow morning."
    });
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard" });
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8 pb-12">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-2">Content Studio</h1>
            <p className="text-muted-foreground font-medium">Craft high-converting, cross-platform content with Sterling's assistance.</p>
          </div>
          <div className="flex items-center gap-3">
            {drafts.length > 0 && (
              <Select defaultValue={drafts[0].id.toString()}>
                <SelectTrigger className="w-[180px] h-11 bg-white border-border">
                  <SelectValue placeholder="Select Draft" />
                </SelectTrigger>
                <SelectContent>
                  {drafts.map(d => (
                    <SelectItem key={d.id} value={d.id.toString()}>{d.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Button onClick={handleNewDraft} className="bg-primary hover:bg-primary/90 text-white rounded-xl font-bold shadow-lg shadow-primary/20 transition-all h-11 px-6 uppercase text-xs tracking-widest">
              New Draft
            </Button>
          </div>
        </div>

        {/* AI Insight Card */}
        <Card className="bg-gradient-to-r from-primary/5 via-purple-500/5 to-transparent border-primary/20 shadow-sm relative overflow-hidden">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-xl text-primary flex-shrink-0">
              <Sparkles size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 text-primary mb-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Sterling's Creative Insight</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Optimization Opportunity</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium max-w-3xl">
                I've noticed your audience engages 40% more with educational carousels than static images. Try generating a 5-slide 'Authority Hook' variation for your next LinkedIn post to boost conversion.
              </p>
              <button className="mt-4 text-primary font-bold hover:underline transition-all text-xs uppercase tracking-widest">
                Create carousel variation →
              </button>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-secondary/50 p-1 rounded-2xl h-12 w-fit">
            <TabsTrigger value="create" className="rounded-xl h-10 px-6 font-bold uppercase text-[10px] tracking-widest">
              <Sparkles size={14} className="mr-2" /> Create with AI
            </TabsTrigger>
            <TabsTrigger value="upload" className="rounded-xl h-10 px-6 font-bold uppercase text-[10px] tracking-widest">
              <Upload size={14} className="mr-2" /> Upload & Analyze
            </TabsTrigger>
            <TabsTrigger value="repurpose" className="rounded-xl h-10 px-6 font-bold uppercase text-[10px] tracking-widest">
              <RefreshCw size={14} className="mr-2" /> Repurpose
            </TabsTrigger>
          </TabsList>

          <TabsContent value="create">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Form Side */}
              <Card className="lg:col-span-4 border-border shadow-sm sticky top-24">
                <CardHeader>
                  <CardTitle className="text-lg">Generation Parameters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Platform</label>
                    <Select value={formData.platform} onValueChange={(v) => setFormData({...formData, platform: v})}>
                      <SelectTrigger className="h-11 rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="instagram">Instagram</SelectItem>
                        <SelectItem value="linkedin">LinkedIn</SelectItem>
                        <SelectItem value="tiktok">TikTok</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Format</label>
                    <Select value={formData.format} onValueChange={(v) => setFormData({...formData, format: v})}>
                      <SelectTrigger className="h-11 rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="post">Standard Post</SelectItem>
                        <SelectItem value="reel">Reel / Video</SelectItem>
                        <SelectItem value="story">Story</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Tone</label>
                    <Select value={formData.tone} onValueChange={(v) => setFormData({...formData, tone: v})}>
                      <SelectTrigger className="h-11 rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="bold">Bold & Witty</SelectItem>
                        <SelectItem value="friendly">Friendly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Topic</label>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-6 text-[9px] px-2 text-primary" onClick={() => handleAIAction("hook")}>
                          <Sparkles size={10} className="mr-1" /> Hook
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 text-[9px] px-2 text-primary" onClick={() => handleAIAction("cta")}>
                          <Sparkles size={10} className="mr-1" /> CTA
                        </Button>
                      </div>
                    </div>
                    <Input 
                      className="h-11 rounded-xl"
                      placeholder="e.g. Benefits of automation" 
                      value={formData.topic}
                      onChange={e => setFormData({...formData, topic: e.target.value})}
                    />
                    <p className="text-[10px] text-muted-foreground italic">Sterling: Writing for 'Professional' tone.</p>
                  </div>

                  <div className="space-y-2 text-muted-foreground/50 border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/30 transition-all cursor-pointer">
                    <ImageIcon className="mx-auto mb-2 opacity-20" size={32} />
                    <p className="text-[10px] font-bold uppercase tracking-widest">AI Image Generation Placeholder</p>
                  </div>

                  <Button 
                    className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-12 shadow-lg shadow-primary/20 mt-4 font-bold uppercase text-xs tracking-widest"
                    disabled={isGenerating || !formData.topic}
                    onClick={handleGenerate}
                  >
                    {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Generate Variations
                  </Button>
                </CardContent>
              </Card>

              {/* Variations Side */}
              <div className="lg:col-span-8 space-y-6">
                <AnimatePresence mode="wait">
                  {variations.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                      {variations.map((v, i) => (
                        <motion.div
                          key={v.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Card className="border-border shadow-sm hover:border-primary/20 transition-all group overflow-hidden">
                            <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-muted/10">
                              <CardTitle className="text-[10px] font-bold text-primary uppercase tracking-widest">{v.title}</CardTitle>
                              <div className="flex gap-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/10 hover:text-primary transition-colors" onClick={() => handleCopy(v.caption)}>
                                  <Copy size={14} />
                                </Button>
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  className="h-8 border-primary/20 text-primary hover:bg-primary/5 rounded-lg font-bold uppercase text-[10px] tracking-widest"
                                  onClick={() => handleAddToCalendar(v)}
                                >
                                  <Calendar size={14} className="mr-2" /> Add to Calendar
                                </Button>
                              </div>
                            </CardHeader>
                            <CardContent className="pt-6">
                              <p className="text-foreground leading-relaxed whitespace-pre-wrap font-medium">{v.caption}</p>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-[500px] border-2 border-dashed border-border rounded-[2.5rem] flex flex-col items-center justify-center text-center p-12 bg-muted/10">
                      <div className="p-6 bg-primary/5 rounded-[2rem] text-primary/20 mb-6 shadow-inner">
                        <Sparkles size={64} />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground/40 mb-2 font-display">Sterling is ready to help</h3>
                      <p className="text-muted-foreground/60 max-w-sm mx-auto font-medium leading-relaxed italic">Fill out the form on the left to generate high-performing content variations tailored to your brand voice.</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="upload">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <Card className="lg:col-span-12 border-2 border-dashed border-border p-20 text-center hover:border-primary/30 transition-all cursor-pointer group bg-muted/5 rounded-[3rem]">
                <div className="p-8 bg-primary/5 rounded-[2.5rem] w-fit mx-auto mb-8 group-hover:scale-110 transition-all shadow-sm">
                  <Upload size={48} className="text-primary/40" />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-display">Upload Assets for Analysis</h3>
                <p className="text-muted-foreground max-w-md mx-auto font-medium leading-relaxed">
                  Drop your raw videos, images, or documents here. Sterling will analyze them to extract hooks, identify trends, and provide optimization tips.
                </p>
                <div className="mt-12 flex items-center justify-center gap-6 opacity-40">
                  <div className="flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest"><ImageIcon size={16} /> Image</div>
                  <div className="flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest"><Film size={16} /> Video</div>
                  <div className="flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest"><FileSearch size={16} /> Document</div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="repurpose">
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <Card className="lg:col-span-12 p-12 text-center bg-muted/10 rounded-[3rem] border-border shadow-sm">
                <div className="p-6 bg-primary/10 rounded-[2rem] w-fit mx-auto mb-6 text-primary">
                  <RefreshCw size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-display">Content Repurposing Engine</h3>
                <p className="text-muted-foreground max-w-xl mx-auto font-medium leading-relaxed mb-12">
                  Paste a link to your existing YouTube video, blog post, or newsletter. Sterling will slice it into high-engagement clips, carousel slides, and short-form scripts.
                </p>
                <div className="max-w-2xl mx-auto flex gap-4">
                  <Input className="h-14 rounded-2xl bg-white border-border px-6 font-medium shadow-sm" placeholder="Paste link here (YouTube, Medium, etc.)..." />
                  <Button className="h-14 rounded-2xl px-10 bg-primary hover:bg-primary/90 text-white font-bold uppercase text-xs tracking-[0.2em] shadow-lg shadow-primary/20">Analyze</Button>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
