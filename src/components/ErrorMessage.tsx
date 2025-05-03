import { useEffect, useState } from "react";
import { useTranslate } from "../hooks/useTranslate";
import { useStoreDispatch, useStoreSelector } from "../hooks/store";
import { downloadActions } from "../store/Download";

export default function ErrorMessage() {
  const [errMessage, setErrMessage] = useState<string>();
  const translate = useTranslate();

  const download = useStoreSelector((state) => state.download);
  const dispatch = useStoreDispatch();

  const confirm = () => {
    dispatch(downloadActions.cleanup());
    setErrMessage(undefined);
  };

  useEffect(() => {
    if (download.error) {
      setErrMessage(translate(`ERROR_CODE_${download.error.code}`));
    }
  }, [download.error]);

  return (
    errMessage && (
      <div className="error rounded" onClick={confirm}>
        <p>{errMessage}</p>
      </div>
    )
  );
}
