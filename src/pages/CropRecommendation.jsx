import { useState } from "react";
import { Sprout } from "lucide-react";
import { useTranslation } from "react-i18next";

function CropRecommendation() {
  const { t } = useTranslation();

  const [form, setForm] = useState({
    soil: "",
    season: "",
    ph: "",
    rainfall: "",
  });

  const [result, setResult] = useState("");

  const recommendCrop = () => {
    if (
      form.soil === "Black Soil" &&
      form.season === "Kharif"
    ) {
      setResult("🌾 Rice");
    } else if (
      form.soil === "Red Soil"
    ) {
      setResult("🌱 Groundnut");
    } else if (
      form.soil === "Clay Soil"
    ) {
      setResult("🌽 Maize");
    } else {
      setResult("🌿 Cotton");
    }
  };

  return (
    <div className="min-h-screen bg-green-50 py-12 px-6">

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <div className="text-center">

          <Sprout
            size={70}
            className="mx-auto text-green-600"
          />

          <h1 className="text-4xl font-bold text-green-700 mt-5">
            {t("cropRecommendation")}
          </h1>

          <p className="text-gray-600 mt-3">
            {t("cropSubtitle")}
          </p>

        </div>

        <div className="mt-10 space-y-6">

          <div>

            <label className="font-semibold">
              {t("soilType")}
            </label>

            <select
              className="w-full border rounded-xl mt-2 p-4"
              onChange={(e) =>
                setForm({
                  ...form,
                  soil: e.target.value,
                })
              }
            >

              <option>{t("selectSoil")}</option>

              <option>Black Soil</option>

              <option>Red Soil</option>

              <option>Clay Soil</option>

              <option>Sandy Soil</option>

            </select>

          </div>

          <div>

            <label className="font-semibold">
              {t("cropSeason")}
            </label>

            <select
              className="w-full border rounded-xl mt-2 p-4"
              onChange={(e) =>
                setForm({
                  ...form,
                  season: e.target.value,
                })
              }
            >

              <option>Kharif</option>

              <option>Rabi</option>

              <option>Zaid</option>

            </select>

          </div>

          <div>

            <label className="font-semibold">
              {t("soilPH")}
            </label>

            <input
              type="number"
              className="w-full border rounded-xl mt-2 p-4"
              placeholder="6.5"
              onChange={(e) =>
                setForm({
                  ...form,
                  ph: e.target.value,
                })
              }
            />

          </div>

          <div>

            <label className="font-semibold">
              {t("rainfall")}
            </label>

            <input
              type="number"
              className="w-full border rounded-xl mt-2 p-4"
              placeholder="700 mm"
              onChange={(e) =>
                setForm({
                  ...form,
                  rainfall: e.target.value,
                })
              }
            />

          </div>

          <button
            onClick={recommendCrop}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-xl font-semibold"
          >
            {t("recommendCrop")}
          </button>

          {result && (

            <div className="bg-green-100 rounded-2xl p-6 text-center">

              <h2 className="text-2xl font-bold text-green-700">

                {t("recommendedCrop")}

              </h2>

              <p className="text-3xl mt-4">
                {result}
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default CropRecommendation;