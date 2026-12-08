import { useCallback, useEffect, useState } from "react";

const KEY = "trainer:progress";

export function useProgress() {
    const [progress, setProgress] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(KEY));
            return saved && Array.isArray(saved.attempts) ? { attempts: saved.attempts, resetVersion: Number(saved.resetVersion) || 0 } : { attempts: [], resetVersion: 0 };
        } catch {
            return { attempts: [] };
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(KEY, JSON.stringify(progress));
        } catch (error) {
            console.error("Не удалось сохранить прогресс", error);
        }
    }, [progress]);

    const addAttempt = useCallback((taskId, ok, details = {}) => {
        setProgress(previous => ({
            ...previous,
            attempts: [
                ...previous.attempts,
                {
                    taskId,
                    ok,
                    userAnswer: String(details.userAnswer ?? ""),
                    correctAnswer: details.correctAnswer ?? "",
                    topic: details.topic ?? "",
                    unit: details.unit ?? "",
                    work: details.work ?? "",
                    hintUsed: Boolean(details.hintUsed),
                    at: new Date().toISOString()
                }
            ]
        }));
    }, []);

    const reset = useCallback(() => setProgress(previous => ({ attempts: [], resetVersion: (previous.resetVersion || 0) + 1 })), []);

    return { progress, addAttempt, reset };
}
