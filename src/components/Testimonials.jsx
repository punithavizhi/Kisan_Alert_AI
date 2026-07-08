import { useTranslation } from "react-i18next";

function Testimonials() {
  const { t } = useTranslation();

  const testimonials = [
    {
      name: "Ramesh Kumar",
      location: "Tamil Nadu",
      feedback: t("testimonial1"),
    },
    {
      name: "Suresh Patel",
      location: "Gujarat",
      feedback: t("testimonial2"),
    },
    {
      name: "Anita Devi",
      location: "Uttar Pradesh",
      feedback: t("testimonial3"),
    },
  ];

  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700">
          {t("testimonialHeading")}
        </h2>

        <p className="text-center text-gray-600 mt-4">
          {t("testimonialSubHeading")}
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition"
            >

              <div className="text-5xl mb-4">🌾</div>

              <p className="text-gray-600 italic leading-7">
                "{item.feedback}"
              </p>

              <h3 className="mt-6 text-xl font-bold text-green-700">
                {item.name}
              </h3>

              <p className="text-gray-500">
                {item.location}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;