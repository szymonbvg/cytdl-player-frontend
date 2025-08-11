import dashjs from "dashjs";
import { RefObject, useEffect, useImperativeHandle, useRef, useState } from "react";
import { useQuery } from "../hooks/useQuery";

type PlayerProps = {
  mediaId: string;
  reference?: RefObject<HTMLVideoElement | null>;
  onCanPlay?: () => void;
};

export default function Player(props: PlayerProps) {
  const [player, _] = useState(dashjs.MediaPlayer().create());
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const query = useQuery();

  useImperativeHandle(props.reference, () => videoRef.current);

  useEffect(() => {
    if (!videoRef.current) return;

    player.extend(
      "RequestModifier",
      () => {
        return {
          modifyRequestHeader: (req: XMLHttpRequest) => {
            // req.setRequestHeader("X-Auth-Token", ...);
            return req;
          },
        };
      },
      true
    );

    player.initialize(
      videoRef.current,
      `${import.meta.env.VITE_BACKEND_URL}/dash/${props.mediaId}/manifest.mpd`,
      false
    );

    const seekTime = query.get("t");
    const parsedTime = parseInt(seekTime ?? "0");

    player.on(dashjs.MediaPlayer.events.CAN_PLAY, () => {
      if (seekTime && !isNaN(parsedTime)) {
        player.seek(parseInt(seekTime));
      }
      props.onCanPlay?.();
    });
  }, []);

  return <video ref={videoRef} style={{ height: "auto" }} className="player" controls />;
}
