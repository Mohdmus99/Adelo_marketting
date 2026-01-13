import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SterlingLogo, SterlingText, SterlingIntelligenceBox } from "@/components/sterling/SterlingBrand";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useSharedState, triggerSharedUpdate } from "@/hooks/use-shared-state";
import { cn } from "@/lib/utils";
import { Sparkles, Copy, Calendar, Loader2, Instagram, Linkedin, Video, Upload, FileSearch, RefreshCw, Image as ImageIcon, Film, FolderOpen, Trash2, Edit3, X, RotateCcw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageTransition } from "@/components/PageTransition";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

interface LibraryItem {
  id: number;
  type: "image" | "video";
  prompt: string;
  url: string;
  createdAt: string;
  platform: string;
  iterations: string[];
}

export default function Studio() {
  const { toast } = useToast();
  const { drafts, settings } = useSharedState();
  const [isGenerating, setIsGenerating] = useState(false);
  const [variations, setVariations] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("create");
  const [library, setLibrary] = useState<LibraryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);
  const [isReiterating, setIsReiterating] = useState(false);
  const [reiteratePrompt, setReiteratePrompt] = useState("");
  const [isGeneratingMedia, setIsGeneratingMedia] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("adelo_content_library");
    if (saved) {
      setLibrary(JSON.parse(saved));
    } else {
      const initial: LibraryItem[] = [
        {
          id: 1,
          type: "image",
          prompt: "Professional marketing team collaborating in modern office with AI dashboard",
          url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=400&fit=crop",
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
          platform: "instagram",
          iterations: ["Original generation"]
        },
        {
          id: 2,
          type: "image",
          prompt: "Abstract data visualization with flowing purple and blue gradients",
          url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          platform: "linkedin",
          iterations: ["Original generation", "Adjusted colors for brand consistency"]
        },
        {
          id: 3,
          type: "video",
          prompt: "Short promo video showcasing AI marketing automation workflow",
          url: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=400&fit=crop",
          createdAt: new Date().toISOString(),
          platform: "tiktok",
          iterations: ["Original generation"]
        }
      ];
      setLibrary(initial);
      localStorage.setItem("adelo_content_library", JSON.stringify(initial));
    }
  }, []);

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
    cta: "",
    mediaPrompt: ""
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

  const handleGenerateMedia = async () => {
    if (!formData.mediaPrompt.trim()) {
      toast({ title: "Please enter an image description", variant: "destructive" });
      return;
    }
    
    setIsGeneratingMedia(true);
    setTimeout(() => {
      const placeholderImages = [
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=400&fit=crop"
      ];
      
      const newItem: LibraryItem = {
        id: Date.now(),
        type: "image",
        prompt: formData.mediaPrompt,
        url: placeholderImages[Math.floor(Math.random() * placeholderImages.length)],
        createdAt: new Date().toISOString(),
        platform: formData.platform,
        iterations: ["Original generation"]
      };
      
      const updated = [newItem, ...library];
      setLibrary(updated);
      localStorage.setItem("adelo_content_library", JSON.stringify(updated));
      setIsGeneratingMedia(false);
      setFormData(prev => ({ ...prev, mediaPrompt: "" }));
      toast({ title: "Image Generated", description: "Added to your content library." });
    }, 2000);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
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

  const handleDeleteFromLibrary = (id: number) => {
    const updated = library.filter(item => item.id !== id);
    setLibrary(updated);
    localStorage.setItem("adelo_content_library", JSON.stringify(updated));
    toast({ title: "Removed from library" });
  };

  const handleOpenReiterate = (item: LibraryItem) => {
    setSelectedItem(item);
    setReiteratePrompt(item.prompt);
  };

  const handleReiterate = () => {
    if (!selectedItem || !reiteratePrompt.trim()) return;
    
    setIsReiterating(true);
    setTimeout(() => {
      const placeholderImages = [
        "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=400&fit=crop"
      ];
      
      const updatedItem: LibraryItem = {
        ...selectedItem,
        prompt: reiteratePrompt,
        url: placeholderImages[Math.floor(Math.random() * placeholderImages.length)],
        iterations: [...selectedItem.iterations, `Reiterated: ${reiteratePrompt.substring(0, 50)}...`]
      };
      
      const updated = library.map(item => item.id === selectedItem.id ? updatedItem : item);
      setLibrary(updated);
      localStorage.setItem("adelo_content_library", JSON.stringify(updated));
      setIsReiterating(false);
      setSelectedItem(updatedItem);
      toast({ title: "Content Reiterated", description: "Your content has been regenerated with the new prompt." });
    }, 2000);
  };

  return (
    <AppLayout>
      <PageTransition>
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

        <SterlingIntelligenceBox 
          title="Optimization Opportunity"
          description="I've noticed your audience engages 40% more with educational carousels than static images. Try generating a 5-slide 'Authority Hook' variation for your next LinkedIn post to boost conversion."
          actionText="Create carousel variation"
          onAction={() => console.log("Create carousel")}
        />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-secondary/50 p-1 rounded-2xl h-12 w-fit">
            <TabsTrigger value="create" className="rounded-xl h-10 px-6 font-bold uppercase text-[10px] tracking-widest">
              <Sparkles size={14} className="mr-2" /> Create with AI
            </TabsTrigger>
            <TabsTrigger value="library" className="rounded-xl h-10 px-6 font-bold uppercase text-[10px] tracking-widest">
              <FolderOpen size={14} className="mr-2" /> Library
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
                    <p className="text-[10px] text-muted-foreground italic"><SterlingText />: Writing for 'Professional' tone.</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">AI Image Generation</label>
                    <Textarea 
                      className="rounded-xl min-h-[80px]"
                      placeholder="Describe the image you want to generate..."
                      value={formData.mediaPrompt}
                      onChange={e => setFormData({...formData, mediaPrompt: e.target.value})}
                    />
                    <Button 
                      variant="outline"
                      className="w-full rounded-xl h-10 border-primary/20 text-primary hover:bg-primary/5 font-bold uppercase text-[10px] tracking-widest"
                      disabled={isGeneratingMedia || !formData.mediaPrompt.trim()}
                      onClick={handleGenerateMedia}
                    >
                      {isGeneratingMedia ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ImageIcon className="mr-2 h-4 w-4" />}
                      Generate Image
                    </Button>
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
                      <div className="p-6 bg-primary/5 rounded-[2rem] text-primary mb-6 shadow-inner">
                        <SterlingLogo size={64} />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground/40 mb-2 font-display"><SterlingText /> is ready to help</h3>
                      <p className="text-muted-foreground/60 max-w-sm mx-auto font-medium leading-relaxed italic">Fill out the form on the left to generate high-performing content variations tailored to your brand voice.</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="library">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold font-display">Content Library</h2>
                  <p className="text-sm text-muted-foreground">Your AI-generated images and videos. Click to edit and reiterate.</p>
                </div>
                <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-wider">
                  {library.length} items
                </Badge>
              </div>

              {library.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {library.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="group relative"
                    >
                      <Card 
                        className="overflow-hidden border-border shadow-sm hover:border-primary/30 hover:shadow-lg transition-all cursor-pointer"
                        onClick={() => handleOpenReiterate(item)}
                      >
                        <div className="aspect-square relative overflow-hidden bg-muted">
                          <img 
                            src={item.url} 
                            alt={item.prompt}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <p className="text-white text-xs font-medium line-clamp-2">{item.prompt}</p>
                          </div>
                          {item.type === "video" && (
                            <div className="absolute top-2 right-2 p-1.5 bg-black/50 rounded-lg">
                              <Film size={14} className="text-white" />
                            </div>
                          )}
                          <div className="absolute top-2 left-2">
                            <Badge variant="secondary" className="text-[8px] font-bold uppercase bg-white/90 text-foreground">
                              {item.platform}
                            </Badge>
                          </div>
                        </div>
                        <div className="p-3 space-y-1">
                          <p className="text-xs text-muted-foreground line-clamp-1">{item.prompt}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-muted-foreground/60">
                              {new Date(item.createdAt).toLocaleDateString()}
                            </span>
                            <span className="text-[10px] text-primary font-medium">
                              {item.iterations.length} iteration{item.iterations.length > 1 ? "s" : ""}
                            </span>
                          </div>
                        </div>
                      </Card>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7 bg-white/80 hover:bg-red-50 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteFromLibrary(item.id);
                        }}
                      >
                        <Trash2 size={12} />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="h-[400px] border-2 border-dashed border-border rounded-[2.5rem] flex flex-col items-center justify-center text-center p-12 bg-muted/10">
                  <div className="p-6 bg-primary/5 rounded-[2rem] text-primary mb-6">
                    <FolderOpen size={48} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground/40 mb-2 font-display">Your library is empty</h3>
                  <p className="text-muted-foreground/60 max-w-sm mx-auto font-medium">Generate images or videos in the "Create with AI" tab to see them here.</p>
                </div>
              )}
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
      </PageTransition>

      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-2xl rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit3 size={18} className="text-primary" />
              Reiterate Content
            </DialogTitle>
          </DialogHeader>
          
          {selectedItem && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Current Image</label>
                  <div className="aspect-square rounded-2xl overflow-hidden border border-border">
                    <img 
                      src={selectedItem.url} 
                      alt={selectedItem.prompt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Iteration History</label>
                  <div className="space-y-2 max-h-[200px] overflow-y-auto">
                    {selectedItem.iterations.map((iteration, i) => (
                      <div key={i} className="p-2 bg-muted/30 rounded-lg text-xs text-muted-foreground flex items-center gap-2">
                        <RotateCcw size={10} className="text-primary shrink-0" />
                        <span className="line-clamp-1">{iteration}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-2">
                    <Badge variant="secondary" className="text-[9px]">
                      Platform: {selectedItem.platform}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Edit Prompt</label>
                <Textarea 
                  value={reiteratePrompt}
                  onChange={(e) => setReiteratePrompt(e.target.value)}
                  className="min-h-[100px] rounded-xl"
                  placeholder="Describe how you want to modify this content..."
                />
                <p className="text-[10px] text-muted-foreground italic flex items-center gap-1">
                  <SterlingLogo size={12} />
                  Sterling will regenerate the content based on your updated prompt.
                </p>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setSelectedItem(null)} className="rounded-xl">
              Cancel
            </Button>
            <Button 
              onClick={handleReiterate}
              disabled={isReiterating || !reiteratePrompt.trim()}
              className="bg-primary hover:bg-primary/90 text-white rounded-xl font-bold uppercase text-xs tracking-widest"
            >
              {isReiterating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RotateCcw className="mr-2 h-4 w-4" />}
              Reiterate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
