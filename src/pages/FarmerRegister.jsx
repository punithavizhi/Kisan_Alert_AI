import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

function FarmerRegister() {
  const [formData, setFormData] = useState({
    farmerName: "",
    mobileNumber: "",
    language: "",
    village: "",
    district: "",
    state: "",
    landArea: "",
    soilType: "",
    soilPH: "",
    currentCrop: "",
    cropSeason: "",
    irrigationType: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "farmers"), formData);

      alert("✅ Farmer Registered Successfully!");

      setFormData({
        farmerName: "",
        mobileNumber: "",
        language: "",
        village: "",
        district: "",
        state: "",
        landArea: "",
        soilType: "",
        soilPH: "",
        currentCrop: "",
        cropSeason: "",
        irrigationType: "",
      });
    } catch (error) {
      console.error(error);
      alert("❌ Error saving data");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-10 px-5">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
          🌾 Farmer Registration
        </h1>

        <form
          onSubmit={handleRegister}
          className="grid md:grid-cols-2 gap-5"
        >

          <input
            type="text"
            name="farmerName"
            placeholder="Farmer Name"
            value={formData.farmerName}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="mobileNumber"
            placeholder="Mobile Number"
            value={formData.mobileNumber}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          >
            <option value="">Select Language</option>
            <option>English</option>
            <option>தமிழ்</option>
            <option>हिन्दी</option>
          </select>

          <input
            type="text"
            name="village"
            placeholder="Village"
            value={formData.village}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="district"
            placeholder="District"
            value={formData.district}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="landArea"
            placeholder="Land Area (Acres)"
            value={formData.landArea}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <select
            name="soilType"
            value={formData.soilType}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Soil</option>
            <option>Black Soil</option>
            <option>Red Soil</option>
            <option>Clay Soil</option>
            <option>Sandy Soil</option>
          </select>

          <input
            type="number"
            name="soilPH"
            placeholder="Soil pH"
            value={formData.soilPH}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="currentCrop"
            placeholder="Current Crop"
            value={formData.currentCrop}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <select
            name="cropSeason"
            value={formData.cropSeason}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Season</option>
            <option>Kharif</option>
            <option>Rabi</option>
            <option>Zaid</option>
          </select>

          <select
            name="irrigationType"
            value={formData.irrigationType}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Irrigation</option>
            <option>Borewell</option>
            <option>Canal</option>
            <option>Rain-fed</option>
            <option>Drip Irrigation</option>
          </select>

          <button
            type="submit"
            className="md:col-span-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold transition"
          >
            Register Farm
          </button>

        </form>

      </div>
    </div>
  );
}

export default FarmerRegister;