// import React from "react";
// import { FaSearch } from "react-icons/fa";
// // import "../ViewAll/ViewAll.css";
// import './Tvseries.css'
// import MovieList from "../Movielist/Movielist";




// const Tvseries = () => {
//   return (

//     <>
//     <div className="page">
//       <div className="banner">
//         <h2>TVseries</h2>
//         <div className="search-container">
//           <input className="search-input" placeholder="Search TVseries" />
//           <button className="search-icon"><FaSearch /></button>
//         </div>
//       </div>
//     </div>


// <MovieList/>
//     </>
//   );
// };

// export default Tvseries;






import React from "react";
import "./TvSeries.css";
// import { tvSeries } from "../../data/tvSeriesData"; // Adjust path if needed
import MovieCard from "../MovieCard/MovieCard";


const TvSeries = () => {
  return (
    <div className="page">
      <div className="banner">
        <h2>TV Series</h2>
        <div className="search-container">
          <input className="search-input" placeholder="Search TV series" />
          <button className="search-icon">Search</button>
        </div>
      </div>

      <div className="trending-movies-list">
        {tvSeries.map(series => (
          <MovieCard key={series.id} movie={series} />
        ))}
      </div>
    </div>
  );
};

export default TvSeries;



