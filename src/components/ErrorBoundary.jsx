import { Component } from "react";

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.error("Ошибка React-компонента:", error, info);
    }

    render() {
        if (this.state.hasError)
        {
            return (
                <section className="error" role="alert">
                    <h2>Что-то пошло не так</h2>
                    <p>Не удалось отобразить эту часть приложения. Обновите страницу.</p>
                </section>
            );
        }
        return this.props.children;
    }
}
