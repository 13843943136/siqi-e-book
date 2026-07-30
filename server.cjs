var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_url = require("url");
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
var import_meta = {};
import_dotenv.default.config();
var __filename = (0, import_url.fileURLToPath)(import_meta.url);
var __dirname = import_path.default.dirname(__filename);
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json({ limit: "10mb" }));
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured in environment.");
    }
    return new import_genai.GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  };
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app.post("/api/ai/generate", async (req, res) => {
    try {
      const { prompt, systemInstruction, jsonOutput = false } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }
      const ai = getAiClient();
      const config = {};
      if (systemInstruction) {
        config.systemInstruction = systemInstruction;
      }
      if (jsonOutput) {
        config.responseMimeType = "application/json";
      }
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config
      });
      res.json({ result: response.text });
    } catch (error) {
      console.error("API /api/ai/generate error:", error);
      res.status(500).json({
        error: error.message || "An error occurred during AI content generation."
      });
    }
  });
  app.post("/api/ai/generate-poster", async (req, res) => {
    try {
      const { prompt } = req.body;
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-image",
        contents: {
          parts: [{ text: prompt || "Professional corporate marketing poster, clean minimalist layout" }]
        },
        config: {
          imageConfig: {
            aspectRatio: "3:4"
          }
        }
      });
      let imageUrl = null;
      let textContent = "";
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
    } catch (error) {
      console.error("API /api/ai/generate-poster error:", error);
      res.status(500).json({
        error: error.message || "Poster generation failed. Falling back to layout design."
      });
    }
  });
  app.post("/api/ai/analyze-document", async (req, res) => {
    try {
      const { documentType, content, instruction } = req.body;
      const ai = getAiClient();
      const systemPrompt = `\u4F60\u662F\u4E00\u4F4D\u9876\u5C16\u7684\u4F01\u4E1A${documentType || "\u6587\u6863\u4E0E\u98CE\u63A7"}\u5BA1\u6838\u4E13\u5BB6\u3002
\u8BF7\u5BF9\u7528\u6237\u63D0\u4F9B\u7684\u6587\u6863\u5185\u5BB9\u8FDB\u884C\u4E25\u8C28\u3001\u4E13\u4E1A\u7684\u6DF1\u5EA6\u89E3\u6790\uFF0C\u63D0\u53D6\u5173\u952E\u98CE\u9669\u70B9\u3001\u4F18\u52BF\u70B9\u3001\u6CD5\u5F8B\u6F0F\u6D1E\u6216\u4F18\u5316\u5EFA\u8BAE\uFF0C\u5E76\u4EE5\u7ED3\u6784\u6E05\u6670\u683C\u5F0F\uFF08\u5305\u542B Markdown \u8868\u683C\u3001\u70B9\u53F7\u3001\u7EA7\u522B\u6807\u8BC6\uFF09\u8FD4\u56DE\u3002`;
      const userPrompt = `\u5BA1\u6838\u7C7B\u578B\uFF1A${documentType}
\u989D\u5916\u8981\u6C42\uFF1A${instruction || "\u8BF7\u5168\u9762\u6DF1\u5EA6\u5BA1\u6838\u5E76\u8F93\u51FA\u5206\u6790\u62A5\u544A"}

\u6587\u6863\u5185\u5BB9\uFF1A
${content}`;
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt
        }
      });
      res.json({ analysis: response.text });
    } catch (error) {
      console.error("API /api/ai/analyze-document error:", error);
      res.status(500).json({
        error: error.message || "Document analysis failed."
      });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[AI\u4F01\u4E1A\u7BA1\u7406E\u672C\u901A] Server is running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
