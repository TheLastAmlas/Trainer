import { useMemo, useState } from "react";
import { Link, useSearchParams, useOutletContext } from "react-router-dom";
import { useEffect } from "react";
import Filters from "./Filters";
import TaskList from "./TaskList";
import ErrorMessage from "./ErrorMessage";
import Loader from "./Loader";
import { useTasks } from "../hooks/useTasks";
import { useProgressContext } from "../hooks/useProgressContext";
import { filterTasks } from "../lib/tasks";
import { createLinearVariant, createQuadraticVariant } from "../lib/variants";
import TaskCard from "./TaskCard";

export default function TrainerPage()
{
    const { tasks, loading, error } = useTasks();
    const [searchParams, setSearchParams] = useSearchParams();
    const { progress } = useProgressContext();
    const { setVisibleTasks } = useOutletContext();
    const [search, setSearch] = useState("");
    const [generatedTask, setGeneratedTask] = useState(null);
    const [variantType, setVariantType] = useState("linear");
    const filters = { subject: searchParams.get("subject") || "", topic: searchParams.get("topic") || "", level: searchParams.get("level") || "" };
    const filteredTasks = useMemo(() => {

        const currentFilters = { subject: searchParams.get("subject") || "", topic: searchParams.get("topic") || "", level: searchParams.get("level") || "" };
        const filtered = filterTasks(tasks, currentFilters);
        const query = search.trim().toLocaleLowerCase("ru");

        return query ? filtered.filter(task => `${task.title} ${task.statement} ${task.topic}`.toLocaleLowerCase("ru").includes(query)) : filtered;
    }, [tasks, searchParams, search]);

    useEffect(() => {
        setVisibleTasks(filteredTasks);
        return () => setVisibleTasks(null);
    }, [filteredTasks, setVisibleTasks]);

    function updateFilter(field, value)
    {
        const next = new URLSearchParams(searchParams);

        if (field === "reset") { next.delete("subject"); next.delete("topic"); next.delete("level"); }
        else if (value) next.set(field, value);

        else next.delete(field);
        setSearchParams(next);
    }

    function createVariant()
    {
        if (variantType === "linear")
        {
            const template = tasks.find(task => task.topic === "Линейные уравнения" && task.interface?.type === "radio")
                || tasks.find(task => task.topic === "Линейные уравнения");

            if (template) setGeneratedTask(createLinearVariant(template));

            return;
        }

        const template = tasks.find(task => task.topic === "Квадратные уравнения" && task.interface?.type === "radio")
            || tasks.find(task => task.topic === "Квадратные уравнения");

        if (template) setGeneratedTask(createQuadraticVariant(template));
    }

    if (loading) return <Loader />;
    if (error && !tasks.length) return <ErrorMessage message={error} />;

    return (
        <div className="trainer-page">
            <p>Тренажёр для учащихся <strong>7–8 классов</strong>. Решайте задачи, вводите ответы и проверяйте результат.</p>
            <section id="definitions" className="page-section">
                <h2>Основные понятия</h2>

                <dl>
                    <dt><strong>Линейное уравнение</strong></dt>
                    <dd>Уравнение вида <em>ax</em> + <em>b</em> = 0, где <em>a</em> и <em>b</em> — числа.</dd>
                    <dt><strong>Квадратное уравнение</strong></dt>
                    <dd>Уравнение вида <em>ax</em><sup>2</sup> + <em>bx</em> + <em>c</em> = 0, где <em>a</em> ≠ 0.</dd>
                    <dt><strong>Дискриминант</strong></dt>
                    <dd>Число, вычисляемое по формуле <em>D</em> = <em>b</em><sup>2</sup> − 4<em>ac</em>.</dd>
                    <dt><strong>Корень уравнения</strong></dt>
                    <dd>Значение переменной, при котором уравнение становится верным.</dd>
                    <dt><strong>Коэффициент</strong></dt>
                    <dd>Числовой множитель при переменной.</dd>
                </dl>
            </section>

            <section id="algorithm" className="page-section">
                <h2>Последовательность решения квадратного уравнения</h2>
                <ol>
                    <li>Привести уравнение к стандартному виду.</li>
                    <li>Определить коэффициенты <em>a</em>, <em>b</em> и <em>c</em>.</li>
                    <li>Вычислить дискриминант.</li>
                    <li>Определить количество действительных корней.</li>
                    <li>Найти корни, если они существуют.</li>
                    <li>Записать однозначный ответ.</li>
                </ol>
            </section>

            <section id="tasks" className="page-section">
                <h2>Задачи</h2>

                <ErrorMessage message={error} />

                <div className="toolbar">
                    <label htmlFor="task-search">Поиск по условию</label>

                    <input id="task-search" type="search" placeholder="Введите часть условия" value={search}
                           onChange={event => setSearch(event.target.value)} />

                    <button type="button" onClick={() => {
                        if (filteredTasks.length)
                            document.getElementById(`task-${filteredTasks[Math.floor(Math.random() * filteredTasks.length)].id}`)?.
                            scrollIntoView({ behavior: "smooth", block: "center" }); }} disabled={!filteredTasks.length}>
                        Случайная задача
                    </button>
                </div>

                <Filters value={filters} onChange={updateFilter} tasks={tasks} />

                <p className="filter-summary">Найдено задач: {filteredTasks.length}.
                    <Link to="/exam">Перейти к контрольной работе</Link>
                </p>

                <TaskList tasks={filteredTasks} />

                <div className="variant-generator">
                    <h3>Индивидуальный вариант</h3>

                    <p>Выберите тип уравнения, для которого нужно сформировать случайное задание.</p>

                    <label htmlFor="variant-type">Тип уравнения</label>

                    <select id="variant-type" value={variantType} onChange={event =>
                    { setVariantType(event.target.value); setGeneratedTask(null); }}>
                        <option value="linear">Линейное уравнение</option>
                        <option value="quadratic">Квадратное уравнение</option>
                    </select>

                    <p>{variantType === "linear"
                        ? "Будет создано линейное уравнение с лёгким уровнем сложности."
                        : "Будет создано квадратное уравнение со средним или сложным уровнем сложности."}</p>
                    <button type="button" onClick={createVariant}>Новый вариант</button>

                    {generatedTask && <TaskCard key={generatedTask.id} task={generatedTask} history={progress.attempts.filter(item =>
                        String(item.taskId) === String(generatedTask.id))} />}
                </div>
            </section>
        </div>
    );
}
