import { useState } from "react";
import { Image, Upload, ScanSearch } from "lucide-react";
import { useTranslation } from "react-i18next";

function DiseaseDetection() {
  const { t } = useTranslation();

  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");

  const detectDisease = () => {
    if (!image) {
      alert(t("uploadImageAlert"));
      return;
    }

    // Dummy AI Result
    setResult(
      "Leaf Blight detected.\nRecommended: Apply Copper Oxychloride fungicide and avoid over-irrigation."
    );
  };

  return (
    <div className="min-h-screen bg-green-50 py-12 px-6">

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <div className="text-center">

          <ScanSearch
            size={70}
            className="mx-auto text-green-600"
          />

          <h1 className="text-4xl font-bold text-green-700 mt-5">
            {t("diseaseDetection")}
          </h1>

          <p className="text-gray-600 mt-3">
            {t("diseaseSubtitle")}
          </p>

        </div>

        <div className="mt-10">

          <label className="font-semibold">
            {t("uploadCropImage")}
          </label>

          <label className="flex items-center justify-center mt-4 border-2 border-dashed border-green-400 rounded-2xl p-10 cursor-pointer hover:bg-green-50 transition">

            <div className="text-center">

              <Image
                size={60}
                className="mx-auto text-green-600"
              />

              <p className="mt-4 text-gray-600">
                {image
                  ? image.name
                  : t("clickToUpload")}
              </p>

            </div>

            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) =>
                setImage(e.target.files[0])
              }
            />

          </label>

          <button
            onClick={detectDisease}
            className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-xl font-semibold flex justify-center items-center gap-3"
          >

            <Upload size={24} />

            {t("detectDisease")}

          </button>

          {result && (

            <div className="mt-10 bg-green-100 rounded-2xl p-6">

              <h2 className="text-2xl font-bold text-green-700">

                {t("aiDiagnosis")}

              </h2>

              <p className="mt-4 whitespace-pre-line text-gray-700 leading-7">
                {result}
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default DiseaseDetection;