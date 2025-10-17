# 🏥 Unison Mental Health - Setup Complete

## ✅ Configuration Summary

Your Website Agent System has been configured for Unison Mental Health deployment to staging.

### What's Been Configured

#### 1. **Agent State** (`config/agent-state.json`)
- ✅ Added deployment configuration for staging environment
- ✅ Added project information (Unison Mental Health)
- ✅ Configured staging URL and FTP path
- ✅ Set up deployment tracking

#### 2. **Astro Configuration** (`astro.config.mjs`)
- ✅ Updated site URL to `staging.unisonmentalhealth.com`
- ✅ Configured for staging environment

#### 3. **Deployment Configuration** (`config/deploy-config.json`)
- ✅ Created staging environment settings
- ✅ Configured FTP connection details
- ✅ Set up deployment paths and validation

#### 4. **Deployment Script** (`scripts/deploy-staging.js`)
- ✅ Created automated deployment script
- ✅ Includes pre/post deployment validation
- ✅ Handles build, upload, and state updates
- ✅ Provides detailed logging and error handling

#### 5. **Package Scripts** (`package.json`)
- ✅ `npm run deploy:staging` - Deploy to staging
- ✅ `npm run deploy:unison-staging` - Alias for staging deploy
- ✅ `npm run unison:deploy` - Build + Deploy in one command
- ✅ `npm run unison:build` - Build for Unison

#### 6. **Documentation**
- ✅ Created comprehensive deployment guide
- ✅ Created quick start guide
- ✅ Updated main README with Unison info

## 🚀 Next Steps

### 1. Set Up Your Local Files

You have two options for providing the source content:

#### Option A: Local Files (Recommended)
If you have the existing Unison website files locally:

```bash
# Set the path to your public_html folder
export PUBLIC_HTML_PATH="/path/to/your/public_html"

# Optional: Set the path to your database folder
export DATABASE_PATH="/path/to/your/database"
```

#### Option B: Live Website
If you want to extract from the live website:

```bash
npm run extract -- --url "https://unisonmentalhealth.com"
```

### 2. Extract Content from Local Files

```bash
# Extract from your local public_html folder
npm run extract:local

# Or use the Unison-specific command
npm run unison:extract
```

This will:
- Scan your HTML/PHP files
- Extract content, headings, images, and links
- Convert to Markdown format
- Save to `platform/content/pages/`
- Generate an extraction report

### 3. Set Up FTP Credentials

Create a `.env` file in the project root:

```bash
# .env file
FTP_USER=your-ftp-username
FTP_PASSWORD=your-ftp-password
```

**Note**: You'll need the FTP credentials for the Unison hosting account.

### 4. Install Dependencies

```bash
npm install
```

### 5. Process with Agents

```bash
# Extract design system
npm run design-system

# Optimize content
npm run content

# Optimize SEO
npm run seo
```

### 6. Test Locally

```bash
npm run dev
```

Visit `http://localhost:3000` to preview your site.

### 7. Deploy to Staging

```bash
# Option 1: Full workflow (extract + process + deploy)
npm run unison:full

# Option 2: Just deploy (if already extracted)
npm run unison:deploy

# Option 3: Step by step
npm run build
npm run deploy:staging
```

### 8. Verify Deployment

Visit `https://staging.unisonmentalhealth.com` to see your deployed site!

## 📋 Deployment Checklist

Before deploying:

- [ ] FTP credentials configured in `.env` file
- [ ] Dependencies installed (`npm install`)
- [ ] Site builds successfully (`npm run build`)
- [ ] Local preview works (`npm run dev`)
- [ ] All changes committed to git

After deploying:

- [ ] Site loads at staging URL
- [ ] All pages accessible
- [ ] Images and assets load correctly
- [ ] Navigation works
- [ ] Mobile responsive
- [ ] No console errors

## 🔧 Using the Agent System

### Extract Content from Local Files

Since you have the existing Unison website files locally, use the local extraction:

```bash
# Set paths to your local files
export PUBLIC_HTML_PATH="/path/to/your/public_html"
export DATABASE_PATH="/path/to/your/database"

# Extract content from local files
npm run extract:local
```

This will:
- Scan HTML/PHP files in your public_html folder
- Extract content, headings, images, and links
- Process database files (if available)
- Convert everything to Markdown
- Save to `platform/content/pages/`

### Process with Agents

```bash
# Extract design system from your content
npm run design-system

# Optimize content
npm run content

# Optimize SEO
npm run seo

# Build and deploy
npm run build
npm run deploy:staging
```

