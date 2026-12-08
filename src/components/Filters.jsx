import { useMemo } from "react";

const defaultFilters = { subject: "", topic: "", level: "" };

export default function Filters({ value = defaultFilters, onChange = () => {}, tasks = [] })
{
    const subjects = useMemo(() => [...new Set(tasks.map(task => task.subject))], [tasks]);
    const topics = useMemo(
        () => [...new Set(tasks.map(task => task.topic))].sort((a, b) => a.localeCompare(b, "ru")),
        [tasks]
    );

    function update(field, nextValue)
    {
        onChange(field, nextValue);
    }

    return (
        <div className="filters" role="group" aria-label="Фильтры задач">
            <label htmlFor="filter-subject">Предмет</label>

            <select id="filter-subject" value={value.subject} onChange={event => update("subject", event.target.value)}>

                <option value="">Все предметы</option>

                {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject === "math" ? "Математика" : subject}</option>
                ))}
            </select>

            <label htmlFor="filter-topic">Тема</label>

            <select id="filter-topic" value={value.topic} onChange={event => update("topic", event.target.value)}>
                <option value="">Все темы</option>
                {topics.map(topic => <option key={topic} value={topic}>{topic}</option>)}
            </select>

            <label htmlFor="filter-level">Уровень</label>

            <select id="filter-level" value={value.level} onChange={event => update("level", event.target.value)}>
                <option value="">Любой уровень</option>
                <option value="1">Лёгкий</option>
                <option value="2">Средний</option>
                <option value="3">Сложный</option>
            </select>

            <button type="button" onClick={() => onChange("reset")}>Сбросить</button>
        </div>
    );
}
