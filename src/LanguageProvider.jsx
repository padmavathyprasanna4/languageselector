import { useMemo, useState } from "react";
import LanguageContext from "./LanguageContext";

const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en"); // "en" or "fr"

  const translations = {
    en: {
      title: "Language Selector",
      greeting: "Hello!",
      description: "This text is displayed in English.",
      englishBtn: "English",
      frenchBtn: "French",
      current: "Current Language",
    },
    fr: {
      title: "Sélecteur de langue",
      greeting: "Bonjour !",
      description: "Ce texte est affiché en français.",
      englishBtn: "Anglais",
      frenchBtn: "Français",
      current: "Langue actuelle",
    },
  };

  const value = useMemo(() => {
    return {
      language,
      setLanguage,
      t: translations[language],
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageProvider;
