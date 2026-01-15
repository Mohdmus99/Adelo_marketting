import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";
import { registerChatRoutes } from "./replit_integrations/chat";
import { registerImageRoutes } from "./replit_integrations/image";

// Initialize Gemini-compatible client with user-provided API key
const genAI = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

// Initialize OpenAI client
const openai = new OpenAI({ 
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth (Passport)
  setupAuth(app);

  // Register Integration Routes
  registerChatRoutes(app);
  registerImageRoutes(app);

  // Middleware to ensure auth
  const requireAuth = (req: any, res: any, next: any) => {
    if (req.isAuthenticated()) {
      return next();
    }
    res.status(401).json({ message: "Unauthorized" });
  };

  // === POSTS ===
  app.get(api.posts.list.path, requireAuth, async (req, res) => {
    const posts = await storage.getPosts(req.user!.id);
    res.json(posts);
  });

  app.post(api.posts.create.path, requireAuth, async (req, res) => {
    try {
      const input = api.posts.create.input.parse(req.body);
      const post = await storage.createPost({ ...input, userId: req.user!.id });
      res.status(201).json(post);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  app.patch(api.posts.update.path, requireAuth, async (req, res) => {
    const id = parseInt(req.params.id);
    const post = await storage.updatePost(id, req.body);
    res.json(post);
  });

  app.delete(api.posts.delete.path, requireAuth, async (req, res) => {
    const id = parseInt(req.params.id);
    await storage.deletePost(id);
    res.status(204).send();
  });

  app.post(api.posts.generate.path, requireAuth, async (req, res) => {
    try {
      const { prompt, platform } = req.body;
      
      const response = await genAI.chat.completions.create({
        model: "gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: `You are a professional social media manager. Write a ${platform} post about: ${prompt}. Keep it engaging, professional, and optimized for the platform. Include hashtags.`
          }
        ],
      });

      const content = response.choices[0].message.content || "Could not generate content.";
      res.json({ content });
    } catch (error: any) {
      console.error("Gemini Generation Error:", error);
      res.status(500).json({ message: error.message });
    }
  });

  // === CAMPAIGNS ===
  app.get(api.campaigns.list.path, requireAuth, async (req, res) => {
    const campaigns = await storage.getCampaigns(req.user!.id);
    res.json(campaigns);
  });

  app.post(api.campaigns.create.path, requireAuth, async (req, res) => {
    const input = api.campaigns.create.input.parse(req.body);
    const campaign = await storage.createCampaign({ ...input, userId: req.user!.id });
    res.status(201).json(campaign);
  });

  // === ANALYTICS ===
  app.get(api.analytics.summary.path, requireAuth, async (req, res) => {
    const stats = await storage.getAnalytics(req.user!.id);
    res.json(stats);
  });

  // === STERLING AI (Manual Implementation - for non-streaming simple use) ===
  app.get(api.sterling.history.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const history = await storage.getMessages(req.user!.id);
    res.json(history);
  });

  app.post(api.sterling.chat.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const { message } = req.body;
    
    // Save user message
    await storage.createSterlingMessage({
      role: 'user',
      content: message,
      userId: req.user!.id
    });

    try {
      // Use Gemini-compatible OpenAI client for reasoning
      const response = await genAI.chat.completions.create({
        model: "gemini-3-pro-preview",
        messages: [
          {
            role: "system",
            content: "You are Sterling, a senior marketing strategist for Adelo. You are calm, confident, and professional. Provide actionable marketing advice. Format with bullet points and clear sections. End with a question or next step."
          },
          { role: "user", content: message }
        ],
      });

      const aiContent = response.choices[0].message.content || "I'm having trouble thinking right now.";

      // Save AI message
      const aiMessage = await storage.createSterlingMessage({
        role: 'assistant',
        content: aiContent,
        userId: req.user!.id
      });

      res.json(aiMessage);
    } catch (error: any) {
      console.error("Gemini Chat Error:", error);
      res.status(500).json({ message: error.message });
    }
  });

  // === ONBOARDING ===
  app.post("/api/onboarding/complete", requireAuth, async (req, res) => {
    try {
      const { 
        websiteUrl, 
        businessDescription,
        category,
        categoryOther,
        discoverySource, 
        focusAreas, 
        brandProfile, 
        brandKit 
      } = req.body;

      const industry = category === 'other' ? categoryOther : category;

      await storage.completeOnboarding(req.user!.id, {
        websiteUrl,
        businessDescription,
        industry,
        discoverySource,
        focusAreas,
        brandProfile,
        brandKit,
        platforms: focusAreas?.filter((f: string) => ['instagram', 'linkedin', 'tiktok'].includes(f)) || [],
        brandTone: brandKit?.toneChips || [],
      });

      res.json({ success: true });
    } catch (error: any) {
      console.error("Onboarding error:", error);
      res.status(500).json({ message: error.message });
    }
  });

  return httpServer;
}
