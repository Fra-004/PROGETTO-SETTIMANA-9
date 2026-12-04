import { FaHeart, FaRegHeart } from "react-icons/fa";

const MovieCard = ({ movie, isFavorite, onToggleFavorite, onOpen }) => {
  return (
    <div className="poster-wrapper">
      <img
        src={movie.Poster}
        alt={movie.Title}
        className="w-100 movie-poster"
        onClick={onOpen}
      />
      <button
        className={`favorite-btn ${isFavorite ? "is-favorite" : ""}`}
        onClick={() => onToggleFavorite(movie)}
        aria-label={isFavorite ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
      >
        {isFavorite ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
};

export default MovieCard;