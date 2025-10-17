#!/usr/bin/env node

/**
 * Local Content Extraction Script for Unison Mental Health
 * 
 * Extracts content from local public_html folder and database
 * Converts existing website to the agent system format
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as cheerio from 'cheerio';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// Configuration
const config = {
  publicHtmlPath: process.env.PUBLIC_HTML_PATH || '../public_html',
  databasePath: process.env.DATABASE_PATH || '../database',
  outputPath: path.join(projectRoot, 'extracted'),
  rawPath: path.join(projectRoot, 'extracted/raw'),
  structuredPath: path.join(projectRoot, 'extracted/structured'),
  contentPath: path.join(projectRoot, 'platform/content/pages')
};

// ANSI color codes
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSection(title) {
  console.log('\n' + '='.repeat(60));
  log(title, 'bright');
  console.log('='.repeat(60) + '\n');
}

function logStep(step, message) {
  log(`[${step}] ${message}`, 'cyan');
}

function logSuccess(message) {
  log(`✓ ${message}`, 'green');
}

function logError(message) {
  log(`✗ ${message}`, 'red');
}

function logWarning(message) {
  log(`⚠ ${message}`, 'yellow');
}

// Step 1: Validate paths
function validatePaths() {
  logSection('VALIDATING PATHS');
  
  logStep('1.1', 'Checking public_html folder...');
  const publicHtmlExists = fs.existsSync(config.publicHtmlPath);
  if (!publicHtmlExists) {
    logError(`public_html folder not found at: ${config.publicHtmlPath}`);
    logWarning('Please set PUBLIC_HTML_PATH environment variable');
    logWarning('Example: export PUBLIC_HTML_PATH="/path/to/public_html"');
    return false;
  }
  logSuccess(`Found public_html at: ${config.publicHtmlPath}`);
  
  logStep('1.2', 'Checking database folder...');
  const dbExists = fs.existsSync(config.databasePath);
  if (dbExists) {
    logSuccess(`Found database folder at: ${config.databasePath}`);
  } else {
    logWarning(`Database folder not found at: ${config.databasePath}`);
    logWarning('Will extract from HTML files only');
  }
  
  logStep('1.3', 'Creating output directories...');
  [config.outputPath, config.rawPath, config.structuredPath, config.contentPath].forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      logSuccess(`Created directory: ${dir}`);
    }
  });
  
  return true;
}

// Step 2: Scan HTML files
function scanHtmlFiles() {
  logSection('SCANNING HTML FILES');
  
  logStep('2.1', 'Finding HTML files...');
  const htmlFiles = [];
  
  function scanDirectory(dir, relativePath = '') {
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const relativeItemPath = path.join(relativePath, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        // Skip common non-content directories
        const skipDirs = ['node_modules', '.git', 'vendor', 'wp-admin', 'wp-includes', 'wp-content/uploads'];
        if (!skipDirs.includes(item)) {
          scanDirectory(fullPath, relativeItemPath);
        }
      } else if (item.endsWith('.html') || item.endsWith('.htm') || item.endsWith('.php')) {
        htmlFiles.push({
          path: fullPath,
          relative: relativeItemPath,
          name: item
        });
      }
    });
  }
  
  scanDirectory(config.publicHtmlPath);
  logSuccess(`Found ${htmlFiles.length} HTML/PHP files`);
  
  // Group by directory
  const filesByDir = {};
  htmlFiles.forEach(file => {
    const dir = path.dirname(file.relative);
    if (!filesByDir[dir]) filesByDir[dir] = [];
    filesByDir[dir].push(file);
  });
  
  logStep('2.2', 'Analyzing file structure...');
  Object.keys(filesByDir).forEach(dir => {
    log(`   ${dir}: ${filesByDir[dir].length} files`);
  });
  
  return htmlFiles;
}

// Step 3: Extract content from HTML
function extractContentFromHtml(htmlFiles) {
  logSection('EXTRACTING CONTENT FROM HTML');
  
  const extractedPages = [];
  let processedCount = 0;
  
  htmlFiles.forEach((file, index) => {
    try {
      logStep(`${index + 1}/${htmlFiles.length}`, `Processing: ${file.name}`);
      
      const htmlContent = fs.readFileSync(file.path, 'utf-8');
      const $ = cheerio.load(htmlContent);
      
      // Extract page data
      const pageData = {
        path: file.relative,
        filename: file.name,
        title: $('title').text() || $('h1').first().text() || 'Untitled',
        description: $('meta[name="description"]').attr('content') || '',
        keywords: $('meta[name="keywords"]').attr('content') || '',
        headings: [],
        content: [],
        links: [],
        images: [],
        rawHtml: htmlContent
      };
      
      // Extract headings with hierarchy
      $('h1, h2, h3, h4, h5, h6').each((i, el) => {
        const heading = {
          level: parseInt(el.tagName.charAt(1)),
          text: $(el).text().trim()
        };
        pageData.headings.push(heading);
      });
      
      // Extract main content (remove nav, footer, etc.)
      $('body').find('nav, header, footer, aside, .sidebar, #sidebar').remove();
      const mainContent = $('main, article, .content, #content').first();
      if (mainContent.length === 0) {
        mainContent = $('body');
      }
      
      // Extract paragraphs and text content
      mainContent.find('p').each((i, el) => {
        const text = $(el).text().trim();
        if (text.length > 0) {
          pageData.content.push(text);
        }
      });
      
      // Extract links
      $('a[href]').each((i, el) => {
        pageData.links.push({
          text: $(el).text().trim(),
          href: $(el).attr('href')
        });
      });
      
      // Extract images
      $('img[src]').each((i, el) => {
        pageData.images.push({
          alt: $(el).attr('alt') || '',
          src: $(el).attr('src'),
          title: $(el).attr('title') || ''
        });
      });
      
      // Save raw HTML
      const rawOutputPath = path.join(config.rawPath, file.relative);
      fs.mkdirSync(path.dirname(rawOutputPath), { recursive: true });
      fs.writeFileSync(rawOutputPath, htmlContent);
      
      // Save structured data
      const structuredOutputPath = path.join(config.structuredPath, file.relative.replace(/\.(html|htm|php)$/, '.json'));
      fs.mkdirSync(path.dirname(structuredOutputPath), { recursive: true });
      fs.writeFileSync(structuredOutputPath, JSON.stringify(pageData, null, 2));
      
      extractedPages.push(pageData);
      processedCount++;
      
    } catch (error) {
      logError(`Failed to process ${file.name}: ${error.message}`);
    }
  });
  
  logSuccess(`Processed ${processedCount}/${htmlFiles.length} files`);
  return extractedPages;
}

// Step 4: Convert to Markdown
function convertToMarkdown(extractedPages) {
  logSection('CONVERTING TO MARKDOWN');
  
  let convertedCount = 0;
  
  extractedPages.forEach((page, index) => {
    try {
      logStep(`${index + 1}/${extractedPages.length}`, `Converting: ${page.filename}`);
      
      // Generate markdown content
      let markdown = `---\n`;
      markdown += `title: "${page.title.replace(/"/g, '\\"')}"\n`;
      markdown += `description: "${page.description.replace(/"/g, '\\"')}"\n`;
      markdown += `keywords: "${page.keywords.replace(/"/g, '\\"')}"\n`;
      markdown += `path: "${page.path}"\n`;
      markdown += `lastModified: "${new Date().toISOString()}"\n`;
      markdown += `---\n\n`;
      
      // Add headings and content
      let currentLevel = 0;
      page.headings.forEach(heading => {
        const level = heading.level;
        if (level > currentLevel) {
          markdown += '\n';
        }
        markdown += `${'#'.repeat(level)} ${heading.text}\n\n`;
        currentLevel = level;
      });
      
      // Add content paragraphs
      page.content.forEach(paragraph => {
        markdown += `${paragraph}\n\n`;
      });
      
      // Add images section if present
      if (page.images.length > 0) {
        markdown += `\n## Images\n\n`;
        page.images.forEach(img => {
          markdown += `![${img.alt}](${img.src})\n`;
          if (img.title) {
            markdown += `*${img.title}*\n\n`;
          }
        });
      }
      
      // Determine output filename
      const slug = page.filename
        .replace(/\.(html|htm|php)$/, '')
        .replace(/[^a-z0-9]+/gi, '-')
        .toLowerCase();
      
      const outputPath = path.join(config.contentPath, `${slug}.md`);
      
      // Save markdown
      fs.writeFileSync(outputPath, markdown);
      convertedCount++;
      
    } catch (error) {
      logError(`Failed to convert ${page.filename}: ${error.message}`);
    }
  });
  
  logSuccess(`Converted ${convertedCount}/${extractedPages.length} pages to Markdown`);
}

// Step 5: Extract from database (if available)
function extractFromDatabase() {
  logSection('EXTRACTING FROM DATABASE');
  
  if (!fs.existsSync(config.databasePath)) {
    logWarning('Database folder not found, skipping database extraction');
    return;
  }
  
  logStep('5.1', 'Scanning database files...');
  const dbFiles = [];
  
  function scanDbDirectory(dir) {
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        scanDbDirectory(fullPath);
      } else if (item.endsWith('.sql') || item.endsWith('.json') || item.endsWith('.csv')) {
        dbFiles.push({
          path: fullPath,
          name: item,
          type: path.extname(item).substring(1)
        });
      }
    });
  }
  
  scanDbDirectory(config.databasePath);
  logSuccess(`Found ${dbFiles.length} database files`);
  
  if (dbFiles.length === 0) {
    logWarning('No database files found');
    return;
  }
  
  // Process database files
  dbFiles.forEach(file => {
    logStep('5.2', `Processing database file: ${file.name}`);
    
    try {
      const content = fs.readFileSync(file.path, 'utf-8');
      const dbOutputPath = path.join(config.rawPath, 'database', file.name);
      fs.mkdirSync(path.dirname(dbOutputPath), { recursive: true });
      fs.writeFileSync(dbOutputPath, content);
      logSuccess(`Saved database file: ${file.name}`);
    } catch (error) {
      logError(`Failed to process ${file.name}: ${error.message}`);
    }
  });
}

// Step 6: Generate extraction report
function generateReport(extractedPages) {
  logSection('GENERATING EXTRACTION REPORT');
  
  const report = {
    extractionDate: new Date().toISOString(),
    source: {
      publicHtmlPath: config.publicHtmlPath,
      databasePath: config.databasePath
    },
    statistics: {
      totalPages: extractedPages.length,
      totalHeadings: extractedPages.reduce((sum, p) => sum + p.headings.length, 0),
      totalImages: extractedPages.reduce((sum, p) => sum + p.images.length, 0),
      totalLinks: extractedPages.reduce((sum, p) => sum + p.links.length, 0)
    },
    pages: extractedPages.map(p => ({
      filename: p.filename,
      title: p.title,
      headingsCount: p.headings.length,
      contentParagraphs: p.content.length,
      imagesCount: p.images.length
    }))
  };
  
  const reportPath = path.join(config.outputPath, 'extraction-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  logSuccess(`Report saved to: ${reportPath}`);
  
  // Print summary
  console.log('\n' + '─'.repeat(60));
  log('EXTRACTION SUMMARY', 'bright');
  console.log('─'.repeat(60));
  log(`Total Pages: ${report.statistics.totalPages}`, 'green');
  log(`Total Headings: ${report.statistics.totalHeadings}`, 'green');
  log(`Total Images: ${report.statistics.totalImages}`, 'green');
  log(`Total Links: ${report.statistics.totalLinks}`, 'green');
  console.log('─'.repeat(60) + '\n');
}

// Main extraction flow
async function main() {
  logSection('🏥 UNISON MENTAL HEALTH - LOCAL CONTENT EXTRACTION');
  log(`Source: ${config.publicHtmlPath}`, 'bright');
  log(`Output: ${config.outputPath}\n`, 'bright');
  
  try {
    // Validate paths
    if (!validatePaths()) {
      process.exit(1);
    }
    
    // Scan HTML files
    const htmlFiles = scanHtmlFiles();
    
    if (htmlFiles.length === 0) {
      logError('No HTML files found in public_html folder');
      process.exit(1);
    }
    
    // Extract content from HTML
    const extractedPages = extractContentFromHtml(htmlFiles);
    
    // Convert to Markdown
    convertToMarkdown(extractedPages);
    
    // Extract from database
    extractFromDatabase();
    
    // Generate report
    generateReport(extractedPages);
    
    logSection('✅ EXTRACTION COMPLETED SUCCESSFULLY');
    log(`\nExtracted content is ready in:`, 'green');
    log(`  - Raw HTML: ${config.rawPath}`, 'cyan');
    log(`  - Structured data: ${config.structuredPath}`, 'cyan');
    log(`  - Markdown pages: ${config.contentPath}`, 'cyan');
    log(`\nNext steps:`, 'bright');
    log(`1. Review extracted content in platform/content/pages/`);
    log(`2. Run: npm run design-system`);
    log(`3. Run: npm run content`);
    log(`4. Run: npm run seo`);
    log(`5. Run: npm run build`);
    log(`6. Run: npm run deploy:staging\n`);
    
  } catch (error) {
    logSection('❌ EXTRACTION FAILED');
    logError(error.message);
    console.error(error);
    process.exit(1);
  }
}

// Run extraction
main();

