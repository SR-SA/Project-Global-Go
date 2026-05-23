# GLOBAL GO - Complete Setup Guide

## 🚀 Quick Start (Run Without Debugging)

### Option 1: Using VS Code "Run Without Debugging"
1. Open the `global-go-backend` folder in VS Code
2. Press `F5` or go to `Run > Start Without Debugging`
3. Select `Node.js` as the environment
4. The application will start automatically!

### Option 2: Using Terminal
1. Open terminal in the `global-go-backend` folder
2. Run: `npm start`
3. The application will start on `http://localhost:8080`

## 📁 Project Structure
```
GG/
├── global-go/                    # Frontend (React-like SPA)
│   ├── index.html               # Main landing page
│   ├── ai-assistant-integrated.html  # AI Assistant (Backend Integrated)
│   ├── travel-tracker-integrated.html # Travel Tracker (Backend Integrated)
│   ├── test-ai-features.html    # AI Features Test Page
│   ├── dashboard.html           # User Dashboard
│   ├── css/styles.css           # Main stylesheet
│   └── js/
│       ├── config.js            # Configuration
│       ├── app.js               # Main app logic
│       └── auth-guard.js        # Authentication
├── global-go-backend/           # Backend (Node.js/Express)
│   ├── src/
│   │   ├── server.js            # Main server
│   │   ├── routes/
│   │   │   ├── ai.js            # AI API routes
│   │   │   ├── auth.js          # Authentication routes
│   │   │   ├── users.js         # User management
│   │   │   └── transactions.js  # Transaction handling
│   │   └── db.js                # Database setup
│   ├── start-server.js          # Full-stack startup script
│   └── package.json             # Dependencies
└── SETUP_GUIDE.md              # This file
```

## 🔧 Prerequisites

### Required Software
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **VS Code** (recommended) - [Download here](https://code.visualstudio.com/)
- **Modern Browser** (Chrome, Firefox, Safari, Edge)

### Check Installation
```bash
node --version    # Should show v16+
npm --version     # Should show 8+
```

## 📦 Installation Steps

### 1. Install Backend Dependencies
```bash
cd global-go-backend
npm install
```

### 2. Install Frontend Dependencies (if any)
```bash
cd ../global-go
# No additional dependencies needed for frontend
```

### 3. Environment Setup
Create a `.env` file in `global-go-backend/` (optional):
```env
PORT=4000
JWT_SECRET=your-jwt-secret-here
ENCRYPTION_KEY=your-encryption-key-here
OPENAI_API_KEY=your-openai-key-here
GEMINI_API_KEY=your-gemini-key-here
```

## 🎯 Running the Application

### Method 1: VS Code "Run Without Debugging"
1. Open `global-go-backend` folder in VS Code
2. Press `F5` or go to `Run > Start Without Debugging`
3. Select `Node.js` environment
4. Application starts automatically!

### Method 2: Terminal Command
```bash
cd global-go-backend
npm start
```

### Method 3: Individual Services
```bash
# Backend only
cd global-go-backend
npm run dev

# Frontend only (in another terminal)
cd global-go
# Open index.html in browser or use a simple HTTP server
```

## 🌐 Access Points

Once running, you can access:

- **Main Application**: http://localhost:8080
- **AI Assistant**: http://localhost:8080/ai-assistant-integrated.html
- **Travel Tracker**: http://localhost:8080/travel-tracker-integrated.html
- **Test Page**: http://localhost:8080/test-ai-features.html
- **Backend API**: http://localhost:4000

## 🤖 AI Features Available

### 1. **AI Assistant (Rosie)**
- **Location**: `/ai-assistant-integrated.html`
- **Features**:
  - Financial advice and guidance
  - GLOBAL GO card management
  - Investment strategies
  - Voice input/output
  - Multi-language support

### 2. **Travel Tracker**
- **Location**: `/travel-tracker-integrated.html`
- **Features**:
  - Destination selection
  - Real-time condition monitoring
  - AI-powered recommendations
  - Flight and hotel booking
  - Travel insurance quotes

### 3. **Test Page**
- **Location**: `/test-ai-features.html`
- **Purpose**: Verify all AI features are working
- **Usage**: Click test buttons to check functionality

## 🔍 Troubleshooting

### Common Issues

#### 1. "Port already in use"
```bash
# Kill process using port 4000 or 8080
npx kill-port 4000
npx kill-port 8080
```

#### 2. "Module not found" errors
```bash
cd global-go-backend
npm install
```

#### 3. AI features not working
1. Open `/test-ai-features.html`
2. Run all tests
3. Check browser console for errors
4. Verify API keys in `js/config.js`

#### 4. CORS errors
- The backend is configured to allow CORS from localhost
- If you see CORS errors, check the allowed origins in `server.js`

### Debug Steps

1. **Check Backend Status**:
   ```bash
   curl http://localhost:4000/health
   ```

2. **Check Frontend**:
   - Open browser console (F12)
   - Look for JavaScript errors
   - Check Network tab for failed requests

3. **Test AI Features**:
   - Go to `/test-ai-features.html`
   - Run all diagnostic tests
   - Check console output

## 🎨 Customization

### Adding New AI Features
1. Add new routes in `global-go-backend/src/routes/ai.js`
2. Update frontend to call new endpoints
3. Test using the test page

### Styling Changes
- Edit `global-go/css/styles.css`
- All pages use the same stylesheet
- Changes apply immediately (no build step needed)

### Configuration
- Backend: Environment variables or `server.js`
- Frontend: `global-go/js/config.js`

## 📊 Performance

### Optimization Features
- **Caching**: API responses cached for 5 minutes
- **Fallbacks**: Demo data when APIs fail
- **Error Handling**: Graceful degradation
- **Responsive Design**: Works on all devices

### Monitoring
- Backend logs to console
- Frontend errors in browser console
- Health check endpoint: `/health`

## 🔒 Security

### Current Security Features
- JWT authentication
- CORS protection
- Input validation
- SQL injection prevention
- XSS protection

### Production Considerations
- Use environment variables for secrets
- Implement rate limiting
- Add HTTPS
- Use a proper database
- Implement proper logging

## 📱 Browser Support

### Supported Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Required Features
- JavaScript enabled
- Fetch API support
- Web Speech API (for voice features)
- CSS Grid and Flexbox support

## 🚀 Deployment

### Development
- Use the provided setup
- All features work locally

### Production
1. Set up a proper server
2. Configure environment variables
3. Use a production database
4. Set up HTTPS
5. Configure reverse proxy

## 📞 Support

### Getting Help
1. Check this guide first
2. Run the test page to identify issues
3. Check browser console for errors
4. Verify all dependencies are installed

### Common Commands
```bash
# Start full application
npm start

# Start backend only
npm run dev

# Install dependencies
npm install

# Check health
curl http://localhost:4000/health
```

---

## ✅ Success Checklist

When everything is working correctly, you should see:

- [ ] Backend server running on port 4000
- [ ] Frontend server running on port 8080
- [ ] Main page loads without errors
- [ ] AI Assistant responds to messages
- [ ] Travel Tracker shows destinations
- [ ] Test page shows all green checkmarks
- [ ] No console errors in browser
- [ ] All navigation links work

**🎉 Congratulations! Your GLOBAL GO application with AI features is now running!**
