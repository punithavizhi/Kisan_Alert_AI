import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function detectDisease(imageFile) {
  try {
    // Convert image to Base64
    const imageBytes = await imageFile.arrayBuffer();

    const base64Image = btoa(
      new Uint8Array(imageBytes).reduce(
        (data, byte) => data + String.fromCharCode(byte),
        ""
      )
    );

    const prompt = `
You are an expert Agricultural AI helping Indian farmers.

Analyze the uploaded crop leaf image.

Identify:

🌿 Disease Name

⚠ Severity (Low / Medium / High)

📊 Confidence (%)

💊 Treatment

🌱 Fertilizer Recommendation

💧 Water Advice

🛡 Prevention Tips

📞 Should the farmer contact an Agriculture Officer?

Keep the answer simple and farmer-friendly.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",

      contents: [
        {
          inlineData: {
            mimeType: imageFile.type,
            data: base64Image,
          },
        },
        {
          text: prompt,
        },
      ],
    });

    return response.text;

  } catch (error) {
    console.error(error);
    return "❌ Unable to analyze the image. Please try again.";
  }
}