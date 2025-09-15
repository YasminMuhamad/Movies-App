// LanguageContext.js
import { createContext, useState } from "react";
import en from "../Local/en";
import ar from "../Local/ar";

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("EN");

  const content = lang === "EN" ? en : ar;

  return (
    <LanguageContext.Provider value={{ lang, setLang, content }}>
      {children}
    </LanguageContext.Provider>
  );
}
