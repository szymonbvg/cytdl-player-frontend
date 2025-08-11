import { useEffect, useState } from "react";
import { Params, useParams } from "react-router-dom";
import { availableTranslations } from "../const";

export function useParamsWithLang() {
  const rawParams = useParams();
  const [params, setParams] = useState<Params<string>>({ lang: "en" });

  useEffect(() => {
    const { lang } = rawParams;
    if (lang && availableTranslations.includes(lang)) {
      setParams(rawParams);
      return;
    }
    setParams({ ...rawParams, lang: "en" });
  }, [rawParams]);

  return params;
}
