import {
  UserPlus,
  Sprout,
  CloudRain,
  Mic,
} from "lucide-react";
import { useTranslation } from "react-i18next";

function HowItWorks() {
  const { t } = useTranslation();

  const steps = [
    {
      icon: <UserPlus size={50} className="text-green-600" />,
      title: t("step1Title"),
      description: t("step1Desc"),
    },
    {
      icon: <Sprout size={50} className="text-blue-600" />,
      title: t("step2Title"),
      description: t("step2Desc"),
    },
    {
      icon: <CloudRain size={50} className="text-cyan-600" />,
      title: t("step3Title"),
      description: t("step3Desc"),
    },
    {
      icon: <Mic size={50} className="text-purple-600" />,
      title: t("step4Title"),
      description: t("step4Desc"),
    },
  ];

  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700">
          {t("howItWorks")}
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          {t("howItWorksDesc")}
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-14">

          {steps.map((step, index) => (

            <div
              key={index}
              className="bg-green-50 rounded-3xl p-8 shadow-lg text-center hover:scale-105 transition duration-300"
            >

              <div className="flex justify-center mb-6">
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-800">
                {step.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {step.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;