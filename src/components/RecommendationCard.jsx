import {
  Sprout,
  Droplets,
  FlaskConical,
  TrendingUp,
  AlertTriangle,
  CloudRain,
} from "lucide-react";

function RecommendationCard({ recommendation }) {
  if (!recommendation) return null;

  return (
    <div className="mt-10 bg-white rounded-3xl shadow-xl p-8">

      <h2 className="text-3xl font-bold text-green-700 mb-8">
        🤖 AI Recommendation
      </h2>

      <div className="bg-green-50 rounded-2xl p-6 whitespace-pre-wrap text-gray-700 leading-8">
        {recommendation}
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-8">

        <div className="bg-green-100 rounded-xl p-5 flex gap-3">
          <Sprout className="text-green-600" />
          <div>
            <h3 className="font-bold">AI Powered</h3>
            <p className="text-gray-600 text-sm">
              Recommendation generated using Gemini AI.
            </p>
          </div>
        </div>

        <div className="bg-blue-100 rounded-xl p-5 flex gap-3">
          <Droplets className="text-blue-600" />
          <div>
            <h3 className="font-bold">Water Intelligence</h3>
            <p className="text-gray-600 text-sm">
              Optimized for efficient irrigation.
            </p>
          </div>
        </div>

        <div className="bg-yellow-100 rounded-xl p-5 flex gap-3">
          <TrendingUp className="text-yellow-600" />
          <div>
            <h3 className="font-bold">Profit Analysis</h3>
            <p className="text-gray-600 text-sm">
              Includes expected yield and profit estimation.
            </p>
          </div>
        </div>

        <div className="bg-red-100 rounded-xl p-5 flex gap-3">
          <AlertTriangle className="text-red-600" />
          <div>
            <h3 className="font-bold">Risk Assessment</h3>
            <p className="text-gray-600 text-sm">
              Disease and climate risks included.
            </p>
          </div>
        </div>

        <div className="bg-purple-100 rounded-xl p-5 flex gap-3">
          <CloudRain className="text-purple-600" />
          <div>
            <h3 className="font-bold">Weather Aware</h3>
            <p className="text-gray-600 text-sm">
              Uses rainfall and temperature for recommendations.
            </p>
          </div>
        </div>

        <div className="bg-orange-100 rounded-xl p-5 flex gap-3">
          <FlaskConical className="text-orange-600" />
          <div>
            <h3 className="font-bold">Soil Analysis</h3>
            <p className="text-gray-600 text-sm">
              Soil nutrients are considered before recommending crops.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default RecommendationCard;