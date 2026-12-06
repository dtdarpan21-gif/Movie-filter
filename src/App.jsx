import React, { useState } from 'react';
import GenreFilter from './components/GenreFilter.jsx';
import MovieList from "./components/MovieList.jsx";
import "./App.css";

const movies = [
  { title: 'The Shawshank Redemption', genre: 'Drama', year: 1994 },
  { title: 'The Godfather', genre: 'Crime', year: 1972 },
  { title: 'The Dark Knight', genre: 'Action', year: 2008 },
  { title: '12 Angry Men', genre: 'Drama', year: 1957 },
  { title: "Schindler's List", genre: 'Drama', year: 1993 },
  { title: 'The Lord of the Rings: The Return of the King', genre: 'Fantasy', year: 2003 },
  { title: 'The Good, the Bad and the Ugly', genre: 'Western', year: 1966 },
  { title: 'Forrest Gump', genre: 'Drama', year: 1994 },
  { title: 'Inception', genre: 'Science Fiction', year: 2010 },
  { title: 'The Matrix', genre: 'Science Fiction', year: 1999 },
  { title: 'The Silence of the Lambs', genre: 'Thriller', year: 1991 },
  { title: 'Saving Private Ryan', genre: 'War', year: 1998 },
  { title: 'Jurassic Park', genre: 'Science Fiction', year: 1993 },
  { title: 'Terminator 2: Judgment Day', genre: 'Science Fiction', year: 1991 },
  { title: 'The Lion King', genre: 'Animation', year: 1994 },
];

const genres = [
  'Drama',
  'Crime',
  'Action',
  'Fantasy',
  'Western',
  'Science Fiction',
  'Thriller',
  'War',
  'Animation',
];

function App() {
  const [selectedGenre, setSelectedGenre] = useState('All');

  const handleGenreSelect = (genre) => {
    setSelectedGenre(genre);
    console.log('Selected genre:', genre);
  };

  const filteredMovies = selectedGenre === 'All'
    ? movies
    : movies.filter((movie) => movie.genre === selectedGenre);

  return (
    <main className="app-container">
      <header className="page-header">
        <p className="eyebrow">YOUR PERSONAL CINEMA</p>
        <h1>Movie Collection</h1>
        <p className="subtitle">A handpicked collection of stories worth watching.</p>
      </header>
      <section className="collection" aria-label="Movie collection">
        <div className="collection-heading">
          <div>
            <h2>Browse by genre</h2>
            <p>Choose a genre to find your next favorite.</p>
          </div>
          <span className="movie-count" aria-live="polite">
            {filteredMovies.length} {filteredMovies.length === 1 ? 'movie' : 'movies'}
          </span>
        </div>
        <GenreFilter
          genres={genres}
          onGenreSelect={handleGenreSelect}
          selectedGenre={selectedGenre}
        />
        <MovieList movies={filteredMovies} />
      </section>
      <footer className="page-footer">A little something for your next movie night.</footer>
    </main>
  );
}

export default App;
