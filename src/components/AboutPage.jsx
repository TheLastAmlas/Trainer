import { useState } from "react";
import { Link } from "react-router-dom";

export default function AboutPage()
{
    const [sent, setSent] = useState(false);
    function submitReport(event)
    {
        event.preventDefault();
        setSent(true);
        event.currentTarget.reset();
    }
    return (
        <article className="page-section about-page">
            <h2>О проекте</h2>

            <section>
                <h3 id="purpose-heading">Назначение</h3>
                <p>Тренажёр предназначен для учащихся 7–8 классов, желающих самостоятельно подтянуть или проверить свои знания в решении линейных и квадратных уравнений перед самостоятельными и контрольными работами по математике.</p>
            </section>

            <section>
                <h3 id="instructions-heading">Как пользоваться?</h3>
                <ol>
                    <li><strong>Изучите теорию и алгоритм:</strong> повторите определения линейного и квадратного уравнения, коэффициентов и дискриминанта.</li>
                    <li><strong>Перейдите к задачам:</strong> выберите нужную тему и уровень сложности с помощью фильтров.</li>
                    <li><strong>Введите ответ:</strong> выберите вариант или введите значение в поле ответа, затем нажмите «Проверить».</li>
                    <li><strong>Пользуйтесь подсказками:</strong> при необходимости откройте подсказку и разбор решения. В режиме «Контрольная» подсказки недоступны.</li>
                    <li><strong>Проверьте результат:</strong> откройте раздел «Результаты», чтобы посмотреть прогресс по темам или выгрузить попытки в CSV.</li>
                </ol>
            </section>

            <section>
                <h3>Инструкция для учителя</h3>
                <p>Перед уроком можно отправить учащимся ссылку на главную страницу с выбранными параметрами фильтрации. Для самостоятельной тренировки рекомендуется выделить 10–15 минут, а для проверки усвоения материала — использовать режим «Контрольная» с выборкой из пяти задач. Результаты можно сохранить в CSV и использовать для анализа типичных ошибок.</p>
            </section>

            <section>
                <h3>Хранение данных</h3>
                <p>Банк заданий загружается из JSON-файла, размещённого вместе с приложением. История попыток и выбранная тема оформления сохраняются в локальном хранилище браузера на устройстве пользователя. Данные не отправляются на сервер и не синхронизируются между устройствами. Не вводите в приложение сведения, не нужные для выполнения учебных заданий.</p>
            </section>

            <section>
                <h3 id="report-heading">Сообщить об ошибке</h3>

                <form className="report-error-form" onSubmit={submitReport}>
                    <fieldset>
                        <legend>Сообщить об ошибке в задаче</legend>

                        <div className="report-fields">
                            <div><label htmlFor="report-name">Ваше имя *</label><input type="text" id="report-name" name="name" minLength="2" required placeholder="Иван" /></div>
                            <div><label htmlFor="report-email">Электронная почта *</label><input type="email" id="report-email" name="email" required placeholder="example@mail.ru" /></div>
                        </div>

                        <div className="report-fields report-meta">
                            <div><label htmlFor="report-grade">Класс (7–8)</label><input type="text" id="report-grade" name="grade" pattern="[7-8]" placeholder="7" /></div>
                            <div><label htmlFor="report-task-num">№ задачи</label><input type="number" id="report-task-num" name="task_number" min="1" max="1000" placeholder="1" /></div>
                            <fieldset className="radio-fieldset"><legend>Тип сообщения</legend><label><input type="radio" name="error_type" value="typo" defaultChecked /> Опечатка</label><label><input type="radio" name="error_type" value="wrong_answer" /> Неверный ответ</label><label><input type="radio" name="error_type" value="suggestion" /> Предложение</label></fieldset>
                        </div>

                        <label htmlFor="report-message">Текст сообщения *</label>

                        <textarea id="report-message" name="message" rows="4" maxLength="1000" required placeholder="Опишите обнаруженную ошибку..." />

                        <label className="consent-label"><input type="checkbox" name="consent" value="yes" required /> Я даю согласие на обработку персональных данных *</label>

                        <button type="submit">Отправить сообщение</button>

                        {sent && <p className="form-notice" role="status">
                            Форма проверена, но сообщение не отправлено: у проекта нет серверного обработчика. Для отправки требуется подключить почтовый сервис или сервер.
                        </p>}
                    </fieldset>
                </form>
            </section>

            <section>
                <h3 id="desmos-heading">Desmos — графическое представление решений</h3>

                <div className="embed-frame">
                    <iframe
                        src="https://www.desmos.com/calculator?lang=ru"
                        loading="lazy"
                        title="Интерактивный графический калькулятор Desmos"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    />
                </div>
            </section>

            <section>
                <h3 id="sources-heading">Источники задач</h3>
                <ol>
                    <li>Арефьева, И. Г. Алгебра: учебное пособие для 7 класса учреждений общего среднего образования с русским языком обучения / И. Г. Арефьева, О. Н. Пирютко. – 2-е изд., испр. и доп. – Минск: Народная асвета, 2022. – 312 с.</li>
                    <li>Арефьева, И. Г. Алгебра: учебное пособие для 8 класса учреждений образования, реализующих образовательные программы общего среднего образования, с русским языком обучения и воспитания / И. Г. Арефьева, О. Н. Пирютко. – 2-е изд., испр. и доп. – Минск: Народная асвета, 2022. – 272 с.</li>
                </ol>
            </section>

            <section>
                <h3 id="author-heading">Автор</h3>
                <p>Капитаненко Антон Александрович, студент 3-го курса, специальности 6-05-0113-04 «Математика и информатика», группы 5117241. Год: 2026.</p>
                <p>Дополнительные учебные материалы и электронные версии пособий доступны на <a href="https://eior.by" target="_blank" rel="noopener noreferrer">Едином информационно-образовательном ресурсе</a>.</p>
            </section>

            <p><Link to="/">Вернуться на страницу тренажёра</Link></p>
        </article>
    );
}
