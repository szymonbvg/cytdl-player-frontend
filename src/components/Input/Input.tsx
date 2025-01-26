import { useContext, useEffect, useRef, useState } from "react";
import { useTranslation } from "../../hooks/useTranslation";
import DownloadContext from "../../contexts/DownloadContext";
import "./Input.css";

type InputProps = {
  onConfirm?: (value: string) => void;
  placeholder?: string;
  widthScale?: number;
  maxWidthPx?: number;
};

type InputState = {
  value: string;
  confirmed: string;
};

export default function Input(props: InputProps) {
  const { data } = useContext(DownloadContext);
  const { translate } = useTranslation();
  const urlInput = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<InputState>({ value: "", confirmed: "" });

  const handleConfirm = () => {
    if (urlInput.current?.value && state.value !== state.confirmed) {
      setState((prev) => ({ ...prev, confirmed: prev.value }));
      props.onConfirm?.(urlInput.current.value);
    }
  };

  const handleKeyUp = (evt: React.KeyboardEvent) => {
    if (evt.key.toLowerCase() === "enter") {
      urlInput.current?.blur();
      handleConfirm();
    }
  };

  useEffect(() => {
    if (data.error && !data.info) {
      setState((prev) => ({ ...prev, confirmed: "" }));
    }
  }, [data.error]);

  return (
    <div className="input">
      <div className="input-field">
        <input
          ref={urlInput}
          placeholder={props.placeholder}
          onKeyUp={handleKeyUp}
          onChange={(e) => setState((prev) => ({ ...prev, value: e.target.value }))}
        />
      </div>
      <div className="input-confirm">
        <button
          className="btn"
          disabled={state.value === state.confirmed || !urlInput.current?.value}
          onClick={handleConfirm}
        >
          {translate("CONTINUE")}
        </button>
      </div>
    </div>
  );
}
