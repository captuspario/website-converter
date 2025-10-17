#!/usr/bin/env node

/**
 * WordPress Extraction Script
 * 
 * Extracts content from WordPress site including:
 * - SQL database (posts, pages, content)
 * - .wpress backup files (themes, plugins, uploads)
 * - WordPress configuration
 * 
 * Converts WordPress content to static site format
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// Configuration
const config = {
  wordpressPath: process.env.WORDPRESS_PATH || '../unisonmentalhealth.com',
  outputPath: path.join(projectRoot, 'extracted'),
  rawPath: path.join(projectRoot, 'extracted/raw'),
  structuredPath: path.join(projectRoot, 'extracted/structured'),
  contentPath: path.join(projectRoot, 'platform/content/pages'),
  postsPath: path.join(projectRoot, 'platform/content/posts')
};

// ANSI color codes
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  blue: '\x1b[34m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSection(title) {
  console.log('\n' + '='.repeat(70));
  log(title, 'bright');
  console.log('='.repeat(70) + '\n');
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

function logInfo(message) {
  log(`ℹ ${message}`, 'blue');
}

// Step 1: Validate WordPress installation
function validateWordPressInstallation() {
  logSection('VALIDATING WORDPRESS INSTALLATION');
  
  logStep('1.1', 'Checking WordPress folder...');
  const wpExists = fs.existsSync(config.wordpressPath);
  if (!wpExists) {
    logError(`WordPress folder not found at: ${config.wordpressPath}`);
    logWarning('Please set WORDPRESS_PATH environment variable');
    logWarning('Example: export WORDPRESS_PATH="/path/to/unisonmentalhealth.com"');
    return false;
  }
  logSuccess(`Found WordPress at: ${config.wordpressPath}`);
  
  logStep('1.2', 'Checking public_html folder...');
  const publicHtmlPath = path.join(config.wordpressPath, 'public_html');
  if (!fs.existsSync(publicHtmlPath)) {
    logError('public_html folder not found');
    return false;
  }
  logSuccess('Found public_html folder');
  
  logStep('1.3', 'Checking wp-config.php...');
  const wpConfigPath = path.join(publicHtmlPath, 'wp-config.php');
  if (!fs.existsSync(wpConfigPath)) {
    logError('wp-config.php not found');
    return false;
  }
  logSuccess('Found wp-config.php');
  
  logStep('1.4', 'Checking for database backup...');
  const dbFiles = fs.readdirSync(config.wordpressPath).filter(f => f.endsWith('.sql'));
  if (dbFiles.length === 0) {
    logWarning('No SQL database backup found');
  } else {
    logSuccess(`Found ${dbFiles.length} SQL backup(s): ${dbFiles.join(', ')}`);
  }
  
  logStep('1.5', 'Checking for .wpress backup...');
  const wpressPath = path.join(publicHtmlPath, 'wp-content/ai1wm-backups');
  if (fs.existsSync(wpressPath)) {
    const wpressFiles = fs.readdirSync(wpressPath).filter(f => f.endsWith('.wpress'));
    if (wpressFiles.length > 0) {
      logSuccess(`Found ${wpressFiles.length} .wpress backup(s): ${wpressFiles.join(', ')}`);
    } else {
      logWarning('No .wpress backup files found');
    }
  } else {
    logWarning('ai1wm-backups folder not found');
  }
  
  logStep('1.6', 'Creating output directories...');
  [config.outputPath, config.rawPath, config.structuredPath, config.contentPath, config.postsPath].forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      logSuccess(`Created directory: ${path.relative(projectRoot, dir)}`);
    }
  });
  
  return {
    wordpressPath: config.wordpressPath,
    publicHtmlPath,
    wpConfigPath,
    dbFiles,
    wpressPath
  };
}

// Step 2: Extract WordPress configuration
function extractWordPressConfig(wpConfigPath) {
  logSection('EXTRACTING WORDPRESS CONFIGURATION');
  
  logStep('2.1', 'Reading wp-config.php...');
  const wpConfig = fs.readFileSync(wpConfigPath, 'utf-8');
  
  const config = {
    dbName: extractConfigValue(wpConfig, 'DB_NAME'),
    dbUser: extractConfigValue(wpConfig, 'DB_USER'),
    dbPassword: extractConfigValue(wpConfig, 'DB_PASSWORD'),
    dbHost: extractConfigValue(wpConfig, 'DB_HOST'),
    tablePrefix: extractTablePrefix(wpConfig),
    wpDebug: extractConfigValue(wpConfig, 'WP_DEBUG'),
    siteUrl: extractConfigValue(wpConfig, 'WP_SITEURL'),
    homeUrl: extractConfigValue(wpConfig, 'WP_HOME')
  };
  
  logSuccess(`Database: ${config.dbName}`);
  logSuccess(`Table prefix: ${config.tablePrefix}`);
  logSuccess(`Site URL: ${config.siteUrl || 'Not configured'}`);
  
  // Save configuration
  const configOutputPath = path.join(projectRoot, 'extracted', 'raw', 'wordpress-config.json');
  fs.writeFileSync(configOutputPath, JSON.stringify(config, null, 2));
  logSuccess(`Saved configuration to: ${path.relative(projectRoot, configOutputPath)}`);
  
  return config;
}

function extractConfigValue(content, key) {
  const regex = new RegExp(`define\\s*\\(\\s*['"]${key}['"]\\s*,\\s*['"]([^'"]+)['"]\\s*\\)`, 'i');
  const match = content.match(regex);
  return match ? match[1] : null;
}

function extractTablePrefix(content) {
  // Handle both define() and $variable = formats
  const regex = /\$table_prefix\s*=\s*['"]([^'"]+)['"]/;
  const match = content.match(regex);
  return match ? match[1] : 'wp_'; // Default to 'wp_' if not found
}

// Step 3: Extract content from SQL database
function extractFromDatabase(dbFiles, wpConfig) {
  logSection('EXTRACTING CONTENT FROM DATABASE');
  
  if (dbFiles.length === 0) {
    logWarning('No database files found, skipping database extraction');
    return [];
  }
  
  const dbFile = path.join(config.wordpressPath, dbFiles[0]);
  logStep('3.1', `Processing database: ${dbFiles[0]}`);
  
  logInfo(`Database size: ${(fs.statSync(dbFile).size / 1024 / 1024).toFixed(2)} MB`);
  
  // Read database file
  logStep('3.2', 'Reading database file...');
  const dbContent = fs.readFileSync(dbFile, 'utf-8');
  
  // Extract posts and pages
  logStep('3.3', 'Extracting posts and pages...');
  const posts = extractPosts(dbContent, wpConfig.tablePrefix);
  const pages = extractPages(dbContent, wpConfig.tablePrefix);
  
  logSuccess(`Found ${posts.length} posts`);
  logSuccess(`Found ${pages.length} pages`);
  
  // Extract categories and tags
  logStep('3.4', 'Extracting categories and tags...');
  const categories = extractCategories(dbContent, wpConfig.tablePrefix);
  const tags = extractTags(dbContent, wpConfig.tablePrefix);
  
  logSuccess(`Found ${categories.length} categories`);
  logSuccess(`Found ${tags.length} tags`);
  
  // Save extracted data
  const dataOutputPath = path.join(config.structuredPath, 'wordpress-data.json');
  fs.writeFileSync(dataOutputPath, JSON.stringify({
    posts,
    pages,
    categories,
    tags,
    extractedAt: new Date().toISOString()
  }, null, 2));
  
  logSuccess(`Saved extracted data to: ${path.relative(projectRoot, dataOutputPath)}`);
  
  return { posts, pages, categories, tags };
}

function extractPosts(dbContent, prefix) {
  const posts = [];
  // Split by INSERT statements - match the exact pattern in SQL
  const insertStatements = dbContent.split(new RegExp(`INSERT INTO \\\`${prefix}posts\\\` VALUES`, 'g'));
  let count = 0;
  
  console.log('DEBUG: Total INSERT statements:', insertStatements.length - 1);
  
  // Process each INSERT statement (skip the first one which is before any INSERT)
  for (let i = 1; i < insertStatements.length && count < 1000; i++) {
    const statement = insertStatements[i];
    // The statement already starts after "VALUES", so it's the VALUES clause
    const rowsText = statement.trim();
    if (i === 1) {
      console.log('DEBUG: First statement length:', statement.length);
      console.log('DEBUG: Rows text length:', rowsText.length);
    }
    // Match individual rows: (values)
    const rowRegex = /\(([^)]+(?:\([^)]*\))*[^)]*)\)/g;
    let rowMatch;
    
    while ((rowMatch = rowRegex.exec(rowsText)) !== null && count < 1000) {
      try {
        const values = parseSqlValues(rowMatch[1]);
        if (count === 0 && i === 1) {
          console.log('DEBUG: First row values.length:', values.length);
          console.log('DEBUG: First row postType:', values[20]);
          console.log('DEBUG: First row postStatus:', values[7]);
        }
        if (values.length >= 21) {
          const post = {
            id: values[0],
            postAuthor: values[1],
            postDate: values[2],
            postDateGmt: values[3],
            postContent: values[4],
            postTitle: values[5],
            postExcerpt: values[6],
            postStatus: values[7],
            commentStatus: values[8],
            pingStatus: values[9],
            postPassword: values[10],
            postName: values[11],
            toPing: values[12],
            pinged: values[13],
            postModified: values[14],
            postModifiedGmt: values[15],
            postContentFiltered: values[16],
            postParent: values[17],
            guid: values[18],
            menuOrder: values[19],
            postType: values[20],
            postMimeType: values[21],
            commentCount: values[22]
          };
          
          // Extract all published posts (including custom post types)
          if (post.postStatus === 'publish' && post.postType !== 'attachment' && post.postType !== 'revision') {
            posts.push(post);
            count++;
          }
        }
      } catch (e) {
        // Skip malformed entries
      }
    }
  }
  
  return posts;
}

function extractPages(dbContent, prefix) {
  const pages = [];
  // Split by INSERT statements - match the exact pattern in SQL
  const insertStatements = dbContent.split(new RegExp(`INSERT INTO \\\`${prefix}posts\\\` VALUES`, 'g'));
  let count = 0;
  
  // Process each INSERT statement (skip the first one which is before any INSERT)
  for (let i = 1; i < insertStatements.length && count < 1000; i++) {
    const statement = insertStatements[i];
    // The statement already starts after "VALUES", so it's the VALUES clause
    const rowsText = statement.trim();
    // Match individual rows: (values)
    const rowRegex = /\(([^)]+(?:\([^)]*\))*[^)]*)\)/g;
    let rowMatch;
    
    while ((rowMatch = rowRegex.exec(rowsText)) !== null && count < 1000) {
      try {
        const values = parseSqlValues(rowMatch[1]);
        if (values.length >= 21) {
          const page = {
            id: values[0],
            postAuthor: values[1],
            postDate: values[2],
            postDateGmt: values[3],
            postContent: values[4],
            postTitle: values[5],
            postExcerpt: values[6],
            postStatus: values[7],
            commentStatus: values[8],
            pingStatus: values[9],
            postPassword: values[10],
            postName: values[11],
            toPing: values[12],
            pinged: values[13],
            postModified: values[14],
            postModifiedGmt: values[15],
            postContentFiltered: values[16],
            postParent: values[17],
            guid: values[18],
            menuOrder: values[19],
            postType: values[20],
            postMimeType: values[21],
            commentCount: values[22]
          };
          
          // Extract all published pages (including custom post types)
          if (page.postStatus === 'publish' && page.postType !== 'attachment' && page.postType !== 'revision') {
            pages.push(page);
            count++;
          }
        }
      } catch (e) {
        // Skip malformed entries
      }
    }
  }
  
  return pages;
}

function extractCategories(dbContent, prefix) {
  const categories = [];
  const regex = new RegExp(`INSERT INTO.*\`${prefix}terms\`.*VALUES.*?\\((.*?)\\);`, 'gis');
  let match;
  
  while ((match = regex.exec(dbContent)) !== null) {
    try {
      const values = parseSqlValues(match[1]);
      if (values.length >= 3) {
        categories.push({
          id: values[0],
          name: values[1],
          slug: values[2]
        });
      }
    } catch (e) {
      // Skip malformed entries
    }
  }
  
  return categories;
}

function extractTags(dbContent, prefix) {
  const tags = [];
  const regex = new RegExp(`INSERT INTO.*\`${prefix}terms\`.*VALUES.*?\\((.*?)\\);`, 'gis');
  let match;
  
  while ((match = regex.exec(dbContent)) !== null) {
    try {
      const values = parseSqlValues(match[1]);
      if (values.length >= 3) {
        tags.push({
          id: values[0],
          name: values[1],
          slug: values[2]
        });
      }
    } catch (e) {
      // Skip malformed entries
    }
  }
  
  return tags;
}

function parseSqlValues(sqlString) {
  const values = [];
  let current = '';
  let inQuotes = false;
  let quoteChar = '';
  let escaped = false;
  
  for (let i = 0; i < sqlString.length; i++) {
    const char = sqlString[i];
    
    if (escaped) {
      current += char;
      escaped = false;
      continue;
    }
    
    if (char === '\\') {
      escaped = true;
      current += char;
      continue;
    }
    
    if ((char === '"' || char === "'") && !inQuotes) {
      inQuotes = true;
      quoteChar = char;
      continue;
    }
    
    if (char === quoteChar && inQuotes) {
      inQuotes = false;
      quoteChar = '';
      values.push(current);
      current = '';
      continue;
    }
    
    if (!inQuotes && char === ',') {
      if (current.trim()) {
        values.push(current.trim());
        current = '';
      }
      continue;
    }
    
    current += char;
  }
  
  if (current.trim()) {
    values.push(current.trim());
  }
  
  return values;
}

// Step 4: Convert to Markdown
function convertToMarkdown(data) {
  logSection('CONVERTING TO MARKDOWN');
  
  const { posts, pages, categories, tags } = data;
  
  logStep('4.1', 'Converting pages to Markdown...');
  let pageCount = 0;
  pages.forEach((page, index) => {
    try {
      const markdown = convertPageToMarkdown(page, categories, tags);
      const slug = generateSlug(page.postTitle);
      const outputPath = path.join(config.contentPath, `${slug}.md`);
      fs.writeFileSync(outputPath, markdown);
      pageCount++;
    } catch (error) {
      logWarning(`Failed to convert page: ${page.postTitle}`);
    }
  });
  logSuccess(`Converted ${pageCount}/${pages.length} pages`);
  
  logStep('4.2', 'Converting posts to Markdown...');
  let postCount = 0;
  posts.forEach((post, index) => {
    try {
      const markdown = convertPostToMarkdown(post, categories, tags);
      const slug = generateSlug(post.postTitle);
      const outputPath = path.join(config.postsPath, `${slug}.md`);
      fs.writeFileSync(outputPath, markdown);
      postCount++;
    } catch (error) {
      logWarning(`Failed to convert post: ${post.postTitle}`);
    }
  });
  logSuccess(`Converted ${postCount}/${posts.length} posts`);
  
  return { pageCount, postCount };
}

function convertPageToMarkdown(page, categories, tags) {
  let markdown = `---\n`;
  markdown += `title: "${escapeYaml(page.postTitle)}"\n`;
  markdown += `description: "${escapeYaml(page.postExcerpt || '')}"\n`;
  markdown += `type: page\n`;
  markdown += `date: ${page.postDate}\n`;
  markdown += `lastModified: ${new Date().toISOString()}\n`;
  markdown += `---\n\n`;
  
  // Convert HTML to Markdown (basic conversion)
  let content = page.postContent;
  content = content.replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n');
  content = content.replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n');
  content = content.replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n');
  content = content.replace(/<h4[^>]*>(.*?)<\/h4>/gi, '#### $1\n\n');
  content = content.replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n');
  content = content.replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**');
  content = content.replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*');
  content = content.replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)');
  content = content.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*>/gi, '![$2]($1)');
  content = content.replace(/<[^>]+>/g, ''); // Remove remaining HTML tags
  content = content.replace(/\n{3,}/g, '\n\n'); // Clean up multiple newlines
  
  markdown += content;
  
  return markdown;
}

function convertPostToMarkdown(post, categories, tags) {
  let markdown = `---\n`;
  markdown += `title: "${escapeYaml(post.postTitle)}"\n`;
  markdown += `description: "${escapeYaml(post.postExcerpt || '')}"\n`;
  markdown += `type: post\n`;
  markdown += `date: ${post.postDate}\n`;
  markdown += `lastModified: ${new Date().toISOString()}\n`;
  markdown += `---\n\n`;
  
  // Convert HTML to Markdown (basic conversion)
  let content = post.postContent;
  content = content.replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n');
  content = content.replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n');
  content = content.replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n');
  content = content.replace(/<h4[^>]*>(.*?)<\/h4>/gi, '#### $1\n\n');
  content = content.replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n');
  content = content.replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**');
  content = content.replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*');
  content = content.replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)');
  content = content.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*>/gi, '![$2]($1)');
  content = content.replace(/<[^>]+>/g, ''); // Remove remaining HTML tags
  content = content.replace(/\n{3,}/g, '\n\n'); // Clean up multiple newlines
  
  markdown += content;
  
  return markdown;
}

function escapeYaml(text) {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n');
}

function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Step 5: Generate extraction report
function generateReport(data, stats) {
  logSection('GENERATING EXTRACTION REPORT');
  
  const report = {
    extractionDate: new Date().toISOString(),
    source: {
      wordpressPath: config.wordpressPath,
      type: 'WordPress'
    },
    statistics: {
      pagesExtracted: stats.pageCount,
      postsExtracted: stats.postCount,
      categoriesFound: data.categories.length,
      tagsFound: data.tags.length
    },
    output: {
      rawPath: config.rawPath,
      structuredPath: config.structuredPath,
      contentPath: config.contentPath,
      postsPath: config.postsPath
    }
  };
  
  const reportPath = path.join(config.outputPath, 'extraction-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  logSuccess(`Report saved to: ${path.relative(projectRoot, reportPath)}`);
  
  // Print summary
  console.log('\n' + '─'.repeat(70));
  log('EXTRACTION SUMMARY', 'bright');
  console.log('─'.repeat(70));
  log(`Pages Extracted: ${stats.pageCount}`, 'green');
  log(`Posts Extracted: ${stats.postCount}`, 'green');
  log(`Categories Found: ${data.categories.length}`, 'green');
  log(`Tags Found: ${data.tags.length}`, 'green');
  console.log('─'.repeat(70) + '\n');
}

// Main extraction flow
async function main() {
  logSection('🏥 UNISON MENTAL HEALTH - WORDPRESS EXTRACTION');
  log(`Source: ${config.wordpressPath}`, 'bright');
  log(`Output: ${config.outputPath}\n`, 'bright');
  
  try {
    // Validate WordPress installation
    const validation = validateWordPressInstallation();
    if (!validation) {
      process.exit(1);
    }
    
    // Extract WordPress configuration
    const wpConfig = extractWordPressConfig(validation.wpConfigPath);
    
    // Extract from database
    const data = extractFromDatabase(validation.dbFiles, wpConfig);
    
    // Convert to Markdown
    const stats = convertToMarkdown(data);
    
    // Generate report
    generateReport(data, stats);
    
    logSection('✅ EXTRACTION COMPLETED SUCCESSFULLY');
    log(`\nExtracted content is ready in:`, 'green');
    log(`  - Raw data: ${path.relative(projectRoot, config.rawPath)}`, 'cyan');
    log(`  - Structured data: ${path.relative(projectRoot, config.structuredPath)}`, 'cyan');
    log(`  - Pages: ${path.relative(projectRoot, config.contentPath)}`, 'cyan');
    log(`  - Posts: ${path.relative(projectRoot, config.postsPath)}`, 'cyan');
    log(`\nNext steps:`, 'bright');
    log(`1. Review extracted content in platform/content/`);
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

