import { useContext, useEffect, useState } from "react";
import DownloadContext from "../../contexts/DownloadContext";
import { DownloadOptions } from "../../types/Download";
import { MessageType } from "../../types/WebSocket";
import QualitySelector from "../../components/QualitySelector";
import DownloadProgress from "../../components/DownloadProgress";
import Input from "../../components/Input/Input";
import ErrorMessage from "../../components/ErrorMessage";
import { useTranslation } from "../../hooks/useTranslation";
import Checkbox from "../../components/Checkbox";
import Loading from "../../components/Loading/Loading";

export default function DownloadReady() {
  const { translate } = useTranslation();
  const { data, sendWebSocketMessage, cleanup } = useContext(DownloadContext);
  const [options, setOptions] = useState<DownloadOptions>({});
  const [loading, setLoading] = useState(false);

  const getInfo = (url: string) => {
    cleanup();
    setOptions({});
    setLoading(true);
    sendWebSocketMessage({
      type: MessageType.VIDEO_GET_INFO,
      data: { url },
    });
  };

  const selectQuality = (q: string) => {
    console.log(q);
    setOptions((prev) => ({
      ...prev,
      quality: prev.quality === q ? undefined : q,
    }));
  };

  const startDownload = () => {
    setLoading(true);
    sendWebSocketMessage({
      type: MessageType.START_DOWNLOAD,
      data: { ...options },
    });
  };

  useEffect(() => {
    if (data.info || data.resultCode !== undefined || data.error) {
      setLoading(false);
    }
  }, [data.info, data.resultCode, data.error]);

  return (
    <div className="download-ready flex-center column">
      <Input placeholder={translate("URL_INPUT")} onConfirm={getInfo} />
      {data.info && (
        <div className="download-form rounded column filled">
          <div className="title">
            <p>{data.info.title}</p>
          </div>
          {data.queued === undefined ? (
            <>
              <div className="flex-center filled">
                <div className="option flex-center filled">
                  <Checkbox
                    label={translate("AUDIO_ONLY")}
                    onCheck={(value) => {
                      setOptions({ audioOnly: value });
                    }}
                  />
                </div>
                {!options.audioOnly && (
                  <div className="option flex-center filled">
                    <div className="qualities flex-center filled">
                      <QualitySelector onSelect={selectQuality} />
                    </div>
                  </div>
                )}
              </div>
              <button
                className="btn rounded"
                disabled={(!options.audioOnly && !options.quality) || data.error !== undefined}
                onClick={startDownload}
              >
                {translate("DOWNLOAD")}
              </button>
            </>
          ) : data.queued ? (
            <div className="flex-center filled">
              <p>{translate("QUEUED")}</p>
            </div>
          ) : (
            <>
              {!data.progress && (
                <div className="flex-center filled">
                  <p>{translate("STARTED")}</p>
                </div>
              )}
              <DownloadProgress />
              {data.error && (
                <button className="btn rounded" onClick={startDownload}>
                  {translate("TRY_AGAIN")}
                </button>
              )}
            </>
          )}
        </div>
      )}
      {data.error && <ErrorMessage />}
      {loading && <Loading />}
    </div>
  );
}
