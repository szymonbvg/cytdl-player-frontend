import ProgressBar from "./ProgressBar/ProgressBar";
import { useTranslate } from "../hooks/useTranslate";
import { useStoreSelector } from "../hooks/store";

export default function DownloadProgress() {
  const translate = useTranslate();
  const download = useStoreSelector((state) => state.download);

  return (
    download.progress && (
      <div className="download-progress flex-center column filled">
        {Object.keys(download.progress).map((key) => (
          <div className="progress-elem">
            <p>{translate(key.toUpperCase())}</p>
            <ProgressBar value={download.progress![key].downloaded} max={download.progress![key].total} />
          </div>
        ))}
        {download.resultCode !== undefined && (
          <p>{translate(!download.resultCode ? "DOWNLOADED" : "DOWNLOAD_ERROR")}</p>
        )}
      </div>
    )
  );
}
