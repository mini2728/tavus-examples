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
      custom_greeting: "喝喝喝~ 林裴恩小朋友你好，我是聖誕老人！ 你最近有乖乖吃菜跟香菇嗎? 有聽爸爸媽媽的話嗎?", // 設定開場白
      conversational_context: "這是與林裴恩的專屬對話，Santa 記得林裴恩的名字，並會記住他之前說過的話。",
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
