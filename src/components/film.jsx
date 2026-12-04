import { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import CommentsModal from "./modaleCommenti";
import CardFilm from "./cardFilm";
import { omdbUrl, checkOmdb } from "../config";

const Gallery = ({ title, query, favorites, onToggleFavorite }) => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      setIsLoading(true);
      setError(null);
      setMovies([]);

      try {
        const request = await fetch(omdbUrl({ s: query }));

        if (!request.ok) {
          throw new Error("Errore nella richiesta al server");
        }

        const data = checkOmdb(await request.json());
        const moviePoster = data.Search.filter(
          (movie) => movie.Poster !== "N/A"
        );

        setMovies(moviePoster.slice(0, 6));
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [query]);

  return (
    <Container fluid className="px-4 mb-4">
      <h4 className="text-white mb-2">{title}</h4>

      {isLoading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="danger" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="g-2" xs={2} sm={3} md={4} lg={6}>
        {movies.map((movie) => (
          <Col key={movie.imdbID}>
            <CardFilm
              movie={movie}
              isFavorite={favorites.some(
                (favorite) => favorite.imdbID === movie.imdbID
              )}
              onToggleFavorite={onToggleFavorite}
              onOpen={() => setSelectedMovieId(movie.imdbID)}
            />
          </Col>
        ))}
      </Row>

      <CommentsModal
        movieId={selectedMovieId}
        onHide={() => setSelectedMovieId(null)}
      />
    </Container>
  );
};

export default Gallery;