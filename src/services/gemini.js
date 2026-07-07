import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function getCropRecommendation(farmerData) {
  try {
    const prompt = `
You are Kisan Alert AI, an expert Agricultural Assistant for Indian farmers.

The farmer prefers this language:

${farmerData.language}

IMPORTANT RULES:

1. Reply ONLY in ${farmerData.language}.
2. Do NOT use English unless the selected language is English.
3. Use simple words that farmers can easily understand.
4. Use emojis.
5. Keep the answer short and practical.

Farmer Details:

Preferred Language: ${farmerData.language}

Soil Type: ${farmerData.soilType}

Soil pH: ${farmerData.ph}

Nitrogen: ${farmerData.nitrogen}

Phosphorus: ${farmerData.phosphorus}

Potassium: ${farmerData.potassium}

Temperature: ${farmerData.temperature}°C

Rainfall: ${farmerData.rainfall} mm

Groundwater: ${farmerData.groundwater}

Provide the answer exactly in this format:

🌱 Best Crop

🌾 Alternative Crop

💧 Water Requirement

🌦 Irrigation Advice

🌿 Fertilizer Recommendation

📈 Expected Yield

💰 Estimated Profit per Acre

⚠ Disease Risk

📅 Best Sowing Season

📝 Reason

Finish with one motivational sentence for the farmer.

Remember:

Return ONLY in ${farmerData.language}.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text;

  } catch (error) {
    console.error(error);

    return "❌ Unable to generate recommendation.";
  }
}