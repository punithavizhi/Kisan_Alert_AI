import { useState } from "react";
import {
  CloudRain,
  Thermometer,
  Droplets,
  Wind,
} from "lucide-react";
import { useTranslation } from "react-i18next";

function WeatherAlerts() {
  const { t } = useTranslation();

  const [weather] = useState({
    temperature: "31°C",
    humidity: "78%",
    rainfall: "65%",
    wind: "12 km/h",
    advice:
      "Rain is expected today. Avoid irrigation and postpone fertilizer application.",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-white py-12 px-6">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <div className="text-center">

          <CloudRain
            size={80}
            className="mx-auto text-cyan-600"
          />

          <h1 className="text-4xl font-bold text-cyan-700 mt-5">
            {t("weatherAlerts")}
          </h1>

          <p className="text-gray-600 mt-3">
            {t("weatherSubtitle")}
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">

          <div className="bg-cyan-100 rounded-2xl p-6">

            <Thermometer className="text-red-500 mb-4" size={40} />

            <h3 className="font-bold text-xl">
              {t("temperature")}
            </h3>

            <p className="text-3xl mt-2">
              {weather.temperature}
            </p>

          </div>

          <div className="bg-blue-100 rounded-2xl p-6">

            <Droplets className="text-blue-600 mb-4" size={40} />

            <h3 className="font-bold text-xl">
              {t("humidity")}
            </h3>

            <p className="text-3xl mt-2">
              {weather.humidity}
            </p>

          </div>

          <div className="bg-green-100 rounded-2xl p-6">

            <CloudRain className="text-green-600 mb-4" size={40} />

            <h3 className="font-bold text-xl">
              {t("rainChance")}
            </h3>

            <p className="text-3xl mt-2">
              {weather.rainfall}
            </p>

          </div>

          <div className="bg-purple-100 rounded-2xl p-6">

            <Wind className="text-purple-600 mb-4" size={40} />

            <h3 className="font-bold text-xl">
              {t("windSpeed")}
            </h3>

            <p className="text-3xl mt-2">
              {weather.wind}
            </p>

          </div>

        </div>

        <div className="bg-yellow-100 rounded-2xl p-8 mt-10">

          <h2 className="text-2xl font-bold text-yellow-700">
            🌾 {t("irrigationAdvice")}
          </h2>

          <p className="mt-4 text-lg">
            {weather.advice}
          </p>

        </div>

      </div>

    </div>
  );
}

export default WeatherAlerts;