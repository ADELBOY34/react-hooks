import { useState } from 'react';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovieForm from './components/AddMovieForm';

const initialMovies = [
  {
    title: 'Interstellar',
    description:
      'A breathtaking sci-fi journey that blends family, time, and survival across the stars.',
    posterURL:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80',
    rating: 8.7,
  },
  {
    title: 'Whiplash',
    description:
      'An intense story about obsession, ambition, and the cost of chasing greatness.',
    posterURL:
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=900&q=80',
    rating: 8.5,
  },
  {
    title: 'Spider-Man: Into the Spider-Verse',
    description:
      'A vibrant superhero adventure packed with style, heart, and multiverse energy.',
    posterURL:
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=80',
    rating: 8.4,
  },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(titleFilter.trim().toLowerCase());
    const minimumRating = ratingFilter === '' ? 0 : Number(ratingFilter);
    const matchesRating = movie.rating >= minimumRating;

    return matchesTitle && matchesRating;
  });

  const handleAddMovie = (movie) => {
    setMovies((currentMovies) => [
      { ...movie, rating: Number(movie.rating) },
      ...currentMovies,
    ]);
  };

  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">React Movie Catalog</p>
        <h1>Browse, filter, and add movies in one place.</h1>
        <p className="hero-copy">
          Use the filters to narrow the list by title or minimum rating, then
          add your own favorites with poster, description, and score.
        </p>
      </section>

      <section className="control-grid">
        <div className="panel">
          <h2>Filter Movies</h2>
          <Filter
            titleFilter={titleFilter}
            ratingFilter={ratingFilter}
            onTitleChange={setTitleFilter}
            onRatingChange={setRatingFilter}
          />
        </div>

        <div className="panel">
          <h2>Add a Movie</h2>
          <AddMovieForm onAddMovie={handleAddMovie} />
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <h2>Movie List</h2>
          <span>{filteredMovies.length} result(s)</span>
        </div>
        <MovieList movies={filteredMovies} />
      </section>
    </main>
  );
}

export default App;

