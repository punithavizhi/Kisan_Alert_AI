import { useTranslation } from "react-i18next";

function LanguageSelector() {
  const { i18n } = useTranslation();

  const changeLanguage = (event) => {
    const selectedLanguage = event.target.value;

    i18n.changeLanguage(selectedLanguage);

    localStorage.setItem("language", selectedLanguage);
  };

  return (
    <select
      value={i18n.language}
      onChange={changeLanguage}
      className="border border-green-500 rounded-lg px-3 py-2 bg-white text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-green-500"
    >
      <option value="en">🇬🇧 English</option>
      <option value="ta">🇮🇳 தமிழ்</option>
      <option value="hi">🇮🇳 हिन्दी</option>
    </select>
  );
}

export default LanguageSelector;