// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import MovieDetail from "./components/MovieDetail/MovieDetail";
// import Home from "./components/Home/Home";
// import Footer from './components/Footer/Footer';
// import TrendingMovies from "./components/TrendingMovies/TrendingMovies";
// import Header from "./components/Header/Header"; 
// import ViewAll from "./components/ViewAll/ViewAll"; 
// import "./App.css";
// import Tvseries from "./components/TVseries/Tvseries";


// const App = () => {
//   return (
//     <Router>
//       <Header />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         {/* <Route path="/" element={<TrendingMovies />} /> */}
//         <Route path="/movies" element={<ViewAll />} /> 
//         <Route path="/tvseries" element={<Tvseries />} /> 

//          <Route path="/movie/:id" element={<MovieDetail />} /> {/* Movie detail */}

//         {/* <Route path="/movies" element={<TVSeries />} /> */}
//       </Routes>

//         <Footer />
//     </Router>
//   );
// };



// export default App;




// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


// import Header from "./components/Header/Header";
// import Footer from "./components/Footer/Footer";
// import Home from "./components/Home/Home";
// import MovieDetail from "./components/MovieDetail/MovieDetail";
// import TrendingMovies from "./components/TrendingMovies/TrendingMovies";
// import ViewAll from "./components/ViewAll/ViewAll";
// import Tvseries from "./components/TVseries/Tvseries";

// import "./App.css";

// const App = () => {
//   return (
//     <Router>
//       <Header />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/movies" element={<ViewAll />} />
//         <Route path="/tvseries" element={<Tvseries />} />
//         <Route path="/movie/:id" element={<MovieDetail />} />
//         <Route path="/trending" element={<TrendingMovies />} />
//       </Routes>

//       <Footer />
//     </Router>
//   );
// };

// export default App;





import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";
import MovieDetail from "./components/MovieDetail/MovieDetail";
import TrendingMovies from "./components/TrendingMovies/TrendingMovies";
import ViewAll from "./components/ViewAll/ViewAll";
import Tvseries from "./components/Tvseries/Tvseries";

import "./App.css";

const App = () => {
  const [theme, setTheme] = useState("system");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }
  }, []);

  return (
    
    <Router>
      <Header currentTheme={theme} onThemeChange={setTheme} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<ViewAll />} />
        <Route path="/tvseries" element={<Tvseries />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/trending" element={<TrendingMovies />} />
      </Routes>

      <Footer />
    </Router>
    
  );
};

export default App;


