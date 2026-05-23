# GLOBAL GO AI Features - Troubleshooting Guide

## 🚨 Quick Fixes

### 1. **Test the AI Features**
Open `test-ai-features.html` in your browser to run diagnostic tests.

### 2. **Clear Browser Cache**
- Press `Ctrl + F5` (Windows) or `Cmd + Shift + R` (Mac) to hard refresh
- Or clear browser cache manually

### 3. **Check Browser Console**
- Press `F12` to open Developer Tools
- Go to the "Console" tab
- Look for any red error messages

## 🔍 Common Issues & Solutions

### Issue 1: "Travel Tracker page shows destinations but no AI insights"
**Symptoms:**
- Destinations load but clicking them doesn't show AI insights
- Console shows "TravelAI class not found"

**Solutions:**
1. Check if `travel-ai.js` file exists in the `js/` folder
2. Verify the file path in `travel-tracker.html`:
   ```html
   <script src="./js/travel-ai.js"></script>
   ```
3. Check browser console for 404 errors

### Issue 2: "AI Assistant not responding"
**Symptoms:**
- Chat interface loads but messages don't get responses
- Console shows API errors

**Solutions:**
1. Check if API keys are configured in `js/config.js`
2. Verify internet connection
3. Check if API keys are valid

### Issue 3: "Booking services not working"
**Symptoms:**
- Booking cards load but clicking them shows errors
- "Booking service not available" message

**Solutions:**
1. Check if `booking-integration.js` is loaded
2. Verify API keys for booking services
3. Check console for specific error messages

### Issue 4: "Page loads but features don't work"
**Symptoms:**
- Page loads normally but interactive features don't respond
- No console errors

**Solutions:**
1. Check if JavaScript is enabled in browser
2. Try a different browser
3. Disable browser extensions temporarily

## 🛠️ Step-by-Step Debugging

### Step 1: Check File Structure
Ensure these files exist:
```
global-go/
├── travel-tracker.html
├── ai-assistant.html
├── test-ai-features.html
├── js/
│   ├── config.js
│   ├── travel-ai.js
│   ├── booking-integration.js
│   └── app.js
```

### Step 2: Test JavaScript Loading
1. Open `test-ai-features.html`
2. Click "Test File Loading"
3. All items should show ✅

### Step 3: Check Configuration
1. Open `test-ai-features.html`
2. Click "Test Configuration"
3. Verify API keys are set (not showing "YOUR_API_KEY_HERE")

### Step 4: Test Individual Services
1. Click "Test Travel AI" - should show success
2. Click "Test Booking Integration" - should show success
3. Click "Test AI Assistant" - should show success

## 🔧 Configuration Issues

### API Keys Not Working
1. **OpenAI API Key:**
   - Get key from [OpenAI Platform](https://platform.openai.com/)
   - Replace in `js/config.js`:
     ```javascript
     OPENAI_API_KEY: 'sk-your-actual-key-here',
     ```

2. **Gemini API Key:**
   - Get key from [Google AI Studio](https://makersuite.google.com/)
   - Replace in `js/config.js`:
     ```javascript
     GEMINI_API_KEY: 'your-actual-key-here',
     ```

3. **Booking API Keys:**
   - Get keys from respective services
   - Replace in `js/config.js`:
     ```javascript
     AMADEUS_API_KEY: 'your-amadeus-key',
     BOOKING_API_KEY: 'your-booking-key',
     EXPEDIA_API_KEY: 'your-expedia-key',
     ```

### Feature Flags
Make sure these are set to `true` in `js/config.js`:
```javascript
ENABLE_OPENAI: true,
ENABLE_GEMINI: true,
ENABLE_TRAVEL_AI: true,
ENABLE_BOOKING: true,
```

## 🌐 Browser Compatibility

### Supported Browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Required Features:
- JavaScript enabled
- Fetch API support
- Web Speech API (for voice features)
- CSS Grid and Flexbox support

## 📱 Mobile Issues

### Touch Events Not Working
- Ensure touch-friendly button sizes
- Check for CSS conflicts
- Test on different devices

### Layout Issues
- Check responsive CSS
- Verify viewport meta tag
- Test different screen sizes

## 🔄 Fallback Behavior

The system includes fallback mechanisms:

1. **Travel AI Fallback:**
   - If `travel-ai.js` fails to load, uses demo data
   - Shows basic recommendations

2. **Booking Integration Fallback:**
   - If booking APIs fail, shows demo results
   - Provides sample pricing and options

3. **AI Assistant Fallback:**
   - If APIs fail, uses local response system
   - Still provides helpful GLOBAL GO information

## 📞 Getting Help

### Debug Information to Collect:
1. Browser name and version
2. Console error messages
3. Network tab errors (if any)
4. Steps to reproduce the issue

### Test Results:
Run `test-ai-features.html` and copy the results when reporting issues.

### Common Console Commands:
```javascript
// Check if services are loaded
console.log('TravelAI:', typeof window.TravelAI);
console.log('BookingIntegration:', typeof window.BookingIntegration);
console.log('Config:', window.GLOBAL_GO_CONFIG);

// Test Travel AI
const travelAI = new window.TravelAI();
travelAI.getTravelConditions('Japan').then(console.log);

// Test Booking
const booking = new window.BookingIntegration();
booking.searchFlights('NYC', 'LAX', '2025-02-01', '2025-02-08', 1).then(console.log);
```

## ✅ Success Indicators

When everything is working correctly, you should see:

1. **Travel Tracker:**
   - Destinations load with flags and status indicators
   - Clicking destinations shows AI insights
   - Booking cards respond to clicks

2. **AI Assistant:**
   - Chat interface loads with rounded design
   - Messages get AI responses
   - Voice button works (if enabled)

3. **Test Page:**
   - All tests show ✅ green checkmarks
   - No red ❌ error indicators

---

**Still having issues?** Check the browser console for specific error messages and refer to this guide for solutions.
