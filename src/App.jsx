import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
import TrainerPage from "./components/TrainerPage";
import Loader from "./components/Loader";

const TaskPage = lazy(() => import("./components/TaskPage"));
const StatsPage = lazy(() => import("./components/StatsPage"));
const AboutPage = lazy(() => import("./components/AboutPage"));
const ExamPage = lazy(() => import("./components/ExamPage"));
const NotFoundPage = lazy(() => import("./components/NotFoundPage"));

export default function App() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Suspense fallback={<Loader />}>
                <Routes>
                    <Route path="/" element={<SiteLayout />}>
                        <Route index element={<TrainerPage />} />
                        <Route path="task/:id" element={<TaskPage />} />
                        <Route path="stats" element={<StatsPage />} />
                        <Route path="about" element={<AboutPage />} />
                        <Route path="exam" element={<ExamPage />} />
                        <Route path="404" element={<NotFoundPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}
