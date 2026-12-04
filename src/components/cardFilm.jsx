import { Button } from "react-bootstrap";
import { FaHeart, FaRegHeart } from "react-icons/fa";

const CardFilm = ({ movie, isFavorite, onToggleFavorite, onOpen }) => {
  return (
    <div className="position-relative">
      <img
        src={movie.Poster}
        alt={movie.Title}
        className="w-100 movie-poster"
        onClick={onOpen}
      />

      <Button
        variant="dark"
        className="position-absolute top-0 end-0 m-2"
        onClick={() => onToggleFavorite(movie)}
      >
        {isFavorite ? <FaHeart color="red" /> : <FaRegHeart />}
      </Button>
    </div>
  );
};

export default CardFilm;