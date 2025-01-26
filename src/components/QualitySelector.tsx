import { createRef, RefObject, useContext, useEffect, useState } from "react";
import DownloadContext from "../contexts/DownloadContext";
import Checkbox, { CheckboxElement } from "./Checkbox";

type QualitySelectorProps = {
  onSelect?: (quality: string) => void;
};

type QualitySelectorState = {
  quality: string;
  ref: RefObject<CheckboxElement>;
}[];

export default function QualitySelector(props: QualitySelectorProps) {
  const { data } = useContext(DownloadContext);
  const [state, setState] = useState<QualitySelectorState>([]);

  useEffect(() => {
    if (!data.info) return;

    setState(() => {
      const s: QualitySelectorState = [];
      for (let i = 0; i < data.info!.qualities.length; i++) {
        s[i] = { quality: data.info!.qualities[i], ref: createRef<CheckboxElement>() };
      }
      return s;
    });
  }, [data.info?.qualities]);

  const handleCheck = (quality: string, index: number) => {
    for (let i = 0; i < state.length; i++) {
      if (i === index) continue;
      state[i].ref.current?.uncheck();
    }
    props.onSelect?.(quality);
  };

  return (
    <div className="quality-selector flex-center filled">
      {state.map((e, i) => (
        <Checkbox
          id={`quality-${i === state.length - 1 ? "last" : i}`}
          reference={e.ref}
          key={e.quality}
          label={e.quality}
          onCheck={() => handleCheck(e.quality, i)}
        />
      ))}
    </div>
  );
}
