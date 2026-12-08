export default function Loader({ message = "Загрузка задач..." })
{
    return <p className="loader" role="status">{message}</p>;
}
