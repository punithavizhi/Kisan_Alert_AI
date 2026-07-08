import { Users, Sprout, CloudRain, Brain } from "lucide-react";
import { useTranslation } from "react-i18next";

function Stats() {
  const { t } = useTranslation();

  const stats = [
    {
      icon: <Users size={40} className="text-green-600" />,
      value: "10,000+",
      label: t("statsFarmers"),
    },
    {
      icon: <Sprout size={40} className="text-green-600" />,
      value: "5,000+",
      label: t("statsCrops"),
    },
    {
      icon: <CloudRain size={40} className="text-blue-600" />,
      value: "24/7",
      label: t("statsWeather"),
    },
    {
      icon: <Brain size={40} className="text-purple-600" />,
      value: "98%",
      label: t("statsAccuracy"),
    },
  ];

  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700">
          {t("statsHeading")}
        </h2>

        <div className="grid md:grid-cols-4 gap-8 mt-14">

          {stats.map((item, index) => (

            <div
              key={index}
              className="bg-green-50 rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition"
            >

              <div className="flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold mt-4 text-green-700">
                {item.value}
              </h3>

              <p className="text-gray-600 mt-2">
                {item.label}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;