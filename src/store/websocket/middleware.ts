import { Action, Middleware } from "@reduxjs/toolkit";
import { WSMessage, MessageType, WSError } from "../../types/WebSocket";
import { WSStoreActions } from "./actions";
import { downloadActions } from "../Download";
import { VideoInfo } from "../../types/Download";

export const wsMiddleware: Middleware = (api) => {
  let ws: WebSocket | null = null;

  return (next) => (action) => {
    const { type } = action as { type: WSStoreActions };

    const handleWebSocketMessage = (message: MessageEvent) => {
      const parsed = JSON.parse(message.data) as WSMessage;
      switch (parsed.type) {
        case MessageType.DOWNLOAD_QUEUED:
        case MessageType.DOWNLOAD_STARTED: {
          if (parsed.type === MessageType.DOWNLOAD_QUEUED) {
            const { id } = parsed.data as { id: string };
            api.dispatch(downloadActions.setId(id));
          }
          api.dispatch(downloadActions.updateQueueStatus(parsed.type));
          break;
        }
        case MessageType.VIDEO_INFO: {
          api.dispatch(downloadActions.setInfo(parsed.data as VideoInfo));
          break;
        }
        case MessageType.DOWNLOAD_PROGRESS: {
          const { progress } = parsed.data as { progress: number };
          api.dispatch(downloadActions.updateDownloadProgress({ type: "download", percent: progress }));
          break;
        }
        case MessageType.DOWNLOAD_PROGRESS_TRANSCODING: {
          api.dispatch(downloadActions.updateDownloadProgress({ type: "transcoding" }));
          break;
        }
        case MessageType.DOWNLOAD_FINISHED: {
          const { code } = parsed.data as { code: number };
          api.dispatch(downloadActions.setResultCode(code));
          break;
        }
        case MessageType.ERROR: {
          api.dispatch(downloadActions.setError(parsed.data as WSError));
          break;
        }
      }
    };

    const handleOpen = () => {
      api.dispatch(downloadActions.setIsReady(true));
    };

    const handleClose = () => {
      api.dispatch(downloadActions.setIsReady(false));
      api.dispatch(downloadActions.cleanup());
      ws?.removeEventListener("open", handleOpen);
      ws?.removeEventListener("close", handleClose);
      ws?.removeEventListener("message", handleWebSocketMessage);
    };

    switch (type) {
      case WSStoreActions.CONNECT: {
        ws = new WebSocket(import.meta.env.VITE_WS_URL ?? "ws://localhost:1234");
        ws.addEventListener("open", handleOpen);
        ws.addEventListener("close", handleClose);
        ws.addEventListener("message", handleWebSocketMessage);
        break;
      }
      case WSStoreActions.CLOSE: {
        ws?.close();
        break;
      }
      case WSStoreActions.SEND: {
        const { payload } = action as Action & { payload: WSMessage };
        ws?.send(JSON.stringify(payload));
        break;
      }
    }

    return next(action);
  };
};
