# FinCoach Voice 🎙️

A voice-enabled financial assistant web application that helps you manage your salary, budget, spending, and get personalized financial advice through both text and voice interactions.

## Features

- 📊 **Financial Dashboard**: Visualize your salary, budget, and spending with interactive charts
- 💬 **Conversation Interface**: Chat with your financial assistant via text or voice
- 🎤 **Voice Input**: Use speech-to-text to ask questions hands-free
- 🔊 **Voice Output**: Listen to financial advice with text-to-speech
- 💾 **Local Storage**: Your data is saved locally in your browser
- 📈 **Interactive Charts**: Beautiful visualizations using Recharts
- ⚙️ **Settings Page**: Easily update your financial information

## Tech Stack

- **Frontend**: Next.js 14 (React 18)
- **Backend**: Next.js API Routes (Node.js/Express-like)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Voice**: Web Speech API (Speech Recognition & Speech Synthesis)
- **State Management**: React Context API
- **Storage**: Browser LocalStorage
- **Language**: TypeScript

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager

## Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd financecoeach
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

## Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

or

```bash
yarn dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build

To create a production build:

```bash
npm run build
npm start
```

## Project Structure

```
financecoeach/
├── app/
│   ├── api/
│   │   └── llm/
│   │       └── route.ts          # API endpoint for financial advice
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout component
│   └── page.tsx                  # Main page with navigation
├── components/
│   ├── Dashboard.tsx             # Dashboard with charts and metrics
│   ├── Conversation.tsx          # Chat interface with voice features
│   └── Settings.tsx              # Settings/profile page
├── contexts/
│   └── AppContext.tsx            # React Context for state management
├── hooks/
│   └── useVoice.ts               # Custom hook for voice input/output
├── package.json                  # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── next.config.js               # Next.js configuration
└── README.md                    # This file
```

## Usage Guide

### Dashboard

- View your financial overview at a glance
- See key metrics: Salary, Budget, Spending, and Remaining
- Analyze budget usage with progress indicators
- Explore interactive charts:
  - Budget Overview (Bar Chart)
  - Spending Breakdown (Pie Chart)
  - Monthly Trend (Bar Chart)

### Conversation

1. **Text Input**: Type your question in the input field and click "Send"
2. **Voice Input**: 
   - Click the microphone button to start voice input
   - Speak your question
   - Click "Click here when done speaking" or wait for auto-completion
3. **Voice Output**: Click the speaker button to hear the last assistant response
4. **Clear Chat**: Use the trash icon to clear conversation history

### Settings

- Update your monthly salary
- Set your monthly budget
- Track your current spending
- All changes are automatically saved to local storage

## API Endpoint

### POST `/api/llm`

Sends a user message and receives financial advice.

**Request Body**:
```json
{
  "message": "How is my budget looking?",
  "financialData": {
    "salary": 5000,
    "budget": 3000,
    "spending": 1500
  }
}
```

**Response**:
```json
{
  "response": "Great job! You've only used 50.0% of your budget...",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## Browser Compatibility

### Voice Features

- **Speech Recognition**: Works in Chrome, Edge, Safari (desktop), and other Chromium-based browsers
- **Speech Synthesis**: Supported in all modern browsers

**Note**: Voice features require:
- HTTPS connection (or localhost for development)
- Microphone permissions
- Browser support for Web Speech API

## Customization

### Mock AI Logic

The current implementation uses mock AI logic in `app/api/llm/route.ts`. To integrate with a real AI service:

1. Replace the `generateFinancialAdvice` function
2. Add your API key to environment variables (`.env.local`)
3. Make API calls to your preferred LLM service (OpenAI, Anthropic, etc.)

Example:
```typescript
const response = await fetch('https://api.openai.com/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: userInput }],
  }),
});
```

## Data Storage

All data is stored in browser localStorage:
- Financial data: `fincoach_financial_data`
- Conversation history: `fincoach_messages`

To clear all data, you can:
1. Use the "Clear" button in the Conversation page
2. Clear browser localStorage manually
3. Use browser's "Clear Site Data" option

## Troubleshooting

### Voice Input Not Working

1. Check browser compatibility (Chrome/Edge recommended)
2. Ensure microphone permissions are granted
3. Make sure you're using HTTPS or localhost
4. Check browser console for errors

### Charts Not Displaying

1. Ensure Recharts is installed: `npm install recharts`
2. Check browser console for errors
3. Verify data is being passed correctly to chart components

### API Errors

1. Check the browser console for error messages
2. Verify the API route is accessible at `/api/llm`
3. Check network tab in browser dev tools

## Future Enhancements

- [ ] Integration with real AI/LLM services (OpenAI, Anthropic)
- [ ] User authentication and cloud storage
- [ ] Multiple budget categories
- [ ] Expense tracking with categories
- [ ] Financial goal setting and tracking
- [ ] Export financial reports
- [ ] Mobile app version
- [ ] Multi-language support

## License

This project is open source and available for personal and educational use.

## Support

For issues, questions, or contributions, please open an issue on the project repository.

---

**Made with ❤️ for better financial management**

**runing projectlocally" 

cd C:\Users\merye\Desktop\financecoeach; if (Test-Path "node_modules") { Write-Host "Dependencies found" } else { Write-Host "Installing dependencies..."; npm install }


cd C:\Users\merye\Desktop\financecoeach; npm run dev

Start-Sleep -Seconds 3; try { $response = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 2 -UseBasicParsing; Write-Host "Server is running! Open http://localhost:3000 in your browser" } catch { Write-Host "Server may still be starting... Check http://localhost:3000 in a few seconds" }



