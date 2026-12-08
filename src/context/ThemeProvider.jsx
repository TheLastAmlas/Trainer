import { useEffect } from "react";
import { ThemeContext } from "./ThemeContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useLocalStorage("trainer:theme", "auto");

    useEffect(() => {
        const root = document.documentElement;
        if (!["auto", "light", "dark"].includes(theme)) {
            setTheme("auto");
            return;
        }

        if (theme === "auto") {
            root.removeAttribute("data-theme");
            root.style.removeProperty("color-scheme");
        } else {
            root.dataset.theme = theme;
            root.style.colorScheme = theme;
        }
    }, [theme, setTheme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
