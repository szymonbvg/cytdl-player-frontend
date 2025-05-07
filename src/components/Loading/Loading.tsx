import "./Loading.css";
import loadingIcon from "/loading.svg";

type LoadingProps = {
  status?: boolean;
  label?: string;
};

export default function Loading({ status = true, label }: LoadingProps) {
  return status ? (
    <div className="loading">
      {label && <p>{label}</p>}
      <img src={loadingIcon} className="loading-icon" />
    </div>
  ) : null;
}
