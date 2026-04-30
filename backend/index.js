import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import { anshuman, abhimanyu, kshitij } from './prompts.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const personas = {
  anshuman,
  abhimanyu,
  kshitij
};

app.post('/api/chat', async (req, res) => {
  const { persona, history, messages: msgField } = req.body;

  // Accept either 'history' or 'messages' from the client
  const chatHistory = history || msgField;

  if (!persona || !personas[persona]) {
    return res.status(400).json({ error: 'Invalid or missing persona.' });
  }

  if (!chatHistory || !Array.isArray(chatHistory)) {
    return res.status(400).json({ error: 'Chat history is required and must be an array.' });
  }

  const systemPrompt = personas[persona];

  const messages = [
    { role: 'system', content: systemPrompt },
    ...chatHistory
  ];

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'nvidia/nemotron-3-super-120b-a12b:free', // Fast and reliable free model
        messages,
        temperature: 0.7,
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'HTTP-Referer': 'http://localhost:5174',
          'X-Title': 'Persona Chatbot',
          'Content-Type': 'application/json'
        }
      }
    );

    // Extract message and handle potential thinking tags
    let content = response.data.choices[0].message.content || '';

    // The prompts tell the model to output <thought>...</thought>.
    // Let's strip it out before sending to client to keep it clean, as per assignment requirements it's internal.
    content = content.replace(/<thought>[\s\S]*?<\/thought>/gi, '').trim();

    // If the model only returned reasoning but no text (some models do this)
    if (!content && response.data.choices[0].message.reasoning) {
      content = "I've thought about this, but I don't have a direct answer. Could you clarify?";
    }

    res.json({ reply: content });
  } catch (error) {
    console.log(error)
    console.error('OpenRouter API Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch response from AI. Please try again.', details: error.response?.data || error.message });
  }
});

app.listen(port, () => {
  console.log(`Backend server listening on port ${port}`);
});
