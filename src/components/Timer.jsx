import { forwardRef, useEffect, useImperativeHandle, useState } from "react";

const Timer = forwardRef(function Timer({ onPauseChange }, ref) {
    const [seconds, setSeconds] = useState(0);
    const [paused, setPaused] = useState(false);

    useImperativeHandle(ref, () => ({
        reset() {
            setSeconds(0);
            setPaused(false);
        }
    }), []);

    useEffect(() => {
        if (paused) return undefined;
        const intervalId = setInterval(() => setSeconds(previous => previous + 1), 1000);
        return () => clearInterval(intervalId);
    }, [paused]);

    useEffect(() => {
        onPauseChange?.(paused);
    }, [paused, onPauseChange]);

    const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
    const remainder = String(seconds % 60).padStart(2, "0");

    return (
        <div className="timer" aria-live="polite">
            <strong>Время занятия: <span>{minutes}:{remainder}</span></strong>
            <button type="button" onClick={() => setPaused(value => !value)}>{paused ? "Продолжить" : "Пауза"}</button>
            <button type="button" onClick={() => { setSeconds(0); setPaused(false); }}>Сброс</button>
        </div>
    );
});

export default Timer;
