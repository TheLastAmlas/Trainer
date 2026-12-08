import { useContext } from "react";
import { ProgressContext } from "../context/ProgressContext";

export function useProgressContext() {
    const context = useContext(ProgressContext);
    if (!context) throw new Error("useProgressContext должен вызываться внутри ProgressProvider");
    return context;
}
