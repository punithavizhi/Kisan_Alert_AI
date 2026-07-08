function FarmerDashboard() {
  return (
    <div className="min-h-screen bg-green-50 p-8">
      <h1 className="text-4xl font-bold text-green-700 text-center mb-8">
        Farmer Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">👨 Registered Farmer</h2>
          <p>1 Farmer</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">🌤 Today's Weather</h2>
          <p>29°C • Sunny</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">🌱 Crop Health</h2>
          <p>Healthy</p>
        </div>

      </div>

      <div className="mt-8 bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-3">
          AI Advice
        </h2>

        <p>
          Based on today's weather, irrigation is not required.
          Monitor your crop after rainfall.
        </p>
      </div>
    </div>
  );
}

export default FarmerDashboard;