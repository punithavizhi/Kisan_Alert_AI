import { useState } from "react";
import { Mic, Volume2 } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

function VoiceAssistant() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "ta-IN";
    recognition.interimResults = false;

    recognition.start();

    recognition.onresult = (event) => {
      setQuestion(event.results[0][0].transcript);
    };
  };

  const askGemini = async () => {
    if (!question) return;

    setLoading(true);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",

      contents: `
You are an expert agricultural assistant.

Reply in the SAME language used by the farmer.

Question:
${question}

Keep the answer short and easy for farmers.
`,
    });

    setAnswer(response.text);

    const speech = new SpeechSynthesisUtterance(response.text);

    speech.lang = "ta-IN";

    speechSynthesis.speak(speech);

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-green-50 py-10 px-6">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <h1 className="text-5xl font-bold text-green-700 text-center">
          🎤 AI Voice Assistant
        </h1>

        <p className="text-center text-gray-600 mt-4">
          Ask your farming questions using your voice.
        </p>

        <button
          onClick={startListening}
          className="mt-10 w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-xl text-xl"
        >
          <Mic className="inline mr-2" />
          Speak Now
        </button>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full border rounded-xl mt-8 p-5 h-40"
        />

        <button
          onClick={askGemini}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-xl"
        >
          Ask Gemini
        </button>

        {loading && (
          <h2 className="text-center mt-8 text-2xl">
            Thinking...
          </h2>
        )}

        {answer && (

          <div className="bg-green-100 rounded-xl mt-10 p-8">

            <h2 className="text-3xl font-bold flex gap-3 items-center">

              <Volume2 />

              AI Answer

            </h2>

            <p className="mt-6 whitespace-pre-wrap leading-8">

              {answer}

            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default VoiceAssistant;