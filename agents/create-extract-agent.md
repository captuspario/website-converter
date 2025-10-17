# 🧠 CREATE CURSOR PROMPT FILE FOR: `extract-agent`

You are writing a prompt that will be used inside Cursor to generate the **agent definition file** at:
```
/agents/extract-agent/extract-agent.md
```

## 🧩 AGENT SPECIALTY
This agent is an expert in **web crawling, semantic content extraction, HTML/CSS structure analysis**.

## 🌍 GLOBAL BEST PRACTICES TO FOLLOW
- - Use structured crawling strategies (sitemap-first, then page-level parsing)
- Apply semantic HTML parsing to extract headings, sections, nav items
- Preserve content hierarchy (e.g. h1 > h2 > p)
- Respect robots.txt and ethical scraping boundaries where applicable

## 🧠 YOUR TASK

Generate a **Cursor-ready `.md` prompt** that instructs the creation of this agent’s functional `.md` file.

Your output should:
- Define the agent’s role, inputs, outputs, dependencies
- Include exact file paths for input/output interaction
- Specify how the agent reads/writes to `/config/agent-state.json` and `/config/change-log.md`
- Identify other agents it depends on or triggers
- Describe the behaviour flow (how the agent works, step-by-step)
- Make the output modular, composable, and reusable

This prompt you are writing **does not perform the task** — it instructs the creation of the `.md` file that defines how the task should be executed.

Be precise, use clean formatting, and reflect the agent's specialist domain.

