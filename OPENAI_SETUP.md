# OpenAI API Setup for GLOBAL GO AI Assistant

## Quick Setup

1. **Get OpenAI API Key:**
   - Go to [OpenAI Platform](https://platform.openai.com/)
   - Sign up or log in to your account
   - Navigate to API Keys section
   - Create a new API key

2. **Configure the API Key:**
   - Open `js/config.js` file
   - Replace `YOUR_OPENAI_API_KEY_HERE` with your actual API key:
   ```javascript
   OPENAI_API_KEY: 'sk-your-actual-api-key-here',
   ```

3. **Enable OpenAI Integration:**
   - Make sure `ENABLE_OPENAI: true` in the config file
   - Save the file

## Features

- **Smart Responses:** The AI assistant can answer any question about GLOBAL GO services
- **Fallback System:** If OpenAI is unavailable, it uses local responses
- **Context-Aware:** Understands GLOBAL GO specific features and limitations
- **Multi-language Support:** Works with English, Hindi, and Bengali

## Cost Considerations

- OpenAI GPT-3.5-turbo costs approximately $0.002 per 1K tokens
- Each conversation typically uses 50-200 tokens
- Estimated cost: $0.01-0.05 per 100 conversations

## Security

- API key is stored in client-side code (for demo purposes)
- In production, implement server-side API calls for security
- Consider rate limiting and usage monitoring

## Troubleshooting

- **"API not available" message:** Check your API key and internet connection
- **Slow responses:** Normal for first request, subsequent requests are faster
- **Rate limits:** OpenAI has usage limits based on your account tier

## Alternative Setup

If you don't want to use OpenAI:
1. Set `ENABLE_OPENAI: false` in config.js
2. The AI assistant will use local fallback responses
3. Still provides helpful information about GLOBAL GO services
