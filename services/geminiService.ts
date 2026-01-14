import { GoogleGenAI } from "@google/genai";
import { AnalysisStyle } from "../types";

const getGenAI = () => {
  // 1. Try to get from localStorage (Client-side)
  if (typeof window !== 'undefined') {
    const storedKey = localStorage.getItem('gemini_api_key');
    if (storedKey) return new GoogleGenAI({ apiKey: storedKey });
  }

  // 2. Fallback to Env var
  if (process.env.API_KEY) {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  console.warn("API_KEY is missing in both localStorage and environment variables.");
  return null;
};

export const analyzeDream = async (dreamText: string, style: AnalysisStyle): Promise<string> => {
  const ai = getGenAI();
  if (!ai) {
    return "无法连接到梦境解析服务：未配置 API Key。请点击右上角设置按钮输入您的 API Key，或检查系统配置。";
  }

  try {
    const prompt = `
      用户提供了一个梦境，请根据以下风格进行解析：${style}。
      
      梦境内容：
      "${dreamText}"
      
      要求：
      1. 语气像一位亲切、专业的解梦大师。
      2. 保持对话感，不要长篇大论的论文格式，要像微信聊天一样自然。
      3. 针对选定的风格提供独到的见解。
      4. 最后给出一个简短的建议或启示。
      
      请直接输出回复内容。
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: prompt,
      config: {
        systemInstruction: "你是一个专业的解梦AI助手，擅长各种心理学流派和传统解梦。你的语气平和、神秘且充满智慧。",
      }
    });

    return response.text || "抱歉，我现在无法连接到宇宙意识（网络错误），请稍后再试。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "解析过程中出现了一些干扰，请检查网络连接或稍后再试。";
  }
};