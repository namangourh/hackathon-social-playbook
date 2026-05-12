# hackathon-social-playbook

> **SagaPad Skill** — [sagapad.com/skills/hackathon-social-playbook](https://sagapad.com/skills/hackathon-social-playbook)

A [SagaPad Skill Marketplace](https://sagapad.com/skills) skill that generates a complete, personalized 4-week X (Twitter) social media playbook for newly submitted Solana hackathon projects.

Built for the **SagaPad Agentic Skills Sidetrack — Topic 1: Hackathon Project Social Playbook** at [Colosseum](https://colosseum.org).

---

## What it does

You just submitted your hackathon project. Now what?

Most teams ship great products but fail to tell their story — and in crypto, narrative is half the battle. This skill studies how breakout projects from past Colosseum hackathons (Hyperdrive, Renaissance, Radar, Breakout, Cypherpunk) built their X presence, and turns those patterns into a personalized, actionable social strategy for your project.

## Input

| Field | Required | Description |
|---|---|---|
| `projectName` | ✅ | Name of your project |
| `whatItDoes` | ✅ | 1–2 sentences: the problem + your solution |
| `whoItsFor` | ✅ | Your target user (developers, traders, etc.) |
| `techStack` | ✅ | Key technologies used (Solana, Anchor, ZK, etc.) |
| `teamBackground` | optional | Solo dev? Prior experience? |

## Output

1. **Core story angle** — the one narrative your project should lead with on X
2. **4-week content calendar** — what to post, when, in what format, week by week
3. **X Spaces & AMAs** — 5–8 specific community touchpoints to target with outreach templates
4. **Engagement playbook** — who to follow, how to reply, how to insert into existing conversations
5. **First 5 posts written out** — copy-paste ready, in your voice, for Day 1 / 2 / 4 / 7 / 10
6. **Quick Start Checklist** — 5 actions to take in the first 24 hours

---

## Use via API

```bash
curl -X POST https://hackathon-social-playbook.vercel.app/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "projectName": "CredChain",
    "whatItDoes": "Turns a PDF resume into a tamper-proof on-chain credential anchored on Solana with pay-to-unlock access for recruiters",
    "whoItsFor": "Solana developers and recruiters",
    "techStack": "Solana, Anchor, IPFS, QVAC local AI, React",
    "teamBackground": "Solo dev, first Colosseum hackathon"
  }'
```

### Response
```json
{
  "success": true,
  "projectName": "CredChain",
  "playbook": "## Core Story Angle\n\n..."
}
```

---

## Run Locally

```bash
git clone https://github.com/namangourh/hackathon-social-playbook
cd hackathon-social-playbook
npm install
cp .env.example .env
# Add your OPENAI_API_KEY to .env
npm run dev
# Open http://localhost:3001
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Skill Definition | `SKILL.md` (agentskills.io standard) |
| API | Node.js + Express |
| AI | OpenAI GPT-4o |
| Frontend | Vanilla HTML/CSS/JS |
| Deployment | Vercel |

---

## Deploy to Vercel

```bash
npx vercel --prod
# Set OPENAI_API_KEY in Vercel environment variables
```

---

## Skill Marketplace

This skill is published on [SagaPad Skill Marketplace](https://sagapad.com/skills/hackathon-social-playbook) under the **Colosseum Hackathon** category.

Install via SagaPad CLI:
```bash
npx skills add namangourh/hackathon-social-playbook
```

---

## License

MIT — built by [namangourh](https://github.com/namangourh)
