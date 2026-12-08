import { memo, useMemo } from "react";
import { useProgressContext } from "../hooks/useProgressContext";
import ProgressBar from "./ProgressBar";

function StatsPanel({ total = 0 })
{
    const { progress } = useProgressContext();

    const statistics = useMemo(() => {
        const attempts = progress.attempts;
        const solved = new Set(attempts.filter(attempt => attempt.ok).map(attempt => attempt.taskId)).size;
        const correct = attempts.filter(attempt => attempt.ok).length;
        const accuracy = attempts.length ? Math.round(correct / attempts.length * 100) : 0;
        return { solved, attempts: attempts.length, accuracy };
    }, [progress.attempts]);

    return (
        <section className="stats-panel" aria-label="Статистика">
            <p>Решено: <strong>{statistics.solved}</strong> из {total}</p>
            <p>Попыток: <strong>{statistics.attempts}</strong></p>
            <p>Верных ответов: <strong>{statistics.accuracy}%</strong></p>
            <ProgressBar value={statistics.solved} max={total} />
        </section>
    );
}

export default memo(StatsPanel);
