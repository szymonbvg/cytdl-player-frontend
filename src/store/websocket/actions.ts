import { createAction } from "@reduxjs/toolkit";
import { WSMessage } from "../../types/WebSocket";

export enum WSStoreActions {
  CONNECT = "ws_connect",
  CLOSE = "ws_close",
  SEND = "ws_send",
}

export const wsConnect = createAction(WSStoreActions.CONNECT);
export const wsClose = createAction(WSStoreActions.CLOSE);
export const wsSend = createAction(WSStoreActions.SEND, (msg: WSMessage) => ({ payload: msg }));
