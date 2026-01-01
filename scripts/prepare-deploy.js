#!/usr/bin/env node

/**
 * Deployment Preparation Script for cPanel
 * This script prepares the Next.js standalone build for cPanel deployment
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT_DIR = path.join(__dirname, '..');
const STANDALONE_DIR = path.join(ROOT_DIR, '.next', 'standalone');
const STATIC_DIR = path.join(ROOT_DIR, '.next', 'static');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DEPLOY_DIR = path.join(ROOT_DIR, 'deploy');

console.log('🚀 Preparing deployment package for cPanel...\n');

// Check if standalone build exists
if (!fs.existsSync(STANDALONE_DIR)) {
  console.error('❌ Standalone build not found. Run "npm run build" first.');
  process.exit(1);
}

// Create deploy directory
if (fs.existsSync(DEPLOY_DIR)) {
  fs.rmSync(DEPLOY_DIR, { recursive: true });
}
fs.mkdirSync(DEPLOY_DIR, { recursive: true });

console.log('📁 Copying standalone build...');
copyRecursive(STANDALONE_DIR, DEPLOY_DIR);

// Copy static files
const deployStaticDir = path.join(DEPLOY_DIR, '.next', 'static');
if (!fs.existsSync(deployStaticDir)) {
  fs.mkdirSync(deployStaticDir, { recursive: true });
}
console.log('📁 Copying static assets...');
copyRecursive(STATIC_DIR, deployStaticDir);

// Copy public files
const deployPublicDir = path.join(DEPLOY_DIR, 'public');
if (!fs.existsSync(deployPublicDir)) {
  fs.mkdirSync(deployPublicDir, { recursive: true });
}
console.log('📁 Copying public files...');
copyRecursive(PUBLIC_DIR, deployPublicDir);

// Create .htaccess for Apache
const htaccessContent = `# Redirect all requests to Node.js app
RewriteEngine On
RewriteRule ^(.*)$ http://localhost:3000/$1 [P,L]
`;

fs.writeFileSync(path.join(DEPLOY_DIR, '.htaccess'), htaccessContent);

// Create ecosystem.config.js for PM2 (if using PM2)
const pm2Config = `module.exports = {
  apps: [{
    name: 'tch-site',
    script: 'server.js',
    cwd: __dirname,
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      HOSTNAME: '0.0.0.0'
    }
  }]
};
`;

fs.writeFileSync(path.join(DEPLOY_DIR, 'ecosystem.config.js'), pm2Config);

// Create startup script
const startScript = `#!/bin/bash
export NODE_ENV=production
export PORT=3000
export HOSTNAME=0.0.0.0
node server.js
`;

fs.writeFileSync(path.join(DEPLOY_DIR, 'start.sh'), startScript);

console.log('\n✅ Deployment package created in /deploy directory!\n');
console.log('📋 Next steps:');
console.log('   1. Upload the contents of /deploy to your cPanel');
console.log('   2. In cPanel Node.js App, set:');
console.log('      - Application root: your upload directory');
console.log('      - Application startup file: server.js');
console.log('      - Node.js version: 18 or higher');
console.log('   3. Set environment variables in cPanel');
console.log('   4. Run "npm install --production" in the app directory');
console.log('   5. Start the application\n');

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach(item => {
      copyRecursive(path.join(src, item), path.join(dest, item));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

