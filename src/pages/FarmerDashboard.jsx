import {
  User,
  Sprout,
  CloudSun,
  Droplets,
  ShieldAlert,
  Bot,
  Bell,
  TrendingUp,
} from "lucide-react";

function FarmerDashboard() {
  return (
    <div className="min-h-screen bg-green-50">

      {/* Header */}

      <div className="bg-green-700 text-white py-8 shadow-lg">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-4xl font-bold">
            🌾 Farmer Dashboard
          </h1>

          <p className="mt-2 text-green-100">
            Welcome back! Here's your farm summary.
          </p>

        </div>

      </div>

      <div className="max-w-7xl mx-auto p-8">

        {/* Stats */}

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <User className="text-green-600" size={40} />
            <h3 className="mt-4 text-gray-500">Farmer</h3>
            <h2 className="text-2xl font-bold">Punithavizhi</h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <Sprout className="text-green-600" size={40} />
            <h3 className="mt-4 text-gray-500">Recommended Crop</h3>
            <h2 className="text-2xl font-bold">Groundnut</h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <CloudSun className="text-yellow-500" size={40} />
            <h3 className="mt-4 text-gray-500">Weather</h3>
            <h2 className="text-2xl font-bold">31°C</h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <Droplets className="text-blue-500" size={40} />
            <h3 className="mt-4 text-gray-500">Water Status</h3>
            <h2 className="text-2xl font-bold">Medium</h2>
          </div>

        </div>

        {/* AI Cards */}

        <div className="grid md:grid-cols-2 gap-8 mt-10">

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <div className="flex items-center gap-4">

              <ShieldAlert className="text-red-500" size={40} />

              <div>

                <h2 className="text-2xl font-bold">
                  Disease Detection
                </h2>

                <p className="text-gray-600">
                  No disease detected in recent scan.
                </p>

              </div>

            </div>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <div className="flex items-center gap-4">

              <Bot className="text-green-600" size={40} />

              <div>

                <h2 className="text-2xl font-bold">
                  AI Assistant
                </h2>

                <p className="text-gray-600">
                  Ready to answer farmer questions.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Alerts */}

        <div className="bg-white rounded-3xl shadow-lg p-8 mt-10">

          <h2 className="text-3xl font-bold text-red-600 flex items-center gap-3">

            <Bell />

            Alerts

          </h2>

          <ul className="mt-6 space-y-4">

            <li className="bg-red-50 p-4 rounded-xl">
              🌧 Heavy rain expected tomorrow.
            </li>

            <li className="bg-yellow-50 p-4 rounded-xl">
              💧 Irrigation not required today.
            </li>

            <li className="bg-green-50 p-4 rounded-xl">
              🌾 Groundnut is the recommended crop.
            </li>

          </ul>

        </div>

        {/* Statistics */}

        <div className="bg-white rounded-3xl shadow-lg p-8 mt-10">

          <h2 className="text-3xl font-bold flex items-center gap-3 text-green-700">

            <TrendingUp />

            Farm Statistics

          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            <div className="bg-green-100 rounded-xl p-6">
              <h3 className="text-gray-600">
                AI Predictions
              </h3>
              <h2 className="text-4xl font-bold">
                18
              </h2>
            </div>

            <div className="bg-blue-100 rounded-xl p-6">
              <h3 className="text-gray-600">
                Disease Scans
              </h3>
              <h2 className="text-4xl font-bold">
                6
              </h2>
            </div>

            <div className="bg-yellow-100 rounded-xl p-6">
              <h3 className="text-gray-600">
                Weather Alerts
              </h3>
              <h2 className="text-4xl font-bold">
                12
              </h2>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default FarmerDashboard;