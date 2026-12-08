import { Link } from "react-router-dom";
export default function NotFoundPage()
{
    return <section className="page-section"><h2>Страница не найдена</h2><p>Запрошенного раздела не существует.</p><Link to="/">Вернуться к задачам</Link></section>;
}
