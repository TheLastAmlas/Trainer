import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        let stored = null;
        try {
            stored = localStorage.getItem(key);
            if (stored === null) return initialValue;
            return JSON.parse(stored);
        } catch {
            return stored === null ? initialValue : stored;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Не удалось сохранить значение ${key}`, error);
        }
    }, [key, value]);

    return [value, setValue];
}
