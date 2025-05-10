import { RefObject, useEffect, useImperativeHandle, useState } from "react";
import "./Checkbox.css";

type CheckboxProps = {
  onCheck?: (value: boolean) => void;
  label?: string;
  id?: string;
  reference?: RefObject<CheckboxElement>;
};

export type CheckboxElement = {
  uncheck: () => void;
};

export default function Checkbox(props: CheckboxProps) {
  const [value, setValue] = useState<boolean | undefined>();

  useImperativeHandle(
    props.reference,
    () => {
      return {
        uncheck: () => {
          setValue(undefined);
        },
      };
    },
    []
  );

  useEffect(() => {
    if (value !== undefined) {
      props.onCheck?.(value);
    }
  }, [value]);

  return (
    <div
      className={`chkbx rounded ${value ?? false}`}
      id={props.id}
      onClick={() => setValue((prev) => !prev)}
    >
      <p>{props.label}</p>
    </div>
  );
}
