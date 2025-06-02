import ProgressBar from "../../components/ProgressBar/ProgressBar";
import { useTranslate } from "../../hooks/useTranslate";
import { useStoreSelector } from "../../hooks/store";

export default function DownloadProgress() {
  const translate = useTranslate();
  const download = useStoreSelector((state) => state.download);

  return (
    <div className="download-progress flex-center column filled">
      {download.progress?.percent !== undefined && (
        <div className="progress-elem">
          <p>{translate("DOWNLOAD_PROGRESS")}</p>
          <ProgressBar value={download.progress.percent} />
        </div>
      )}
      {download.progress?.type === "encoding" && download.resultCode === undefined && (
        <p>{translate("ENCODING")}</p>
      )}
      {download.resultCode !== undefined && (
        <p>{translate(!download.resultCode ? "DOWNLOADED" : "DOWNLOAD_ERROR")}</p>
      )}
    </div>
  );
}
