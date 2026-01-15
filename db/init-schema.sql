-- =============================================
-- ADELO DATABASE INITIALIZATION SCRIPT
-- PostgreSQL Database Schema
-- =============================================

-- 1. USERS TABLE
-- Stores user accounts, business info, and onboarding preferences
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    business_name TEXT,
    business_description TEXT,
    industry TEXT,
    goals JSONB,
    brand_tone JSONB,
    platforms JSONB,
    onboarding_completed BOOLEAN DEFAULT FALSE,
    website_url TEXT,
    brand_profile JSONB,
    brand_kit JSONB,
    focus_areas JSONB,
    discovery_source TEXT
);

-- 2. POSTS TABLE
-- Social media posts with scheduling and AI optimization
CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    platform TEXT NOT NULL,
    content TEXT NOT NULL,
    media_url TEXT,
    scheduled_date TIMESTAMP,
    status TEXT NOT NULL DEFAULT 'draft',
    ai_optimized BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. CAMPAIGNS TABLE
-- Marketing campaign management
CREATE TABLE IF NOT EXISTS campaigns (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'planning',
    start_date TIMESTAMP,
    end_date TIMESTAMP,
    channels JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. ANALYTICS TABLE
-- Platform-specific performance metrics
CREATE TABLE IF NOT EXISTS analytics (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    platform TEXT NOT NULL,
    date TIMESTAMP NOT NULL,
    impressions INTEGER DEFAULT 0,
    clicks INTEGER DEFAULT 0,
    engagement INTEGER DEFAULT 0,
    followers INTEGER DEFAULT 0
);

-- 5. STERLING MESSAGES TABLE
-- AI chat history for Sterling assistant
CREATE TABLE IF NOT EXISTS sterling_messages (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. CONVERSATIONS TABLE
-- Chat conversation threads
CREATE TABLE IF NOT EXISTS conversations (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 7. MESSAGES TABLE
-- Individual messages within conversations
CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    conversation_id INTEGER NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 8. SESSION TABLE (for user login sessions)
-- Auto-created by connect-pg-simple, but included for reference
CREATE TABLE IF NOT EXISTS session (
    sid VARCHAR NOT NULL PRIMARY KEY,
    sess JSON NOT NULL,
    expire TIMESTAMP(6) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_session_expire ON session(expire);
