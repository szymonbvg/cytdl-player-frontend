import { createRef, RefObject, useEffect, useState } from "react";
import Checkbox, { CheckboxElement } from "../Checkbox/Checkbox";
import { useStoreSelector } from "../../hooks/store";
import "./QualitySelector.css";

type QualitySelectorProps = {
  onSelect?: (quality: string) => void;
};

type QualitySelectorState = {
  quality: string;
  ref: RefObject<CheckboxElement>;
}[];

export default function QualitySelector(props: QualitySelectorProps) {
  const download = useStoreSelector((state) => state.download);
  const [state, setState] = useState<QualitySelectorState>([]);

  useEffect(() => {
    if (!download.info) return;

    setState(() => {
      const s: QualitySelectorState = [];
      for (let i = 0; i < download.info!.qualities.length; i++) {
        s[i] = { quality: download.info!.qualities[i], ref: createRef<CheckboxElement>() };
      }
      return s;
    });
  }, [download.info?.qualities]);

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
          reference={e.ref}
          key={e.quality}
          label={e.quality}
          onCheck={() => handleCheck(e.quality, i)}
        />
      ))}
    </div>
  );
}
