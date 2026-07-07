const testimonials = [
  {
    name: "Ramesh Kumar",
    role: "Farmer",
    review:
      "Kisan Alert AI helped me choose the right crop based on weather and soil. The recommendations were easy to understand.",
  },
  {
    name: "Anitha Devi",
    role: "Agriculture Officer",
    review:
      "The dashboard helps us quickly identify high-risk farms and provide timely support to farmers.",
  },
  {
    name: "Suresh",
    role: "Farmer",
    review:
      "The voice assistant is very useful. I receive irrigation alerts in my own language.",
  },
];

function Testimonials() {
  return (
    <section className="py-24 bg-green-50">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-green-700">
          What People Say
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-16">
          Prototype feedback illustrating how different users benefit from the platform.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 transition"
            >

              <div className="text-yellow-500 text-2xl">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="mt-6 text-gray-600 leading-8">
                "{item.review}"
              </p>

              <div className="mt-8">

                <h3 className="font-bold text-xl">
                  {item.name}
                </h3>

                <p className="text-green-600">
                  {item.role}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;