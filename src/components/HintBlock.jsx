export default function HintBlock({ task, showSolution = false })
{
    return (
        <>
            <details className="hint-details" id={`hint-${task.id}`}>

                <summary>Подсказка</summary>

                <div className="hint-content">

                    <p>{task.hint}</p>

                    {task.hintMedia?.type === "svg" && task.hintMedia.variant === "linear-step-hint" && (
                        <figure>
                            <figcaption>Выполняйте действия по порядку:</figcaption>
                            <svg viewBox="0 0 300 220" width="300" height="220" role="img" aria-label="Блок-схема подсказки: перенесите 21 за знак равенства, затем разделите выражение на 7">
                                <rect x="35" y="10" width="230" height="50" rx="8" fill="#eaf2f8" stroke="#1a5276" strokeWidth="2" />
                                <text x="150" y="30" textAnchor="middle" fontSize="13" fill="#1a5276">Шаг 1</text>
                                <text x="150" y="47" textAnchor="middle" fontSize="14" fill="#1a5276">Перенесите 21 за знак =</text>
                                <line x1="150" y1="60" x2="150" y2="85" stroke="#1a5276" strokeWidth="2" />
                                <polygon points="150,90 145,82 155,82" fill="#1a5276" />
                                <rect x="35" y="90" width="230" height="50" rx="8" fill="#eaf2f8" stroke="#1a5276" strokeWidth="2" />
                                <text x="150" y="110" textAnchor="middle" fontSize="13" fill="#1a5276">Шаг 2</text>
                                <text x="150" y="127" textAnchor="middle" fontSize="14" fill="#1a5276">Разделите выражение на 7</text>
                                <line x1="150" y1="140" x2="150" y2="165" stroke="#1a5276" strokeWidth="2" />
                                <polygon points="150,170 145,162 155,162" fill="#1a5276" />
                                <rect x="70" y="170" width="160" height="40" rx="8" fill="#e8f5e9" stroke="#287a3d" strokeWidth="2" />
                                <text x="150" y="195" textAnchor="middle" fontSize="14" fill="#287a3d">Получите ответ</text>
                            </svg>
                        </figure>
                    )}

                    {task.hintMedia?.type === "image" && (
                        <figure>
                            <figcaption>Выполняйте действия по порядку:</figcaption>
                            <img src={task.hintMedia.src} alt={task.hintMedia.alt || "Иллюстрация к подсказке"} width={task.hintMedia.width || 300} height={task.hintMedia.height || 220} loading="lazy" decoding="async" />
                        </figure>
                    )}
                </div>
            </details>

            {showSolution && <details className="solution-details" open>

                <summary>Разбор решения</summary>

                <p className="solution-text">{task.solution}</p>

                {task.solutionMedia?.video && (
                    <figure>
                        <figcaption>Видео разбор решения:</figcaption>
                        <video controls poster={task.solutionMedia.video.poster || ""} preload="none">
                            {task.solutionMedia.video.sources?.map((source, index) => (
                                <source key={index} src={source.src} type={source.type} />
                            ))}
                            {task.solutionMedia.video.subtitles && (
                                <track kind="subtitles" src={task.solutionMedia.video.subtitles.src} srcLang={task.solutionMedia.video.subtitles.lang} label={task.solutionMedia.video.subtitles.label} default />
                            )}
                            Ваш браузер не поддерживает видео.
                        </video>
                        {task.solutionMedia.video.download && <p><a href={task.solutionMedia.video.download} download>Скачать файл</a></p>}
                    </figure>
                )}

                {task.solutionMedia?.image && (
                    <figure>
                        <figcaption>Как корни уравнения выглядят на графике:</figcaption>
                        <img src={task.solutionMedia.image.src} alt={task.solutionMedia.image.alt || "Иллюстрация решения"} width={task.solutionMedia.image.width || 800} height={task.solutionMedia.image.height || 450} loading="lazy" decoding="async" />
                    </figure>
                )}

                {task.solutionMedia?.picture && (
                    <picture>
                        {task.solutionMedia.picture.sources?.map((source, index) => (
                            <source key={index} srcSet={source.srcset} type={source.type} media={source.media} />
                        ))}
                        <img src={task.solutionMedia.picture.image.src} alt={task.solutionMedia.picture.image.alt || "Иллюстрация решения"} width={task.solutionMedia.picture.image.width} height={task.solutionMedia.picture.image.height} loading="lazy" decoding="async" />
                    </picture>
                )}
            </details>}
        </>
    );
}
