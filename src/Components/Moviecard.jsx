import { Link } from "react-router-dom";
export default function Moviecard({ movie }) {
  return (
    <>
      <div className="movie-card">
        <img alt={movie.title} src={movie.Poster}></img>
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
        <Link to="/Moviedetails">Details</Link>
      </div>
    </>
  );
}
