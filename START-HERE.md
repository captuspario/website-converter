# 🚀 START HERE - Unison Mental Health WordPress Conversion

## Welcome!

This system will convert your **WordPress** Unison Mental Health website into a modern, maintainable static site using AI agents.

## What You Have

✅ **WordPress Installation** (615MB) - Your public_html folder  
✅ **SQL Database** (160MB) - Your database backup  
✅ **All-in-One Backup** (550MB) - Your .wpress file  

## Quick Start (3 Steps)

### Step 1: WordPress Path is Already Set!

Your WordPress files are at: `../unisonmentalhealth.com/`

If you need to change it:
```bash
export WORDPRESS_PATH="/path/to/unisonmentalhealth.com"
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Extract and Deploy

```bash
# This does EVERYTHING in one command:
# 1. Extracts content from WordPress database
# 2. Processes with AI agents
# 3. Builds the static site
# 4. Deploys to staging

npm run unison:full
```

## That's It! 🎉

Your WordPress site will be converted to a modern static site and deployed to: **https://staging.unisonmentalhealth.com**

## Need More Control?

### Step-by-Step Process

```bash
# 1. Extract content from your files
npm run extract:local

# 2. Generate design system
npm run design-system

# 3. Optimize content
npm run content

# 4. Optimize SEO
npm run seo

# 5. Build the site
npm run build

# 6. Deploy to staging
npm run deploy:staging
```

## What Gets Extracted?

From your WordPress site:
- ✅ **Posts** - All blog posts
- ✅ **Pages** - All static pages
- ✅ **Categories & Tags** - Taxonomy
- ✅ **Content** - HTML converted to Markdown
- ✅ **Images** - Media library
- ✅ **SEO Data** - Meta descriptions, titles

## Output

Your content is converted to:
- **Markdown files** in `platform/content/pages/`
- **Design system** with Tailwind CSS
- **SEO-optimized** pages
- **Modern static site** ready to deploy

## Common Commands

| Command | What It Does |
|---------|-------------|
| `npm run unison:full` | Do everything (extract + process + deploy) |
| `npm run extract:wordpress` | Extract from WordPress database |
| `npm run dev` | Preview site locally at localhost:3000 |
| `npm run build` | Build the site |
| `npm run deploy:staging` | Deploy to staging |

## Troubleshooting

### "WordPress folder not found"
Make sure the path is correct:
```bash
export WORDPRESS_PATH="/actual/path/to/unisonmentalhealth.com"
```

### "No SQL database backup found"
Ensure your SQL file is in the WordPress folder:
```bash
ls -la ../unisonmentalhealth.com/*.sql
```

### "FTP credentials not found"
Create a `.env` file with your FTP credentials:
```bash
FTP_USER=your-username
FTP_PASSWORD=your-password
```

### "Build failed"
Clean and rebuild:
```bash
npm run clean
npm install
npm run build
```

## Documentation

- 📖 [WordPress Ready Guide](WORDPRESS-READY.md) - WordPress setup summary
- 📖 [WordPress Extraction Guide](docs/wordpress-extraction-guide.md) - Detailed WordPress extraction
- 📖 [Deployment Guide](docs/unison-deployment-guide.md) - Complete deployment guide
- 📖 [Setup Summary](UNISON-SETUP.md) - Full setup details

## Support

If you need help:
1. Check the extraction report: `extracted/extraction-report.json`
2. Review the logs in the console
3. Check the documentation in the `docs/` folder

## Ready to Start?

Run this command:

```bash
npm run unison:full
```

Then visit: **https://staging.unisonmentalhealth.com**

---

**Project**: Unison Mental Health  
**Environment**: Staging  
**Status**: Ready to Deploy 🚀

