# 🚀 Website Agent System - Execution Script

## Overview
This script guides you through transforming any existing website using the Website Agent System. It runs the 13 specialized agents in optimal order to extract, analyze, and rebuild your site with modern architecture.

## Prerequisites
- Node.js 18+ installed
- Access to the source website (URL or local files)
- Basic understanding of the target site structure

## Quick Start

### Step 1: Define Source Path
```bash
# For a live website
npm run extract -- --url "https://your-existing-site.com"

# For local files
npm run extract -- --path "/path/to/public_html"

# For specific directory
npm run extract -- --path "/home/user/domains/yoursite.com/public_html"
```

### Step 2: Automated Transformation
The system will run all agents in sequence. You'll be prompted between major phases:

```bash
# Run complete transformation
npm run transform:complete

# Or run phases manually with confirmation
npm run transform:phase1  # Extraction & Analysis
npm run transform:phase2  # Design & Content
npm run transform:phase3  # SEO & Deployment
```

## Detailed Execution Flow

### Phase 1: Extraction & Analysis (Agents 1-3)
**Estimated Time: 10-30 minutes**

#### 1.1 Extract Agent
```bash
npm run extract -- --url "https://example.com" --depth 3 --respect-robots
```
- ✅ Crawls website respecting robots.txt
- ✅ Extracts content structure and hierarchy
- ✅ Preserves semantic HTML relationships
- ✅ Outputs to `/extracted/` directory

**User Confirmation Required:**
```
🔍 EXTRACTION COMPLETE
- Pages extracted: 247
- Content structure: 8 main sections
- Images found: 156 assets
- Navigation items: 12 primary, 34 secondary

Review extracted content? [Y/n]
```

#### 1.2 UX Research Agent
```bash
npm run ux-research -- --analyze-extracted
```
- ✅ Applies Nielsen's 10 usability heuristics
- ✅ Creates user personas and journey maps
- ✅ Identifies UX opportunities and pain points
- ✅ Outputs to `/ux-research/` directory

#### 1.3 IA Agent
```bash
npm run ia -- --structure-extracted
```
- ✅ Analyzes information architecture
- ✅ Creates optimized navigation hierarchy
- ✅ Designs URL structure and taxonomy
- ✅ Outputs to `/ia/` directory

**Phase 1 Complete - Continue to Phase 2? [Y/n]**

### Phase 2: Design & Content (Agents 4-7)
**Estimated Time: 15-45 minutes**

#### 2.1 Branding Agent
```bash
npm run branding -- --from-extracted
```
- ✅ Extracts brand colors and typography
- ✅ Defines voice and tone guidelines
- ✅ Creates brand token system
- ✅ Outputs to `/brand/` and `/tokens/` directories

#### 2.2 Design System Agent
```bash
npm run design-system -- --from-branding
```
- ✅ Generates Tailwind CSS configuration
- ✅ Creates design token system
- ✅ Ensures accessibility compliance (WCAG 2.1 AA)
- ✅ Outputs to `/design-system/` directory

#### 2.3 Content Agent
```bash
npm run content -- --from-extracted
```
- ✅ Converts content to structured markdown
- ✅ Adds comprehensive frontmatter
- ✅ Applies brand voice and tone
- ✅ Outputs to `/content/` directory

#### 2.4 Design Agent
```bash
npm run design -- --from-system
```
- ✅ Creates atomic design components
- ✅ Builds responsive layouts
- ✅ Implements design tokens
- ✅ Outputs to `/components/` and `/layouts/` directories

**Phase 2 Complete - Continue to Phase 3? [Y/n]**

### Phase 3: SEO & Deployment (Agents 8-13)
**Estimated Time: 10-30 minutes**

#### 3.1 SEO Agent
```bash
npm run seo -- --from-content
```
- ✅ Generates sitemap.xml and robots.txt
- ✅ Optimizes meta tags and structured data
- ✅ Implements redirects and canonical URLs
- ✅ Outputs to `/seo/` directory

#### 3.2 Marketing Agent
```bash
npm run marketing -- --from-branding
```
- ✅ Creates conversion-optimized landing pages
- ✅ Sets up UTM tracking and analytics
- ✅ Designs audience segmentation
- ✅ Outputs to `/marketing/` directory

