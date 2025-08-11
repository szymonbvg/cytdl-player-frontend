import ProgressBar from "../../components/ProgressBar/ProgressBar";
import { useTranslate } from "../../hooks/useTranslate";
import { useStoreSelector } from "../../hooks/store";
import axios from "axios";
import { useState } from "react";

export default function DownloadProgress() {
  const [cancelError, setCancelError] = useState<boolean | undefined>();

  const translate = useTranslate();
  const download = useStoreSelector((state) => state.download);

  const cancelDownload = () => {
    setCancelError(false);
    axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/download/cancel`, { id: download.id }).catch(() => {
      setCancelError(true);
    });
  };

  return (
    <div className="download-progress flex-center column filled">
      {download.progress?.percent !== undefined && download.resultCode === undefined && (
        <div className="progress-elem">
          <p>{translate("DOWNLOAD_PROGRESS")}</p>
          <ProgressBar value={download.progress.percent} />
        </div>
      )}
      {download.resultCode === undefined && (
        <>
          {download.progress?.type === "transcoding" && <p>{translate("TRANSCODING")}</p>}
          <button onClick={cancelDownload} disabled={cancelError === false} className="btn rounded">
            {translate("CANCEL")}
          </button>
          {cancelError && <p>{translate("CANCEL_FAILED")}</p>}
        </>
      )}
      {download.resultCode !== undefined && (
        <p>
          {translate(
            !download.resultCode
              ? "DOWNLOADED"
              : `DOWNLOAD_${download.resultCode === 130 ? "CANCELED" : "ERROR"}`
          )}
        </p>
      )}
    </div>
  );
}
