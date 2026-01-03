import { AppLayout } from "@/components/layout/AppLayout";
import { useQueryClient } from "@tanstack/react-query";
import { Post } from "@shared/schema";
import { useState } from "react";
import { Calendar as CalendarIcon, List, LayoutGrid, ChevronLeft, ChevronRight, Plus, Sparkles, Instagram, Linkedin, Video, Loader2, Info, FileText } from "lucide-react";
import { SterlingLogo, SterlingText, SterlingIntelligenceBox } from "@/components/sterling/SterlingBrand";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useSharedState, triggerSharedUpdate } from "@/hooks/use-shared-state";
import { cn } from "@/lib/utils";
import { PageTransition } from "@/components/PageTransition";

export default function ContentCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<"month" | "list">("month");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newPost, setNewPost] = useState({ content: "", platform: "instagram", status: "scheduled" });
  const { posts } = useSharedState();
  const queryClient = useQueryClient();

  const handleCreatePost = () => {
    setIsCreating(true);
    setTimeout(() => {
      const saved = localStorage.getItem("adelo_posts");
      const localPosts = saved ? JSON.parse(saved) : [];
      const post = {
        id: Date.now(),
        ...newPost,
        scheduledDate: new Date(Date.now() + 86400000).toISOString(),
        aiOptimized: true
      };
      localStorage.setItem("adelo_posts", JSON.stringify([post, ...localPosts]));
      triggerSharedUpdate();
      setIsCreating(false);
      setOpen(false);
      setNewPost({ content: "", platform: "instagram", status: "scheduled" });
    }, 800);
  };

  const handleAIAction = (action: "hook" | "cta" | "optimize") => {
    const actions = {
      hook: " [AI Hook: Stop scrolling! If you want to scale your brand, you need to see this.]",
      cta: " [AI CTA: Click the link in our bio to book your free strategy call today!]",
      optimize: " [AI Optimized for " + newPost.platform + "]"
    };
    setNewPost(prev => ({ ...prev, content: prev.content + actions[action] }));
  };

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "instagram": return <Instagram className="w-3 h-3" />;
      case "linkedin": return <Linkedin className="w-3 h-3" />;
      case "tiktok": return <Video className="w-3 h-3" />;
      default: return null;
    }
  };

  return (
    <AppLayout>
      <PageTransition>
        <div className="max-w-[1600px] mx-auto h-full flex flex-col gap-6 pb-12">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-2">Content Calendar</h1>
            <p className="text-muted-foreground font-medium">Plan, schedule, and orchestrate your brand presence across the globe.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-secondary border border-border rounded-xl p-1 flex items-center h-11">
              <Button
                variant="ghost"
                size="sm"
                className={cn("rounded-lg h-9 px-4 font-bold text-xs uppercase tracking-widest", view === "month" && "bg-white text-foreground shadow-sm")}
                onClick={() => setView("month")}
              >
                <LayoutGrid className="w-4 h-4 mr-2" /> Month
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={cn("rounded-lg h-9 px-4 font-bold text-xs uppercase tracking-widest", view === "list" && "bg-white text-foreground shadow-sm")}
                onClick={() => setView("list")}
              >
                <List className="w-4 h-4 mr-2" /> List
              </Button>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl gap-2 h-11 px-6 shadow-lg shadow-primary/20 font-bold uppercase text-xs tracking-widest">
                  <Plus className="w-4 h-4" /> New Post
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Schedule New Post</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Platform</label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info size={12} className="text-primary cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-[200px] p-2 text-[10px]">
                            Sterling: Instagram is currently your highest-engagement channel.
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Select value={newPost.platform} onValueChange={(v) => setNewPost({...newPost, platform: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="instagram">Instagram</SelectItem>
                        <SelectItem value="linkedin">LinkedIn</SelectItem>
                        <SelectItem value="tiktok">TikTok</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Caption</label>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-6 text-[9px] px-2 text-primary" onClick={() => handleAIAction("hook")}>
                          <Sparkles size={10} className="mr-1" /> Fix Hook
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 text-[9px] px-2 text-primary" onClick={() => handleAIAction("cta")}>
                          <Sparkles size={10} className="mr-1" /> Buff CTA
                        </Button>
                      </div>
                    </div>
                    <Textarea value={newPost.content} onChange={(e) => setNewPost({...newPost, content: e.target.value})} placeholder="What's on your mind?" className="min-h-[100px]" />
                    <p className="text-[10px] text-muted-foreground italic">Sterling: Your brand tone is 'Professional'. I'll ensure this stays on-brand.</p>
                  </div>
                </div>
                <DialogFooter>
                  <Button className="w-full bg-primary text-white" onClick={handleCreatePost} disabled={isCreating || !newPost.content}>
                    {isCreating ? <Loader2 size={16} className="animate-spin" /> : "Schedule Post"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* AI Recommendation Bar */}
        <SterlingIntelligenceBox 
          title="Optimize Your Content Mix"
          description="High engagement is expected for educational reels this coming Tuesday. Consider repurposing your 'Product Demo' video into a high-impact short-form clip to maximize reach."
          actionText="Apply recommendation"
          onAction={() => console.log("Apply recommendation")}
        />

        {/* Main Calendar Area */}
        <div className="flex-1 flex gap-6 overflow-hidden min-h-0">
          <Card className="flex-1 bg-card border-border overflow-hidden flex flex-col shadow-sm">
            {/* Calendar Controls */}
            <div className="p-4 border-b border-border flex items-center justify-between bg-card/50">
              <h2 className="text-lg font-bold text-foreground">
                {format(currentDate, "MMMM yyyy")}
              </h2>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 border-border hover:bg-secondary"
                  onClick={() => setCurrentDate(subMonths(currentDate, 1))}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-8 border-border hover:bg-secondary px-3"
                  onClick={() => setCurrentDate(new Date())}
                >
                  Today
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 border-border hover:bg-secondary"
                  onClick={() => setCurrentDate(addMonths(currentDate, 1))}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {view === "month" ? (
                <>
                  <div className="grid grid-cols-7 border-b border-border bg-muted/30">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                      <div key={day} className="p-3 text-center text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                        {day}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 min-h-full">
                    {days.map((day, i) => {
                      const dayPosts = posts?.filter(p => p.scheduledDate && isSameDay(new Date(p.scheduledDate), day)) || [];
                      return (
                        <div 
                          key={day.toString()} 
                          className={cn(
                            "min-h-[140px] p-2 border-r border-b border-border transition-colors hover:bg-muted/30 cursor-pointer group",
                            !isSameMonth(day, currentDate) && "bg-muted/10 opacity-40",
                            isSameDay(day, new Date()) && "bg-primary/5"
                          )}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className={cn(
                              "text-sm font-semibold",
                              isSameDay(day, new Date()) ? "text-primary" : "text-muted-foreground"
                            )}>
                              {format(day, "d")}
                            </span>
                            <Plus className="w-3 h-3 text-muted-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="space-y-1">
                            {dayPosts.map((post) => (
                              <motion.div
                                layoutId={`post-${post.id}`}
                                key={post.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedPost(post);
                                  setEditorOpen(true);
                                }}
                                className={cn(
                                  "p-1.5 rounded-lg text-[10px] font-semibold flex items-center gap-1.5 border truncate shadow-sm transition-colors",
                                  post.platform.toLowerCase() === "linkedin"
                                    ? "bg-blue-600 border-blue-700 text-white"
                                    : post.platform.toLowerCase() === "instagram"
                                    ? "bg-[#ee2a7b] border-[#d6246d] text-white"
                                    : post.status === "published" 
                                    ? "bg-green-500 border-green-600 text-white" 
                                    : "bg-primary border-primary/80 text-white"
                                )}
                              >
                                {getPlatformIcon(post.platform)}
                                <span className="truncate">{post.content.substring(0, 20)}...</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="p-6">
                  <div className="border border-border rounded-xl overflow-hidden">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-muted/30 border-b border-border">
                        <tr>
                          <th className="p-4 font-bold text-[10px] uppercase tracking-wider text-muted-foreground">Date</th>
                          <th className="p-4 font-bold text-[10px] uppercase tracking-wider text-muted-foreground">Platform</th>
                          <th className="p-4 font-bold text-[10px] uppercase tracking-wider text-muted-foreground">Status</th>
                          <th className="p-4 font-bold text-[10px] uppercase tracking-wider text-muted-foreground">Caption</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {posts?.sort((a, b) => new Date(b.scheduledDate || "").getTime() - new Date(a.scheduledDate || "").getTime()).map((post) => (
                          <tr 
                            key={post.id} 
                            className="hover:bg-muted/30 cursor-pointer transition-colors"
                            onClick={() => {
                              setSelectedPost(post);
                              setEditorOpen(true);
                            }}
                          >
                            <td className="p-4 font-medium">
                              {post.scheduledDate ? format(new Date(post.scheduledDate), "MMM d, yyyy") : "Unscheduled"}
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                {getPlatformIcon(post.platform)}
                                <span className="capitalize">{post.platform}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <Badge variant={post.status === "published" ? "default" : "secondary"} className="text-[9px] font-bold uppercase tracking-widest">
                                {post.status}
                              </Badge>
                            </td>
                            <td className="p-4 max-w-md truncate text-muted-foreground">
                              {post.content}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Side Detail Panel (Modal Editor) */}
          <Dialog open={editorOpen} onOpenChange={setEditorOpen}>
            <DialogContent className="max-w-4xl p-0 overflow-hidden border-none rounded-[2rem] bg-slate-50 dark:bg-black">
              {selectedPost && (
                <div className="flex flex-col lg:flex-row h-[80vh]">
                  {/* Left Side: AI Assistant */}
                  <div className="w-full lg:w-80 bg-white dark:bg-card border-r border-border p-6 flex flex-col gap-6">
                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                      <SterlingLogo size={16} />
                      AI Assistant
                    </div>
                    <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                      <p className="text-xs font-medium text-muted-foreground leading-relaxed">
                        I am going to help you by providing several options to change the image in your design. This way, you can choose the one that best fits your vision. Let's get started!
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-square bg-muted rounded-xl border border-border overflow-hidden group cursor-pointer hover:border-primary/50 transition-all">
                          <div className="w-full h-full flex items-center justify-center opacity-20 group-hover:opacity-40">
                            <Sparkles size={24} />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto pt-6 border-t border-border">
                      <Button variant="outline" className="w-full rounded-xl text-xs font-bold uppercase tracking-widest h-10 mb-2">Try Again</Button>
                      <Button variant="ghost" className="w-full rounded-xl text-xs font-bold uppercase tracking-widest h-10">Edit in Designer</Button>
                    </div>
                  </div>

                  {/* Center: Preview */}
                  <div className="flex-1 p-8 flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-900/50">
                    <Card className="w-full max-w-md aspect-[4/5] bg-white dark:bg-card border-border shadow-2xl rounded-[2rem] p-8 flex flex-col">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <SterlingLogo size={16} />
                        </div>
                        <div>
                          <p className="text-xs font-bold">adelo</p>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Sterling Intelligence</p>
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                        <h3 className="text-4xl font-display font-bold leading-tight">Cut Your Marketing Workload in Half</h3>
                        <p className="text-sm text-muted-foreground">Are you still doing your marketing the hard way? Here's the truth: Clear marketing strategy isn't just a nice-to-have, it's a game changer.</p>
                      </div>
                      <div className="mt-8 flex justify-center">
                        <SterlingLogo size={48} className="opacity-20" />
                      </div>
                    </Card>
                    <div className="mt-6 flex gap-4">
                      {["instagram", "facebook", "linkedin", "tiktok"].map((p) => (
                        <div key={p} className="w-8 h-8 rounded-full bg-white dark:bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary cursor-pointer transition-colors shadow-sm">
                          {p === "instagram" && <Instagram size={14} />}
                          {p === "linkedin" && <Linkedin size={14} />}
                          {p === "tiktok" && <Video size={14} />}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Side: Editor Controls */}
                  <div className="w-full lg:w-80 bg-white dark:bg-card border-l border-border p-6 flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Improve</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="rounded-xl h-10 text-[10px] font-bold uppercase tracking-widest border-border hover:bg-secondary">
                        <Sparkles size={12} className="mr-2" /> Design
                      </Button>
                      <Button variant="outline" size="sm" className="rounded-xl h-10 text-[10px] font-bold uppercase tracking-widest border-border hover:bg-secondary">
                        <Sparkles size={12} className="mr-2" /> Caption
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-bold text-muted-foreground uppercase mb-2 block tracking-wider">Posting On</label>
                        <div className="p-3 bg-muted/50 rounded-xl border border-border text-xs font-medium">
                          {selectedPost.scheduledDate ? format(new Date(selectedPost.scheduledDate), "EEE, MMM dd h:mm a") : "Not scheduled"}
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-muted-foreground uppercase mb-2 block tracking-wider">Crosspost</label>
                        <div className="flex gap-2">
                          {["instagram", "facebook", "linkedin", "tiktok"].map((p) => (
                            <div key={p} className="w-8 h-8 rounded-lg bg-muted/50 border border-border flex items-center justify-center opacity-50 grayscale hover:opacity-100 hover:grayscale-0 cursor-pointer transition-all">
                              {p === "instagram" && <Instagram size={14} />}
                              {p === "linkedin" && <Linkedin size={14} />}
                              {p === "tiktok" && <Video size={14} />}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto pt-6 border-t border-border flex flex-col gap-2">
                      <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 font-bold">Schedule Post</Button>
                      <Button variant="ghost" className="w-full text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl h-11 text-xs font-bold uppercase tracking-widest">Delete Draft</Button>
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
