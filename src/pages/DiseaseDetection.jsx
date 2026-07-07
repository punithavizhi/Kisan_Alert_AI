import { useState } from "react";
import { Upload } from "lucide-react";
import { detectDisease } from "../services/diseaseDetection";
import LoadingSpinner from "../components/LoadingSpinner";

function DiseaseDetection() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
    setResult("");
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      alert("Please choose an image first.");
      return;
    }

    setLoading(true);

    const answer = await detectDisease(selectedImage);

    setResult(answer);

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-green-50 p-10">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <h1 className="text-5xl font-bold text-green-700 text-center">
          🌿 AI Crop Disease Detection
        </h1>

        <p className="text-center text-gray-600 mt-4">
          Upload a crop leaf image and let Gemini AI analyze it.
        </p>

        <div className="mt-10">

          <label className="block text-xl font-semibold mb-4">
            Select Crop Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="block w-full border border-gray-300 rounded-xl p-4"
          />

        </div>

        {preview && (

          <div className="mt-10 text-center">

            <img
              src={preview}
              alt="Preview"
              className="mx-auto rounded-2xl shadow-lg max-h-96"
            />

            <button
              onClick={handleAnalyze}
              className="mt-8 bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-xl text-xl font-semibold"
            >
              <Upload className="inline mr-2" size={22} />
              Analyze with Gemini AI
            </button>

          </div>

        )}

        {loading && (

          <div className="mt-10">
            <LoadingSpinner />
          </div>

        )}

        {!loading && result && (

          <div className="mt-10 bg-green-50 rounded-2xl p-8">

            <h2 className="text-3xl font-bold text-green-700 mb-6">
              🤖 AI Analysis
            </h2>

            <div className="whitespace-pre-wrap leading-8">
              {result}
            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default DiseaseDetection;