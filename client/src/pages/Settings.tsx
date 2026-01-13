import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useSharedState, triggerSharedUpdate } from "@/hooks/use-shared-state";
import { useState, useEffect } from "react";
import { User, Palette, Link as LinkIcon, Check, Loader2, Upload, Settings as SettingsIcon, CreditCard } from "lucide-react";
import { SiLinkedin, SiInstagram } from "react-icons/si";
import { PageTransition } from "@/components/PageTransition";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";

export default function Settings() {
  const { settings } = useSharedState();
  const { toast } = useToast();
  const [localSettings, setLocalSettings] = useState(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [location] = useLocation();
  const [activeTab, setActiveTab] = useState("general");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (tab) {
      setActiveTab(tab);
    }
  }, [location]);

  const handleSave = (section: string) => {
    setIsSaving(true);
    setTimeout(() => {
      localStorage.setItem("adelo_settings", JSON.stringify(localSettings));
      triggerSharedUpdate();
      setIsSaving(false);
      toast({ title: "Settings Saved", description: `${section} has been updated.` });
    }, 600);
  };

  const toggleConnection = (platform: "linkedin" | "instagram") => {
    const newStatus = !localSettings.connectedAccounts[platform].connected;
    const updated = {
      ...localSettings,
      connectedAccounts: {
        ...localSettings.connectedAccounts,
        [platform]: {
          connected: newStatus,
          lastSync: newStatus ? new Date().toISOString() : null
        }
      }
    };
    setLocalSettings(updated);
    localStorage.setItem("adelo_settings", JSON.stringify(updated));
    triggerSharedUpdate();
    toast({ 
      title: newStatus ? "Account Connected" : "Account Disconnected",
      description: `${platform === "linkedin" ? "LinkedIn" : "Instagram"} status updated.`
    });
  };

  return (
    <AppLayout>
      <PageTransition>
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-2">Settings</h1>
            <p className="text-muted-foreground font-medium">Manage your personal profile, brand kit, and account connections.</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="general" className="rounded-lg gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <SettingsIcon size={14} />
                General
              </TabsTrigger>
              <TabsTrigger value="profile" className="rounded-lg gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <User size={14} />
                Profile
              </TabsTrigger>
              <TabsTrigger value="billing" className="rounded-lg gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <CreditCard size={14} />
                Billing
              </TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-6 outline-none">
              {/* Brand Kit Section */}
              <Card className="shadow-sm border-border">
                <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary"><Palette size={20} /></div>
                  <div>
                    <CardTitle className="text-lg">Brand Kit</CardTitle>
                    <CardDescription>Maintain consistency across all AI-generated content.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Brand Logo</Label>
                        <div className="h-32 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center bg-muted/5 hover:bg-muted/10 transition-colors cursor-pointer group">
                          <Upload size={24} className="text-muted-foreground/40 group-hover:text-primary transition-colors mb-2" />
                          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Upload Image</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Brand Voice Keywords</Label>
                        <Input value={localSettings.brandKit.keywords} onChange={e => setLocalSettings({...localSettings, brandKit: {...localSettings.brandKit, keywords: e.target.value}})} placeholder="e.g. Bold, Friendly, Data-driven" className="h-11" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Brand Description</Label>
                        <Textarea value={localSettings.brandKit.description} onChange={e => setLocalSettings({...localSettings, brandKit: {...localSettings.brandKit, description: e.target.value}})} placeholder="Briefly describe your brand values and mission..." className="h-32" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end pt-4">
                    <Button onClick={() => handleSave("Brand Kit")} disabled={isSaving} className="bg-primary hover:bg-primary/90 text-white font-bold uppercase text-[10px] tracking-widest h-10 px-6">
                      Save Brand Kit
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Connected Accounts Section */}
              <Card className="shadow-sm border-border">
                <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary"><LinkIcon size={20} /></div>
                  <div>
                    <CardTitle className="text-lg">Connected Accounts</CardTitle>
                    <CardDescription>Manage integrations and multi-channel publishing.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    <div className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#0077B5]/10 text-[#0077B5] rounded-xl flex items-center justify-center">
                          <SiLinkedin size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm">LinkedIn Professional</h4>
                          <p className="text-xs text-muted-foreground">
                            {localSettings.connectedAccounts.linkedin.connected 
                              ? `Connected • Last sync ${new Date(localSettings.connectedAccounts.linkedin.lastSync).toLocaleDateString()}` 
                              : "Not connected"}
                          </p>
                        </div>
                      </div>
                      <Button 
                        variant={localSettings.connectedAccounts.linkedin.connected ? "outline" : "default"} 
                        className={localSettings.connectedAccounts.linkedin.connected ? "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700" : "bg-[#0077B5] hover:bg-[#0077B5]/90 text-white"}
                        onClick={() => toggleConnection("linkedin")}
                      >
                        {localSettings.connectedAccounts.linkedin.connected ? "Disconnect" : "Connect"}
                      </Button>
                    </div>

                    <div className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] bg-clip-text text-transparent opacity-80 rounded-xl flex items-center justify-center bg-muted/10">
                          <SiInstagram size={24} className="text-[#ee2a7b]" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm">Instagram Business</h4>
                          <p className="text-xs text-muted-foreground">
                            {localSettings.connectedAccounts.instagram.connected 
                              ? `Connected • Last sync ${new Date(localSettings.connectedAccounts.instagram.lastSync).toLocaleDateString()}` 
                              : "Not connected"}
                          </p>
                        </div>
                      </div>
                      <Button 
                        variant={localSettings.connectedAccounts.instagram.connected ? "outline" : "default"} 
                        className={localSettings.connectedAccounts.instagram.connected ? "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700" : "bg-[#ee2a7b] hover:bg-[#ee2a7b]/90 text-white"}
                        onClick={() => toggleConnection("instagram")}
                      >
                        {localSettings.connectedAccounts.instagram.connected ? "Disconnect" : "Connect"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="profile" className="space-y-6 outline-none">
              {/* Profile Section */}
              <Card className="shadow-sm border-border">
                <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary"><User size={20} /></div>
                  <div>
                    <CardTitle className="text-lg">Profile Information</CardTitle>
                    <CardDescription>Update your personal and professional details.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Full Name</Label>
                      <Input id="name" value={localSettings.profile.name} onChange={e => setLocalSettings({...localSettings, profile: {...localSettings.profile, name: e.target.value}})} className="h-11" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Email Address</Label>
                      <Input id="email" value={localSettings.profile.email} onChange={e => setLocalSettings({...localSettings, profile: {...localSettings.profile, email: e.target.value}})} className="h-11" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Company</Label>
                      <Input id="company" value={localSettings.profile.company} onChange={e => setLocalSettings({...localSettings, profile: {...localSettings.profile, company: e.target.value}})} className="h-11" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="role" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Role</Label>
                      <Input id="role" value={localSettings.profile.role} onChange={e => setLocalSettings({...localSettings, profile: {...localSettings.profile, role: e.target.value}})} className="h-11" />
                    </div>
                  </div>
                  <div className="flex justify-end pt-4">
                    <Button onClick={() => handleSave("Profile")} disabled={isSaving} className="bg-primary hover:bg-primary/90 text-white font-bold uppercase text-[10px] tracking-widest h-10 px-6">
                      {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Save Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing" className="space-y-6 outline-none">
              <Card className="shadow-sm border-border">
                <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary"><CreditCard size={20} /></div>
                  <div>
                    <CardTitle className="text-lg">Billing & Payments</CardTitle>
                    <CardDescription>Manage your subscription and payment methods.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 bg-muted/30 border border-border rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Current Plan</span>
                      <Badge variant="default" className="bg-primary text-white text-[10px]">Pro Plan</Badge>
                    </div>
                    <p className="text-sm font-semibold">$49/month • Next billing date: Feb 13, 2026</p>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Payment Methods</Label>
                    <div className="p-4 border border-border rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-6 bg-slate-100 rounded border border-border flex items-center justify-center font-bold text-[8px] italic text-slate-400">VISA</div>
                        <div>
                          <p className="text-sm font-semibold">Visa ending in 4242</p>
                          <p className="text-xs text-muted-foreground">Expires 12/2028</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-primary text-[10px] font-bold uppercase tracking-wider">Edit</Button>
                    </div>
                    <Button variant="outline" className="w-full border-dashed border-2 hover:bg-muted/5 text-muted-foreground text-[10px] font-bold uppercase tracking-wider h-10">
                      Add New Payment Method
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
      </PageTransition>
    </AppLayout>
  );
}
