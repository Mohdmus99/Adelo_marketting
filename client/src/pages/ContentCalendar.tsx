import { AppLayout } from "@/components/layout/AppLayout";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Post } from "@shared/schema";
import { Calendar as CalendarIcon, List, LayoutGrid, ChevronLeft, ChevronRight, Plus, Sparkles, Instagram, Linkedin, Video, LogOut, Loader2, Info } from "lucide-react";
import { useState, useEffect } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function ContentCalendar() {
  const queryClient = useQueryClient();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<"month" | "list">("month");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [open, setOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newPost, setNewPost] = useState({ content: "", platform: "instagram", status: "scheduled" });

  const { data: serverPosts } = useQuery<Post[]>({
    queryKey: ["/api/posts"],
  });

  const [localPosts, setLocalPosts] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("adelo_posts");
    if (saved) setLocalPosts(JSON.parse(saved));
  }, []);

  const posts = [...(serverPosts || []), ...localPosts];

  const handleCreatePost = () => {
    setIsCreating(true);
    setTimeout(() => {
      const post = {
        id: Date.now(),
        ...newPost,
        scheduledDate: new Date(Date.now() + 86400000).toISOString(),
        aiOptimized: true
      };
      const updated = [post, ...localPosts];
      setLocalPosts(updated);
      localStorage.setItem("adelo_posts", JSON.stringify(updated));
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
        <Card className="bg-gradient-to-r from-primary/5 via-purple-500/5 to-transparent border-primary/20 shadow-sm relative overflow-hidden">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-xl text-primary flex-shrink-0">
              <Sparkles size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 text-primary mb-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Sterling's Scheduling Tip</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Optimize Your Content Mix</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium max-w-3xl">
                High engagement is expected for educational reels this coming Tuesday. Consider repurposing your "Product Demo" video into a high-impact short-form clip to maximize reach.
              </p>
              <button className="mt-4 text-primary font-bold hover:underline transition-all text-xs uppercase tracking-widest">
                Apply recommendation →
              </button>
            </div>
          </CardContent>
        </Card>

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
                                }}
                                className={cn(
                                  "p-1.5 rounded-lg text-[10px] font-semibold flex items-center gap-1.5 border truncate shadow-sm",
                                  post.status === "published" 
                                    ? "bg-green-50 border-green-100 text-green-700" 
                                    : post.status === "scheduled"
                                    ? "bg-blue-50 border-blue-100 text-blue-700"
                                    : "bg-primary/5 border-primary/10 text-primary"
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
                            onClick={() => setSelectedPost(post)}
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

          {/* Side Detail Panel */}
          <AnimatePresence>
            {selectedPost && (
              <motion.div
                initial={{ x: 400, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 400, opacity: 0 }}
                className="w-96 bg-card border-l border-border p-6 overflow-y-auto shadow-2xl"
              >
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-bold text-foreground">Post Details</h3>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 hover:bg-muted"
                    onClick={() => setSelectedPost(null)}
                  >
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </Button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-bold text-muted-foreground uppercase mb-2 block tracking-wider">Platform</label>
                    <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-xl border border-border">
                      {getPlatformIcon(selectedPost.platform)}
                      <span className="text-sm text-foreground font-medium capitalize">{selectedPost.platform}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-muted-foreground uppercase mb-2 block tracking-wider">Caption</label>
                    <textarea 
                      className="w-full p-4 bg-muted/30 rounded-xl border border-border text-sm text-foreground leading-relaxed min-h-[160px] focus:ring-1 focus:ring-primary focus:border-primary transition-all resize-none"
                      defaultValue={selectedPost.content}
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <Button className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-xl h-11">Save Changes</Button>
                    <Button variant="outline" className="border-border hover:bg-red-50 hover:text-red-600 rounded-xl text-red-500 h-11 px-4">
                      <LogOut className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="pt-6 border-t border-border">
                    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-primary mb-2">
                        <Sparkles size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Sterling's Feedback</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-4 font-medium">
                        This caption is great! To increase reach, try starting with a stronger hook like "The secret to scaling..."
                      </p>
                      <Button variant="outline" size="sm" className="w-full border-primary/20 hover:bg-primary/5 text-primary text-[10px] font-bold h-9 uppercase tracking-wider">
                        Auto-Refine with AI
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  );
}
