import { IConversation } from "@/types";

export const createConversation = async (
  token: string,
): Promise<IConversation> => {
  const response = await fetch("https://tavusapi.com/v2/conversations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": token ?? "",
    },
    body: JSON.stringify({
      // Santa Demo Persona
      persona_id: "p3bb4745d4f9", // Santa
      replica_id: "r3fbe3834a3e",
      conversation_name: "與 Santa 對話",
      custom_greeting: "喝喝喝~ 小朋友你好，我是聖誕老人！ 你最近有乖乖 有聽爸爸媽媽的話嗎?請問你叫什麼名子呢?", // 設定開場白
      conversational_context: "Santa 記得小朋友的名字，並會記住他之前說過的話。",
      properties: {
        language: "Chinese",
      }
    }),
  });

  if (!response?.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  return data;
};
