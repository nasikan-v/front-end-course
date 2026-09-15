export function RecordRow({
    number,
    name,
    resource,
    endpoint,
    status,
}) {
    return (
        <div className="record-row">
            <span className="record-row__number">
                {number}
            </span>

            <span className="record-row__name">
                {name}
            </span>

            <span className="record-row__resource">
                {resource}
            </span>

            <span className="record-row__endpoint">
                {endpoint}
            </span>

            <span className="record-row__status">
                {status}
            </span>
        </div>
    );
}