# 🏥 Unison Mental Health - Local Extraction Guide

## Overview

This guide explains how to extract content from your existing Unison Mental Health website files (public_html folder and database) and convert them to the agent system format.

## Prerequisites

- Node.js 18+ installed
- Access to your Unison website files (public_html folder)
- Optional: Database exports (SQL, JSON, or CSV files)

## Step-by-Step Guide

### 1. Locate Your Website Files

You should have:
- **public_html folder** - Contains your HTML, PHP, CSS, JS, and image files
- **database folder** (optional) - Contains database exports or backups

### 2. Set Environment Variables

Tell the script where your files are located:

```bash
# Set the path to your public_html folder
export PUBLIC_HTML_PATH="/path/to/your/public_html"

# Optional: Set the path to your database folder
export DATABASE_PATH="/path/to/your/database"
```

**Example:**
```bash
export PUBLIC_HTML_PATH="/Users/tino/Downloads/unison-website/public_html"
export DATABASE_PATH="/Users/tino/Downloads/unison-website/database"
```

### 3. Run the Extraction

```bash
npm run extract:local
```

Or use the Unison-specific command:
```bash
npm run unison:extract
```

### 4. What Happens During Extraction

The script will:

1. **Validate Paths**
   - Check if public_html folder exists
   - Check if database folder exists (optional)
   - Create output directories

2. **Scan HTML Files**
   - Find all `.html`, `.htm`, and `.php` files
   - Skip common non-content directories (node_modules, wp-admin, etc.)
   - Group files by directory

3. **Extract Content**
   - Parse HTML structure
   - Extract page titles, descriptions, keywords
   - Extract headings (h1-h6) with hierarchy
   - Extract paragraphs and text content
   - Extract links and images
   - Remove navigation, headers, footers

4. **Convert to Markdown**
   - Create Markdown files with frontmatter
   - Preserve heading hierarchy
   - Include images and links
   - Save to `platform/content/pages/`

5. **Process Database** (if available)
   - Scan for SQL, JSON, or CSV files
   - Copy database files to extracted folder
   - Make them available for further processing

6. **Generate Report**
   - Create extraction report with statistics
   - List all extracted pages
   - Show content counts

### 5. Review Extracted Content

After extraction, check the output:

```bash
# View extracted pages
ls -la platform/content/pages/

# View extraction report
cat extracted/extraction-report.json

# View raw HTML files
ls -la extracted/raw/

# View structured data
ls -la extracted/structured/
```

### 6. Process with Agents

Once content is extracted, process it with the agent system:

```bash
# Generate design system
npm run design-system

# Optimize content
npm run content

# Optimize SEO
npm run seo
```

### 7. Build and Deploy

```bash
# Build the site
npm run build

# Deploy to staging
npm run deploy:staging
```

### 8. One-Command Workflow

You can do everything in one command:

```bash
npm run unison:full
```

This runs:
1. Extract from local files
2. Generate design system
3. Optimize content
4. Optimize SEO
5. Build the site
6. Deploy to staging

## Output Structure

After extraction, you'll have:

```
Website Agent System/
├── extracted/
│   ├── extraction-report.json    # Summary of extraction
│   ├── raw/                      # Original HTML files
│   │   ├── index.html
│   │   ├── about.html
│   │   └── ...
│   ├── structured/               # JSON data for each page
│   │   ├── index.json
│   │   ├── about.json
│   │   └── ...
│   └── database/                 # Database exports (if available)
│       ├── backup.sql
│       └── ...
├── platform/
│   └── content/
│       └── pages/                # Markdown files ready for the site
│           ├── index.md
│           ├── about.md
│           └── ...
```

## Understanding the Output

### Markdown Files

Each page becomes a Markdown file with:

```markdown
---
title: "Page Title"
description: "Page description"
keywords: "keyword1, keyword2"
path: "path/to/file.html"
lastModified: "2025-10-15T10:00:00.000Z"
---

# Main Heading

Content paragraph 1

Content paragraph 2

## Images

![Image alt text](path/to/image.jpg)
```

### Structured Data

JSON files contain detailed information:

```json
{
  "path": "about.html",
  "filename": "about.html",
  "title": "About Us",
  "description": "Learn about our mission",
  "headings": [
    { "level": 1, "text": "About Us" },
    { "level": 2, "text": "Our Mission" }
  ],
  "content": ["Paragraph 1", "Paragraph 2"],
  "links": [
    { "text": "Contact", "href": "/contact" }
  ],
  "images": [
    { "alt": "Team photo", "src": "/images/team.jpg" }
  ]
}
```

## Troubleshooting

### "public_html folder not found"

Make sure you've set the correct path:
```bash
export PUBLIC_HTML_PATH="/actual/path/to/public_html"
```

### "No HTML files found"

Check that your public_html folder contains HTML or PHP files:
```bash
ls -la $PUBLIC_HTML_PATH
```

### "Permission denied"

Make sure you have read permissions on the source folders:
```bash
chmod -R 755 /path/to/public_html
```

### Extraction is slow

The script processes files one at a time. For large sites with hundreds of files, this may take a few minutes. Be patient!

### Some content is missing

The script tries to extract main content and skip navigation/headers. If important content is missing:
1. Check the raw HTML files in `extracted/raw/`
2. Review the structured JSON in `extracted/structured/`
3. Manually edit the Markdown files in `platform/content/pages/`

## Tips for Best Results

### 1. Clean Up Before Extraction
Remove unnecessary files from public_html:
- Old backups
- Development files
- Cache files
- Log files

### 2. Organize Your Files
Make sure your public_html folder is well-organized:
- Main pages in root
- Images in `/images/` or `/assets/`
- CSS/JS in separate folders

### 3. Include Database Exports
If you have database exports:
- Export to SQL format
- Place in the database folder
- The script will process them

### 4. Review After Extraction
Always review the extracted content:
- Check that all pages were extracted
- Verify content is complete
- Look for any formatting issues

### 5. Edit as Needed
The Markdown files are editable:
- Add or remove content
- Fix formatting
- Update metadata
- Add images or links

## Advanced Usage

### Extract Only Specific Pages

If you want to extract only certain pages, you can modify the script or manually copy files to a temporary folder first.

### Custom Extraction Rules

You can modify `scripts/extract-from-local.js` to:
- Add custom content selectors
- Skip specific directories
- Extract additional metadata
- Customize Markdown format

### Batch Processing

To extract from multiple sources:

```bash
# Extract from first source
export PUBLIC_HTML_PATH="/path/to/source1"
npm run extract:local

# Extract from second source
export PUBLIC_HTML_PATH="/path/to/source2"
npm run extract:local
```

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
2. Review the raw HTML files: `extracted/raw/`
3. Check the structured data: `extracted/structured/`
4. Review the logs in the console output

---

**Ready to extract?** Run: `npm run extract:local`

