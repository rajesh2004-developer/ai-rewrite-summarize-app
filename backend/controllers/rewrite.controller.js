import { GoogleGenAI } from '@google/genai';

import dotenv from 'dotenv';

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const rewrite = async (req, res) => {
  try {
    const { paragraph } = await req.body;
    if (!paragraph.trim()) {
      return res.status(400).json({
        message: 'Paste some text to summerize',
      });
    }
    const prompt = `Think yourself as a professional native writer and want to rewrite paragraph into professional language and don't miss any information in that with perfect grammer , in that case rewrite this paragraph : \n\n \`\`\`\n ${paragraph} \n\`\`\` `;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    if (!response?.text) {
      return res.status(400).json({
        message: 'The paragraph cannot be rewritten',
      });
    }
    const data = response.text;
    console.log(data);
    res.status(200).json({ data, message: 'rewritten successfully' });
  } catch (error) {
    res.status(500).json({
      message: 'Error in rewriting',
      error: error.message,
    });
  }
};

export { rewrite };
