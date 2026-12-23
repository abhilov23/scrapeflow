<img width="2800" height="560" alt="scrapeflow-hero-banner" src="https://github.com/user-attachments/assets/4472b7eb-2534-4bbf-92b9-bb2ed5c124d9" />

# FlowScrape (ScrapeFlow)

A visual, no-code/low-code web scraping workflow builder powered by **Next.js 14**, **React Flow**, **Prisma**, **PostgreSQL (Neon)**, **Clerk**, **Puppeteer**, and **OpenAI**. Design multi-step scraping pipelines on an interactive canvas, encrypt API credentials securely, schedule automated cron runs, monitor phase-level logs, and track credit usage.

## Screenshots

### Workflow Dashboard & Analytics

![Screenshot 1](https://github.com/user-attachments/assets/07105297-8b67-4419-a92f-ef5ff5a038c6)

### Visual Workflow Editor

![Screenshot 2](https://github.com/user-attachments/assets/ecf9c093-d03e-4ee0-bd71-48f1d0b38538)

## Architecture

```mermaid
flowchart TB
    User["User (Browser)"] --> MW["Clerk Middleware (Auth Guard)"]
    Cron["External Cron Scheduler"] --> CronAPI["GET /api/workflows/cron"]

    subgraph NextApp["Next.js 14 App Router"]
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

    subgraph EngineDeps["Execution Runtime"]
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
        UI->>Plan: Compile React Flow nodes & edges into phases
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
        Engine->>DB: Mark phase RUNNING & decrement UserBalance credits
        Engine->>Browser: Execute task (navigate, click, extract, AI, JSON, webhook)
        Browser-->>Engine: Phase outputs & logs
        Engine->>DB: Save outputs, ExecutionLog entries, phase status
    end

    Engine->>DB: Mark WorkflowExecution COMPLETED or FAILED
    UI-->>User: Display phase results, duration, credits, and logs
```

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

> Note: A legacy `UserPurchase` table also remains in `prisma/schema.prisma` to keep existing database migrations in sync after Stripe was removed.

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

## Tech Stack

- **Framework:** Next.js 14.2.5 (App Router, Server Actions, API Routes)
- **Language:** TypeScript 5, React 18
- **UI:** Tailwind CSS, shadcn/ui, Radix UI, Lucide Icons, Recharts, Framer Motion
- **Workflow Canvas:** React Flow (`@xyflow/react`)
- **Auth:** Clerk (`@clerk/nextjs` v6)
- **Database & ORM:** PostgreSQL (Neon DB) with Prisma 5.22
- **Scraping & AI:** Puppeteer, Cheerio, OpenAI SDK (`gpt-4o-mini`)
- **Scheduling & Validation:** `cron-parser`, `cronstrue`, Zod, React Hook Form, TanStack Query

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
| `NEXT_PUBLIC_APP_URL` | Yes | Base app URL without trailing slash (e.g. `http://localhost:3000` or `https://scrapeflow.abhilov.me`) |
| `APP_URL` | Yes | Server-side base URL used for Open Graph metadata |

Generate `ENCRYPTION_KEY` with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> OpenAI API keys do **not** go in `.env`. Add them inside the app under **Credentials** (`/credentials`), where they are encrypted with `ENCRYPTION_KEY`.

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

### Useful Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Run production server
npm run lint     # ESLint checks
npx tsc --noEmit # TypeScript type check
```

## Scheduled Workflows (Cron)

`/api/workflows/cron` is forced dynamic (`export const dynamic = "force-dynamic"`) and queries all `PUBLISHED` workflows whose `nextRunAt <= now`, triggering `/api/workflows/execute?workflowId=<id>` with `Authorization: Bearer <API_SECRET>`.

Point an external scheduler (e.g., Vercel Cron, cron-job.org, or GitHub Actions) at:

```text
GET https://<your-domain>/api/workflows/cron
```

## Deployment Notes

- **Vercel:** Set all environment variables above in Project Settings (`NEXT_PUBLIC_APP_URL` and `APP_URL` set to your production domain, e.g., `https://scrapeflow.abhilov.me`).
- **Puppeteer on Serverless:** Standard `puppeteer` bundles a full desktop Chromium binary, which works locally and on container/VM hosts. On Vercel Serverless Functions, executing `LAUNCH_BROWSER` workflows typically requires switching to `puppeteer-core` + `@sparticuz/chromium` (or a remote browser WebSocket endpoint such as Browserless).
- **Secrets Hygiene:** Keep `.env` untracked in git and never commit live keys.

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
hooks/                # Custom React hooks
lib/
  workflow/           # Execution engine, plan compiler, task & executor registries
  credential.ts       # AES-256-CBC encryption/decryption helpers
  prisma.ts           # Prisma client singleton
prisma/               # Prisma schema & PostgreSQL migrations
schema/               # Zod schemas for workflows and credentials
```
