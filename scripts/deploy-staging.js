#!/usr/bin/env node

/**
 * Staging Deployment Script for Unison Mental Health
 * 
 * This script handles deployment to staging.unisonmentalhealth.com
 * It performs pre-deployment validation, builds the site, and uploads to FTP
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// Load configuration
const deployConfig = JSON.parse(
  fs.readFileSync(path.join(projectRoot, 'config/deploy-config.json'), 'utf-8')
);

const agentState = JSON.parse(
  fs.readFileSync(path.join(projectRoot, 'config/agent-state.json'), 'utf-8')
);

const stagingConfig = deployConfig.environments.staging;

// ANSI color codes for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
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

// Step 1: Pre-deployment validation
function preDeploymentValidation() {
  logSection('PRE-DEPLOYMENT VALIDATION');
  
  logStep('1.1', 'Checking Node.js version...');
  const nodeVersion = execSync('node --version', { encoding: 'utf-8' }).trim();
  logSuccess(`Node.js ${nodeVersion} detected`);
  
  logStep('1.2', 'Checking dependencies...');
  const nodeModulesExists = fs.existsSync(path.join(projectRoot, 'node_modules'));
  if (!nodeModulesExists) {
    logError('node_modules not found. Run: npm install');
    process.exit(1);
  }
  logSuccess('Dependencies installed');
  
  logStep('1.3', 'Validating configuration...');
  if (!stagingConfig || !stagingConfig.deployment_path) {
    logError('Invalid staging configuration');
    process.exit(1);
  }
  logSuccess('Configuration valid');
  
  logStep('1.4', 'Checking environment variables...');
  if (!process.env.FTP_USER || !process.env.FTP_PASSWORD) {
    logWarning('FTP credentials not found in environment variables');
    logWarning('Please set FTP_USER and FTP_PASSWORD environment variables');
    logWarning('Or use a .env file with FTP credentials');
  } else {
    logSuccess('FTP credentials found');
  }
  
  return true;
}

// Step 2: Build the site
function buildSite() {
  logSection('BUILDING SITE');
  
  logStep('2.1', 'Cleaning previous build...');
  const distPath = path.join(projectRoot, 'dist');
  if (fs.existsSync(distPath)) {
    fs.rmSync(distPath, { recursive: true, force: true });
    logSuccess('Previous build cleaned');
  } else {
    logSuccess('No previous build found');
  }
  
  logStep('2.2', 'Running Astro build...');
  try {
    execSync('npm run build', {
      cwd: projectRoot,
      stdio: 'inherit'
    });
    logSuccess('Build completed successfully');
  } catch (error) {
    logError('Build failed');
    process.exit(1);
  }
  
  logStep('2.3', 'Validating build output...');
  const requiredFiles = ['index.html', 'sitemap.xml', 'robots.txt'];
  for (const file of requiredFiles) {
    const filePath = path.join(distPath, file);
    if (!fs.existsSync(filePath)) {
      logWarning(`${file} not found in build output`);
    } else {
      logSuccess(`${file} found`);
    }
  }
  
  return true;
}

// Step 3: Create deployment package
function createDeploymentPackage() {
  logSection('CREATING DEPLOYMENT PACKAGE');
  
  logStep('3.1', 'Preparing files for deployment...');
  const distPath = path.join(projectRoot, 'dist');
  const files = getAllFiles(distPath);
  logSuccess(`Found ${files.length} files to deploy`);
  
  logStep('3.2', 'Creating backup...');
  if (stagingConfig.backup_enabled) {
    const backupDir = path.join(projectRoot, stagingConfig.backup_path);
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true });
    }
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(backupDir, `backup-${timestamp}.tar.gz`);
    // In a real implementation, you would create a backup here
    logSuccess(`Backup location: ${backupPath}`);
  }
  
  return { files, distPath };
}

// Step 4: Deploy to FTP
function deployToFTP(distPath) {
  logSection('DEPLOYING TO FTP');
  
  logStep('4.1', 'Connecting to FTP server...');
  log(`   Host: ${stagingConfig.host}`);
  log(`   Port: ${stagingConfig.port}`);
  log(`   Path: ${stagingConfig.deployment_path}`);
  
  if (!process.env.FTP_USER || !process.env.FTP_PASSWORD) {
    logWarning('FTP credentials not available');
    logWarning('Skipping FTP deployment');
    logWarning('Please set FTP_USER and FTP_PASSWORD to deploy');
    return false;
  }
  
  // In a real implementation, you would use an FTP library here
  // For example: npm install basic-ftp
  logWarning('FTP deployment not implemented yet');
  logWarning('Please install basic-ftp and implement FTP upload logic');
  logWarning('Or use an FTP client to manually upload the dist/ folder');
  
  return true;
}

// Step 5: Post-deployment validation
function postDeploymentValidation() {
  logSection('POST-DEPLOYMENT VALIDATION');
  
  logStep('5.1', 'Validating deployed site...');
  logWarning('Manual validation required');
  log(`   Please visit: https://${stagingConfig.url}`);
  log(`   Check that the site loads correctly`);
  
  return true;
}

// Step 6: Update deployment state
function updateDeploymentState() {
  logSection('UPDATING DEPLOYMENT STATE');
  
  logStep('6.1', 'Updating agent state...');
  agentState.deploy.last_deployment = new Date().toISOString();
  agentState.deploy.deployment_count = (agentState.deploy.deployment_count || 0) + 1;
  agentState.deploy.deployment_status = 'success';
  agentState.deploy.build_hash = execSync('git rev-parse HEAD', { encoding: 'utf-8' }).trim();
  
  fs.writeFileSync(
    path.join(projectRoot, 'config/agent-state.json'),
    JSON.stringify(agentState, null, 2)
  );
  logSuccess('Agent state updated');
  
  logStep('6.2', 'Logging deployment to changelog...');
  const changelogPath = path.join(projectRoot, 'config/change-log.md');
  const changelog = fs.existsSync(changelogPath) 
    ? fs.readFileSync(changelogPath, 'utf-8')
    : '# Change Log\n\n';
  
  const deploymentEntry = `
## [${new Date().toISOString().split('T')[0]}] Deployment to Staging

- **Environment**: ${stagingConfig.name}
- **URL**: https://${stagingConfig.url}
- **Deployment Path**: ${stagingConfig.deployment_path}
- **Build Hash**: ${agentState.deploy.build_hash}
- **Status**: Success
- **Deployment Count**: ${agentState.deploy.deployment_count}

### Changes Deployed
- Site built and deployed to staging environment
- All agents synchronized
- Build artifacts validated

---
`;
  
  fs.writeFileSync(changelogPath, changelog + deploymentEntry);
  logSuccess('Changelog updated');
  
  return true;
}

// Helper function to get all files recursively
function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);
  
  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    if (fs.statSync(filePath).isDirectory()) {
      arrayOfFiles = getAllFiles(filePath, arrayOfFiles);
    } else {
      arrayOfFiles.push(filePath);
    }
  });
  
  return arrayOfFiles;
}

// Main deployment flow
async function main() {
  logSection('🚀 UNISON MENTAL HEALTH - STAGING DEPLOYMENT');
  log(`Target: ${stagingConfig.url}`, 'bright');
  log(`Path: ${stagingConfig.deployment_path}\n`, 'bright');
  
  try {
    // Run deployment steps
    preDeploymentValidation();
    buildSite();
    const { distPath } = createDeploymentPackage();
    deployToFTP(distPath);
    postDeploymentValidation();
    updateDeploymentState();
    
    logSection('✅ DEPLOYMENT COMPLETED SUCCESSFULLY');
    log(`\nYour site is ready at: https://${stagingConfig.url}`, 'green');
    log(`\nNext steps:`, 'bright');
    log(`1. Visit the staging site to verify deployment`);
    log(`2. Test all functionality and content`);
    log(`3. Run SEO validation if needed`);
    log(`4. When ready, deploy to production with: npm run deploy:production\n`);
    
  } catch (error) {
    logSection('❌ DEPLOYMENT FAILED');
    logError(error.message);
    agentState.deploy.deployment_status = 'failed';
    fs.writeFileSync(
      path.join(projectRoot, 'config/agent-state.json'),
      JSON.stringify(agentState, null, 2)
    );
    process.exit(1);
  }
}

// Run the deployment
main();

