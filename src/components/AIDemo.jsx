function AIDemo() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">

        <div>

          <h2 className="text-5xl font-bold text-green-700">

            AI Recommendation Demo

          </h2>

          <p className="mt-8 text-gray-600 leading-8 text-lg">

            Our AI combines weather forecasts,
            soil nutrients,
            groundwater availability,
            satellite imagery,
            and historical crop performance
            to recommend the most suitable crop for each farm.

          </p>

          <button className="mt-10 bg-green-600 text-white px-8 py-4 rounded-xl hover:bg-green-700">

            Try AI Recommendation

          </button>

        </div>

        <div className="bg-green-50 rounded-3xl shadow-xl p-8">

          <h3 className="text-3xl font-bold mb-8">

            Sample Output

          </h3>

          <div className="space-y-5">

            <div className="flex justify-between">
              <span>🌱 Recommended Crop</span>
              <span className="font-bold text-green-700">
                Groundnut
              </span>
            </div>

            <div className="flex justify-between">
              <span>🌧 Rainfall</span>
              <span>Moderate</span>
            </div>

            <div className="flex justify-between">
              <span>🧪 Soil pH</span>
              <span>6.8</span>
            </div>

            <div className="flex justify-between">
              <span>💧 Irrigation Need</span>
              <span>Medium</span>
            </div>

            <div className="flex justify-between">
              <span>⭐ AI Confidence</span>
              <span className="text-green-700 font-bold">
                96%
              </span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AIDemo;