import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="pt-32 pb-20 bg-green-50 min-h-screen">

      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Logo */}

        <img
          src="/icons.svg"
          alt="Kisan Alert AI"
          className="w-28 mx-auto"
        />

        {/* Main Title */}

        <h1 className="text-6xl md:text-7xl font-extrabold text-green-700 mt-8">
          {t("heroTitle")}
        </h1>

        {/* Subtitle */}

        <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mt-6">
          {t("heroSubtitle")}
        </h2>

        {/* Description */}

        <p className="max-w-4xl mx-auto text-lg text-gray-600 leading-8 mt-6">
          {t("heroDescription")}
        </p>

        {/* Feature Buttons */}

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-16">

          <Link to="/register">
            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-2xl text-xl font-semibold shadow-lg transition duration-300">
              👨 {t("farmerRegistration")}
            </button>
          </Link>

          <Link to="/crop">
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl text-xl font-semibold shadow-lg transition duration-300">
              🌱 {t("cropRecommendation")}
            </button>
          </Link>

          <Link to="/disease">
            <button className="w-full bg-red-600 hover:bg-red-700 text-white py-5 rounded-2xl text-xl font-semibold shadow-lg transition duration-300">
              🌿 {t("diseaseDetection")}
            </button>
          </Link>

          <Link to="/weather">
            <button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-5 rounded-2xl text-xl font-semibold shadow-lg transition duration-300">
              🌦 {t("weatherAlerts")}
            </button>
          </Link>

          <Link to="/voice">
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-5 rounded-2xl text-xl font-semibold shadow-lg transition duration-300">
              🎤 {t("voiceAssistant")}
            </button>
          </Link>

          <Link to="/dashboard">
            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-5 rounded-2xl text-xl font-semibold shadow-lg transition duration-300">
              📊 {t("farmerDashboard")}
            </button>
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Hero;