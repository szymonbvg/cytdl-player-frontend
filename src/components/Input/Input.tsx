import { useRef } from "react";
import { useTranslate } from "../../hooks/useTranslate";
import "./Input.css";

type InputProps = {
  onConfirm?: (value: string) => void;
  placeholder?: string;
  buttonLabel?: string;
  disabled?: boolean;
};

export default function Input(props: InputProps) {
  const translate = useTranslate();
  const urlInput = useRef<HTMLInputElement>(null);

  const handleConfirm = () => {
    if (urlInput.current?.value && !props.disabled) {
      props.onConfirm?.(urlInput.current.value);
    }
  };

  const handleKeyUp = (evt: React.KeyboardEvent) => {
    if (evt.key.toLowerCase() === "enter") {
      urlInput.current?.blur();
      handleConfirm();
    }
  };

  return (
    <div className="input">
      <div className="input-field">
        <input ref={urlInput} placeholder={props.placeholder} onKeyUp={handleKeyUp} />
      </div>
      <div className="input-confirm">
        <button className="btn" onClick={handleConfirm} disabled={props.disabled}>
          {props.buttonLabel ?? translate("CONTINUE")}
        </button>
      </div>
    </div>
  );
}
