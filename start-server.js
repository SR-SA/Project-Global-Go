#!/usr/bin/env node

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import express from 'express';
import { createServer } from 'http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuration
const config = {
  backendPort: process.env.PORT || 4000,
  frontendPort: process.env.FRONTEND_PORT || 8080,
  frontendPath: join(__dirname, '..', 'global-go')
};

console.log('🚀 Starting GLOBAL GO Full Stack Application...\n');

// Start backend server
console.log('📡 Starting Backend Server...');
const backendProcess = spawn('node', ['src/server.js'], {
  cwd: __dirname,
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: config.backendPort,
    NODE_ENV: 'development'
  }
});

backendProcess.on('error', (error) => {
  console.error('❌ Backend server error:', error);
  process.exit(1);
});

// Wait a moment for backend to start
setTimeout(() => {
  // Start frontend server
  console.log('🌐 Starting Frontend Server...');
  const frontendApp = express();
  
  // Serve static files
  frontendApp.use(express.static(config.frontendPath));
  
  // API proxy to backend
  frontendApp.use('/api', (req, res) => {
    const backendUrl = `http://localhost:${config.backendPort}${req.path}`;
    console.log(`🔄 Proxying API request: ${req.method} ${req.path}`);
    
    // Simple proxy implementation
    fetch(backendUrl, {
      method: req.method,
      headers: req.headers,
      body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined
    })
    .then(response => response.json())
    .then(data => res.json(data))
    .catch(error => {
      console.error('API proxy error:', error);
      res.status(500).json({ error: 'API proxy error' });
    });
  });
  
  // Serve all other requests as SPA
  frontendApp.get('*', (req, res) => {
    res.sendFile(join(config.frontendPath, 'index.html'));
  });
  
  const frontendServer = createServer(frontendApp);
  
  frontendServer.listen(config.frontendPort, () => {
    console.log('\n✅ GLOBAL GO Application Started Successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`🌐 Frontend: http://localhost:${config.frontendPort}`);
    console.log(`📡 Backend API: http://localhost:${config.backendPort}`);
    console.log(`🤖 AI Assistant: http://localhost:${config.frontendPort}/ai-assistant-integrated.html`);
    console.log(`🌍 Travel Tracker: http://localhost:${config.frontendPort}/travel-tracker-integrated.html`);
    console.log(`🧪 Test Page: http://localhost:${config.frontendPort}/test-ai-features.html`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n🎯 Available Features:');
    console.log('   • AI-Powered Financial Assistant (Rosie)');
    console.log('   • Travel Tracker with Real-time Conditions');
    console.log('   • Flight & Hotel Booking Integration');
    console.log('   • Travel Insurance Quotes');
    console.log('   • Multi-language Support');
    console.log('   • Voice Input/Output');
    console.log('\n💡 Tips:');
    console.log('   • Open the test page to verify all features');
    console.log('   • Check browser console for any errors');
    console.log('   • Use Ctrl+C to stop the servers');
    console.log('\n🔧 Configuration:');
    console.log(`   • Backend Port: ${config.backendPort}`);
    console.log(`   • Frontend Port: ${config.frontendPort}`);
    console.log(`   • Frontend Path: ${config.frontendPath}`);
    console.log('\n');
  });
  
  frontendServer.on('error', (error) => {
    console.error('❌ Frontend server error:', error);
    process.exit(1);
  });
  
}, 2000);

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down GLOBAL GO servers...');
  backendProcess.kill();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down GLOBAL GO servers...');
  backendProcess.kill();
  process.exit(0);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  backendProcess.kill();
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  backendProcess.kill();
  process.exit(1);
});
