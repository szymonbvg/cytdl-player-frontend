import { useContext } from "react";
import DownloadContext from "../contexts/DownloadContext";
import ProgressBar from "./ProgressBar/ProgressBar";
import { useTranslation } from "../hooks/useTranslation";

export default function DownloadProgress() {
  const { translate } = useTranslation();
  const { data } = useContext(DownloadContext);

  return (
    data.progress && (
      <div className="download-progress flex-center column filled">
        {Object.keys(data.progress).map((key) => (
          <div className="progress-elem">
            <p>{translate(`${key.toUpperCase()}_STREAM`)}</p>
            <ProgressBar value={data.progress![key].downloaded} max={data.progress![key].total} />
          </div>
        ))}
        {data.resultCode !== undefined && (
          <p>{translate(!data.resultCode ? "DOWNLOADED" : "DOWNLOAD_ERROR")}</p>
        )}
      </div>
    )
  );
}
