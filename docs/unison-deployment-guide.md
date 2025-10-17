# 🚀 Unison Mental Health - Deployment Guide

## Overview

This guide explains how to deploy the Website Agent System to the Unison Mental Health staging environment at `staging.unisonmentalhealth.com`.

## Project Configuration

### Target Environment
- **Staging URL**: `staging.unisonmentalhealth.com`
- **Staging Path**: `/home/u549396201/domains/unisonmentalhealth.com/public_html/staging`
- **Host**: `unisonmentalhealth.com`
- **Protocol**: FTP (port 21)

### Project Details
- **Project Name**: Unison Mental Health
- **Type**: Mental Health Website
- **Dataset**: Offline (using existing Unison website content)
- **Testing Mode**: Agent system validation with real content

## Prerequisites

### 1. Required Software
```bash
# Node.js 18 or higher
node --version  # Should be >= 18.0.0

# npm 9 or higher
npm --version  # Should be >= 9.0.0
```

### 2. FTP Credentials
You'll need FTP credentials to deploy to the staging server. Set these as environment variables:

```bash
export FTP_USER="your-ftp-username"
export FTP_PASSWORD="your-ftp-password"
```

Or create a `.env` file in the project root:
```env
FTP_USER=your-ftp-username
FTP_PASSWORD=your-ftp-password
```

### 3. Install Dependencies
```bash
npm install
```

## Deployment Workflow

### Quick Deploy (Recommended)
```bash
# Build and deploy in one command
npm run unison:deploy
```

### Step-by-Step Deployment

#### 1. Development & Testing
```bash
# Start local development server
npm run dev

# Visit http://localhost:3000 to preview changes
```

#### 2. Build the Site
```bash
# Build the site for production
npm run build

# The built files will be in the ./dist directory
```

#### 3. Deploy to Staging
```bash
# Deploy to staging.unisonmentalhealth.com
npm run deploy:staging
```

Or use the Unison-specific command:
```bash
npm run deploy:unison-staging
```

### What Happens During Deployment

The deployment script performs these steps:

1. **Pre-Deployment Validation**
   - Checks Node.js version
   - Validates dependencies are installed
   - Verifies configuration files
   - Checks for FTP credentials

2. **Build Process**
   - Cleans previous build artifacts
   - Runs Astro build
   - Validates build output (index.html, sitemap.xml, robots.txt)

3. **Deployment Package**
   - Prepares files for upload
   - Creates backup of current deployment (if enabled)

4. **FTP Upload**
   - Connects to staging server
   - Uploads all files from `./dist` to staging directory
   - Preserves directory structure

5. **Post-Deployment Validation**
   - Verifies site is accessible
   - Checks critical pages load correctly

6. **State Updates**
   - Updates deployment count
   - Records deployment timestamp
   - Logs changes to changelog
   - Updates agent state

## Configuration Files

### Agent State (`config/agent-state.json`)
Contains the central state for all agents, including:
- Deployment configuration
- Project information
- Environment settings

### Deployment Config (`config/deploy-config.json`)
Contains environment-specific deployment settings:
- FTP connection details
- Deployment paths
- Validation rules
- Backup settings

### Astro Config (`astro.config.mjs`)
Site configuration including:
- Site URL (staging.unisonmentalhealth.com)
- Build settings
- Integrations (Tailwind, Sitemap)

## Agent System Workflow

### Using the Agent System with Unison Content

1. **Extract Agent** - Analyze Unison website structure
   ```bash
   npm run extract -- --url "https://unisonmentalhealth.com"
   ```

2. **Design System Agent** - Extract visual design
   ```bash
   npm run design-system
   ```

3. **Content Agent** - Optimize content
   ```bash
   npm run content
   ```

4. **SEO Agent** - Optimize for search
   ```bash
   npm run seo
   ```

5. **Build & Deploy**
   ```bash
   npm run build
   npm run deploy:staging
   ```

## Manual Deployment (Alternative)

If the automated script doesn't work, you can manually deploy:

