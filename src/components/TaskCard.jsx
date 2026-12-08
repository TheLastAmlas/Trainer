import { useState } from "react";
import TaskHeader from "./TaskHeader";
import HintBlock from "./HintBlock";
import { checkNumeric, checkText } from "../lib/check";
import { useProgressContext } from "../hooks/useProgressContext";

export default function TaskCard({ task = {}, history = [], timerPaused = false, hideHints = false, onChecked })
{
    const { addAttempt } = useProgressContext();
    const interfaceData = task.interface || {};
    const [answer, setAnswer] = useState(interfaceData.type === "range" ? String(interfaceData.value ?? interfaceData.min ?? 0) : "");
    const [unit, setUnit] = useState("");
    const [work, setWork] = useState("");
    const [hintUsed, setHintUsed] = useState(false);
    const [result, setResult] = useState(null);

    if (!task.id || !task.answer || typeof task.statement !== "string")
    {
        return <article className="card error" role="alert">Не удалось отобразить задачу: отсутствуют обязательные данные.</article>;
    }

    const attempts = history.length;
    const solved = history.some(item => item.ok);
    const outOfTries = attempts >= 3 && !solved;
    const disabled = timerPaused || solved || outOfTries || (hideHints && result !== null);
    const remainingAttempts = Math.max(0, 3 - attempts);

    function resetForm()
    {
        setAnswer(interfaceData.type === "range" ? String(interfaceData.value ?? interfaceData.min ?? 0) : "");
        setUnit("");
        setWork("");
        setHintUsed(false);
        setResult(null);
    }

    function handleSubmit(event)
    {
        event.preventDefault();
        if (disabled) return;

        let raw = answer;
        if (interfaceData.type === "range")
        {
            // Ползунок представляет количество корней: 0, 1 или 2.
            raw = answer === "0" ? "нет корней" : answer === "1" ? "1" : "2";
        }

        let checked = task.answer.type === "text"
            ? checkText(raw, task.answer.value, task.answer.accepted || [])
            : checkNumeric(raw, task.answer.value, task.answer.tolerance ?? 0.001);

        if (interfaceData.type === "number-unit" && checked.ok && unit !== task.answer.unit)
        {
            checked = { ok: false, reason: "wrong-unit" };
        }

        setResult(checked);
        if (checked.reason !== "not-a-number")
        {
            onChecked?.(checked);
            addAttempt(task.id, checked.ok, {
                userAnswer: raw,
                correctAnswer: task.answer.value,
                topic: task.topic,
                unit,
                work,
                hintUsed
            });
        }
    }

    const stateClass = result ? (result.ok ? "correct" : "wrong") : solved ? "correct" : "";
    const rangeLabel = value => value === "0" ? "0 корней" : value === "1" ? "1 корень" : "2 корня";

    return (
        <article className={`card ${stateClass}`} id={`task-${task.id}`}>
            <TaskHeader task={task} showLink={!hideHints && !task.displayNumber} />
            <p className="statement">{task.statement}</p>

            {task.media?.audio && (
                <figure>
                    <figcaption>Аудио версия задачи:</figcaption>
                    <audio controls preload="none">
                        <source src={task.media.audio.src} type={task.media.audio.type} />
                        Ваш браузер не поддерживает воспроизведение аудио.
                    </audio>
                    <a href={task.media.audio.src} download>Скачать файл</a>
                </figure>
            )}

            {!hideHints && <a className="hint-link" href={`#hint-${task.id}`}>Показать подсказку</a>}

            <form className="answer-form" onSubmit={handleSubmit} onReset={resetForm}>
                <fieldset disabled={disabled}>
                    <legend>Ваш ответ</legend>
                    <div className="field-group">
                        <label className="solution-label" htmlFor={`solution-${task.id}`}>Ход решения (необязательно)</label>
                        <textarea id={`solution-${task.id}`} name="solution" rows="2" maxLength="500" value={work} onChange={event => setWork(event.target.value)} />
                    </div>

                    <div className="answer-options">
                        {interfaceData.type === "radio" && (
                            <div className="radio-grid" role="group" aria-label={interfaceData.label || "Выберите ответ"}>
                                {interfaceData.options?.map((option, index) => (
                                    <label className="radio-item" key={index}>
                                        <input type="radio" name={`answer-${task.id}`} value={option} checked={answer === option} onChange={event => { setAnswer(event.target.value); setResult(null); }} required />
                                        {option.replace("-", "−")}
                                    </label>
                                ))}
                            </div>
                        )}

                        {(interfaceData.type === "number" || interfaceData.type === "number-unit" || interfaceData.type === "text" || !interfaceData.type) && (
                            <div className="field-group">
                                <label htmlFor={`answer-${task.id}`}>{interfaceData.label || `Ответ${task.answer.unit ? `, ${task.answer.unit}` : ""}`}</label>
                                <input
                                    id={`answer-${task.id}`}
                                    name="answer"
                                    type={task.answer.type === "text" || interfaceData.type === "text" ? "text" : "text"}
                                    inputMode={task.answer.type === "text" ? "text" : "decimal"}
                                    placeholder={interfaceData.placeholder || "Введите ответ"}
                                    value={answer}
                                    onChange={event => { setAnswer(event.target.value); setResult(null); }}
                                    required
                                />
                            </div>
                        )}

                        {interfaceData.type === "number-unit" && interfaceData.units && (
                            <div className="field-group">
                                <label htmlFor={`unit-${task.id}`}>Единица измерения</label>
                                <select id={`unit-${task.id}`} value={unit} onChange={event => setUnit(event.target.value)} required>
                                    <option value="">Выберите единицу</option>
                                    {interfaceData.units.map(([value, label], index) => <option key={index} value={value}>{label}</option>)}
                                </select>
                            </div>
                        )}

                        {interfaceData.type === "range" && (
                            <div className="field-group">
                                <label htmlFor={`answer-${task.id}`}>{interfaceData.label || "Выберите количество корней"}</label>
                                <input id={`answer-${task.id}`} type="range" min={interfaceData.min} max={interfaceData.max} step={interfaceData.step || 1} value={answer} onChange={event => { setAnswer(event.target.value); setResult(null); }} />
                                <output htmlFor={`answer-${task.id}`}>{rangeLabel(answer)}</output>
                            </div>
                        )}
                    </div>

                    {!hideHints && <label className="checkbox-item">
                        <input type="checkbox" checked={hintUsed} onChange={event => setHintUsed(event.target.checked)} />
                        Пользовался подсказкой
                    </label>}
                    <div className="form-actions">
                        <button type="submit">Проверить</button>
                        {!hideHints && <button type="reset">Очистить</button>}
                    </div>
                </fieldset>
            </form>

            {!hideHints && result && (
                <p className={`result ${result.ok ? "correct" : "wrong"}`} role="status" aria-live="polite">
                    {result.reason === "not-a-number"
                        ? "Введите корректный ответ."
                        : result.reason === "wrong-unit"
                            ? `Проверьте единицу измерения. Требуется: ${task.answer.unit}.`
                            : result.ok
                            ? "Верно!"
                            : remainingAttempts > 0
                                ? `Неверно. Осталось попыток: ${remainingAttempts}.`
                                : "Попытки исчерпаны."}
                </p>
            )}
            {solved && <p className="result correct" role="status">Задача уже решена.</p>}
            {outOfTries && !result && <p className="result wrong" role="status">Попытки исчерпаны.</p>}
            {!hideHints && <HintBlock task={task} showSolution={solved || outOfTries} />}
        </article>
    );
}
