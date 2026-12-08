import { useMemo } from "react";
import { Link } from "react-router-dom";

import { useTasks } from "../hooks/useTasks";
import { useProgressContext } from "../hooks/useProgressContext";
import { formatDateTime } from "../lib/format";

import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";
import StatsPanel from "./StatsPanel";
import ProgressBar from "./ProgressBar";

export default function StatsPage()
{
    const { tasks, loading, error } = useTasks();
    const { progress, reset } = useProgressContext();

    const statistics = useMemo(() => {
        const topics = [...new Set(tasks.map((task) => task.topic))];

        return topics.map((topic) => {
            const topicTasks = tasks.filter((task) =>
                    task.topic === topic
            );

            const topicAttempts = progress.attempts.filter(
                (attempt) =>
                    attempt.topic === topic ||
                    (
                        !attempt.topic &&
                        topicTasks.some(
                            (task) =>
                                String(task.id) === String(attempt.taskId)
                        )
                    )
            );

            const solved = new Set(
                topicAttempts.filter((attempt) =>
                    attempt.ok).map((attempt) =>
                    String(attempt.taskId))
            ).size;

            const correct = topicAttempts
                .filter((attempt) =>
                    attempt.ok
            ).length;

            return {
                topic,
                solved,
                total: topicTasks.length,
                attempts: topicAttempts.length,
                correct,
                percent: topicAttempts.length ? Math.round((correct / topicAttempts.length) * 100) : 0,
            };
        });
    }, [tasks, progress.attempts]);

    function exportCsv()
    {
        const rows = [
            [
                "Тема",
                "Номер задачи",
                "Ответ пользователя",
                "Правильный ответ",
                "Результат",
                "Дата",
            ],
        ];

        for (const attempt of progress.attempts)
        {
            const task = tasks.find(
                (item) => String(item.id) === String(attempt.taskId)
            );

            const rawUserAnswer = String(attempt.userAnswer ?? "");
            const safeUserAnswer = rawUserAnswer ? `="${rawUserAnswer.replace(/"/g, '""')}"` : "";

            rows.push([
                attempt.topic || task?.topic || "",
                attempt.taskId,
                safeUserAnswer,
                attempt.correctAnswer ?? task?.answer?.value ?? "",
                attempt.ok ? "Верно" : "Неверно",
                formatDateTime(attempt.at),
            ]);
        }

        const csv =
            "\uFEFF" + rows.map((row) =>
                    row.map((value) =>
                                `"${String(value ?? "").replace(/"/g, '""')}"`).join(";")
            ).join("\r\n");

        const url = URL.createObjectURL(
            new Blob([csv], { type: "text/csv;charset=utf-8" })
        );

        const link = document.createElement("a");
        link.href = url;
        link.download = "trainer-results.csv";
        link.click();

        URL.revokeObjectURL(url);
    }

    function resetProgress()
    {
        const confirmed = window.confirm("Сбросить все сохранённые результаты? Это действие нельзя отменить.");

        if (confirmed) reset();
    }

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    const solvedTotal = new Set(
        progress.attempts.filter((item) => item.ok).map((item) => String(item.taskId))).size;

    const correctTotal = progress.attempts.filter(
        (item) => item.ok
    ).length;

    const correctPercent = progress.attempts.length ? Math.round((correctTotal / progress.attempts.length) * 100) : 0;

    return (
        <section className="page-section" id="stats">
            <h2>Мои результаты</h2>

            <StatsPanel total={tasks.length} />

            <table className="results-table">
                <caption>Прогресс по темам</caption>

                <thead>
                <tr>
                    <th scope="col">Тема</th>
                    <th scope="col">Решено задач</th>
                    <th scope="col">Всего задач</th>
                    <th scope="col">Попыток</th>
                    <th scope="col">Верных ответов</th>
                    <th scope="col">Доля верных ответов</th>
                    <th scope="col">Прогресс</th>
                </tr>
                </thead>
                <tbody>
                {statistics.map((item) => (
                    <tr key={item.topic}>
                        <th scope="row">{item.topic}</th>
                        <td data-label="Решено задач">{item.solved}</td>
                        <td data-label="Всего задач">{item.total}</td>
                        <td data-label="Попыток">{item.attempts}</td>
                        <td data-label="Верных ответов">{item.correct}</td>
                        <td data-label="Доля верных ответов">{item.percent}%</td>
                        <td data-label="Прогресс">
                            <ProgressBar value={item.correct} max={item.attempts} label={`Доля верных ответов по теме ${item.topic}`} />
                        </td>
                    </tr>
                ))}
                </tbody>

                <tfoot>
                <tr>
                    <th scope="row">Итого</th>
                    <td data-label="Решено задач">{solvedTotal}</td>
                    <td data-label="Всего задач">{tasks.length}</td>
                    <td data-label="Попыток">{progress.attempts.length}</td>
                    <td data-label="Верных ответов">{correctTotal}</td>
                    <td data-label="Доля верных ответов">{correctPercent}%</td>
                    <td data-label="Прогресс">
                        <ProgressBar value={correctTotal} max={progress.attempts.length} label="Общая доля верных ответов" />
                    </td>
                </tr>
                </tfoot>
            </table>

            <div className="page-actions">
                <button type="button" onClick={exportCsv} disabled={!progress.attempts.length}>
                    Экспорт результатов в CSV
                </button>

                <button type="button" onClick={resetProgress}>
                    Сбросить результаты
                </button>
            </div>

            <p>
                <Link to="/">Вернуться к задачам</Link>
            </p>
        </section>
    );
}
