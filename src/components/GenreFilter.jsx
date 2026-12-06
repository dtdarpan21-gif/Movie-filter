import React from 'react';

function GenreFilter({ genres, onGenreSelect, selectedGenre }) {
    return (
        <div className="genre-container" role="group" aria-label="Filter movies by genre">
            <button
            type="button"
            className={selectedGenre === "All" ? "active" : ""}
            aria-pressed={selectedGenre === "All"}
            onClick={() => onGenreSelect("All")}
            >
                All
            </button>
            {genres.map((genre) => (
                <button
                    type="button"
                    key={genre}
                    className={selectedGenre === genre ? "active" : ""}
                    aria-pressed={selectedGenre === genre}
                    onClick={() => onGenreSelect(genre)}
                >
                    {genre}
                </button>

            ))}
        </div>
    );
}

export default GenreFilter;
