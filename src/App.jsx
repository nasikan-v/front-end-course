import { useState } from 'react';
import { RatingCard } from './components/RatingCard.jsx';
import './App.scss';

const STORAGE_KEY = "emoji-ratings";

const initialRatings = [
  {
    id: "awful",
    emoji: "😡",
    label: "Awful",
    count: 0,
  },
  {
    id: "meh",
    emoji: "😕",
    label: "Meh",
    count: 0,
  },
  {
    id: "okay",
    emoji: "🙂",
    label: "Okay",
    count: 0,
  },
  {
    id: "great",
    emoji: "😄",
    label: "Great",
    count: 0,
  },
  {
    id: "loved",
    emoji: "😍",
    label: "Loved it",
    count: 0,
  },
];

function App() {
  const [ratings, setRatings] = useState(() => {
    try {
      const savedRatings = localStorage.getItem(STORAGE_KEY);

      if (savedRatings) {
        return JSON.parse(savedRatings);
      }

      return initialRatings;
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      return initialRatings;
    }
  });


  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleShowResults() {
    setIsSubmitted(true);
  }


  let totalVotes = 0;
  let winner = ratings[0];

  ratings.forEach((rating) => {
    totalVotes += rating.count;

    if (rating.count > winner.count) {
      winner = rating;
    }
  });

  const hasVotes = totalVotes > 0;

  function handleVote(selectedId) {
    const updatedRatings = ratings.map((rating) => {
      if (rating.id === selectedId) {
        return {
          ...rating,
          count: rating.count + 1,
        };
      } return rating;
    });

    setRatings(updatedRatings);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRatings));
  }

  function handleClearResults() {
    setRatings(initialRatings);
    setIsSubmitted(false);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <main className="rating-page">
      <section className="rating">
        <header className="rating__header">
          <p className="rating__eyebrow">
            Rate your experience
          </p>

          <h1 className="rating__title">
            How did we do today?
          </h1>

          <p className="rating__description">
            Tap a face to add a vote. Every tap counts.
          </p>
        </header>

        <div
          className="rating__options"
          role="group"
          aria-label="Rating options"
        >
          {ratings.map((rating) => (
            <RatingCard
              key={rating.id}
              emoji={rating.emoji}
              label={rating.label}
              count={rating.count}
              onVote={() => handleVote(rating.id)}
              isDisabled={isSubmitted}
            />
          ))}
        </div>

        <div className="rating__actions">
          {!isSubmitted && (
            <button
              type="button"
              className="rating__result-button"
              onClick={handleShowResults}
              disabled={!hasVotes}
            >
              Show results
            </button>
          )}

          {isSubmitted && (
            <button
              type="button"
              className="rating__clear-button"
              onClick={handleClearResults}
            >
              Clear results
            </button>
          )}
        </div>
      </section>

      <aside
        className="results-panel"
        aria-live="polite"
      >
        <h2 className="results-panel__title">
          Results
        </h2>

        {!isSubmitted && (
          <div className="results-panel__empty">
            <p>Nothing to show just yet.</p>

            <span>
              Tap Show results to see the winner.
            </span>
          </div>
        )}

        {isSubmitted && (
          <div className="results-panel__winner">
            <span
              className="results-panel__emoji"
              aria-hidden="true"
            >
              {winner.emoji}
            </span>

            <span className="results-panel__eyebrow">
              Winner
            </span>

            <strong className="results-panel__label">
              {winner.label}
            </strong>

            <span className="results-panel__votes">
              {winner.count}{" "}
              {winner.count === 1 ? "vote" : "votes"}
            </span>
          </div>
        )}
      </aside>
    </main>
  );
}

export default App;