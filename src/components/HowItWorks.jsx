const steps = [
  "Farmer registers farm details",
  "AI collects weather, soil & satellite data",
  "Smart crop recommendation generated",
  "Daily weather & irrigation alerts",
  "Disease detection from uploaded photos",
  "Experts receive critical alerts",
];

function HowItWorks() {
  return (
    <section className="py-24 bg-green-50">

      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-green-700">
          How It Works
        </h2>

        <div className="mt-16 space-y-8">

          {steps.map((step, index) => (

            <div
              key={index}
              className="flex items-center gap-8 bg-white rounded-2xl shadow-lg p-8"
            >

              <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold">
                {index + 1}
              </div>

              <h3 className="text-2xl font-semibold">
                {step}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;