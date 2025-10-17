# 🏥 WordPress Extraction Guide

## Overview

This guide explains how to extract content from a WordPress website and convert it to a modern static site using the Website Agent System.

## What You Need

- ✅ WordPress installation files (public_html folder)
- ✅ SQL database backup (.sql file)
- ✅ Optional: All-in-One WP Migration backup (.wpress file)

## WordPress Site Structure

A typical WordPress installation includes:

```
unisonmentalhealth.com/
├── public_html/              # WordPress installation
│   ├── wp-admin/            # WordPress admin files
│   ├── wp-content/          # Themes, plugins, uploads
│   │   ├── themes/          # Active theme
│   │   ├── plugins/         # Installed plugins
│   │   └── uploads/         # Media library
│   ├── wp-includes/         # WordPress core files
│   ├── wp-config.php        # Database configuration
│   └── index.php            # Main entry point
└── database-backup.sql      # Database backup
```

## Extraction Process

### Step 1: Set WordPress Path

```bash
# Set the path to your WordPress folder
export WORDPRESS_PATH="/path/to/unisonmentalhealth.com"
```

**Example:**
```bash
export WORDPRESS_PATH="/Users/tino/Projects/Website Agent System/unisonmentalhealth.com"
```

### Step 2: Run WordPress Extraction

```bash
npm run extract:wordpress
```

Or use the Unison-specific command:
```bash
npm run unison:extract
```

### Step 3: What Gets Extracted

The extraction script will:

1. **Read WordPress Configuration**
   - Database name, user, host
   - Table prefix
   - Site URL and home URL
   - Debug settings

2. **Extract from SQL Database**
   - Posts (blog posts)
   - Pages (static pages)
   - Categories and tags
   - Post metadata

3. **Convert to Markdown**
   - Convert HTML content to Markdown
   - Preserve headings and structure
   - Extract images and links
   - Create frontmatter with metadata

4. **Organize Content**
   - Pages → `platform/content/pages/`
   - Posts → `platform/content/posts/`
   - Raw data → `extracted/raw/`
   - Structured data → `extracted/structured/`

## Output Structure

After extraction:

```
Website Agent System/
├── extracted/
│   ├── extraction-report.json    # Summary
│   ├── raw/                      # Raw data
│   │   └── wordpress-config.json # WP config
│   └── structured/               # Structured data
│       └── wordpress-data.json   # Posts, pages, categories, tags
├── platform/
│   └── content/
│       ├── pages/                # Converted pages (Markdown)
│       │   ├── about.md
│       │   ├── services.md
│       │   └── contact.md
│       └── posts/                # Converted posts (Markdown)
│           ├── welcome-to-unison.md
│           ├── mental-health-tips.md
│           └── ...
```

## Understanding the Output

### WordPress Config

```json
{
  "dbName": "u549396201_RRRvZ",
  "dbUser": "u549396201_2Z7W2",
  "tablePrefix": "wp_",
  "siteUrl": "https://unisonmentalhealth.com"
}
```

### WordPress Data

```json
{
  "posts": [
    {
      "id": "1",
      "postTitle": "Welcome to Unison",
      "postContent": "<p>Content here...</p>",
      "postDate": "2024-01-01 12:00:00",
      "postExcerpt": "Short description"
    }
  ],
  "pages": [
    {
      "id": "5",
      "postTitle": "About Us",
      "postContent": "<p>About content...</p>",
      "postDate": "2024-01-01 12:00:00"
    }
  ],
  "categories": [
    { "id": "1", "name": "Mental Health", "slug": "mental-health" }
  ],
  "tags": [
    { "id": "1", "name": "therapy", "slug": "therapy" }
  ]
}
```

### Markdown Files

```markdown
---
title: "About Us"
description: "Learn about our mission and values"
type: page
date: 2024-01-01 12:00:00
lastModified: 2025-10-15T10:00:00.000Z
---

# About Us

Our mission is to provide compassionate mental health care...

## Our Team

We have a team of experienced professionals...
```

## Processing with Agents

After extraction, process with the agent system:

```bash
# Generate design system
npm run design-system

# Optimize content
npm run content

# Optimize SEO
npm run seo

# Build and deploy
npm run build
npm run deploy:staging
```

## One-Command Workflow

Do everything in one command:

```bash
npm run unison:full
```

This runs:
1. Extract from WordPress database
2. Generate design system
3. Optimize content
4. Optimize SEO
5. Build the site
6. Deploy to staging

## Troubleshooting

### "WordPress folder not found"

Make sure you set the correct path:
```bash
export WORDPRESS_PATH="/actual/path/to/unisonmentalhealth.com"
```

### "No SQL database backup found"

Ensure your SQL file is in the WordPress folder:
```bash
ls -la /path/to/unisonmentalhealth.com/*.sql
```

### "Failed to extract posts"

The SQL file might be very large. The script processes up to 1000 posts/pages by default. For larger sites, you may need to modify the script.

### "HTML not converted properly"

The basic HTML-to-Markdown conversion handles common tags. For complex HTML, you may need to manually edit the Markdown files.

## Advanced Features

### Custom Extraction

You can modify `scripts/extract-wordpress.js` to:
- Extract custom post types
- Include post meta data
- Extract comments
- Include author information
- Extract featured images

### .wpress Files

If you have All-in-One WP Migration backup files (.wpress), you can extract them separately for themes, plugins, and uploads.

### Multiple WordPress Sites

To process multiple WordPress sites:

```bash
# Site 1
export WORDPRESS_PATH="/path/to/site1"
npm run extract:wordpress

# Site 2
export WORDPRESS_PATH="/path/to/site2"
npm run extract:wordpress
```

## Best Practices

### 1. Clean Database Before Backup

Remove unnecessary data:
- Spam comments
- Trash posts
- Old revisions
- Transient options

### 2. Optimize Images

Before extraction, optimize images in WordPress:
- Use compression plugins
- Resize large images
- Use appropriate formats (WebP, JPEG)

### 3. Review Extracted Content

Always review the extracted Markdown files:
- Check formatting
- Verify images
- Test links
- Review metadata

### 4. Test Locally

Before deploying:
```bash
npm run dev
# Visit http://localhost:3000
```

### 5. Backup Before Changes

Keep your original WordPress files and database safe!

## Converting to Static Site

### Benefits

- ✅ **Faster** - No database queries
- ✅ **More Secure** - No PHP or database
- ✅ **Easier to Host** - Static files only
- ✅ **Better Performance** - CDN-friendly
- ✅ **Lower Cost** - No server requirements

### What's Lost

- ❌ Dynamic features (search, comments)
- ❌ User authentication
- ❌ Admin panel
- ❌ Plugin functionality

### What's Kept

- ✅ All content (posts, pages)
- ✅ Images and media
- ✅ SEO metadata
- ✅ Site structure
- ✅ Design (converted to static)

## Next Steps

After extraction:

1. ✅ Review extracted content
2. ✅ Process with design system agent
3. ✅ Optimize with content agent
4. ✅ Optimize with SEO agent
5. ✅ Build the site
6. ✅ Deploy to staging
7. ✅ Test and iterate

## Support

If you encounter issues:

1. Check the extraction report: `extracted/extraction-report.json`
2. Review the raw data: `extracted/raw/`
3. Check the structured data: `extracted/structured/`
4. Review the logs in the console

---

**Ready to extract?** Run: `npm run extract:wordpress`

