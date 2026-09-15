export function ResourceCard({ number, title, count, fields }) {
    return (
        <article className="resource-card">
            <div className="resource-card__meta">
                <span className="resource-card__number">{number}</span>
                <span className="resource-card__count">{count}</span>
            </div>

            <div className="resource-card__content">
                <h2 className="resource-card__title">
                    {title}
                </h2>

                <p className="resource-card__fields">
                    {fields}
                </p>
            </div>
        </article>
    );
}