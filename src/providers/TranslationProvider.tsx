import axios from "axios";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import TranslationContext from "../contexts/TranslationContext";
import { useCustomParams } from "../hooks/useCustomParams";

export default function TranslationProvider() {
  const { lang } = useCustomParams();
  const [translation, setTranslation] = useState<Record<string, string>>({});

  const translate = (value: string): string => {
    return translation[value];
  };

  useEffect(() => {
    axios.get(`/${lang}.json`).then((res) => {
      if (typeof res.data === "object") {
        setTranslation(res.data);
      }
    });
  }, [lang]);

  return (
    <TranslationContext.Provider value={{ translate }}>
      <Outlet />
    </TranslationContext.Provider>
  );
}
