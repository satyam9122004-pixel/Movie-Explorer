import Moviecard from "./Moviecard";

export default function Movielist({ movies }) {
  if (movies.length === 0) {
    return <p id="p">No Movie found</p>;
  }
  return (
    <>
      <div className="movie-list">
        {movies.map((movie) => (
          <Moviecard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </>
  );
}
