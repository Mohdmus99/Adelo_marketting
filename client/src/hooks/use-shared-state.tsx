import { useState, useEffect, createContext, useContext, ReactNode } from "react";

interface SharedState {
  posts: any[];
  campaigns: any[];
  drafts: any[];
  refresh: () => void;
}

const SharedStateContext = createContext<SharedState | undefined>(undefined);

export function SharedStateProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<any[]>([]);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [drafts, setDrafts] = useState<any[]>([]);

  const loadData = () => {
    const savedPosts = localStorage.getItem("adelo_posts");
    const savedCampaigns = localStorage.getItem("adelo_campaigns");
    const savedDrafts = localStorage.getItem("adelo_drafts");

    if (savedPosts) setPosts(JSON.parse(savedPosts));
    if (savedCampaigns) setCampaigns(JSON.parse(savedCampaigns));
    if (savedDrafts) setDrafts(JSON.parse(savedDrafts));
  };

  useEffect(() => {
    loadData();
    // Listen for storage changes from other tabs/windows
    window.addEventListener("storage", loadData);
    // Listen for custom "adelo_update" event for same-tab updates
    window.addEventListener("adelo_update", loadData);
    return () => {
      window.removeEventListener("storage", loadData);
      window.removeEventListener("adelo_update", loadData);
    };
  }, []);

  return (
    <SharedStateContext.Provider value={{ posts, campaigns, drafts, refresh: loadData }}>
      {children}
    </SharedStateContext.Provider>
  );
}

export function useSharedState() {
  const context = useContext(SharedStateContext);
  if (!context) throw new Error("useSharedState must be used within SharedStateProvider");
  return context;
}

export function triggerSharedUpdate() {
  window.dispatchEvent(new Event("adelo_update"));
}
