import { User, Phone, MapPin, Droplets, Sprout } from "lucide-react";

function FarmerRegister() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 px-6">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Header */}

        <div className="bg-green-600 text-white text-center py-8">

          <h1 className="text-4xl font-bold">
            🌾 Register Your Farm
          </h1>

          <p className="mt-2 text-green-100">
            Complete your profile to receive AI-powered farming recommendations.
          </p>

        </div>

        {/* Form */}

        <div className="p-10">

          <div className="grid md:grid-cols-2 gap-6">

            {/* Name */}

            <div>
              <label className="font-semibold">Farmer Name</label>

              <div className="flex items-center border rounded-xl mt-2 px-4">

                <User className="text-green-600" />

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full p-4 outline-none"
                />

              </div>
            </div>

            {/* Phone */}

            <div>
              <label className="font-semibold">Mobile Number</label>

              <div className="flex items-center border rounded-xl mt-2 px-4">

                <Phone className="text-green-600" />

                <input
                  type="text"
                  placeholder="9876543210"
                  className="w-full p-4 outline-none"
                />

              </div>
            </div>

            {/* Language */}

            <div>
              <label className="font-semibold">Language</label>

              <select className="w-full border rounded-xl mt-2 p-4">

                <option>Select Language</option>
                <option>English</option>
                <option>Tamil</option>
                <option>Telugu</option>
                <option>Hindi</option>

              </select>

            </div>

            {/* Village */}

            <div>
              <label className="font-semibold">Village</label>

              <div className="flex items-center border rounded-xl mt-2 px-4">

                <MapPin className="text-green-600" />

                <input
                  type="text"
                  placeholder="Village Name"
                  className="w-full p-4 outline-none"
                />

              </div>
            </div>

            {/* District */}

            <div>

              <label className="font-semibold">District</label>

              <input
                type="text"
                className="w-full border rounded-xl mt-2 p-4"
                placeholder="District"
              />

            </div>

            {/* State */}

            <div>

              <label className="font-semibold">State</label>

              <input
                type="text"
                className="w-full border rounded-xl mt-2 p-4"
                placeholder="State"
              />

            </div>

            {/* Land */}

            <div>

              <label className="font-semibold">Land Area (Acres)</label>

              <input
                type="number"
                className="w-full border rounded-xl mt-2 p-4"
                placeholder="2.5"
              />

            </div>

            {/* Soil */}

            <div>

              <label className="font-semibold">Soil Type</label>

              <select className="w-full border rounded-xl mt-2 p-4">

                <option>Select Soil</option>
                <option>Black Soil</option>
                <option>Red Soil</option>
                <option>Clay Soil</option>
                <option>Sandy Soil</option>

              </select>

            </div>

            {/* pH */}

            <div>

              <label className="font-semibold">Soil pH</label>

              <input
                type="number"
                className="w-full border rounded-xl mt-2 p-4"
                placeholder="6.8"
              />

            </div>

            {/* Current Crop */}

            <div>

              <label className="font-semibold">Current Crop</label>

              <div className="flex items-center border rounded-xl mt-2 px-4">

                <Sprout className="text-green-600" />

                <input
                  type="text"
                  placeholder="Groundnut"
                  className="w-full p-4 outline-none"
                />

              </div>

            </div>

            {/* Season */}

            <div>

              <label className="font-semibold">Crop Season</label>

              <select className="w-full border rounded-xl mt-2 p-4">

                <option>Kharif</option>
                <option>Rabi</option>
                <option>Zaid</option>

              </select>

            </div>

            {/* Irrigation */}

            <div>

              <label className="font-semibold">
                Irrigation Type
              </label>

              <div className="flex items-center border rounded-xl mt-2 px-4">

                <Droplets className="text-green-600" />

                <select className="w-full p-4 outline-none">

                  <option>Borewell</option>
                  <option>Canal</option>
                  <option>Rain-fed</option>
                  <option>Drip Irrigation</option>

                </select>

              </div>

            </div>

          </div>

          {/* Button */}

          <button
            className="mt-10 w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-xl font-semibold transition"
          >
            Register Farm
          </button>

        </div>

      </div>

    </div>
  );
}

export default FarmerRegister;