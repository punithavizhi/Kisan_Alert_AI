import { useState } from "react";

function CropForm({ onGenerate, loading }) {
  const [formData, setFormData] = useState({
    language: "English",
    soilType: "",
    ph: "",
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    rainfall: "",
    temperature: "",
    groundwater: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      <h2 className="text-3xl font-bold text-green-700 mb-8">
        🌱 Farm Information
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-6"
      >

        {/* Language */}

        <div>
          <label className="font-semibold">
            Preferred Language
          </label>

          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
            className="w-full border rounded-xl p-4 mt-2"
          >
            <option value="English">English</option>
            <option value="Tamil">தமிழ்</option>
            <option value="Hindi">हिन्दी</option>
            <option value="Telugu">తెలుగు</option>
            <option value="Kannada">ಕನ್ನಡ</option>
            <option value="Malayalam">മലയാളം</option>
          </select>
        </div>

        {/* Soil Type */}

        <div>
          <label className="font-semibold">Soil Type</label>

          <select
            name="soilType"
            value={formData.soilType}
            onChange={handleChange}
            className="w-full border rounded-xl p-4 mt-2"
            required
          >
            <option value="">Select Soil</option>
            <option>Black Soil</option>
            <option>Red Soil</option>
            <option>Clay Soil</option>
            <option>Sandy Soil</option>
            <option>Loamy Soil</option>
          </select>
        </div>

        {/* pH */}

        <div>
          <label className="font-semibold">Soil pH</label>

          <input
            type="number"
            name="ph"
            value={formData.ph}
            onChange={handleChange}
            placeholder="6.5"
            className="w-full border rounded-xl p-4 mt-2"
            required
          />
        </div>

        {/* Nitrogen */}

        <div>
          <label className="font-semibold">
            Nitrogen (N)
          </label>

          <input
            type="number"
            name="nitrogen"
            value={formData.nitrogen}
            onChange={handleChange}
            placeholder="120"
            className="w-full border rounded-xl p-4 mt-2"
            required
          />
        </div>

        {/* Phosphorus */}

        <div>
          <label className="font-semibold">
            Phosphorus (P)
          </label>

          <input
            type="number"
            name="phosphorus"
            value={formData.phosphorus}
            onChange={handleChange}
            placeholder="40"
            className="w-full border rounded-xl p-4 mt-2"
            required
          />
        </div>

        {/* Potassium */}

        <div>
          <label className="font-semibold">
            Potassium (K)
          </label>

          <input
            type="number"
            name="potassium"
            value={formData.potassium}
            onChange={handleChange}
            placeholder="55"
            className="w-full border rounded-xl p-4 mt-2"
            required
          />
        </div>

        {/* Rainfall */}

        <div>
          <label className="font-semibold">
            Rainfall (mm)
          </label>

          <input
            type="number"
            name="rainfall"
            value={formData.rainfall}
            onChange={handleChange}
            placeholder="700"
            className="w-full border rounded-xl p-4 mt-2"
            required
          />
        </div>

        {/* Temperature */}

        <div>
          <label className="font-semibold">
            Temperature (°C)
          </label>

          <input
            type="number"
            name="temperature"
            value={formData.temperature}
            onChange={handleChange}
            placeholder="30"
            className="w-full border rounded-xl p-4 mt-2"
            required
          />
        </div>

        {/* Groundwater */}

        <div>
          <label className="font-semibold">
            Groundwater Availability
          </label>

          <select
            name="groundwater"
            value={formData.groundwater}
            onChange={handleChange}
            className="w-full border rounded-xl p-4 mt-2"
            required
          >
            <option value="">Select</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        <div className="md:col-span-2">

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-xl font-semibold transition"
          >
            {loading
              ? "🤖 Gemini is Analyzing..."
              : "🌱 Generate AI Recommendation"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default CropForm;