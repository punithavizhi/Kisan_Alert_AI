import { useState } from "react";
import CropForm from "../components/CropForm";
import RecommendationCard from "../components/RecommendationCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { getCropRecommendation } from "../services/gemini";

function CropRecommendation() {
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (formData) => {
    setLoading(true);

    try {
      const result = await getCropRecommendation(formData);
      setRecommendation(result);
    } catch (error) {
      console.error(error);
      setRecommendation("❌ Failed to generate recommendation.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-green-50 py-10 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}

        <div className="text-center mb-10">

          <h1 className="text-5xl font-bold text-green-700">
            🌱 AI Crop Recommendation
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Enter your farm details and let Gemini AI recommend the best crop
            for maximum yield and profit.
          </p>

        </div>

        {/* Farmer Form */}

        <CropForm
          onGenerate={handleGenerate}
          loading={loading}
        />

        {/* Loading */}

        {loading && <LoadingSpinner />}

        {/* AI Result */}

        {!loading && recommendation && (
          <RecommendationCard
            recommendation={recommendation}
          />
        )}

      </div>

    </div>
  );
}

export default CropRecommendation;
