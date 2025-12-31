# Adelo - AI-Native Marketing Suite

## Overview

Adelo (adelo.ai) is a production-ready full-stack SaaS web application serving as an AI-native marketing command center for small businesses. The platform provides deep onboarding personalization, social profile intelligence, and comprehensive marketing tools powered by an AI assistant called "Sterling."

The application delivers a premium, calm, and intelligent user experience where AI is embedded throughout the platform via a global floating assistant dock, inline AI insights, and page-level performance summaries with actionable next steps.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with Vite as the build tool and bundler
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state and data fetching
- **Styling**: TailwindCSS with custom CSS variables for theming
- **Component Library**: shadcn/ui components (heavily customized, New York style)
- **Icons**: Lucide React
- **Charts**: Recharts for analytics visualizations
- **Animations**: Framer Motion for subtle UI animations
- **Typography**: DM Sans (body) and Outfit (display/headings) fonts

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript throughout (shared types between frontend and backend)
- **API Pattern**: RESTful endpoints defined in shared routes file with Zod validation
- **Authentication**: Passport.js with local strategy, session-based auth using express-session
- **Password Hashing**: scrypt with random salt

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema validation
- **Session Store**: connect-pg-simple for PostgreSQL-backed sessions
- **Schema Location**: `shared/schema.ts` contains all table definitions

### Key Data Models
- **Users**: Authentication, business info, onboarding state, brand preferences
- **Posts**: Social media content with platform, scheduling, and AI optimization flags
- **Campaigns**: Marketing campaign management with status tracking
- **Analytics**: Platform-specific metrics (impressions, clicks, engagement)
- **Sterling Messages**: AI chat history for the Sterling assistant
- **Conversations/Messages**: Chat integration for AI conversations

### AI Integration
- **Provider**: OpenAI API (via Replit AI Integrations)
- **Features**: Chat completions, image generation, batch processing with rate limiting
- **Sterling AI**: The primary AI assistant providing marketing strategy advice with specific formatting guidelines (short greeting, section headers, bullet points, clear next actions)

### Project Structure
```
client/          # Frontend React application
  src/
    components/  # UI components (layout, sterling dock, shadcn/ui)
    hooks/       # Custom React hooks for data fetching
    pages/       # Page components (Dashboard, Studio, Calendar, etc.)
    lib/         # Utilities and query client
server/          # Backend Express application
  replit_integrations/  # AI integration modules (chat, image, batch)
shared/          # Shared code between frontend and backend
  schema.ts      # Drizzle database schema
  routes.ts      # API route definitions with Zod schemas
```

### Build System
- **Development**: tsx for running TypeScript directly
- **Production Build**: Custom build script using esbuild (server) and Vite (client)
- **Output**: `dist/` directory with compiled server and `dist/public/` for static assets

## External Dependencies

### Database
- **PostgreSQL**: Primary database (connection via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migrations stored in `migrations/` directory

### AI Services
- **OpenAI API**: Used via Replit AI Integrations for chat completions and image generation
- **Environment Variables**: `AI_INTEGRATIONS_OPENAI_API_KEY`, `AI_INTEGRATIONS_OPENAI_BASE_URL`

### Authentication
- **Session Secret**: `SESSION_SECRET` environment variable for session encryption

### Third-Party Libraries
- **p-limit/p-retry**: Batch processing with rate limiting for AI API calls
- **date-fns**: Date formatting and manipulation
- **Radix UI**: Accessible primitive components underlying shadcn/ui
- **embla-carousel-react**: Carousel functionality