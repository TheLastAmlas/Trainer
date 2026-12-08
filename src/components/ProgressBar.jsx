export default function ProgressBar({ value = 0, max = 1, label = "Доля решённых задач" })
{
    return <progress value={value} max={max || 1} aria-label={label} />;
}
