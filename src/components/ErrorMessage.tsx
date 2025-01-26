import { useContext, useEffect, useState } from "react";
import DownloadContext from "../contexts/DownloadContext";
import TranslationContext from "../contexts/TranslationContext";

export default function ErrorMessage() {
  const { data, cleanup } = useContext(DownloadContext);
  const { translate } = useContext(TranslationContext);
  const [errMessage, setErrMessage] = useState<string>();

  const confirm = () => {
    cleanup(true);
    setErrMessage(undefined);
  };

  useEffect(() => {
    if (data.error) {
      setErrMessage(translate(`ERROR_CODE_${data.error.code}`));
    }
  }, [data.error]);

  return (
    errMessage && (
      <div className="error rounded" onClick={confirm}>
        <p>{errMessage}</p>
      </div>
    )
  );
}
