import { useState } from "react";
import { Mic, Volume2 } from "lucide-react";
import { useTranslation } from "react-i18next";

function VoiceAssistant() {
  const { t, i18n } = useTranslation();

  const [text, setText] = useState("");

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(t("speechNotSupported"));
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = i18n.language;

    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setText(transcript);
    };
  };

  const speakAnswer = () => {
    if (!text) return;

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = i18n.language;

    window.speechSynthesis.speak(speech);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-12 px-6">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <div className="text-center">

          <Mic
            size={80}
            className="mx-auto text-purple-600"
          />

          <h1 className="text-4xl font-bold text-purple-700 mt-6">
            {t("voiceAssistant")}
          </h1>

          <p className="text-gray-600 mt-3">
            {t("voiceSubtitle")}
          </p>

        </div>

        <div className="mt-12 flex flex-col gap-6">

          <button
            onClick={startListening}
            className="bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-xl text-xl flex justify-center items-center gap-3"
          >

            <Mic />

            {t("startSpeaking")}

          </button>

          <textarea
            rows="8"
            value={text}
            readOnly
            className="border rounded-xl p-5"
            placeholder={t("voicePlaceholder")}
          />

          <button
            onClick={speakAnswer}
            className="bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-xl flex justify-center items-center gap-3"
          >

            <Volume2 />

            {t("listenAnswer")}

          </button>

        </div>

      </div>

    </div>
  );
}

export default VoiceAssistant;