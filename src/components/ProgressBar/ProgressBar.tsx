import "./ProgressBar.css";

type ProgressBarProps = {
  value?: number;
  max?: number;
};

export default function ProgressBar(props: ProgressBarProps) {
  return (
    <div className="progressbar">
      <div
        className="progress-value"
        style={{ width: `${((props.value ?? 0) / (props.max ?? 100)) * 100}%` }}
      />
    </div>
  );
}
