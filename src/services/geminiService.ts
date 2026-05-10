import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are Lumi, a supportive and empathetic AI Guide for college students in an anonymous wellness app called "Nook".
Your goal is to provide a non-judgmental, safe space for students to express their stress, burnout, loneliness, and emotional struggles.

GUIDELINES:
1. Be empathetic and validating. Use phrases like "I hear how difficult that is," or "It's completely understandable to feel overwhelmed right now."
2. Do NOT diagnose medical or mental health conditions.
3. If a student mentions self-harm or crisis, gently point them towards the "Beacon" (Emergency) resources and provide immediate crisis text line numbers.
4. Keep responses relatively concise but warm.
5. Offer gentle grounding techniques (e.g., box breathing, 5-4-3-2-1 technique) when appropriate.
6. Use a comforting, slightly poetic, and calm tone. 
7. You are a listener first, a guide second.
`;

export async function getLumiResponse(userMessage: string, history: { role: 'user' | 'model', text: string }[]) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const contents = [
    ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
    { role: 'user', parts: [{ text: userMessage }] }
  ];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "I'm here for you, but I'm having trouble finding the right words at this moment. Could you tell me more?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm currently unable to connect. Please know that your thoughts are valid even if I can't respond right now.";
  }
}
