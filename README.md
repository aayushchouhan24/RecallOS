# RecallOS: Work Intelligence Operating System

RecallOS is an AI-powered memory layer for high-performance builders. It converts raw natural language work logs into structured intelligence, analytics, and AI-ready context.

## Core Features
- **Neural Memory**: Seamlessly log work and let AI extract skills, projects, and impact.
- **Skill Intelligence**: Quantify your professional evolution with real-time proficiency metrics.
- **Semantic Search**: Query your work history using natural language.
- **Executive Reporting**: Generate narrative summaries for stakeholders and portfolios.
- **AI Context Export**: Compile your memory layer into token-efficient files for LLMs.

## Tech Stack
- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind v4, Framer Motion, Lucide Icons.
- **Backend**: MongoDB (Mongoose), AWS Bedrock (Claude 3), Node.js.
- **Styling**: Cyber-Minimalist Glassmorphism.

## Getting Started

1. **Clone & Install**:
   ```bash
   npm install
   ```

2. **Environment Setup** (all optional):
   It runs with no accounts. Put any of these in `.env.local` to use the real services:

   | Variable | If set | If not set |
   |---|---|---|
   | `MONGODB_URI` | your MongoDB | in-memory MongoDB (reset on restart) |
   | `APP_AWS_REGION`, `APP_AWS_ACCESS_KEY_ID`, `APP_AWS_SECRET_ACCESS_KEY`, `BEDROCK_MODEL_ID` | Amazon Bedrock extracts the work intelligence | a built-in rule-based extractor |
   | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Sign in with Google | "Continue as guest" |
   | `OBSCURA_SERVER_IP`, `OBSCURA_X_API_KEY` | remote browser for evidence capture | not used |
   | `AUTH_SECRET` | signs session cookies | **required in production**; a fixed dev-only value locally |

3. **Development**:
   ```bash
   npm run dev
   ```

## Design References
Original design system and screen references are available in the `/designs` directory.
