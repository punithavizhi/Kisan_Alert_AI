import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSelector from "./LanguageSelector";

function Navbar() {
  const { t } = useTranslation();

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}

          <Link to="/" className="flex items-center gap-3">

            <img
              src="/icons.svg"
              alt="Logo"
              className="w-14 h-14"
            />

            <div>
              <h1 className="text-3xl font-bold text-green-700">
                {t("appName")}
              </h1>

              <p className="text-sm text-gray-500">
                {t("tagline")}
              </p>
            </div>

          </Link>

          {/* Right Side */}

          <div className="flex items-center gap-8">

            <Link
              to="/"
              className="font-semibold text-gray-700 hover:text-green-600"
            >
              {t("home")}
            </Link>

            <Link
              to="/register"
              className="font-semibold text-gray-700 hover:text-green-600"
            >
              {t("register")}
            </Link>

            <div className="flex items-center gap-2">

              <span className="font-semibold">
                🌍 {t("preferredLanguage")}
              </span>

              <LanguageSelector />

            </div>

            <Link to="/register">

              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold">
                {t("register")}
              </button>

            </Link>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;