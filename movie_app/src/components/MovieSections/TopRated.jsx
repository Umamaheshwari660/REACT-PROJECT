// src/components/TopRated/TopRated.jsx

import React from "react";
// import { topRatedMovies } from "./toprateddata";
import { topRatedMovies } from "./data"; // ✅ Correct

import MovieCard from "../MovieCard/MovieCard"; // Adjust path if needed
// import "./TopRated.css";
import "./MovieSections.css";


const TopRated = () => {
  return (
    <div className="toprated-scroll-container">
      {/* <h2 className="toprated-heading">Top Rated Movies</h2> */}
      <div className="toprated-movie-list">
        {topRatedMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default TopRated;
