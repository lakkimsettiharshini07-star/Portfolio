# 🚀 Gen-Z Portfolio Workspace

A modern, immersive, interactive portfolio website built for the Gen-Z era. The project features premium 3D graphics (Three.js / React Three Fiber), fluid scroll physics (Lenis), robust micro-animations (GSAP & Framer Motion), and a clean responsive styling system using TailwindCSS.

It is structured as a **pnpm monorepo workspace** separating components, database, API client schemas, and servers.

---

## 🛠️ Tech Stack
- **Frontend**: React 19, Vite 7, TypeScript, TailwindCSS v4, `wouter` (routing)
- **3D Graphics & Animations**: Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP, Framer Motion
- **Scroll Physics**: Lenis Smooth Scroll
- **Monorepo Tools**: pnpm workspaces
- **API Server & DB**: Express 5, PostgreSQL, Drizzle ORM, Zod, Pino Logging

---

## 📁 Repository Structure
```
├── artifacts/
│   ├── portfolio/            # 🌐 Main React + Vite Portfolio App (Vercel Ready)
│   ├── api-server/           # ⚙️ Express Backend API Server
│   └── mockup-sandbox/       # 🧪 Sandbox for testing designs and mockups
├── lib/
│   ├── db/                   # 🗄️ Database Schemas & Drizzle connection
│   ├── api-spec/             # 📑 OpenAPI Specifications
│   ├── api-zod/              # 🔍 Zod validation schemas
│   └── api-client-react/     # 🔌 Generated API query hooks
├── .github/workflows/
│   └── ci.yml                # 🤖 CI/CD GitHub Actions Pipeline
├── .env.example              # 📝 Environment template
└── pnpm-workspace.yaml       # 📦 Workspace configuration
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js (version 20+) and `pnpm` or `npm` installed.

### 1. Install Dependencies
To install all package dependencies across the monorepo workspace on your local machine:
```bash
# On Windows, using pnpm directly or via npx
npx pnpm install --ignore-scripts
```

### 2. Configure Environment Variables
Copy the env template to a local `.env` file in the root:
```bash
cp .env.example .env
```
Provide your database credentials in `.env` if you intend to run the backend `api-server`.

### 3. Run Locally

- **Run Portfolio Dev Server**:
  ```bash
  # Start the React portfolio on http://localhost:5173
  npx pnpm --filter @workspace/portfolio run dev
  ```

- **Run API Server**:
  ```bash
  # Start Express API server (requires DATABASE_URL set)
  npx pnpm --filter @workspace/api-server run dev
  ```

- **Run Full Typecheck**:
  ```bash
  npx pnpm run typecheck
  ```

- **Build All Workspace Packages**:
  ```bash
  npx pnpm run build
  ```

---

## 📦 Vercel Deployment (Hosting Guide)

The portfolio frontend is located inside the `artifacts/portfolio/` subdirectory and is fully configured to deploy to Vercel as a single-page application (SPA).

### Method 1: Deploy Subfolder via Vercel Dashboard
1. Go to the [Vercel Dashboard](https://vercel.com/) and click **Add New** -> **Project**.
2. Connect your GitHub repository.
3. In the project setup, configure:
   - **Root Directory**: `artifacts/portfolio`
   - **Framework Preset**: `Vite` (Vercel automatically detects this)
   - **Build Command**: `npx pnpm run build` or let it use the default `vite build`
   - **Output Directory**: `dist/public` (Vercel automatically picks this up based on config)
4. Click **Deploy**.

### Method 2: Deploy Workspace from Root
If deploying from the root workspace folder, Vercel will build using the root `vercel.json` configurations or you can use `vercel.json` inside the portfolio directory to control routing and single-page application redirects.

---

## 🤖 CI/CD Pipeline
Every pull request or commit to the `main` or `master` branch triggers the GitHub Actions workflow defined in `.github/workflows/ci.yml`. This pipeline:
1. Installs workspace dependencies securely.
2. Runs TypeScript type-checks (`tsc --build`).
3. Compiles the projects to ensure the build outputs are production-ready.
