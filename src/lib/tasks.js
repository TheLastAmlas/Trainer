export function filterTasks(tasks, filters) {
    return tasks.filter(task =>
        (!filters.subject || task.subject === filters.subject) &&
        (!filters.topic || task.topic === filters.topic) &&
        (!filters.level || String(task.level) === String(filters.level))
    );
}