### Using FTP Client
1. Build the site: `npm run build`
2. Open your FTP client (FileZilla, Cyberduck, etc.)
3. Connect to `unisonmentalhealth.com` (port 21)
4. Navigate to `/public_html/staging/`
5. Upload all files from `./dist` directory

### Using Command Line FTP
```bash
# Build first
npm run build

# Then use FTP
ftp unisonmentalhealth.com
# Enter credentials when prompted
cd public_html/staging
lcd ./dist
mput *
quit
```

## Troubleshooting

### Build Fails
```bash
# Clean and rebuild
npm run clean
npm install
npm run build
```

### FTP Connection Issues
- Verify FTP credentials are correct
- Check if port 21 is accessible
- Try using SFTP (port 22) if available
- Check firewall settings

### Site Not Loading After Deployment
1. Check if files were uploaded correctly
2. Verify file permissions (should be 644 for files, 755 for directories)
3. Check for any `.htaccess` issues
4. Verify domain DNS points to correct server

### Agent State Issues
```bash
# Reset agent state
git checkout config/agent-state.json
```

## Monitoring & Validation

### After Deployment
1. Visit `https://staging.unisonmentalhealth.com`
2. Test all pages and navigation
3. Check mobile responsiveness
4. Validate forms and interactive elements
5. Run SEO validation tools
6. Check page load speed

### Validation Checklist
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Images and assets load
- [ ] CSS styling is applied
- [ ] JavaScript functionality works
- [ ] Mobile view is responsive
- [ ] SEO meta tags are present
- [ ] Sitemap.xml is accessible
- [ ] Robots.txt is present

## Rollback Procedure

If something goes wrong, you can rollback:

1. **Check deployment history**
   ```bash
   cat config/change-log.md
   ```

2. **Restore from backup** (if backups are enabled)
   - Backups are stored in `./backups/staging/`
   - Restore the most recent working backup

3. **Redeploy previous version**
   ```bash
   git checkout <previous-commit-hash>
   npm run build
   npm run deploy:staging
   ```

## Production Deployment

When ready to deploy to production:

1. **Test thoroughly on staging**
   - All functionality works
   - Content is correct
   - Performance is good
   - SEO is optimized

2. **Update configuration**
   - Change `astro.config.mjs` site URL to `unisonmentalhealth.com`
   - Update agent state for production environment

3. **Deploy to production**
   ```bash
   npm run deploy:production
   ```

## Best Practices

### Before Each Deployment
- [ ] Test locally with `npm run dev`
- [ ] Review all changes
- [ ] Run `npm run lint` to check code quality
- [ ] Build successfully with `npm run build`
- [ ] Check file sizes and performance

### During Deployment
- [ ] Monitor deployment logs
- [ ] Watch for errors or warnings
- [ ] Verify upload progress
- [ ] Keep FTP connection stable

### After Deployment
- [ ] Test all critical pages immediately
- [ ] Check mobile and desktop views
- [ ] Verify all links and assets
- [ ] Monitor for errors in browser console
- [ ] Check server logs for issues

## Agent System Benefits

Using this agent system with Unison Mental Health provides:

1. **Automated Workflows** - Content extraction and optimization
2. **Design Consistency** - Automatic design system generation
3. **SEO Optimization** - Built-in SEO best practices
4. **Performance** - Optimized static site generation
5. **Maintainability** - Clean, version-controlled code
6. **Scalability** - Easy to add new features and content

## Support & Resources

- **Documentation**: `/docs/` directory
- **Agent Documentation**: `/agents/*/` directories
- **Configuration**: `/config/` directory
- **Change Log**: `/config/change-log.md`

## Next Steps

After successful staging deployment:

1. **Test thoroughly** on staging environment
2. **Gather feedback** from stakeholders
3. **Iterate and improve** based on testing
4. **Prepare for production** deployment
5. **Monitor performance** and user feedback

---

**Last Updated**: October 15, 2025
**Version**: 1.0.0
**Environment**: Staging

