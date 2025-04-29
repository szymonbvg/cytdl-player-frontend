import { useEffect, useState } from "react";
import { Params, RouteObject, useParams } from "react-router-dom";
import { availableTranslations, routes } from "../const";

export function useCustomParams() {
  const rawParams = useParams();
  const [definedParams, setDefinedParams] = useState<string[]>([]);
  const [params, setParams] = useState<Params<string>>({ lang: "en" });

  useEffect(() => {
    let i = 0;
    let j = 0;
    const dParams: string[] = [];

    const iterateChildrens = (item: RouteObject) => {
      const paths = item.path?.split("/");
      if (paths) {
        for (const path of paths) {
          let param = path.split(":")[1];
          if (!param) continue;

          if (param.endsWith("?")) {
            param = param.substring(0, param.length - 1);
          }
          if (!dParams[j + i]) dParams.push(param);
          i++;
        }
      }
      if (!item.children) {
        i -= 1;
        j += i;
        i = 0;
        return;
      }
      for (const child of item.children) {
        iterateChildrens(child);
      }
    };

    for (const route of routes) {
      j = 0;
      iterateChildrens(route);
    }
    setDefinedParams(dParams);
  }, []);

  useEffect(() => {
    if (!rawParams["lang"] || definedParams.length <= 0) return;

    if (availableTranslations.includes(rawParams["lang"])) {
      setParams(rawParams);
      return;
    }

    const p: Record<string, string> = { lang: "en" };
    const values = Object.values(rawParams);
    const sliced = definedParams.slice(1);

    for (let i = 0; i < sliced.length; i++) {
      if (i >= values.length || !values[i]) break;
      p[sliced[i]] = values[i]!;
    }
    setParams(p);
  }, [rawParams, definedParams]);

  return params;
}
