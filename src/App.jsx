import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import FarmerRegister from "./pages/FarmerRegister";
import FarmerDashboard from "./pages/FarmerDashboard";
import CropRecommendation from "./pages/CropRecommendation";
import DiseaseDetection from "./pages/DiseaseDetection";
import WeatherAlerts from "./pages/WeatherAlerts";
import VoiceAssistant from "./pages/VoiceAssistant";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Farmer Registration */}
        <Route path="/register" element={<FarmerRegister />} />

        {/* Farmer Dashboard */}
        <Route path="/dashboard" element={<FarmerDashboard />} />

        {/* AI Crop Recommendation */}
        <Route path="/crop" element={<CropRecommendation />} />

        {/* AI Disease Detection */}
        <Route path="/disease" element={<DiseaseDetection />} />

        {/* Weather & Irrigation Alerts */}
        <Route path="/weather" element={<WeatherAlerts />} />

        {/* AI Voice Assistant */}
        <Route path="/voice" element={<VoiceAssistant />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;