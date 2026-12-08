import { useEffect, useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { useTasks } from "../hooks/useTasks";
import TaskCard from "./TaskCard";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";

function sampleTasks(tasks, count)
{
    const pool = [...tasks];
    for (let index = pool.length - 1; index > 0; index--)
    {
        const other = Math.floor(Math.random() * (index + 1));
        [pool[index], pool[other]] = [pool[other], pool[index]];
    }
    return pool.slice(0, Math.min(count, pool.length));
}

export default function ExamPage()
{
    const { tasks, loading, error } = useTasks();
    const { setExamInProgress } = useOutletContext();
    const [count, setCount] = useState(5);
    const [selected, setSelected] = useState([]);
    const [answers, setAnswers] = useState({});
    const [seconds, setSeconds] = useState(20 * 60);
    const [started, setStarted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [version, setVersion] = useState(0);

    useEffect(() => {
        if (!started || finished) return undefined;

        const timer = setTimeout(() => {
            if (seconds <= 1)
            {
                setSeconds(0);
                setFinished(true);
            }
            else {
                setSeconds(seconds - 1);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [started, finished, seconds]);

    const result = useMemo(() => {

        const values = Object.values(answers);

        return {
            answered: values.length,
            correct: values.filter(item => item.ok).length,
            total: selected.length
        };
    }, [answers, selected.length]);

    const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

    useEffect(() => {

        setExamInProgress(started && !finished);

        return () => setExamInProgress(false);
    }, [started, finished, setExamInProgress]);

    function startExam()
    {
        setSelected(sampleTasks(tasks, count));
        setAnswers({});
        setSeconds(20 * 60);
        setFinished(false);
        setStarted(true);
        setVersion(value => value + 1);
    }
    function finishExam()
    {
        if (window.confirm("Завершить контрольную работу и посмотреть результат?")) setFinished(true);
    }
    if (loading) return <Loader />;
    if (error) return <ErrorMessage message={error} />;
    if (!tasks.length) return <ErrorMessage message="Банк задач пуст." />;

    return (
        <section className="page-section exam-page">
            <h2>Режим «Контрольная»</h2>
            {!started ? <>
                <p>Выберите количество случайных задач. На выполнение отводится 20 минут. Подсказки и разборы решений скрыты.</p>

                <label htmlFor="exam-count">Количество задач</label>

                <select id="exam-count" value={count} onChange={event => setCount(Number(event.target.value))}>
                    {[3, 5, 7, 10].filter(value => value <= tasks.length).map(value => <option key={value} value={value}>{value}</option>)}
                </select>

                <p><button type="button" onClick={startExam}>Начать контрольную</button></p>
            </> : <>
                <div className="exam-toolbar"><strong>Осталось времени: <span className={seconds < 60 ? "time-warning" : ""}>{clock}</span></strong><span>Отвечено: {result.answered} из {selected.length}</span>{!finished && <button type="button" onClick={finishExam}>Завершить контрольную</button>}</div>
                {finished ? <section className="exam-result" aria-live="polite"><h3>Контрольная завершена</h3><p>Правильных ответов: <strong>{result.correct}</strong> из {selected.length}.</p><p>Результат: <strong>{selected.length ? Math.round(result.correct / selected.length * 100) : 0}%</strong></p><button type="button" onClick={startExam}>Пройти ещё раз</button> <Link to="/stats">Посмотреть общую статистику</Link></section> : <>
                    <div className="cards">{selected.map(task => <TaskCard key={`${task.id}-${version}`} task={task} history={[]} hideHints onChecked={checked => setAnswers(previous => ({ ...previous, [task.id]: checked }))} />)}</div>
                    <button type="button" onClick={finishExam}>Завершить и проверить результат</button>
                </>}
            </>}
        </section>
    );
}
