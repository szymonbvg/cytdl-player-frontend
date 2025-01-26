import { createContext } from "react";
import { DownloadData } from "../types/Download";
import { WSMessage } from "../types/WebSocket";

type DownloadContextType = {
  sendWebSocketMessage: (msg: WSMessage) => void;
  cleanup: (errorOnly?: boolean) => void;
  isReady: boolean;
  data: DownloadData;
};

const DownloadContext = createContext<DownloadContextType>({
  sendWebSocketMessage: () => {},
  cleanup: () => {},
  isReady: false,
  data: {},
});
export default DownloadContext;
