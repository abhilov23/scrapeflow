<img width="2800" height="560" alt="FlowScrape hero banner" src="https://github.com/user-attachments/assets/4472b7eb-2534-4bbf-92b9-bb2ed5c124d9" />

<div align="center">

# FlowScrape (ScrapeFlow)

**Visual, no-code / low-code web scraping workflow builder.**
Chain headless browser actions, CSS selectors, AI-powered JSON extraction, scheduled cron runs, and webhook delivery on one interactive canvas.

[![Live Demo](https://img.shields.io/badge/Live-scrapeflow.abhilov.me-22C55E?style=for-the-badge)](https://scrapeflow.abhilov.me)
[![Next.js](https://img.shields.io/badge/Next.js-14.2.5-000000?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://neon.tech/)
[![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)](https://clerk.com/)

[Live App](https://scrapeflow.abhilov.me) · [Screenshots](#screenshots) · [Architecture](#architecture) · [Workflow Nodes](#workflow-nodes) · [Local Setup](#local-setup)

</div>

---

## Screenshots

### Landing Page
![FlowScrape Landing Page](docs/screenshots/landing.jpg)

### Home Dashboard & Analytics
![FlowScrape Home Dashboard](docs/screenshots/dashboard-home.png)

### Workflows
![FlowScrape Workflows Page](docs/screenshots/workflows.png)

### Encrypted Credentials
![FlowScrape Credentials Page](docs/screenshots/credentials.png)

### Billing & Credit Usage
![FlowScrape Billing Page](docs/screenshots/billing.png)

---

## Architecture

```mermaid
flowchart TB
    User["User (Browser)"] --> MW["Clerk Middleware (Auth Guard)"]
    Cron["External Cron Scheduler"] --> CronAPI["GET /api/workflows/cron"]

    subgraph NextApp["Next.js 14 App Router (Vercel)"]
        MW --> Landing["Landing Page (/)"]
        MW --> AuthPages["Sign In / Sign Up / Setup"]
        MW --> Dashboard["Dashboard (/home, /workflows, /credentials, /billing)"]
        MW --> Editor["React Flow Editor (/workflow/editor/[workflowId])"]
        MW --> Runs["Execution Viewer (/workflow/runs/[workflowId]/[executionId])"]
        CronAPI -->|"Bearer API_SECRET"| ExecAPI["GET /api/workflows/execute"]
        Dashboard --> Actions["Server Actions (actions/*)"]
        Editor --> Actions
        Actions --> Engine["Workflow Execution Engine"]
        ExecAPI --> Engine
    end

    subgraph Runtime["Execution Runtime"]
        Engine --> Puppeteer["Puppeteer (Headless Browser)"]
        Engine --> Cheerio["Cheerio (HTML Parsing)"]
        Engine --> Crypto["AES-256-CBC (Credential Decrypt)"]
        Crypto --> OpenAI["OpenAI API (gpt-4o-mini)"]
        Engine --> Webhook["External Webhook (HTTP POST)"]
    end

    Actions --> Prisma["Prisma ORM"]
    Engine --> Prisma
    CronAPI --> Prisma
    Prisma --> DB[("Neon PostgreSQL")]
```

---

## Sample Scraping Pipeline

```mermaid
flowchart LR
    A["Launch Browser (5 cr)"] --> B["Wait For Element (1 cr)"]
    B --> C["Get HTML (2 cr)"]
    C --> D["Extract with AI (3 cr)"]
    D --> E["Build JSON (1 cr)"]
    E --> F["Deliver Webhook (1 cr)"]
```

---

## Workflow Execution Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as "Editor / Workflows UI"
    participant API as "Cron / Execute API"
    participant Plan as "flowToExecutionPlan"
    participant Engine as "executeWorkflow"
    participant Browser as "Puppeteer Page"
    participant DB as "Neon PostgreSQL"

    alt Manual Trigger
        User->>UI: Click Execute / Run
        UI->>Plan: Compile React Flow nodes and edges into phases
        Plan-->>UI: Ordered WorkflowExecutionPlan
        UI->>DB: Create WorkflowExecution + ExecutionPhase rows
        UI->>Engine: executeWorkflow(executionId)
    else Scheduled Trigger (Cron)
        API->>DB: Query PUBLISHED workflows where nextRunAt <= now
        API->>API: GET /api/workflows/execute (Bearer API_SECRET)
        API->>DB: Create WorkflowExecution (trigger = CRON)
        API->>Engine: executeWorkflow(executionId, nextRun)
    end

    loop Each Phase (in dependency order)
        Engine->>DB: Mark phase RUNNING and decrement UserBalance credits
        Engine->>Browser: Execute task (navigate, click, extract, AI, JSON, webhook)
        Browser-->>Engine: Phase outputs and logs
        Engine->>DB: Save outputs, ExecutionLog entries, phase status
    end

    Engine->>DB: Mark WorkflowExecution COMPLETED or FAILED
    UI-->>User: Display phase results, duration, credits, and logs
```

---

## Database Schema

```mermaid
erDiagram
    Workflow ||--o{ WorkflowExecution : has
    WorkflowExecution ||--o{ ExecutionPhase : runs
    ExecutionPhase ||--o{ ExecutionLog : records

    Workflow {
        string id PK
        string userId
        string name
        string description
        string definition
        string executionPlan
        int creditsCost
        string status
        string cron
        datetime nextRunAt
        datetime lastRunAt
        string lastRunId
        string lastRunStatus
        datetime createdAt
        datetime updatedAt
    }

    WorkflowExecution {
        string id PK
        string workflowId FK
        string userId
        string trigger
        string status
        string definition
        int creditsConsumed
        datetime createdAt
        datetime startedAt
        datetime completedAt
    }

    ExecutionPhase {
        string id PK
        string workflowExecutionId FK
        string userId
        string status
        int number
        string node
        string name
        string inputs
        string outputs
        int creditsConsumed
        datetime startedAt
        datetime completedAt
    }

    ExecutionLog {
        string id PK
        string executionPhaseId FK
        string logLevel
        string message
        datetime timestamp
    }

    UserBalance {
        string userId PK
        int credits
    }

    Credential {
        string id PK
        string userId
        string name
        string value
        datetime createdAt
    }
```

> Note: A legacy `UserPurchase` table remains in `prisma/schema.prisma` to stay in sync with existing migrations after Stripe billing was removed.

---

## Workflow Nodes

| Category | Node Label | `TaskType` | Credits | Description |
| --- | --- | --- | :---: | --- |
| Entry Point | Launch Browser | `LAUNCH_BROWSER` | 5 | Starts a headless Puppeteer browser instance and opens the target URL. |
| Interaction | Navigate Url | `NAVIGATE_URL` | 2 | Navigates the active browser page to a specified URL. |
| Interaction | Fill Input | `FILL_INPUT` | 1 | Fills a form input matched by a CSS selector with a value. |
| Interaction | Click Element | `CLICK_ELEMENT` | 1 | Clicks an element matching a CSS selector. |
| Interaction | Scroll to element | `SCROLL_TO_ELEMENT` | 1 | Scrolls the page to an element matching a CSS selector. |
| Timing | Wait For Element | `WAIT_FOR_ELEMENT` | 1 | Waits until a matching element becomes visible or hidden. |
| Extraction | Get HTML from the page | `PAGE_TO_HTML` | 2 | Captures the full HTML content of the current page. |
| Extraction | Extract text from element | `EXTRACT_TEXT_FROM_ELEMENT` | 2 | Extracts text content from HTML using Cheerio and a CSS selector. |
| Extraction | Extract data with AI | `EXTRACT_DATA_WITH_AI` | 3 | Uses OpenAI (`gpt-4o-mini`) and a decrypted user credential to extract structured JSON. |
| JSON | Read property from JSON | `READ_PROPERTY_FROM_JSON` | 1 | Reads a property value from a JSON string. |
| JSON | Add property to JSON | `ADD_PROPERTY_TO_JSON` | 1 | Adds or updates a key/value property on a JSON object. |
| Delivery | Deliver via Webhook | `DELIVER_VIA_WEBHOOK` | 1 | Sends scraped output as JSON to an external URL via HTTP `POST`. |

---

## Tech Stack

- **Framework:** Next.js 14.2.5 (App Router, Server Actions, API Routes)
- **Language:** TypeScript 5, React 18
- **Styling & UI:** Tailwind CSS, shadcn/ui, Radix UI, Lucide Icons, Recharts, Framer Motion
- **Workflow Canvas:** React Flow (`@xyflow/react`)
- **Authentication:** Clerk (`@clerk/nextjs` v6)
- **Database & ORM:** PostgreSQL (Neon DB) with Prisma 5.22
- **Scraping & AI:** Puppeteer, Cheerio, OpenAI SDK (`gpt-4o-mini`)
- **Scheduling & State:** `cron-parser`, `cronstrue`, Zod, React Hook Form, TanStack Query

---

## Environment Variables

Copy `.sample.env` to `.env` (Prisma CLI reads `.env` directly) and fill in:

| Variable | Required | Description |
| --- | :---: | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Yes | Clerk publishable key |
| `CLERK_SECRET_KEY` | Yes | Clerk secret key |
| `DATABASE_URL` | Yes | PostgreSQL / Neon connection string |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | Yes | `/sign-in` |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | Yes | `/sign-up` |
| `NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL` | Yes | `/home` |
| `NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL` | Yes | `/setup` (grants 200 starter credits) |
| `NEXT_PUBLIC_DEV_MODE` | No | Set `true` to show node IDs in the editor (`false` by default) |
| `API_SECRET` | Yes | Shared bearer secret for `/api/workflows/cron` → `/api/workflows/execute` |
| `ENCRYPTION_KEY` | Yes | 64-character hex key (32 bytes) for AES-256-CBC credential encryption |
| `NEXT_PUBLIC_APP_URL` | Yes | Base app URL without trailing slash (e.g. `https://scrapeflow.abhilov.me`) |
| `APP_URL` | Yes | Server-side base URL used for Open Graph metadata |

Generate `ENCRYPTION_KEY` with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> OpenAI API keys do **not** go in `.env`. Add them inside the app under **Credentials** (`/credentials`), where they are encrypted with `ENCRYPTION_KEY`.

---

## Local Setup

```bash
# 1. Install dependencies (postinstall runs prisma generate automatically)
npm install

# 2. Apply database migrations
npx prisma migrate deploy

# 3. Start the development server
npm run dev
```

Open `http://localhost:3000`. Sign up to be routed through `/setup`, which initializes your `UserBalance` with 200 free credits.

### Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Run production server
npm run lint     # ESLint checks
npx tsc --noEmit # TypeScript type check
```

---

## Scheduled Workflows (Cron)

`/api/workflows/cron` uses `export const dynamic = "force-dynamic"` so it runs fresh on every request. It queries all `PUBLISHED` workflows where `nextRunAt <= now` and calls `/api/workflows/execute?workflowId=<id>` with `Authorization: Bearer <API_SECRET>`.

Configure any external scheduler (Vercel Cron, cron-job.org, or GitHub Actions) to call:

```text
GET https://scrapeflow.abhilov.me/api/workflows/cron
```

---

## Deployment Notes

- **Live Deployment:** Deployed on Vercel at [scrapeflow.abhilov.me](https://scrapeflow.abhilov.me).
- **Puppeteer on Serverless:** Standard `puppeteer` bundles a full desktop Chromium binary, which works locally and on container/VM hosts. On Vercel Serverless Functions, executing `LAUNCH_BROWSER` workflows typically requires switching to `puppeteer-core` + `@sparticuz/chromium` (or a remote browser WebSocket endpoint such as Browserless).
- **Secrets Hygiene:** `.env` is ignored and untracked — never commit live credentials or keys.

---

## Project Structure

```text
actions/              # Server actions (analytics, billings/credits, credentials, runWorkflow, workflows)
app/
  (auth)/             # Clerk sign-in & sign-up routes
  (dashbaord)/        # Authenticated dashboard (/home, /workflows, /credentials, /billing)
  (home-landing)/     # Public marketing landing page (/)
  api/workflows/      # Dynamic cron & execute API routes
  setup/              # New-user initialization (200 free credits)
  workflow/           # React Flow editor & execution viewer
components/           # Shared UI, shadcn/ui components, providers
docs/screenshots/     # README application screenshots
hooks/                # Custom React hooks
lib/
  workflow/           # Execution engine, plan compiler, task & executor registries
  credential.ts       # AES-256-CBC encryption/decryption helpers
  prisma.ts           # Prisma client singleton
prisma/               # Prisma schema & PostgreSQL migrations
schema/               # Zod schemas for workflows and credentials
```
