// import React from "react";
// // import MovieCard from "../MovieCard/MovieCard"; // Adjust path as needed
// import "./TrendingMovies.css";

// const TrendingMovies = ({ movie }) => {
//   return (
//     <div className="trending-container">
//       {/* Single featured movie card */}
      

//       {/* Header below the card */}
//       <div className="trending-header">
//         <h2>Trending Movies</h2>
//         <button className="view-all">View All</button>
//       </div>
//     </div>
//   );
// };

// export default TrendingMovies;










import React from "react";
import "./TrendingMovies.css";
// import { trendingData } from "./trendingData";
import MovieCard from "../MovieCard/MovieCard";


const TrendingMovies = () => {
  return (
    <div className="trending-container">
      <div className="trending-header">
        <h2>Trending Movies</h2>
        <button className="view-all">View All</button>
      </div>

      <div className="trending-movies-list">
        {trendingData.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>z
    </div>
  );
};

export default TrendingMovies;
