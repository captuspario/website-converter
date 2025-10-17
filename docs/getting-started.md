# 🚀 Getting Started with Website Agent System

## Overview

The Website Agent System is a modular, AI-powered platform that transforms existing websites into modern, maintainable codebases. This guide will help you get started with transforming your first website.

## Quick Start

### 1. Prerequisites

- Node.js 18+ and npm
- Git installed and configured
- Access to your target website
- Hosting account (Hostinger recommended)

### 2. Installation

```bash
# Clone the repository
git clone https://github.com/your-org/website-agent-system
cd website-agent-system

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration
```

### 3. Configuration

Edit `config/agent-state.json` with your initial settings:

```json
{
  "colors": {
    "primary": "#your-primary-color",
    "accent": "#your-accent-color"
  },
  "branding": {
    "logoUrl": "/assets/your-logo.svg",
    "voice": "your-brand-voice"
  }
}
```

### 4. First Transformation

```bash
# Start the extraction process
npm run extract -- --url "https://your-existing-site.com"

# Generate design system
npm run design-system

# Process content
npm run content

# Build the new site
npm run build

# Deploy to staging
npm run deploy:staging
```

## Understanding the Agent System

### Core Agents

1. **🔍 Extract Agent** - Analyzes your existing website
2. **🎨 Design System Agent** - Creates visual consistency
3. **📝 Content Agent** - Optimizes all content
4. **🔍 SEO Agent** - Maintains search performance
5. **🚀 Deploy Agent** - Handles deployment

### Agent Communication

Agents communicate through a shared state system:

- `config/agent-state.json` - Central state store
- `config/agent-hooks.ts` - Agent dependencies
- `config/change-log.md` - Change tracking

## Transformation Workflow

### Phase 1: Analysis
1. Extract Agent analyzes your site structure
2. Design System Agent identifies visual patterns
3. UX Research Agent evaluates user experience
4. IA Agent maps information architecture

### Phase 2: Transformation
1. Content Agent converts and optimizes content
2. Design Agent creates component system
3. Branding Agent refines visual identity
4. SEO Agent preserves search performance

### Phase 3: Deployment
1. Dev Agent builds the static site
2. Deploy Agent publishes to hosting
3. Admin Agent sets up content management
4. Monitoring begins

## Project Structure

```
website-agent-system/
├── agents/                 # AI agent modules
│   ├── extract-agent/     # Website analysis
│   ├── content-agent/     # Content optimization
│   └── ...
├── platform/              # Generated website
│   ├── content/           # Markdown content
│   ├── components/        # UI components
│   └── assets/            # Images and media
├── config/                # System configuration
│   ├── agent-state.json   # Central state
│   └── agent-hooks.ts     # Agent communication
└── docs/                  # Documentation
```

## Configuration Options

### Branding Configuration
```json
{
  "branding": {
    "logoUrl": "/assets/logo.svg",
    "voice": "professional",
    "tone": "warm",
    "colors": {
      "primary": "#2B6CB0",
      "accent": "#F6AD55"
    }
  }
}
```

### SEO Configuration
```json
{
  "seo": {
    "defaultTitle": "Your Site Name",
    "defaultDescription": "Your site description",
    "siteName": "Your Site",
    "canonical": "https://yoursite.com"
  }
}
```

## Common Tasks

### Update Content
```bash
# Edit content files in /content/
# Run content agent to optimize
npm run content:update

# Deploy changes
npm run deploy
```

### Modify Design System
```bash
# Edit design tokens in /design-system/tokens/
# Regenerate Tailwind config
npm run design-system:build

# Update components
npm run build
```

### Add New Pages
```bash
# Create new markdown file in /content/pages/
# Update navigation if needed
# Run build and deploy
npm run build && npm run deploy
```

## Troubleshooting

### Common Issues

1. **Build Fails**
   - Check Node.js version (18+ required)
   - Verify all dependencies installed
   - Check for syntax errors in config files

2. **Extraction Issues**
   - Verify target site is accessible
   - Check for authentication requirements
   - Review extraction logs for errors

3. **Deployment Problems**
   - Verify hosting credentials
   - Check Git repository access
   - Review deployment logs

### Getting Help

- Check the [System Overview](./system-overview.md)
- Review [Agent Architecture](./agent-architecture.md)
- Open an issue on GitHub
- Contact support team

## Next Steps

1. Complete your first transformation
2. Customize the design system
3. Set up automated deployments
4. Configure content management workflow
5. Monitor performance and SEO

For detailed information about specific components, see:
- [System Overview](./system-overview.md)
- [Agent Architecture](./agent-architecture.md)
- [How to Plug Into Any Site](./how-to-plug-into-any-site.md)