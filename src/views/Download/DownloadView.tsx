import { useContext } from "react";
import DownloadContext from "../../contexts/DownloadContext";
import DownloadReady from "./DownloadReady";
import { useTranslate } from "../../hooks/useTranslate";
import "./index.css";
import Loading from "../../components/Loading/Loading";

export default function DownloadView() {
  const translate = useTranslate();
  const download = useContext(DownloadContext);

  return (
    <div className="flex-center filled">
      {download.isReady ? (
        <DownloadReady />
      ) : (
        <>
          <p>{translate("CONNECTING")}</p>
          <Loading />
        </>
      )}
    </div>
  );
}
