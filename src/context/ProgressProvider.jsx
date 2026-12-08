import { ProgressContext } from "./ProgressContext";
import { useProgress } from "../hooks/useProgress";

export function ProgressProvider({ children }) {
    const value = useProgress();
    return (
        <ProgressContext.Provider value={value}>
            {children}
        </ProgressContext.Provider>
    );
}
