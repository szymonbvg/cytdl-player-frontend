import "./Loading.css";
import loadingIcon from "/loading.svg";

export default function Loading() {
  return (
    <div className="loading">
      <img src={loadingIcon} className="loading-icon" />
    </div>
  );
}
