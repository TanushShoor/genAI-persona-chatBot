# Scaler Persona Chatbot

A persona-based AI chatbot featuring three distinct personalities from Scaler/InterviewBit: Anshuman Singh, Abhimanyu Saxena, and Kshitij Mishra.

## Features
- **3 Distinct Personas:** Switch seamlessly between Anshuman, Abhimanyu, and Kshitij.
- **Context Awareness:** Chat history is maintained per persona but resets context when switching.
- **Modern UI:** Premium dark-mode interface with smooth transitions, typing indicators, and suggestion chips.
- **Secure Architecture:** Frontend talks to a Node.js Express backend, which securely proxies requests to OpenRouter.

## Setup Instructions

### 1. Clone the repository
\`\`\`bash
git clone <your-repo-url>
cd persona-chatbot
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd backend
npm install
\`\`\`
- Rename \`.env.example\` to \`.env\` and add your OpenRouter API key:
\`\`\`env
OPENROUTER_API_KEY=your_openrouter_api_key_here
PORT=3000
\`\`\`
- Start the backend server:
\`\`\`bash
npm start # or node index.js
\`\`\`

### 3. Frontend Setup
In a new terminal window:
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`
- The frontend will be available at \`http://localhost:5173\`.

## Deployment
- **Frontend**: Deploy the \`frontend\` directory to Vercel/Netlify. Ensure you set the \`VITE_API_URL\` environment variable to your deployed backend URL.
- **Backend**: Deploy the \`backend\` directory to Render/Railway. Set the \`OPENROUTER_API_KEY\` environment variable securely.
