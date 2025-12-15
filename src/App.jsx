import { useContext } from "react";
import LanguageProvider from "./LanguageProvider";
import LanguageProfile from "./LanguageProfile";
import LanguageContext from "./LanguageContext";

const Page = () => {
  const { t } = useContext(LanguageContext);

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>{t.title}</h1>
      <LanguageProfile />
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}

export default App;
