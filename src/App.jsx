import { useEffect, useState } from "react";
import Header from "./components/header";
import TvShowsHeader from "./components/tvshowHeader";
import Gallery from "./components/film";
import MyList from "./components/myCard";
import Footer from './components/footer'
import "./App.css";

const getFavorites = () => {
  try {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  } catch {
    return [];
  }
};

function App() {
  const [page, setPage] = useState("home"); // "home" oppure "mylist"
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState(getFavorites);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (movie) => {
    const isFavorite = favorites.some((f) => f.imdbID === movie.imdbID);

    if (isFavorite) {
      setFavorites(favorites.filter((f) => f.imdbID !== movie.imdbID));
    } else {
      const { imdbID, Title, Poster, Year } = movie;
      setFavorites([...favorites, { imdbID, Title, Poster, Year }]);
    }
  };

  // dopo una ricerca torno alla pagina principale
  const handleSearch = (word) => {
    setSearch(word);
    setPage("home");
  };

  return (
    <>
      <Header onSearch={handleSearch} currentPage={page} onNavigate={setPage} />

      {/* PAGINA PRINCIPALE */}
      {page === "home" && (
        <>
          <TvShowsHeader />
          {search ? (
            <Gallery
              title={`Risultati per "${search}"`}
              query={search}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          ) : (
            <>
              <Gallery title="Harry Potter" query="harry potter" favorites={favorites} onToggleFavorite={toggleFavorite} />
              <Gallery title="Avengers" query="avengers" favorites={favorites} onToggleFavorite={toggleFavorite} />
              <Gallery title="Star Wars" query="star wars" favorites={favorites} onToggleFavorite={toggleFavorite} />
            </>
          )}

        </>
      )}

      {/* PAGINA MY LIST */}
      {page === "mylist" && (
        <MyList
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onNavigate={setPage}
        />
      )}
      <Footer/>
    </>

  );
}

export default App;