import { useState, useEffect, useRef } from "react";
import Movielist from "../Components/Movielist";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const inputElement = useRef(null);
  const [loading, setLoading] = useState(false);

  const searchmovie = async (query) => {
    setLoading(true);
    let res = await fetch(`http://www.omdbapi.com/?apikey=55bdaa82&s=${query}`);
    let data = await res.json();
    console.log(data);
    setMovies(data.Search || []);
    setLoading(false);
  };

  useEffect(() => {
    searchmovie();
  }, []);

  const handlesubmit = (e) => {
    e.preventDefault();
    const queries = inputElement.current.value.trim();
    if (queries) {
      searchmovie(queries);
    }
  };

  return (
    <>
      <div className="home">
        <form action="" onSubmit={handlesubmit}>
          <input
            type="search"
            placeholder="Search for a movie"
            ref={inputElement}
          />
          <button type="submit">Search 🔎</button>
        </form>
        {loading ? <p>Loading...</p> : <Movielist movies={movies} />}
      </div>
    </>
  );
}
