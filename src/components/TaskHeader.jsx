import { Link } from "react-router-dom";

export default function TaskHeader({ task = {}, showLink = true })
{
    const levels = { 1: "Лёгкий", 2: "Средний", 3: "Сложный" };
    if (!task.id || !task.title) return <h3>Данные задачи неполные</h3>;
    return (
        <>
            <h3>{task.displayNumber ? `${task.displayNumber}: ` : `${task.id}. `}{task.title}</h3>
            <span className="difficulty-badge">{levels[task.level] || "Без уровня"}</span>
            {showLink && <p className="task-route-link"><Link to={`/task/${task.id}`}>Открыть отдельную страницу задачи</Link></p>}
        </>
    );
}
