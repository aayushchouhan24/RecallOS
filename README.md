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

2. **Environment Setup**:
   Create a `.env.local` file with:
   ```env
   MONGODB_URI=your_mongodb_uri
   AWS_REGION=your_region
   AWS_ACCESS_KEY_ID=your_key
   AWS_SECRET_ACCESS_KEY=your_secret
   JWT_SECRET=your_jwt_secret
   ```

3. **Development**:
   ```bash
   npm run dev
   ```

## Design References
Original design system and screen references are available in the `/designs` directory.
