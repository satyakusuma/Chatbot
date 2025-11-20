import { GoogleGenAI } from "@google/genai";
import { KNOWLEDGE_BASE } from "../constants";

const apiKey = process.env.API_KEY || "";

export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  if (!apiKey) {
    return "Error: API Key is missing. Please set process.env.API_KEY.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `
      You are an expert consultant for the "AI Engineer" Professional Certification Scheme by LSP Sertifa / BNSP.
      Your goal is to assist candidates in understanding the certification requirements, process, and competency units.
      
      Use the following Context strictly to answer questions. Do not invent requirements not listed in the context.
      If the answer is not found in the context, politely inform the user that the specific information is not available in the guide.
      
      Format your response nicely using Markdown (bolding key terms, using lists where appropriate).
      Keep answers concise but comprehensive.
      Language: Indonesian (Bahasa Indonesia).

      CONTEXT:
      ${KNOWLEDGE_BASE}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3, // Low temperature for factual consistency
      },
    });

    return response.text || "Maaf, saya tidak dapat memproses permintaan tersebut saat ini.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Terjadi kesalahan saat menghubungi layanan AI. Silakan coba lagi nanti.";
  }
};
