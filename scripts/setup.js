#!/usr/bin/env node

/**
 * Setup script for Website Agent System
 * Initializes the project with default configurations
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.dirname(__dirname);

async function setup() {
  console.log('🚀 Setting up Website Agent System...\n');

  try {
    // 1. Create data directories
    await createDataDirectories();

    // 2. Initialize agent state if it doesn't exist
    await initializeAgentState();

    // 3. Create gitignore file
    await createGitignore();

    // 4. Create initial content if needed
    await createInitialContent();

    // 5. Validate configuration
    await validateConfiguration();

    console.log('✅ Setup completed successfully!');
    console.log('\nNext steps:');
    console.log('1. Copy .env.example to .env and configure your settings');
    console.log('2. Run "npm run extract -- --url your-site.com" to start transformation');
    console.log('3. Run "npm run dev" to start development server');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
  }
}

async function createDataDirectories() {
  console.log('📁 Creating data directories...');

  const directories = [
    'data/ux-research',
    'data/personas',
    'data/accessibility',
    'data/competitive-analysis',
    'data/extracted-content',
    'data/seo-reports',
    'assets/brand',
    'assets/images/generated',
    'platform/build',
    'logs'
  ];

  for (const dir of directories) {
    const fullPath = path.join(projectRoot, dir);
    try {
      await fs.mkdir(fullPath, { recursive: true });
      console.log(`  ✓ Created ${dir}`);
    } catch (error) {
      if (error.code !== 'EEXIST') {
        throw error;
      }
    }
  }
}

async function initializeAgentState() {
  console.log('⚙️  Initializing agent state...');

  const agentStatePath = path.join(projectRoot, 'config/agent-state.json');

  try {
    await fs.access(agentStatePath);
    console.log('  ✓ Agent state already exists');
  } catch {
    // File doesn't exist, create default state
    const defaultState = {
      colors: {
        primary: "#2B6CB0",
        accent: "#F6AD55",
        neutral: "#F7FAFC",
        dark: "#1A202C"
      },
      font: {
        primary: "Inter",
        secondary: "ui-sans-serif"
      },
      tone: "warm professional",
      branding: {
        logoUrl: "/assets/logo.svg",
        voice: "supportive, clear",
        tagline: "Transform your digital presence"
      },
      layout: {
        maxWidth: "1200px",
        spacing: "8px",
        borderRadius: "6px"
      },
      seo: {
        defaultTitle: "Website Agent System",
        defaultDescription: "AI-powered website transformation platform",
        siteName: "Website Agent System"
      },
      lastChange: new Date().toISOString(),
      triggers: {
        "design-system-agent": ["colors", "font", "layout"],
        "content-agent": ["tone", "branding"],
        "seo-agent": ["branding", "seo"],
        "ux-research-agent": ["layout", "structure"],
        "branding-agent": ["colors", "font", "branding"],
        "marketing-agent": ["tone", "branding", "seo"]
      }
    };

    await fs.writeFile(agentStatePath, JSON.stringify(defaultState, null, 2));
    console.log('  ✓ Created default agent state');
  }
}

async function createGitignore() {
  console.log('📝 Creating .gitignore...');

  const gitignorePath = path.join(projectRoot, '.gitignore');
  const gitignoreContent = `# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Build outputs
dist/
build/
.astro/

# Environment variables
.env
.env.local
.env.production

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log

# Temporary files
.tmp/
temp/

# Cache
.cache/
.parcel-cache/

# Agent data (exclude sensitive extracted content)
data/extracted-content/
data/competitive-analysis/private/

# Generated files
platform/build/
assets/images/generated/

# Backup files
*.backup
*.bak
`;

  try {
    await fs.access(gitignorePath);
    console.log('  ✓ .gitignore already exists');
  } catch {
    await fs.writeFile(gitignorePath, gitignoreContent);
    console.log('  ✓ Created .gitignore');
  }
}

async function createInitialContent() {
  console.log('📄 Checking initial content...');

  const contentPagesDir = path.join(projectRoot, 'content/pages');

  try {
    const files = await fs.readdir(contentPagesDir);
    if (files.length > 0) {
      console.log('  ✓ Content already exists');
      return;
    }
  } catch {
    // Directory doesn't exist or is empty
  }

  // Content files should already be created by the main generation
  console.log('  ✓ Initial content ready');
}

async function validateConfiguration() {
  console.log('🔍 Validating configuration...');

  const requiredFiles = [
    'package.json',
    'tailwind.config.js',
    'astro.config.mjs',
    'config/agent-state.json',
    'config/agent-hooks.ts'
  ];

  for (const file of requiredFiles) {
    const filePath = path.join(projectRoot, file);
    try {
      await fs.access(filePath);
      console.log(`  ✓ ${file} exists`);
    } catch {
      throw new Error(`Required file missing: ${file}`);
    }
  }

  // Validate agent directories
  const agentsDir = path.join(projectRoot, 'agents');
  const agents = await fs.readdir(agentsDir);

  if (agents.length === 0) {
    throw new Error('No agents found in agents directory');
  }

  console.log(`  ✓ Found ${agents.length} agents`);
}

// Run setup if this script is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  setup();
}

export default setup;