import { useContext } from "react";
import DownloadProvider from "../../providers/DownloadProvider";
import DownloadContext from "../../contexts/DownloadContext";
import DownloadReady from "./DownloadReady";
import { useTranslation } from "../../hooks/useTranslation";
import "./index.css";
import Loading from "../../components/Loading/Loading";

export default function DownloadView() {
  const { translate } = useTranslation();
  const download = useContext(DownloadContext);

  return (
    <DownloadProvider>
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
    </DownloadProvider>
  );
}
