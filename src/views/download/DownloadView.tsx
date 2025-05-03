import "./index.css";
import { useEffect } from "react";
import DownloadForm from "./DownloadForm";
import { useTranslate } from "../../hooks/useTranslate";
import Loading from "../../components/Loading/Loading";
import { useStoreDispatch, useStoreSelector } from "../../hooks/store";
import { wsClose, wsConnect } from "../../store/websocket/actions";

export default function DownloadView() {
  const translate = useTranslate();
  const download = useStoreSelector((state) => state.download);
  const dispatch = useStoreDispatch();

  useEffect(() => {
    dispatch(wsConnect());
    return () => {
      console.log('ws close');
      dispatch(wsClose());
    };
  }, []);

  return (
    <div className="flex-center filled">
      {download.isReady ? (
        <DownloadForm />
      ) : (
        <>
          <p>{translate("CONNECTING")}</p>
          <Loading />
        </>
      )}
    </div>
  );
}
