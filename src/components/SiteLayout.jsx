import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useThemeContext } from "../hooks/useThemeContext";

export default function SiteLayout()
{
    const { theme, setTheme } = useThemeContext();
    const navigate = useNavigate();
    const [examActive, setExamActive] = useState(false);
    const setExamInProgress = useCallback(active => setExamActive(active), []);
    const { pathname } = useLocation();
    const [visibleTasks, setVisibleTasks] = useState([]);
    const taskRoute = pathname.startsWith("/task/");

    useEffect(() => {
        if (!examActive) return undefined;

        const message = "Контрольная работа ещё не завершена. Если покинуть страницу, текущий результат будет утерян. Вы действительно хотите уйти?";

        function handleDocumentClick(event)
        {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey
                || event.ctrlKey || event.shiftKey || event.altKey) return;

            const link = event.target.closest("a[href]");

            if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

            const destination = new URL(link.href, window.location.href);

            if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname
                && destination.search === window.location.search && destination.hash) return;

            if (destination.pathname === window.location.pathname && destination.search === window.location.search) return;

            event.preventDefault();
            event.stopPropagation();

            if (window.confirm(message))
            {
                setExamActive(false);
                navigate(`${destination.pathname}${destination.search}${destination.hash}`);
            }
        }

        function handleBeforeUnload(event)
        {
            event.preventDefault();
            event.returnValue = message;
            return message;
        }

        document.addEventListener("click", handleDocumentClick, true);
        window.addEventListener("beforeunload", handleBeforeUnload);

        return () => {
            document.removeEventListener("click", handleDocumentClick, true);
            window.removeEventListener("beforeunload", handleBeforeUnload);
        };
    }, [examActive, navigate]);

    return (
        <>
            <a href="#main-content" className="skip-link">Перейти к содержимому</a>
            <header id="top" className="site-header">
                <h1>Тренажёр по теме «Линейные и квадратные уравнения»</h1>
                <nav aria-label="Основная навигация" className="site-nav">
                    <NavLink to="/" end className={taskRoute ? "active" : undefined}>Задачи</NavLink>
                    <NavLink to="/exam">Контрольная</NavLink>
                    <NavLink to="/stats">Результаты</NavLink>
                    <NavLink to="/about">О проекте</NavLink>
                </nav>
                <button type="button" id="theme-toggle" onClick={() => setTheme(current => current === "auto" ? "light" : current === "light" ? "dark" : "auto")}>
                    {theme === "auto" ? "Тема: Авто" : theme === "light" ? "Тема: Светлая" : "Тема: Тёмная"}
                </button>
            </header>
            <div className="layout site-layout">
                <aside className="side-nav">
                    <h2>Разделы</h2>
                    <ul>
                        <li><NavLink to="/" end className={taskRoute ? "active" : undefined}>Список задач</NavLink></li>
                        <li><NavLink to="/exam">Режим «Контрольная»</NavLink></li>
                        <li><NavLink to="/stats">Мои результаты</NavLink></li>
                        <li><NavLink to="/about">О проекте</NavLink></li>
                    </ul>
                    {pathname === "/" && <>
                        <h2>Оглавление</h2>
                        <ul className="task-toc">

                            <li><a href="#definitions">Основные понятия</a></li>
                            <li><a href="#algorithm">Алгоритм решения</a></li>
                            <li><a href="#tasks">Задачи</a></li>

                            {(visibleTasks ?? []).map(task => <li key={task.id}><a href={`#task-${task.id}`}>{task.id}. {task.title}</a></li>)}
                        </ul>
                    </>}
                </aside>
                <main id="main-content" className="route-content"><Outlet context={{ setVisibleTasks, setExamInProgress }} /></main>
            </div>
            <footer className="site-footer">
                <p>
                    <small>Автор: Капитаненко А.А., группа МиИ-5117241, 2026</small>
                </p>

                <button type="button"
                        className="back-to-top"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        aria-label="Прокрутить страницу наверх">
                    Наверх
                </button>
            </footer>
        </>
    );
}