#### 3.3 Email Agent
```bash
npm run email -- --from-marketing
```
- ✅ Creates responsive email templates
- ✅ Sets up transactional email automation
- ✅ Ensures GDPR compliance
- ✅ Outputs to `/email/` directory

#### 3.4 Dev Agent
```bash
npm run dev -- --build-preview
```
- ✅ Sets up local development environment
- ✅ Builds preview with hot reload
- ✅ Validates all components and content
- ✅ Starts development server on port 3000

#### 3.5 Admin Agent
```bash
npm run admin -- --setup-interface
```
- ✅ Creates content management interface
- ✅ Sets up user roles and permissions
- ✅ Implements version control
- ✅ Outputs to `/admin/` directory

#### 3.6 Deploy Agent
```bash
npm run deploy -- --prepare-production
```
- ✅ Configures GitHub Actions workflows
- ✅ Sets up FTP deployment automation
- ✅ Creates deployment scripts
- ✅ Outputs to `.github/workflows/` directory

**Phase 3 Complete - Ready for Deployment!**

## Manual Execution (Step-by-Step)

If you prefer manual control, run agents individually:

```bash
# 1. Extract content
npm run extract -- --url "https://example.com"

# 2. Analyze UX
npm run ux-research

# 3. Create information architecture
npm run ia

# 4. Define branding
npm run branding

# 5. Build design system
npm run design-system

# 6. Process content
npm run content

# 7. Create components
npm run design

# 8. Optimize SEO
npm run seo

# 9. Set up marketing
npm run marketing

# 10. Create email system
npm run email

# 11. Start development
npm run dev

# 12. Set up admin
npm run admin

# 13. Prepare deployment
npm run deploy
```

## Configuration Options

### Extract Agent Options
```bash
npm run extract -- \
  --url "https://example.com" \
  --depth 3 \
  --respect-robots \
  --max-pages 500 \
  --output-dir "./extracted" \
  --include-assets \
  --preserve-structure
```

### Development Server Options
```bash
npm run dev -- \
  --port 3000 \
  --host 0.0.0.0 \
  --open \
  --hot-reload
```

### Deployment Options
```bash
npm run deploy -- \
  --env staging \
  --method ftp \
  --backup \
  --validate
```

## Monitoring & Validation

### Check Agent Status
```bash
# View agent state
cat config/agent-state.json

# Check change log
cat config/change-log.md

# Monitor logs
tail -f logs/agent-system.log
```

### Validate Output
```bash
# Test development build
npm run build
npm run preview

# Run accessibility tests
npm run test:a11y

# Validate SEO
npm run test:seo

# Check performance
npm run test:lighthouse
```

## Troubleshooting

### Common Issues

**Extraction Fails:**
```bash
# Check robots.txt compliance
npm run extract -- --check-robots --url "https://example.com"

# Use local files instead
npm run extract -- --path "/path/to/local/site"
```

**Design System Errors:**
```bash
# Regenerate from scratch
rm -rf design-system/tokens/
npm run design-system -- --force-rebuild
```

**Build Failures:**
```bash
# Clear cache and rebuild
npm run clean
npm run build
```

### Getting Help

1. Check the change log: `config/change-log.md`
2. Review agent state: `config/agent-state.json`
3. Examine logs in `logs/` directory
4. Verify file permissions and paths

## Output Structure

After successful execution, your transformed website will be in:

```
platform/
├── content/          # Structured markdown content
├── components/       # Reusable UI components
├── layouts/          # Page layout templates
├── assets/           # Optimized images and media
├── seo/              # SEO files and configuration
└── admin/            # Content management interface

design-system/
├── tokens/           # Design token definitions
└── components/       # Component specifications

config/
├── agent-state.json  # System state and metrics
├── agent-hooks.ts    # Agent communication
└── change-log.md     # Complete transformation log
```

## Next Steps

1. **Review Output**: Examine the generated content and components
2. **Customize**: Modify design tokens, content, or components as needed
3. **Test**: Run `npm run dev` to preview your transformed site
4. **Deploy**: Use `npm run deploy` to push to your hosting provider
5. **Maintain**: Use the admin interface for ongoing content management

## Support

- 📖 Documentation: `docs/` directory
- 🐛 Issues: Check `logs/` directory for error details
- 💬 Help: Review agent documentation in `agents/` directory

---

**Ready to transform your website? Run the command below to begin:**

```bash
npm run transform:complete -- --url "https://your-site.com"
```
