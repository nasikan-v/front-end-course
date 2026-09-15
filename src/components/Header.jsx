export function Header() {
    return (
        <header className="swapi-header">
            <div className="container">
                <div className="swapi-header__inner">
                    <div className="swapi-header__logo">
                        swapi<span>.</span>
                    </div>

                    <form className="swapi-header__search">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search across the galaxy..."
                            aria-label="Search"
                        />

                        <button
                            type="button"
                            className="btn swapi-header__button"
                            aria-label="Search"
                        >
                            ↵
                        </button>
                    </form>

                    <div className="swapi-header__label">
                        STAR WARS API
                    </div>
                </div>
            </div>
        </header>
    );
}