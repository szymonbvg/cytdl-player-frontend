import { useContext } from "react";
import TranslationContext from "../contexts/TranslationContext";

export function useTranslation() {
  const translation = useContext(TranslationContext);
  return translation;
}
