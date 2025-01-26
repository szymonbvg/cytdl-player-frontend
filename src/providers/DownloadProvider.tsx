import { ReactNode, useEffect, useRef, useState } from "react";
import { MessageType, WSError, WSMessage } from "../types/WebSocket";
import { DownloadData, DownloadProgress, VideoInfo } from "../types/Download";
import DownloadContext from "../contexts/DownloadContext";

export default function DownloadProvider(props: { children?: ReactNode }) {
  const [status, setStatus] = useState(false);
  const [data, setData] = useState<DownloadData>({});
  const ws = useRef<WebSocket | null>(null);

  const handleWebSocketMessage = (message: MessageEvent) => {
    const parsed = JSON.parse(message.data) as WSMessage;
    switch (parsed.type) {
      case MessageType.DOWNLOAD_QUEUED:
      case MessageType.DOWNLOAD_STARTED: {
        setData((prev) => ({
          ...prev,
          queued: prev.queued === false ? false : parsed.type === MessageType.DOWNLOAD_QUEUED,
        }));
        break;
      }
      case MessageType.VIDEO_INFO: {
        setData((prev) => ({ ...prev, info: parsed.data as VideoInfo }));
        break;
      }
      case MessageType.DOWNLOAD_PROGRESS: {
        const { type, total, downloaded } = parsed.data as DownloadProgress;
        setData((prev) => {
          const progress = prev.progress ?? {};
          progress[type] = { total, downloaded };
          return { ...prev, progress };
        });
        break;
      }
      case MessageType.DOWNLOAD_FINISHED: {
        const data = parsed.data as { code: number };
        setData((prev) => ({ ...prev, resultCode: data.code }));
        break;
      }
      case MessageType.ERROR: {
        setData((prev) => ({ ...prev, error: parsed.data as WSError }));
        break;
      }
    }
  };

  const sendWebSocketMessage = (message: WSMessage) => {
    ws.current?.send(JSON.stringify(message));
  };

  const cleanup = (errorOnly?: boolean) => {
    if (errorOnly) {
      setData((prev) => ({ ...prev, error: undefined }));
      return;
    }
    setData({});
  };

  const handleOpen = () => {
    setStatus(true);
  };
  const handleClose = () => {
    setStatus(false);
    cleanup();
  };

  useEffect(() => {
    const connection = new WebSocket(import.meta.env.VITE_WS_URL ?? "ws://localhost:1234");
    connection.addEventListener("open", handleOpen);
    connection.addEventListener("close", handleClose);
    connection.addEventListener("message", handleWebSocketMessage);

    ws.current = connection;
    return () => {
      ws.current?.removeEventListener("open", handleOpen);
      ws.current?.removeEventListener("close", handleClose);
      ws.current?.removeEventListener("message", handleWebSocketMessage);
      ws.current?.close();
    };
  }, []);

  return (
    <DownloadContext.Provider
      value={{
        isReady: status,
        data,
        sendWebSocketMessage,
        cleanup,
      }}
    >
      {props.children}
    </DownloadContext.Provider>
  );
}
