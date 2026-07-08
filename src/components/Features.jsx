import {
  Sprout,
  Bug,
  CloudRain,
  Mic,
  LayoutDashboard,
  Languages,
} from "lucide-react";
import { useTranslation } from "react-i18next";

function Features() {
  const { t } = useTranslation();

  const features = [
    {
      icon: <Sprout size={45} className="text-green-600" />,
      title: t("feature1Title"),
      description: t("feature1Desc"),
    },
    {
      icon: <Bug size={45} className="text-red-600" />,
      title: t("feature2Title"),
      description: t("feature2Desc"),
    },
    {
      icon: <CloudRain size={45} className="text-blue-600" />,
      title: t("feature3Title"),
      description: t("feature3Desc"),
    },
    {
      icon: <Mic size={45} className="text-purple-600" />,
      title: t("feature4Title"),
      description: t("feature4Desc"),
    },
    {
      icon: <LayoutDashboard size={45} className="text-orange-600" />,
      title: t("feature5Title"),
      description: t("feature5Desc"),
    },
    {
      icon: <Languages size={45} className="text-pink-600" />,
      title: t("feature6Title"),
      description: t("feature6Desc"),
    },
  ];

  return (
    <section className="py-20 bg-green-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700">
          {t("featuresHeading")}
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          {t("featuresSubHeading")}
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          {features.map((feature, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >

              <div className="mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-800">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {feature.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;