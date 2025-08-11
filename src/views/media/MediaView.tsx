import "./index.css";
import { useCallback, useEffect, useRef, useState } from "react";
import Player from "../../components/Player";
import { useStoreSelector } from "../../hooks/store";
import { getFormattedDate } from "../../util/Common";
import { useParamsWithLang } from "../../hooks/useParamsWithLang";
import { useTranslate } from "../../hooks/useTranslate";
import { useWindowSize } from "../../hooks/useWindowSize";
import axios, { AxiosError, HttpStatusCode, isAxiosError } from "axios";
import { MediaData } from "../../types/Media";

export default function MediaView() {
  const common = useStoreSelector((state) => state.common);
  const { id } = useParamsWithLang();
  const translate = useTranslate();
  const windowSize = useWindowSize();

  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLVideoElement>(null);

  const [infoPadding, setInfoPadding] = useState(0);
  const [mediaData, setMediaData] = useState(common.selectedMediaData);
  const [responseStatus, setResponseStatus] = useState<HttpStatusCode>(HttpStatusCode.Ok);

  const calculatePadding = useCallback(() => {
    if (!playerContainerRef.current || !playerRef.current) return;

    setInfoPadding(
      Math.floor(
        (playerContainerRef.current.getBoundingClientRect().width -
          playerRef.current.getBoundingClientRect().width) /
          2
      )
    );
  }, []);

  useEffect(() => {
    calculatePadding();
  }, [windowSize, common.sidebarVisible]);

  useEffect(() => {
    if (mediaData || !id) return;

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/media/${id}`)
      .then((res) => {
        setResponseStatus(res.status);
        const { title, createdAt, isPublic } = res.data as MediaData;
        setMediaData({ title, createdAt, isPublic, mediaId: id });
      })
      .catch((err: Error | AxiosError) => {
        if (!isAxiosError(err)) return;
        setResponseStatus((err as AxiosError).response?.status ?? HttpStatusCode.BadRequest);
      });
  }, [mediaData, id]);

  return (
    <div className="media-container">
      {id && responseStatus >= 200 && responseStatus < 300 ? (
        <div className="media-view">
          <div ref={playerContainerRef} className="player-container">
            <Player reference={playerRef} mediaId={id} onCanPlay={calculatePadding} />
          </div>
          <div
            style={{ padding: windowSize.width <= 1000 ? "16px" : `16px ${infoPadding}px` }}
            className="media-info"
          >
            <div className="media-title">
              {mediaData ? (
                <p>{mediaData.title}</p>
              ) : (
                <span style={{ width: "50%" }} className="loading-placeholder" />
              )}
            </div>
            <div className="media-meta flex-center">
              {mediaData ? (
                <div className="privacy-tag">
                  <p>{mediaData.isPublic ? translate("PUBLIC") : translate("PRIVATE")}</p>
                </div>
              ) : (
                <span className="loading-placeholder" />
              )}
              <div className="media-date">
                {mediaData ? (
                  <p>{getFormattedDate(mediaData.createdAt)}</p>
                ) : (
                  <span className="loading-placeholder" />
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-center filled">
          {!id ? (
            <p>{translate("INVALID_ID")}</p>
          ) : responseStatus === HttpStatusCode.Unauthorized ? (
            <p>{translate("UNAUTHORIZED")}</p>
          ) : responseStatus === HttpStatusCode.NotFound ? (
            <p>{translate("NO_CONTENT")}</p>
          ) : (
            <p>{translate("ERROR_CODE_1")}</p>
          )}
        </div>
      )}
    </div>
  );
}