### Full Workflow (One Command!)

```bash
# Complete transformation workflow - everything in one command
npm run unison:full
```

This runs:
1. Extract from local files
2. Generate design system
3. Optimize content
4. Optimize SEO
5. Build the site
6. Deploy to staging

### Alternative: Extract from Live Website

If you prefer to extract from the live website instead:

```bash
npm run extract -- --url "https://unisonmentalhealth.com"
```

## 📁 File Structure

```
Website Agent System/
├── config/
│   ├── agent-state.json          # ✅ Updated with Unison config
│   ├── agent-hooks.ts            # Agent communication
│   ├── deploy-config.json        # ✅ New - Deployment settings
│   └── change-log.md             # Deployment history
├── scripts/
│   └── deploy-staging.js         # ✅ New - Deployment script
├── docs/
│   ├── unison-deployment-guide.md  # ✅ New - Full guide
│   └── unison-quickstart.md        # ✅ New - Quick start
├── platform/
│   ├── content/                  # Website content
│   ├── components/               # UI components
│   └── layouts/                  # Page layouts
├── agents/                       # AI agent modules
├── astro.config.mjs              # ✅ Updated for staging
├── package.json                  # ✅ Updated with scripts
└── UNISON-SETUP.md              # ✅ This file
```

## 🎯 Deployment Targets

### Staging Environment
- **URL**: `staging.unisonmentalhealth.com`
- **Path**: `/home/u549396201/domains/unisonmentalhealth.com/public_html/staging`
- **Protocol**: FTP (port 21)
- **Status**: ✅ Configured

### Production Environment (Future)
- **URL**: `unisonmentalhealth.com`
- **Path**: `/home/u549396201/domains/unisonmentalhealth.com/public_html`
- **Protocol**: FTP (port 21)
- **Status**: ⏳ Ready to configure

## 📚 Documentation

- **Quick Start**: [`docs/unison-quickstart.md`](docs/unison-quickstart.md)
- **Full Deployment Guide**: [`docs/unison-deployment-guide.md`](docs/unison-deployment-guide.md)
- **System Overview**: [`docs/system-overview.md`](docs/system-overview.md)
- **Getting Started**: [`docs/getting-started.md`](docs/getting-started.md)

## 🛠️ Common Commands

```bash
# Extraction
npm run extract:local    # Extract from local public_html folder
npm run unison:extract   # Alias for local extraction
npm run extract          # Extract from live website

# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Agents
npm run design-system    # Generate design system
npm run content          # Optimize content
npm run seo              # Optimize SEO

# Deployment
npm run deploy:staging   # Deploy to staging
npm run unison:deploy    # Build + Deploy staging
npm run unison:full      # Extract + Process + Build + Deploy (all in one!)

# Maintenance
npm run clean            # Clean build artifacts
npm run lint             # Check code quality
npm run format           # Format code
```

## 🔍 Monitoring

### Check Deployment Status

```bash
# View deployment history
cat config/change-log.md

# Check agent state
cat config/agent-state.json
```

### Deployment Logs

The deployment script provides detailed logs showing:
- Pre-deployment validation
- Build progress
- FTP upload status
- Post-deployment validation
- State updates

## 🚨 Troubleshooting

### FTP Connection Issues
```bash
# Verify credentials
cat .env

# Test FTP connection manually
ftp unisonmentalhealth.com
```

### Build Errors
```bash
# Clean and rebuild
npm run clean
npm install
npm run build
```

### Site Not Loading
1. Check FTP upload completed successfully
2. Verify files in staging directory
3. Check file permissions (644 for files, 755 for directories)
4. Clear browser cache
5. Check server logs

## 🎉 Success Criteria

You'll know the setup is successful when:

1. ✅ `npm run build` completes without errors
2. ✅ `npm run deploy:staging` uploads files successfully
3. ✅ `https://staging.unisonmentalhealth.com` loads correctly
4. ✅ All pages and assets are accessible
5. ✅ Agent system processes content successfully

## 📞 Support

If you encounter issues:

1. Check the [deployment guide](docs/unison-deployment-guide.md)
2. Review the [change log](config/change-log.md)
3. Check deployment logs for errors
4. Verify FTP credentials and connectivity

## 🚀 Ready to Deploy!

You're all set! Run this command to deploy:

```bash
npm run unison:deploy
```

Then visit: **https://staging.unisonmentalhealth.com**

---

**Setup Date**: October 15, 2025
**Project**: Unison Mental Health
**Environment**: Staging
**Status**: ✅ Ready to Deploy

