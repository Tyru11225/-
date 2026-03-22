// src/services/deepseek.ts
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com', 
  apiKey: import.meta.env.VITE_DEEPSEEK_API_KEY,
  dangerouslyAllowBrowser: true // 允许前端直接调用
});

export async function chatWithAI(prompt: string) {
  try {
    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "deepseek-chat",
    });
    return completion.choices[0].message.content;
  } catch (error) {
    console.error("DeepSeek API 调用失败:", error);
    return "抱歉，AI 助手开小差了，请稍后再试。";
  }
}