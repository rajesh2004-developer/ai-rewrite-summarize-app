import { GoogleGenAI } from '@google/genai';

import dotenv from 'dotenv';

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const summerize = async (req, res) => {
  try {
    const { paragraph } = await req.body;
    if (!paragraph.trim()) {
      return res.status(400).json({
        message: 'Paste some text to summerize',
      });
    }
    const prompt = `Think yourself as a busy professional and want to know information quickly from a paragraph, in that case summerize this paragraph : \n\n \`\`\`\n ${paragraph} \n\`\`\` `;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    if (!response?.text) {
      return res.status(400).json({
        message: 'The paragraph cannot be summerized',
      });
    }
    const data = response.text;
    console.log(data);
    res.status(200).json({ data, message: 'summerized successfully' });
  } catch (error) {
    res.status(500).json({
      message: 'Error in summerizing',
      error: error.message,
    });
  }
};

export { summerize };
