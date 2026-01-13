import { pgTable, text, serial, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/chat";

// === TABLE DEFINITIONS ===

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  businessName: text("business_name"),
  businessDescription: text("business_description"),
  industry: text("industry"),
  goals: json("goals").$type<string[]>(),
  brandTone: json("brand_tone").$type<string[]>(),
  platforms: json("platforms").$type<string[]>(),
  onboardingCompleted: boolean("onboarding_completed").default(false),
  websiteUrl: text("website_url"),
  brandProfile: json("brand_profile").$type<{
    positioning?: string;
    audience?: string;
    tone?: string;
    contentPillars?: string[];
  }>(),
  brandKit: json("brand_kit").$type<{
    logoUrl?: string;
    colors?: string[];
    headingFont?: string;
    bodyFont?: string;
    brandVoice?: string;
    toneChips?: string[];
  }>(),
  focusAreas: json("focus_areas").$type<string[]>(),
  discoverySource: text("discovery_source"),
});

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  platform: text("platform").notNull(),
  content: text("content").notNull(),
  mediaUrl: text("media_url"),
  scheduledDate: timestamp("scheduled_date"),
  status: text("status").notNull().default('draft'),
  aiOptimized: boolean("ai_optimized").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const campaigns = pgTable("campaigns", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  name: text("name").notNull(),
  status: text("status").notNull().default('planning'),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  channels: json("channels").$type<string[]>(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analytics = pgTable("analytics", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  platform: text("platform").notNull(),
  date: timestamp("date").notNull(),
  impressions: integer("impressions").default(0),
  clicks: integer("clicks").default(0),
  engagement: integer("engagement").default(0),
  followers: integer("followers").default(0),
});

export const sterlingMessages = pgTable("sterling_messages", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  role: text("role").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  businessName: true,
  industry: true,
});

export const insertPostSchema = createInsertSchema(posts).omit({ 
  id: true, 
  createdAt: true 
});

export const insertCampaignSchema = createInsertSchema(campaigns).omit({ 
  id: true, 
  createdAt: true 
});

export const insertSterlingMessageSchema = createInsertSchema(sterlingMessages).omit({ 
  id: true, 
  createdAt: true 
});

// === TYPES ===

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Post = typeof posts.$inferSelect;
export type InsertPost = z.infer<typeof insertPostSchema>;

export type Campaign = typeof campaigns.$inferSelect;
export type InsertCampaign = z.infer<typeof insertCampaignSchema>;

export type Analytics = typeof analytics.$inferSelect;

export type SterlingMessage = typeof sterlingMessages.$inferSelect;
export type InsertSterlingMessage = z.infer<typeof insertSterlingMessageSchema>;
