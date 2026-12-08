import { useEffect, useState } from "react";

export function useTasks(url = `${import.meta.env.BASE_URL}data/tasks.json`) {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function load() {
            try {
                const response = await fetch(url);

                if (!response.ok) throw new Error(`HTTP ${response.status}`);

                const data = await response.json();

                if (!Array.isArray(data.tasks)) throw new Error("Некорректный формат банка задач");

                const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

                const addBasePath = value => {
                    if (Array.isArray(value)) return value.map(addBasePath);

                    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, addBasePath(item)]));

                    if (typeof value === "string" && value.startsWith("/") && !value.startsWith("//")) return `${basePath}${value}`;
                    return value;
                };
                if (!cancelled) setTasks(data.tasks.map(addBasePath));
            } catch (loadError) {
                if (!cancelled) {
                    setError(`Не удалось загрузить банк задач: ${loadError.message}. Проверьте файл data/tasks.json.`);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        load();
        return () => { cancelled = true; };
    }, [url]);

    return { tasks, loading, error };
}
