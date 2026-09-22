export function RatingCard({
    emoji,
    label,
    count,
    onVote,
    isDisabled,
}) {
    const voteText = count === 1 ? "vote" : "votes";

    return (
        <button
            type="button"
            className="rating-card"
            aria-label={
                isDisabled
                    ? `${label}, ${count} ${voteText}`
                    : `${label}, ${count} ${voteText}. Add a vote`
            }
            onClick={onVote}
            disabled={isDisabled}
        >
            <span
                className="rating-card__emoji"
                aria-hidden="true"
            >
                {emoji}
            </span>

            <span className="rating-card__label">
                {label}
            </span>

            <span className="rating-card__count">
                {count}
            </span>
        </button>
    );
}