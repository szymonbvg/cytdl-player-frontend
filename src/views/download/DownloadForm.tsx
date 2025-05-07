import { useEffect, useState } from "react";
import { DownloadOptions } from "../../types/Download";
import { MessageType } from "../../types/WebSocket";
import QualitySelector from "../../components/QualitySelector/QualitySelector";
import DownloadProgress from "../../components/DownloadProgress";
import Input from "../../components/Input/Input";
import ErrorMessage from "../../components/ErrorMessage";
import { useTranslate } from "../../hooks/useTranslate";
import Checkbox from "../../components/Checkbox/Checkbox";
import Loading from "../../components/Loading/Loading";
import { useStoreDispatch, useStoreSelector } from "../../hooks/store";
import { downloadActions } from "../../store/Download";
import { wsSend } from "../../store/websocket/actions";

export default function DownloadForm() {
  const translate = useTranslate();
  const [options, setOptions] = useState<DownloadOptions>({});
  const [loading, setLoading] = useState(false);

  const dispatch = useStoreDispatch();
  const download = useStoreSelector((state) => state.download);

  const getInfo = (url: string) => {
    dispatch(downloadActions.cleanup());
    setOptions({});
    setLoading(true);
    dispatch(wsSend({ type: MessageType.VIDEO_GET_INFO, data: { url } }));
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
    dispatch(wsSend({ type: MessageType.START_DOWNLOAD, data: { ...options } }));
  };

  useEffect(() => {
    if (download.info || download.resultCode !== undefined || download.error) {
      setLoading(false);
    }
  }, [download.info, download.resultCode, download.error]);

  return (
    <div className="download-ready flex-center column">
      <Input placeholder={translate("URL_INPUT")} onConfirm={getInfo} disabled={loading} />
      {download.info && (
        <div className="download-form rounded column filled">
          <div className="title">
            <p>{download.info.title}</p>
          </div>
          {download.queued === undefined ? (
            <>
              <div className="flex-center filled">
                <div className="option flex-center filled">
                  <Checkbox
                    id="audio-only"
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
                disabled={(!options.audioOnly && !options.quality) || download.error !== undefined}
                onClick={startDownload}
              >
                {translate("DOWNLOAD")}
              </button>
            </>
          ) : download.queued ? (
            <div className="flex-center filled">
              <p>{translate("QUEUED")}</p>
            </div>
          ) : (
            <>
              {!download.progress && (
                <div className="flex-center filled">
                  <p>{translate("STARTED")}</p>
                </div>
              )}
              <DownloadProgress />
              {download.error && (
                <button className="btn rounded" onClick={startDownload}>
                  {translate("TRY_AGAIN")}
                </button>
              )}
            </>
          )}
        </div>
      )}
      <ErrorMessage />
      <Loading status={loading} />
    </div>
  );
}
