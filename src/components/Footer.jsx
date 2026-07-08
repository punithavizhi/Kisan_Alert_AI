import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-green-800 text-white py-14 mt-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          {/* About */}

          <div>

            <h2 className="text-3xl font-bold">
              {t("appName")}
            </h2>

            <p className="mt-4 text-green-100 leading-8">
              {t("footerDescription")}
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h2 className="text-2xl font-bold mb-4">
              {t("quickLinks")}
            </h2>

            <ul className="space-y-3">

              <li>{t("home")}</li>

              <li>{t("register")}</li>

              <li>{t("cropRecommendation")}</li>

              <li>{t("diseaseDetection")}</li>

              <li>{t("weatherAlerts")}</li>

              <li>{t("voiceAssistant")}</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h2 className="text-2xl font-bold mb-4">
              {t("contact")}
            </h2>

            <p>Email : support@kisanalertai.com</p>

            <p className="mt-2">
              India
            </p>

            <p className="mt-2">
              AI Powered Agriculture Platform
            </p>

          </div>

        </div>

        <hr className="my-10 border-green-600" />

        <p className="text-center text-green-200">
          © 2025 Kisan Alert AI. {t("rightsReserved")}
        </p>

      </div>

    </footer>
  );
}

export default Footer;