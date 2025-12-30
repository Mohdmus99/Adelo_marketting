import { AppLayout } from "@/components/layout/AppLayout";
import { useQuery } from "@tanstack/react-query";
import { Post } from "@shared/schema";
import { Calendar as CalendarIcon, List, LayoutGrid, ChevronLeft, ChevronRight, Plus, Sparkles, Instagram, Linkedin, Video } from "lucide-react";
import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function ContentCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<"month" | "list">("month");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const { data: posts, isLoading } = useQuery<Post[]>({
    queryKey: ["/api/posts"],
  });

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
      <div className="max-w-[1600px] mx-auto h-full flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold text-white">Content Calendar</h1>
            <p className="text-gray-400">Plan, schedule, and manage your brand presence.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-[#161821] border border-white/5 rounded-xl p-1 flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className={cn("rounded-lg h-8 px-3", view === "month" && "bg-white/10 text-white")}
                onClick={() => setView("month")}
              >
                <LayoutGrid className="w-4 h-4 mr-2" /> Month
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={cn("rounded-lg h-8 px-3", view === "list" && "bg-white/10 text-white")}
                onClick={() => setView("list")}
              >
                <List className="w-4 h-4 mr-2" /> List
              </Button>
            </div>
            <Button className="bg-primary hover:bg-primary/90 rounded-xl gap-2 h-10 px-5">
              <Plus className="w-4 h-4" /> New Post
            </Button>
          </div>
        </div>

        {/* AI Recommendation Bar */}
        <div className="bg-gradient-to-r from-primary/20 via-purple-500/10 to-transparent border border-primary/20 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg text-primary">
              <Sparkles size={18} />
            </div>
            <p className="text-sm text-gray-200">
              <span className="font-bold text-white">Sterling's Tip:</span> High engagement expected for educational reels on Tuesday. Consider repurposing your "Product Demo" video.
            </p>
          </div>
          <Button variant="ghost" size="sm" className="text-primary hover:text-white hover:bg-primary/10">
            Apply Suggestion
          </Button>
        </div>

        {/* Main Calendar Area */}
        <div className="flex-1 flex gap-6 overflow-hidden min-h-0">
          <Card className="flex-1 bg-[#161821] border-white/5 overflow-hidden flex flex-col">
            {/* Calendar Controls */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {format(currentDate, "MMMM yyyy")}
              </h2>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 border-white/5 hover:bg-white/5"
                  onClick={() => setCurrentDate(subMonths(currentDate, 1))}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-8 border-white/5 hover:bg-white/5"
                  onClick={() => setCurrentDate(new Date())}
                >
                  Today
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 border-white/5 hover:bg-white/5"
                  onClick={() => setCurrentDate(addMonths(currentDate, 1))}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-7 border-b border-white/5">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="p-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 min-h-full">
                {/* Pad days from previous month if needed would go here */}
                {days.map((day, i) => {
                  const dayPosts = posts?.filter(p => p.scheduledDate && isSameDay(new Date(p.scheduledDate), day)) || [];
                  return (
                    <div 
                      key={day.toString()} 
                      className={cn(
                        "min-h-[140px] p-2 border-r border-b border-white/5 transition-colors hover:bg-white/[0.02] cursor-pointer group",
                        !isSameMonth(day, currentDate) && "opacity-30",
                        isSameDay(day, new Date()) && "bg-primary/5"
                      )}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={cn(
                          "text-sm font-medium",
                          isSameDay(day, new Date()) ? "text-primary" : "text-gray-400"
                        )}>
                          {format(day, "d")}
                        </span>
                        <Plus className="w-3 h-3 text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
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
                              "p-1.5 rounded-lg text-[10px] font-medium flex items-center gap-1.5 border truncate",
                              post.status === "published" 
                                ? "bg-green-500/10 border-green-500/20 text-green-400" 
                                : "bg-primary/10 border-primary/20 text-primary"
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
            </div>
          </Card>

          {/* Side Detail Panel */}
          <AnimatePresence>
            {selectedPost && (
              <motion.div
                initial={{ x: 400, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 400, opacity: 0 }}
                className="w-96 bg-[#161821] border-l border-white/10 p-6 overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-bold text-white">Post Details</h3>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 hover:bg-white/10"
                    onClick={() => setSelectedPost(null)}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Platform</label>
                    <div className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/5">
                      {getPlatformIcon(selectedPost.platform)}
                      <span className="text-sm text-white capitalize">{selectedPost.platform}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Caption</label>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-sm text-gray-300 leading-relaxed min-h-[120px]">
                      {selectedPost.content}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Button className="flex-1 bg-primary hover:bg-primary/90 rounded-xl">Edit Post</Button>
                    <Button variant="outline" className="border-white/10 hover:bg-white/5 rounded-xl text-red-400">Delete</Button>
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-primary mb-2">
                        <Sparkles size={14} />
                        <span className="text-xs font-bold uppercase">Sterling's Feedback</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed mb-4">
                        This caption is great! To increase reach, try starting with a stronger hook like "The secret to scaling..."
                      </p>
                      <Button variant="outline" size="sm" className="w-full border-primary/20 hover:bg-primary/10 text-primary text-xs h-8">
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
