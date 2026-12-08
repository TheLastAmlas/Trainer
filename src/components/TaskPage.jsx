import { Link, useParams } from "react-router-dom";
import { useTasks } from "../hooks/useTasks";
import { useProgressContext } from "../hooks/useProgressContext";
import TaskCard from "./TaskCard";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";

export default function TaskPage()
{
    const { id } = useParams();
    const { tasks, loading, error } = useTasks();
    const { progress } = useProgressContext();

    if (loading) return <Loader />;
    if (error) return <ErrorMessage message={error} />;

    const task = tasks.find(item => String(item.id) === String(id));

    if (!task) return <section className="page-section">
        <h2>Задача не найдена</h2>
        <p>В банке нет задачи с номером «{id}».</p>
        <Link to="/">Вернуться к списку задач</Link>
    </section>;

    const history = progress.attempts.filter(item => String(item.taskId) === String(task.id));

    return <section className="page-section">
        <p>
            <Link to="/">← К списку задач</Link>
        </p>
        <h2>Задача №{task.id}</h2>
        <TaskCard key={`${task.id}-${progress.resetVersion ?? 0}`} task={task} history={history} />
    </section>;
}
