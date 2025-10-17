# 🌐 System Overview

## Architecture Philosophy

The Website Agent System is built on the principle of **modular AI agents** that work together to transform any website into a modern, maintainable platform. Each agent has a specific responsibility and communicates with others through a shared state system.

## Core Design Principles

### 1. **Modularity**
Each agent operates independently but can communicate with others through well-defined interfaces.

### 2. **State Management**
A centralized state system ensures all agents stay synchronized and changes propagate appropriately.

### 3. **Pluggability**
The system can be easily integrated into any existing website or development workflow.

### 4. **Modern Stack**
Built with current best practices: Tailwind CSS, Markdown, semantic HTML, and static site generation.

## System Components

### Agent Layer
```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│  Extract Agent  │  │ Design System   │  │  Content Agent  │
│                 │  │    Agent        │  │                 │
└─────────────────┘  └─────────────────┘  └─────────────────┘
         │                     │                     │
         └─────────────────────┼─────────────────────┘
                               │
         ┌─────────────────────▼─────────────────────┐
         │          Shared State System             │
         │        (agent-state.json)                │
         └─────────────────────┬─────────────────────┘
                               │
         ┌─────────────────────▼─────────────────────┐
         │          Platform Layer                  │
         │    (Generated Website Files)             │
         └──────────────────────────────────────────┘
```

### Data Flow
```
Input Website → Extract Agent → Content/Design Analysis
                      ↓
              Shared State Update
                      ↓
    All Dependent Agents Triggered → Transform & Optimize
                      ↓
              Generated Platform → Deploy Agent → Live Site
```

## Agent Ecosystem

### **Extraction & Analysis Agents**
- **🔍 Extract Agent** - Website structure and content analysis
- **🧪 UX Research Agent** - User experience evaluation
- **🧠 IA Agent** - Information architecture optimization

### **Content & Design Agents**
- **📝 Content Agent** - Content optimization and management
- **🎨 Design System Agent** - Visual system creation
- **🧩 Design Agent** - Component development
- **🎨 Branding Agent** - Brand consistency management

### **Optimization Agents**
- **🔍 SEO Agent** - Search engine optimization
- **📧 Email Agent** - Email marketing automation
- **📈 Marketing Agent** - Campaign and conversion optimization

### **Development & Deployment Agents**
- **🧑‍💻 Dev Agent** - Development server and build management
- **🚀 Deploy Agent** - Deployment and hosting management
- **🛠️ Admin Agent** - Administrative interface and user management

## State Management System

### Central Configuration
```json
{
  "colors": { "primary": "#2B6CB0", "accent": "#F6AD55" },
  "font": { "primary": "Inter", "secondary": "ui-sans-serif" },
  "tone": "warm professional",
  "branding": { "voice": "supportive, clear" },
  "lastChange": "2025-10-15T14:03+1100",
  "triggers": {
    "design-system-agent": ["colors", "font"],
    "content-agent": ["tone", "branding"]
  }
}
```

### Agent Communication
When an agent makes changes:
1. Updates `agent-state.json` with new values
2. Checks `agent-hooks.ts` for dependent agents
3. Triggers notifications to relevant agents
4. Logs changes in `change-log.md`

## Technology Stack

### **Frontend**
- **Static Site Generator**: Astro or Eleventy
- **Styling**: Tailwind CSS with custom design tokens
- **Content**: Markdown with frontmatter
- **Components**: Web Components or framework-specific

### **Backend/Build**
- **Runtime**: Node.js 18+
- **Package Manager**: npm
- **Build Tools**: Vite, esbuild, or Webpack
- **Asset Optimization**: Sharp, imagemin

### **Deployment**
- **Version Control**: Git
- **Hosting**: Hostinger (Git integration) or static hosting
- **CI/CD**: GitHub Actions or similar
- **CDN**: Cloudflare or similar

### **Development**
- **Language**: TypeScript/JavaScript
- **Testing**: Vitest, Playwright
- **Linting**: ESLint, Prettier
- **Documentation**: Markdown

## File Organization

### **Agent Structure**
```
agents/
├── extract-agent/
│   ├── index.ts              # Main agent logic
│   ├── extract-agent.md      # Agent documentation
│   └── config.json           # Agent-specific config
```

### **Platform Structure**
```
platform/
├── content/
│   ├── pages/               # Static pages
│   └── posts/               # Blog posts
├── components/              # Reusable components
├── layouts/                 # Page layouts
├── assets/                  # Images and media
└── styles/                  # Global styles
```

### **Configuration**
```
config/
├── agent-state.json         # Central state
├── agent-hooks.ts           # Agent dependencies
└── change-log.md            # Change history
```

## Workflow Examples

### **New Website Transformation**
1. Extract Agent analyzes target site
2. Design System Agent extracts visual patterns
3. Content Agent converts content to Markdown
4. SEO Agent preserves search optimization
5. Deploy Agent publishes transformed site

### **Content Update**
1. Content Agent updates Markdown files
2. SEO Agent updates meta tags
3. Marketing Agent adjusts campaigns
4. Deploy Agent publishes changes

### **Design System Change**
1. Design System Agent updates tokens
2. All visual agents receive notifications
3. Components update automatically
4. Build system regenerates styles
5. Deploy Agent publishes updates

## Benefits

### **For Developers**
- Clean, maintainable codebase
- Modern development practices
- Version-controlled design system
- Automated deployment pipeline

### **For Content Creators**
- Markdown-based content editing
- SEO optimization built-in
- Brand consistency enforcement
- Easy content management

### **For Business Owners**
- No vendor lock-in
- Improved site performance
- Better SEO results
- Lower maintenance costs

## Extensibility

The system is designed to be extended with additional agents:

1. **Create agent directory**: `/agents/new-agent/`
2. **Define agent role**: Create markdown documentation
3. **Implement logic**: Add TypeScript/JavaScript files
4. **Register dependencies**: Update `agent-hooks.ts`
5. **Test integration**: Verify agent communication

This modular approach allows for continuous improvement and customization based on specific needs.