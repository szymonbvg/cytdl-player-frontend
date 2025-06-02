import "./ProgressBar.css";

export default function ProgressBar(props: { value: number }) {
  return (
    <div className="progressbar">
      <div className="progress-value" style={{ width: `${props.value}%` }} />
    </div>
  );
}
