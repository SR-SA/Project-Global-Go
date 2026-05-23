# Rosie AI Assistant Setup Guide

## Overview
Rosie is your advanced AI financial assistant powered by both ChatGPT 5 and Gemini 2.5. She can answer any financial question and supports voice input/output for real-time conversations.

## Features
- **Dual AI Integration**: ChatGPT 5 (primary) + Gemini 2.5 (fallback)
- **Voice Input**: Speak your questions using the microphone button
- **Voice Output**: Rosie responds with real-time speech
- **Comprehensive Financial Expertise**: Personal finance, investments, banking, credit, debt management, and more
- **Professional Financial Advice**: Expert-level guidance on all financial matters

## API Setup

### 1. OpenAI ChatGPT 5 Setup
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to "API Keys" section
4. Click "Create new secret key"
5. Copy the API key
6. Open `js/config.js` in your project
7. Replace `YOUR_OPENAI_API_KEY_HERE` with your actual API key

### 2. Google Gemini 2.5 Setup
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key
5. Open `js/config.js` in your project
6. Replace `YOUR_GEMINI_API_KEY_HERE` with your actual API key

### 3. Configuration
Update `js/config.js` with your API keys:

```javascript
window.GLOBAL_GO_CONFIG = {
  // OpenAI Configuration
  OPENAI_API_KEY: 'sk-your-actual-openai-key-here',
  OPENAI_MODEL: 'gpt-5',
  
  // Google Gemini Configuration
  GEMINI_API_KEY: 'your-actual-gemini-key-here',
  GEMINI_MODEL: 'gemini-2.5-pro',
  
  // Voice Settings
  ENABLE_VOICE: true,
  VOICE_LANGUAGE: 'en-US',
  VOICE_RATE: 1.0,
  VOICE_PITCH: 1.0,
  
  // Feature Flags
  ENABLE_OPENAI: true,
  ENABLE_GEMINI: true
};
```

## Voice Features

### Browser Requirements
- **Chrome/Edge**: Full voice support (recommended)
- **Firefox**: Limited voice support
- **Safari**: Basic voice support

### Voice Controls
- **🎤 Microphone Button**: Click to start voice input
- **Stop Button**: Appears during listening to stop voice input
- **Automatic Speech**: Rosie automatically speaks her responses

### Voice Settings
You can customize voice settings in `config.js`:
- `VOICE_LANGUAGE`: Language for speech recognition and synthesis
- `VOICE_RATE`: Speech rate (0.1 to 10, default: 1.0)
- `VOICE_PITCH`: Speech pitch (0 to 2, default: 1.0)

## Usage

### Text Chat
1. Type your financial question in the input field
2. Press Enter or click "Send"
3. Rosie will provide professional financial advice

### Voice Chat
1. Click the 🎤 microphone button
2. Speak your question clearly
3. Rosie will automatically process and respond
4. She will speak her response back to you

### Example Questions
- "How should I budget for a vacation?"
- "What's the best way to invest $1000?"
- "How can I improve my credit score?"
- "Should I pay off debt or invest first?"
- "What are the benefits of the GLOBAL GO Elite plan?"
- "How do I protect myself from financial fraud?"

## Troubleshooting

### Voice Not Working
1. Ensure your browser supports Web Speech API
2. Check microphone permissions in browser settings
3. Try refreshing the page
4. Use Chrome or Edge for best voice experience

### API Errors
1. Verify your API keys are correct
2. Check your API key permissions and quotas
3. Ensure you have sufficient credits/usage limits
4. Check browser console for error messages

### Fallback Mode
If both APIs are unavailable, Rosie will use built-in financial knowledge to provide helpful responses.

## Security Notes
- Never share your API keys publicly
- Keep your API keys secure and private
- Monitor your API usage to avoid unexpected charges
- Consider using environment variables for production deployments

## Support
For technical issues or questions about Rosie's capabilities, please contact support or check the browser console for error messages.
