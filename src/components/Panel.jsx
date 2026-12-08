export default function Panel({ title = "Раздел", children })
{
    return (
        <section className="panel">
            <h2>{title}</h2>
            {children}
        </section>
    );
}
