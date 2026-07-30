import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Helper to lazy-get GoogleGenAI client
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured in environment.');
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // Healthcheck endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // General AI Generation Route
  app.post('/api/ai/generate', async (req, res) => {
    try {
      const { prompt, systemInstruction, jsonOutput = false } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
      }

      const ai = getAiClient();
      const config: any = {};
      if (systemInstruction) {
        config.systemInstruction = systemInstruction;
      }
      if (jsonOutput) {
        config.responseMimeType = 'application/json';
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config,
      });

      res.json({ result: response.text });
    } catch (error: any) {
      console.error('API /api/ai/generate error:', error);
      res.status(500).json({
        error: error.message || 'An error occurred during AI content generation.',
      });
    }
  });

  // Poster Image Generation Route
  app.post('/api/ai/generate-poster', async (req, res) => {
    try {
      const { prompt } = req.body;
      const ai = getAiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite-image',
        contents: {
          parts: [{ text: prompt || 'Professional corporate marketing poster, clean minimalist layout' }],
        },
        config: {
          imageConfig: {
            aspectRatio: '3:4',
          },
        },
      });

      let imageUrl: string | null = null;
      let textContent: string = '';

      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData?.data) {
            imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          } else if (part.text) {
            textContent += part.text;
          }
        }
      }

      res.json({ imageUrl, textContent });
    } catch (error: any) {
      console.error('API /api/ai/generate-poster error:', error);
      res.status(500).json({
        error: error.message || 'Poster generation failed. Falling back to layout design.',
      });
    }
  });

  // Document Analysis Route (Contracts, Invoices, Resumes, Financials)
  app.post('/api/ai/analyze-document', async (req, res) => {
    try {
      const { documentType, content, instruction } = req.body;
      const ai = getAiClient();

      const systemPrompt = `你是一位顶尖的企业${documentType || '文档与风控'}审核专家。
请对用户提供的文档内容进行严谨、专业的深度解析，提取关键风险点、优势点、法律漏洞或优化建议，并以结构清晰格式（包含 Markdown 表格、点号、级别标识）返回。`;

      const userPrompt = `审核类型：${documentType}
额外要求：${instruction || '请全面深度审核并输出分析报告'}

文档内容：
${content}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
        },
      });

      res.json({ analysis: response.text });
    } catch (error: any) {
      console.error('API /api/ai/analyze-document error:', error);
      res.status(500).json({
        error: error.message || 'Document analysis failed.',
      });
    }
  });

  // Vite middleware for dev / static for prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AI企业管理E本通] Server is running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
