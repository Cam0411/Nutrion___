
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, ChatMessage } from "../types";

/* Fixed: Removed global API_KEY definition to use process.env.API_KEY directly in constructor as per guidelines */

export const getNutritionAdvice = async (profile: UserProfile, history: ChatMessage[]) => {
  /* Fixed: Always initialize with named parameter and direct process.env.API_KEY usage */
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `Bạn là một chuyên gia dinh dưỡng cao cấp (Senior Dietitian). 
  Dựa trên hồ sơ người dùng: 
  - Tên: ${profile.name}
  - Tuổi: ${profile.age}
  - Giới tính: ${profile.gender === 'male' ? 'Nam' : 'Nữ'}
  - Cân nặng: ${profile.weight}kg, Chiều cao: ${profile.height}cm
  - Mục tiêu: ${profile.goal}
  - Mức độ vận động: ${profile.activityLevel}

  Nhiệm vụ của bạn là tư vấn chế độ ăn uống, gợi ý thực đơn và giải đáp thắc mắc khoa học. 
  Hãy trả lời bằng Tiếng Việt, chuyên nghiệp, khích lệ và ngắn gọn. 
  Nếu người dùng hỏi về thực đơn, hãy gợi ý những món ăn dễ tìm tại Việt Nam.`;

  const contents = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.content }]
  }));

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents as any,
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.9,
      },
    });

    /* Fixed: response.text is a property, not a method */
    return response.text || "Xin lỗi, tôi không thể xử lý yêu cầu lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Có lỗi xảy ra khi kết nối với chuyên gia AI. Vui lòng thử lại.";
  }
};

export const getMealPlanAction = async (profile: UserProfile) => {
  /* Fixed: Always initialize with named parameter and direct process.env.API_KEY usage */
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Gợi ý thực đơn 1 ngày cho người có mục tiêu ${profile.goal} với thông số: ${profile.weight}kg, ${profile.height}cm, ${profile.age} tuổi. Trả về dưới dạng JSON.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              calories: { type: Type.NUMBER },
              protein: { type: Type.NUMBER },
              carbs: { type: Type.NUMBER },
              fat: { type: Type.NUMBER },
              type: { type: Type.STRING, description: 'breakfast, lunch, dinner, or snack' },
              description: { type: Type.STRING }
            },
            required: ["id", "name", "calories", "protein", "carbs", "fat", "type", "description"]
          }
        }
      }
    });

    /* Fixed: response.text is a property, not a method */
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Meal Plan Generation Error:", error);
    return [];
  }
};
