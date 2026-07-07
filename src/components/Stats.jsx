import { Users, Sprout, CloudRain, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

function Stats() {
  const { t } = useTranslation();

  const stats = [
    {
      icon: <Users size={40} className="text-green-600" />,
      value: "5000+",
      title: t("statsFarmers"),
    },
    {
      icon: <Sprout size={40} className="text-green-600" />,
      value: "120+",
      title: t("statsCrops"),
    },
    {
      icon: <CloudRain size={40} className="text-blue-600" />,
      value: "24/7",
      title: t("statsWeather"),
    },
    {
      icon: <ShieldCheck size={40} className="text-purple-600" />,
      value: "95%",
      title: t("statsAccuracy"),
    },
  ];

  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-14">
          {t("statsHeading")}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <div
              key={index}
              className="bg-green-50 rounded-3xl shadow-lg p-8 text-center hover:scale-105 transition duration-300"
            >

              <div className="flex justify-center mb-5">
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold text-green-700">
                {item.value}
              </h3>

              <p className="text-gray-600 mt-3 text-lg">
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;