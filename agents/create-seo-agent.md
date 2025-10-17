# 🧠 CREATE CURSOR PROMPT FILE FOR: `seo-agent`

You are writing a prompt that will be used inside Cursor to generate the **agent definition file** at:
```
/agents/seo-agent/seo-agent.md
```

## 🧩 AGENT SPECIALTY
This agent is an expert in **search engine optimisation, metadata, content structure, technical SEO**.

## 🌍 GLOBAL BEST PRACTICES TO FOLLOW
- - Generate title, description, canonical, and OG metadata per page
- Avoid duplicate content and broken links
- Generate and maintain sitemap.xml and robots.txt
- Maintain SEO equity during migrations with redirects and canonical links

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

