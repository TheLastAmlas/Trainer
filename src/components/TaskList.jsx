import { memo, useMemo } from "react";
import TaskCard from "./TaskCard";
import { useProgressContext } from "../hooks/useProgressContext";

function TaskList({ tasks, resetVersion = 0, timerPaused = false })
{
    const { progress } = useProgressContext();

    const attemptsByTask = useMemo(() => {
        const grouped = new Map();
        for (const attempt of progress.attempts)
        {
            const key = String(attempt.taskId);
            if (!grouped.has(key)) grouped.set(key, []);
            grouped.get(key).push(attempt);
        }
        return grouped;
    }, [progress.attempts]);

    if (!tasks.length) return <p>По заданным условиям задач нет.</p>;

    return (
        <div className="cards" id="cards">
            {tasks.map(task => (
                <TaskCard
                    key={`${task.id}-${progress.resetVersion ?? resetVersion}`}
                    task={task}
                    history={attemptsByTask.get(String(task.id)) || []}
                    timerPaused={timerPaused}
                />
            ))}
        </div>
    );
}

export default memo(TaskList);
