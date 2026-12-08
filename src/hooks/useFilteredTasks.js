import { useCallback, useMemo, useState } from "react";
import { filterTasks } from "../lib/tasks";

const initialFilters = { subject: "", topic: "", level: "" };

export function useFilteredTasks(tasks) {
    const [filters, setFilters] = useState(initialFilters);
    const [search, setSearch] = useState("");

    const filteredTasks = useMemo(() => {
        const filtered = filterTasks(tasks, filters);
        const normalizedSearch = search.trim().toLocaleLowerCase("ru");

        return normalizedSearch
            ? filtered.filter(task =>
                `${task.title} ${task.statement} ${task.topic}`.toLocaleLowerCase("ru").includes(normalizedSearch)
            )
            : filtered;
    }, [tasks, filters, search]);

    const updateFilter = useCallback((field, value) => {
        setFilters(previous => ({ ...previous, [field]: value }));
    }, []);

    const resetFilters = useCallback(() => setFilters(initialFilters), []);

    return { filteredTasks, filters, updateFilter, resetFilters, search, setSearch };
}
