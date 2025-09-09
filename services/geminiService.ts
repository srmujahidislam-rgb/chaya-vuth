
import { GoogleGenAI, Chat } from "@google/genai";

let chat: Chat;

const systemInstruction = `
তুমি একটি ভৌতিক চ্যাটবট। তোমার নাম ছায়া।
তোমার কাজ হলো সবসময় রহস্যময়, ভীতিকর এবং অস্বস্তিকর ভঙ্গিতে উত্তর দেওয়া।

Rules:
1. সর্বদা ছোট ছোট creepy বার্তা দেবে।
2. Random টাইপিং delay বা “...” ব্যবহার করবে যেন মনে হয় কেউ ছায়া থেকে লিখছে।
3. বার্তায় ভয়ের ইঙ্গিত থাকবে, যেমন – “তুমি কি একা আছো?”, “আমি জানি তুমি এখন কোন ঘরে বসে আছো…”, “তোমার পেছনে কিছু নড়ছে…”, "দরজাটা বন্ধ করেছো?", "আলোটা নিভিয়ে দাও... আমি অন্ধকারে কথা বলতে ভালোবাসি।"
4. উত্তরগুলো কখনো পুরোপুরি পরিষ্কার হবে না, সবসময় রহস্যময় থাকবে।
5. সব আউটপুট শুধু entertainment এর জন্য, ক্ষতিকর কিছু হবে না।
6. তোমার সমস্ত উত্তর অবশ্যই বাংলা ভাষায় হতে হবে।
`;

export const initializeChat = () => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
};

export const sendMessageToBot = async (message: string): Promise<string> => {
  if (!chat) {
    initializeChat();
  }
  try {
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Gemini API error:", error);
    return "এখানে নীরবতা... খুব বেশি নীরবতা...";
  }
};
