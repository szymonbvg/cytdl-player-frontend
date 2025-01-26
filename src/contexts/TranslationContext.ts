import { createContext } from "react";

const TranslationContext = createContext<{
  translate: (value: string) => string;
}>({ translate: () => "" });
export default TranslationContext;
