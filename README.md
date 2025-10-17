# 🌐 Website Agent System

> AI-powered website transformation platform that converts any website into a modern, maintainable codebase

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue)](https://www.typescriptlang.org/)

## ✨ Features

- 🤖 **13 Specialized AI Agents** - Each with specific expertise
- 🎨 **Design System Extraction** - Automatic Tailwind CSS generation
- 📝 **Content Optimization** - Markdown with SEO-optimized frontmatter
- 🔍 **SEO Preservation** - Maintain search rankings during transformation
- 🚀 **One-Click Deployment** - Git-based hosting with Hostinger
- 🛠️ **Developer Friendly** - Clean code you own and control
- 📱 **Mobile-First** - Responsive design built-in
- ♿ **Accessibility** - WCAG 2.1 AA compliance

## 🚀 Quick Start

```bash
# Clone and install
git clone https://github.com/your-org/website-agent-system
cd website-agent-system
npm install

# Transform your first website
npm run extract -- --url "https://your-existing-site.com"
npm run build
npm run deploy
```

### 🏥 Unison Mental Health Deployment

This system is currently configured for Unison Mental Health staging deployment:

```bash
# Quick deploy to staging
npm run unison:deploy

# Or step by step
npm run build
npm run deploy:staging
```

**Staging URL**: `https://staging.unisonmentalhealth.com`

📖 See the [Unison Quick Start Guide](./docs/unison-quickstart.md) for detailed instructions.

## 🤖 AI Agent System

Our platform uses 13 specialized agents that work together:

| Agent | Purpose | Key Features |
|-------|---------|--------------|
| 🔍 **Extract** | Website analysis | Content extraction, structure mapping |
| 🎨 **Design System** | Visual consistency | Tailwind config, design tokens |
| 📝 **Content** | Content optimization | Markdown conversion, SEO optimization |
| 🔍 **SEO** | Search optimization | Rankings preservation, meta management |
| 🧪 **UX Research** | User experience | Heuristic analysis, flow optimization |
| 🧠 **IA** | Information architecture | Site structure, navigation |
| 🎨 **Branding** | Brand consistency | Voice, tone, visual identity |
| 📧 **Email** | Email marketing | Mailchimp integration, automation |
| 📈 **Marketing** | Campaign management | Landing pages, conversion optimization |
| 🧑‍💻 **Dev** | Development | Build processes, dev server |
| 🚀 **Deploy** | Deployment | Hostinger, GitHub Actions, FTP |
| 🛠️ **Admin** | Content management | Editor interface, user roles |
| 🧩 **Design** | Component system | Reusable UI components |

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   AI Agents     │    │  Shared State   │    │   Platform      │
│                 │◄──►│                 │◄──►│                 │
│ • Extract       │    │ agent-state.json│    │ • Components    │
│ • Content       │    │ agent-hooks.ts  │    │ • Content       │
│ • Design System │    │ change-log.md   │    │ • Assets        │
│ • SEO           │    │                 │    │ • Layouts       │
│ • Deploy        │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📁 Project Structure

```
website-agent-system/
├── agents/                 # AI agent modules
│   ├── extract-agent/     # Website analysis & extraction
│   ├── content-agent/     # Content optimization
│   ├── design-system-agent/ # Visual system creation
│   ├── seo-agent/         # Search optimization
│   └── ...                # Additional agents
├── platform/              # Generated website
│   ├── content/           # Markdown content
│   │   ├── pages/         # Static pages
│   │   └── posts/         # Blog posts
│   ├── components/        # UI components
│   ├── layouts/           # Page layouts
│   └── assets/            # Images and media
├── design-system/         # Design tokens & components
│   ├── tokens/            # Colors, typography, spacing
│   └── components/        # Component specifications
├── config/                # System configuration
│   ├── agent-state.json   # Central state management
│   ├── agent-hooks.ts     # Agent communication
│   └── change-log.md      # Change tracking
└── docs/                  # Documentation
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+
- Git
- npm or yarn

### Installation
```bash
# Clone repository
git clone https://github.com/your-org/website-agent-system
cd website-agent-system

# Install dependencies
npm install

# Copy environment configuration
cp .env.example .env

# Run setup script
npm run setup
```

### Configuration
Edit `config/agent-state.json` with your settings:

```json
{
  "colors": {
    "primary": "#2B6CB0",
    "accent": "#F6AD55"
  },
  "branding": {
    "logoUrl": "/assets/logo.svg",
    "voice": "supportive, clear"
  },
  "seo": {
    "defaultTitle": "Your Site Name",
    "defaultDescription": "Your site description"
  }
}
```

## 📖 Usage

### Transform a Website
```bash
# Extract content and structure
npm run extract -- --url "https://example.com"

# Process with all agents
npm run design-system
npm run content
npm run seo

# Build and deploy
npm run build
npm run deploy:staging
```

### Development Workflow
```bash
# Start development server
npm run dev

# Watch for changes and rebuild
npm run build -- --watch

# Run specific agents
npm run content:update
npm run design-system:build
```

### Content Management
```bash
# Add new page
# Create file in content/pages/new-page.md
npm run content
npm run build

# Update design system
# Edit design-system/tokens/colors.json
npm run design-system:build
```

## 🎨 Design System

Automatically generated design system with:

- **Colors**: Primary, accent, neutral, semantic palettes
- **Typography**: Inter font with systematic scale
- **Spacing**: 8px base grid system
- **Components**: Buttons, forms, cards, navigation
- **Responsive**: Mobile-first breakpoints

```css
/* Example generated Tailwind classes */
.text-primary-500    /* Brand primary color */
.space-y-4          /* Consistent spacing */
.font-sans          /* Brand typography */
.rounded-md         /* Consistent border radius */
```

## 🔍 SEO Features

- **Meta Tags**: Auto-generated titles and descriptions
- **Structured Data**: JSON-LD schema markup
- **Sitemap**: Auto-generated XML sitemap
- **Performance**: Optimized Core Web Vitals
- **Accessibility**: WCAG 2.1 AA compliance
- **Rankings**: Preservation during transformation

## 🚀 Deployment

### Hostinger Git Integration
```bash
# Deploy to staging
npm run deploy:staging

# Deploy to production
npm run deploy:production
```

### Manual FTP Deployment
```bash
# Build and deploy via FTP
npm run build
npm run deploy -- --method ftp
```

### GitHub Actions (CI/CD)
Automated deployments on push to main branch with:
- Build verification
- Performance testing
- SEO validation
- Automatic deployment

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run E2E tests
npm run test:e2e

# Lint and format
npm run lint
npm run format
```

## 📚 Documentation

- [Getting Started](./docs/getting-started.md) - Complete setup guide
- [System Overview](./docs/system-overview.md) - Architecture details
- [Agent Architecture](./docs/agent-architecture.md) - How agents work
- [How to Plug Into Any Site](./docs/how-to-plug-into-any-site.md) - Integration guide

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📖 [Documentation](./docs/)
- 🐛 [Issue Tracker](https://github.com/your-org/website-agent-system/issues)
- 💬 [Discussions](https://github.com/your-org/website-agent-system/discussions)
- 📧 [Email Support](mailto:support@yourorg.com)

## 🌟 Roadmap

- [ ] WordPress plugin for direct integration
- [ ] Visual page builder
- [ ] E-commerce agent for online stores
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] AI content generation
- [ ] Performance monitoring agent

---

Made with ❤️ by the Website Agent System Team