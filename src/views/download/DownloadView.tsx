import "./index.css";
import { useEffect, useState } from "react";
import { useTranslate } from "../../hooks/useTranslate";
import Loading from "../../components/Loading/Loading";
import { useStoreDispatch, useStoreSelector } from "../../hooks/store";
import { wsClose, wsConnect, wsSend } from "../../store/websocket/actions";
import Input from "../../components/Input/Input";
import { MessageType } from "../../types/WebSocket";
import DownloadOptions from "./DownloadOptions";
import DownloadStatusSection from "./DownloadStatusSection";
import DownloadProgress from "./DownloadProgress";
import ErrorMessage from "../../components/ErrorMessage";

export default function DownloadView() {
  const [newSessionData, setNewSessionData] = useState<{ newUrl?: string; prevClosed: boolean }>({
    prevClosed: false,
  });
  const [loading, setLoading] = useState(true);
  const download = useStoreSelector((state) => state.download);
  const translate = useTranslate();
  const dispatch = useStoreDispatch();

  const getInfo = (url: string) => {
    if (download.info) {
      dispatch(wsClose());
      setNewSessionData((prev) => ({ ...prev, newUrl: url }));
      return;
    }
    setLoading(true);
    dispatch(wsSend({ type: MessageType.VIDEO_GET_INFO, data: { url } }));
  };

  const startDownload = () => {
    setLoading(true);
    dispatch(wsSend({ type: MessageType.START_DOWNLOAD, data: { ...download.userOptions } }));
  };

  useEffect(() => {
    dispatch(wsConnect());
    return () => {
      dispatch(wsClose());
    };
  }, []);

  useEffect(() => {
    if (!download.isReady) {
      setLoading(true);
    }

    if (!download.isReady && newSessionData.newUrl) {
      dispatch(wsConnect());
      setNewSessionData((prev) => ({ ...prev, prevClosed: true }));
    }

    if (download.isReady) {
      if (newSessionData.prevClosed && newSessionData.newUrl) {
        setLoading(true);
        setNewSessionData({ prevClosed: false });
        dispatch(wsSend({ type: MessageType.VIDEO_GET_INFO, data: { url: newSessionData.newUrl } }));
      } else {
        setLoading(false);
      }
    }
  }, [download.isReady]);

  useEffect(() => {
    if (download.info || download.resultCode !== undefined || download.error) {
      setLoading(false);
    }
  }, [download.info, download.resultCode, download.error]);

  return (
    <div className="flex-center filled">
      <div className="download-view flex-center column">
        <Input placeholder={translate("URL_INPUT")} onConfirm={getInfo} disabled={loading} />
        {download.info && (
          <div className="download-flow rounded column filled">
            <div className="title">
              <p>{download.info.title}</p>
            </div>
            {download.queued === undefined && <DownloadOptions onDownloadStart={startDownload} />}
            {download.queued && <DownloadStatusSection status="queued" />}
            {download.queued === false && (
              <>
                {!download.progress && <DownloadStatusSection status="started" />}
                {download.progress && <DownloadProgress />}
                {download.error && <button className="btn rounded" onClick={startDownload}></button>}
              </>
            )}
          </div>
        )}
        <ErrorMessage />
        {download.isReady && <Loading status={loading} />}
        {!download.isReady && <Loading label={translate("CONNECTING")} />}
      </div>
    </div>
  );
}
