import { useContext } from "react";
import LanguageContext from "./LanguageContext";

const LanguageProfile = () => {
  const ctx = useContext(LanguageContext);

  if (!ctx) {
    return <p>LanguageProfile must be used inside LanguageProvider.</p>;
  }

  const { language, setLanguage, t } = ctx;

  return (
    <div style={{ marginTop: 20 }}>
      <h2>{t.greeting}</h2>
      <p>{t.description}</p>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => setLanguage("en")} style={{ marginRight: 10 }}>
          {t.englishBtn}
        </button>

        <button onClick={() => setLanguage("fr")}>{t.frenchBtn}</button>
      </div>

      <p style={{ marginTop: 12 }}>
        {t.current}: <b>{language === "en" ? "English" : "French"}</b>
      </p>
    </div>
  );
};

export default LanguageProfile;
