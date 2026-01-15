import { db, pool } from "./db";
import {
  users, posts, campaigns, analytics, sterlingMessages,
  type User, type InsertUser,
  type Post, type InsertPost,
  type Campaign, type InsertCampaign,
  type SterlingMessage, type InsertSterlingMessage,
  type Analytics
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";
import { addDays, subDays } from "date-fns";
import connectPgSimple from "connect-pg-simple";
import session from "express-session";

export interface IStorage {
  // User
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Posts
  getPosts(userId: number): Promise<Post[]>;
  createPost(post: InsertPost & { userId: number }): Promise<Post>;
  updatePost(id: number, post: Partial<InsertPost>): Promise<Post>;
  deletePost(id: number): Promise<void>;

  // Campaigns
  getCampaigns(userId: number): Promise<Campaign[]>;
  createCampaign(campaign: InsertCampaign & { userId: number }): Promise<Campaign>;

  // Analytics
  getAnalytics(userId: number): Promise<Analytics[]>;

  // Sterling
  getMessages(userId: number): Promise<SterlingMessage[]>;
  createSterlingMessage(message: InsertSterlingMessage & { userId: number }): Promise<SterlingMessage>;

  // Onboarding
  completeOnboarding(userId: number, data: {
    websiteUrl?: string;
    businessDescription?: string;
    industry?: string;
    discoverySource?: string;
    focusAreas?: string[];
    brandProfile?: object;
    brandKit?: object;
    platforms?: string[];
    brandTone?: string[];
  }): Promise<void>;

  sessionStore: any;
  seedSampleData(userId: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  sessionStore: any;

  constructor() {
    const PgStore = connectPgSimple(session);
    this.sessionStore = new PgStore({
      pool,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values({
      ...insertUser,
      onboardingCompleted: false,
    }).returning();
    await this.seedSampleData(user.id);
    return user;
  }

  async getPosts(userId: number): Promise<Post[]> {
    return await db.select().from(posts).where(eq(posts.userId, userId)).orderBy(desc(posts.createdAt));
  }

  async createPost(post: InsertPost & { userId: number }): Promise<Post> {
    const [newPost] = await db.insert(posts).values(post).returning();
    return newPost;
  }

  async updatePost(id: number, updates: Partial<InsertPost>): Promise<Post> {
    const [updated] = await db.update(posts).set(updates).where(eq(posts.id, id)).returning();
    return updated;
  }

  async deletePost(id: number): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }

  async getCampaigns(userId: number): Promise<Campaign[]> {
    return await db.select().from(campaigns).where(eq(campaigns.userId, userId));
  }

  async createCampaign(campaign: InsertCampaign & { userId: number }): Promise<Campaign> {
    const [newCampaign] = await db.insert(campaigns).values(campaign).returning();
    return newCampaign;
  }

  async getAnalytics(userId: number): Promise<Analytics[]> {
    return await db.select().from(analytics).where(eq(analytics.userId, userId));
  }

  async getMessages(userId: number): Promise<SterlingMessage[]> {
    return await db.select().from(sterlingMessages).where(eq(sterlingMessages.userId, userId)).orderBy(sterlingMessages.createdAt);
  }

  async createSterlingMessage(message: InsertSterlingMessage & { userId: number }): Promise<SterlingMessage> {
    const [newMessage] = await db.insert(sterlingMessages).values(message).returning();
    return newMessage;
  }

  async completeOnboarding(userId: number, data: {
    websiteUrl?: string;
    businessDescription?: string;
    industry?: string;
    discoverySource?: string;
    focusAreas?: string[];
    brandProfile?: object;
    brandKit?: object;
    platforms?: string[];
    brandTone?: string[];
  }): Promise<void> {
    await db.update(users).set({
      onboardingCompleted: true,
      websiteUrl: data.websiteUrl,
      businessDescription: data.businessDescription,
      industry: data.industry,
      discoverySource: data.discoverySource,
      focusAreas: data.focusAreas,
      brandProfile: data.brandProfile as any,
      brandKit: data.brandKit as any,
      platforms: data.platforms,
      brandTone: data.brandTone,
    }).where(eq(users.id, userId));
  }

  async seedSampleData(userId: number): Promise<void> {
    const now = new Date();
    
    const samplePosts: (InsertPost & { userId: number })[] = [
      {
        userId,
        platform: "instagram",
        content: "Consistency is the key to organic growth. Here are 3 tips to stay on track.",
        status: "published",
        scheduledDate: subDays(now, 2),
      },
      {
        userId,
        platform: "linkedin",
        content: "Excited to share our latest milestone! We just hit 10k users. #Growth",
        status: "scheduled",
        scheduledDate: addDays(now, 1),
      },
      {
        userId,
        platform: "tiktok",
        content: "Behind the scenes of our creative process. #CreatorEconomy",
        status: "scheduled",
        scheduledDate: addDays(now, 3),
      }
    ];

    for (const post of samplePosts) {
      await db.insert(posts).values(post);
    }
  }
}

export const storage = new DatabaseStorage();
