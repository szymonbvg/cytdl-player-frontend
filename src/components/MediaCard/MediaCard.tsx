import "./MediaCard.css"
import { Link } from "react-router-dom";
import { useCustomParams } from "../../hooks/useCustomParams";
import { MediaData } from "../../types/Media";

export default function MediaCard(props: { data: MediaData }) {
  const { media, lang } = useCustomParams();

  const getFormattedDate = (createdAt: number) => {
    const date = new Date(createdAt);
    return date.toISOString().split("T")[0];
  };

  return (
    <Link className="media-card" to={`/${lang}/${media}/${props.data.mediaId}`}>
      <div className="thumbnail">
        <img src="xyz" />
      </div>
      <div className="media-info">
        <p className="media-title">{props.data.title}</p>
        <p className="media-date">{getFormattedDate(props.data.createdAt)}</p>
      </div>
    </Link>
  );
}
