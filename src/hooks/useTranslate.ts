import { useContext } from "react";
import TranslationContext from "../contexts/TranslationContext";

export function useTranslate() {
  const translation = useContext(TranslationContext);
  return translation.translate;
}
