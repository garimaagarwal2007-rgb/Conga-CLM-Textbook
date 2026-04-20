# Mastering Conga CLM on Salesforce

> A complete interactive textbook on Contract Lifecycle Management (CLM) implementation using Conga CLM on the Salesforce platform — with a built-in AI chatbot.

## 🚀 Live Textbook

Open `index.html` in any browser — no server, no build step, no dependencies.  
**Deploy to GitHub Pages** for the full experience including the AI chatbot.

---

## 📦 What's in This Repo

| File | Description |
|------|-------------|
| `index.html` | Complete self-contained interactive textbook (all CSS + JS inline) |
| `cloudflare-worker.js` | Proxy worker script for the AI chatbot (deploy to Cloudflare Workers — free) |
| `mastering_conga_clm_on_salesforce.docx` | Full-length professional book — 485 paragraphs, 15 chapters |
| `conga_clm_graph.json` | Domain knowledge graph — 70 entities, 140 relationships, 7 domains |
| `conga_clm_triples_cypher.txt` | RDF-style triples + Neo4j Cypher queries for graph database import |
| `README.md` | This file |

---

## 🤖 AI Chatbot Setup (3 minutes)

The textbook includes a **CLM Expert AI chatbot** powered by Claude. Because browsers cannot call the Anthropic API directly (CORS restriction), you need a tiny free Cloudflare Worker as a proxy.

### Step 1 — Deploy the Cloudflare Worker

1. Go to [workers.cloudflare.com](https://workers.cloudflare.com) and sign up (free)
2. Click **Create a Worker**
3. Replace **all** the default code with the contents of `cloudflare-worker.js`
4. Click **Deploy**
5. Copy your worker URL — it looks like: `https://clm-proxy.yourname.workers.dev`

### Step 2 — Get an Anthropic API Key

1. Go to [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
2. Create a new API key (starts with `sk-ant-`)

### Step 3 — Connect in the Textbook

1. Open your GitHub Pages URL
2. Click the 💬 chat button (bottom-right corner)
3. Enter your **Anthropic API key** and your **Worker URL**
4. Click **Connect** — both are saved in your browser's localStorage

---

## 📖 Textbook Features

- **15 chapters** covering every dimension of Conga CLM on Salesforce
- **6 interactive diagrams** — lifecycle flow, approval chain, Salesforce data model, component suite, integrations hub, 3-layer architecture
- **Chapter quizzes** — scenario-based MCQs with correct/wrong highlighting and explanations
- **Glossary tooltips** — hover any highlighted term for an instant definition
- **Full-text search** across all chapters
- **Progress tracking** — read status persisted in localStorage
- **Case studies** — enterprise and healthcare CLM implementation scenarios

### Chapters

| # | Title | Domain |
|---|-------|--------|
| 01 | The Business Case for CLM | Strategy |
| 02 | The Contract Lifecycle: From Request to Renewal | Contract Lifecycle |
| 03 | Salesforce as the Foundation | Salesforce Objects |
| 04 | Conga CLM Components: The Engine Room | Conga Components |
| 05 | Roles, Responsibilities, and the Human Side of CLM | People & Roles |
| 06 | Documents and Data | Documents & Data |
| 07 | Workflow and Automation | Automation |
| 08 | Integration Patterns | Integrations |
| 09 | Architecture Overview | Architecture |
| 10 | Implementation Lifecycle | Implementation |
| 11 | Governance, Compliance, and Audit Readiness | Governance |
| 12 | AI, Analytics, and the Future of CLM | Advanced / AI |
| 13 | Common Challenges and How to Overcome Them | Implementation |
| 14 | Healthcare CLM: A Specialized Implementation Guide | Healthcare |
| 15 | Best Practices and Building a Center of Excellence | Governance |

---

## 🚀 Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Source: `main` branch, `/ (root)` folder → Save

Live at: `https://<username>.github.io/<repo-name>/`

---

## 📄 License

This content is provided for educational purposes. Feel free to use, adapt, and share.
