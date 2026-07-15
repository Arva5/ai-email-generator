const express = require('express');
const cors = require('cors');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/generate-email', async (req, res) => {
  const { prompt, tone } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  const toneInstructions = {
    Formal: "Write in a highly formal and respectful tone.",
    Friendly: "Write in a warm, friendly, and polite tone.",
    Professional: "Write in a professional and concise tone."
  };

  const systemPrompt = `
You are an expert email writer. 
${toneInstructions[tone] || toneInstructions.Professional}

For the user's request, generate:
1. A clear, professional Subject line.
2. The full email body (greeting + content + closing).

Return ONLY a valid JSON object with this structure:
{
  "subject": "Subject line here",
  "body": "Full email body here"
}
`;

  try {
    const model = genAI.getGenerativeModel({
      model: process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite',
    });

    const result = await model.generateContent([
      systemPrompt,
      `User request: ${prompt}`
    ]);

    let responseText = result.response.text().trim();

    // Clean markdown code blocks if present
    if (responseText.startsWith('```json')) {
      responseText = responseText.replace(/```json|```/g, '').trim();
    } else if (responseText.startsWith('```')) {
      responseText = responseText.replace(/```/g, '').trim();
    }

    const emailData = JSON.parse(responseText);
    
    res.json(emailData);
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ 
      error: 'Failed to generate email',
      details: error.message 
    });
  }
});

app.listen(port, () => {
  console.log(`✅ Gemini Backend running on http://localhost:${port}`);
});

const frontendBuildPath = path.join(__dirname, '../frontend/build');
app.use(express.static(frontendBuildPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(frontendBuildPath, 'index.html'));
});
