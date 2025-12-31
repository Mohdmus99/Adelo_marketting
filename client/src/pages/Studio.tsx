import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Copy, Calendar, Loader2, Instagram, Linkedin, Video } from "lucide-react";
import { useCreatePost } from "@/hooks/use-posts";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function Studio() {
  const { toast } = useToast();
  const createPost = useCreatePost();
  const [isGenerating, setIsGenerating] = useState(false);
  const [variations, setVariations] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    platform: "instagram",
    format: "post",
    tone: "professional",
    topic: "",
    cta: ""
  });

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Mocking 3 variations
    setTimeout(() => {
      setVariations([
        {
          id: 1,
          title: "Educational Hook",
          caption: "Did you know that 80% of brands fail to maintain consistency? Here is how Adelo helps you stay on track. #MarketingTips #Consistency"
        },
        {
          id: 2,
          title: "Direct Benefit",
          caption: "Stop wasting hours on social media scheduling. Adelo's AI Sterling does the heavy lifting for you. Try it today! #SaaS #AI"
        },
        {
          id: 3,
          title: "Social Proof",
          caption: "Join 10,000+ businesses scaling their presence with Adelo. Your brand deserves to be extraordinary. #Growth #Success"
        }
      ]);
      setIsGenerating(false);
    }, 1500);
  };

  const handleAddToCalendar = async (variant: any) => {
    await createPost.mutateAsync({
      platform: formData.platform,
      content: variant.caption,
      status: "scheduled",
      scheduledDate: new Date(Date.now() + 86400000), // Tomorrow
      aiOptimized: true
    });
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
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl font-bold shadow-lg shadow-primary/20 transition-all h-11 px-6 uppercase text-xs tracking-widest">
            New Draft
          </Button>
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Side */}
          <Card className="lg:col-span-4 border-border shadow-sm sticky top-24">
            <CardHeader>
              <CardTitle className="text-lg">Create New</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Platform</label>
                <Select value={formData.platform} onValueChange={(v) => setFormData({...formData, platform: v})}>
                  <SelectTrigger>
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
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Format</label>
                <Select value={formData.format} onValueChange={(v) => setFormData({...formData, format: v})}>
                  <SelectTrigger>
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
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Tone</label>
                <Select value={formData.tone} onValueChange={(v) => setFormData({...formData, tone: v})}>
                  <SelectTrigger>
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
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Topic</label>
                <Input 
                  placeholder="e.g. Benefits of automation" 
                  value={formData.topic}
                  onChange={e => setFormData({...formData, topic: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Call to Action</label>
                <Input 
                  placeholder="e.g. Sign up for free trial" 
                  value={formData.cta}
                  onChange={e => setFormData({...formData, cta: e.target.value})}
                />
              </div>

              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11"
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
                      <Card className="border-border shadow-sm hover:border-primary/20 transition-all">
                        <CardHeader className="flex flex-row items-center justify-between">
                          <CardTitle className="text-sm font-bold text-primary uppercase tracking-wider">{v.title}</CardTitle>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleCopy(v.caption)}>
                              <Copy size={14} />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="h-8 border-primary/20 text-primary hover:bg-primary/5 rounded-lg"
                              onClick={() => handleAddToCalendar(v)}
                            >
                              <Calendar size={14} className="mr-2" /> Add to Calendar
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-foreground leading-relaxed whitespace-pre-wrap">{v.caption}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="h-[400px] border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center text-center p-12 bg-muted/10">
                  <div className="p-4 bg-primary/5 rounded-2xl text-primary/40 mb-4">
                    <Sparkles size={48} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground/40">Sterling is ready to help</h3>
                  <p className="text-muted-foreground/60 max-w-xs mx-auto mt-2">Fill out the form on the left to generate high-performing content variations.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
