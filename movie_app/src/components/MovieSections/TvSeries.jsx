// src/components/MovieSections/TvSeries.jsx

import React from "react";
import { tvSeries } from "./data";
import MovieCard from "../MovieCard/MovieCard";
import "./MovieSections.css";

const TvSeries = () => {
  return (
    <div className="section-scroll-container">
      {/* <h2 className="section-heading">Top TV Series</h2> */}
      <div className="section-list">
        {tvSeries.map((series) => (
          <MovieCard key={series.id} movie={series} />
        ))}
      </div>
    </div>
  );
};

export default TvSeries;
