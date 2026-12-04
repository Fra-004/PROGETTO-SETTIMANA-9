// import { useState } from "react";
// import { Container, Row, Col, Button } from "react-bootstrap";
// import { FaRegHeart } from "react-icons/fa";
// import CommentsModal from "./modaleCommenti";

// const MyList = ({ favorites, onToggleFavorite, onNavigate }) => {
//   const [selectedMovieId, setSelectedMovieId] = useState(null);

//   return (
//     <Container fluid className="px-3 px-md-4 py-4">
//       <h2 className="text-white mb-4">My List</h2>

//       {favorites.length === 0 ? (
//         <div className="text-center text-secondary py-5">
//           <FaRegHeart className="display-4 mb-3" />
//           <p>Non hai ancora aggiunto film ai preferiti.</p>
//           <Button variant="danger" onClick={() => onNavigate("home")}>
//             Scopri i film
//           </Button>
//         </div>
//       ) : (
//         <Row className="g-2" xs={2} sm={3} md={4} lg={6}>
//           {favorites.map((movie) => (
//             <Col key={movie.imdbID}>
//               <MovieCard
//                 movie={movie}
//                 isFavorite={true}
//                 onToggleFavorite={onToggleFavorite}
//                 onOpen={() => setSelectedMovieId(movie.imdbID)}
//               />
//             </Col>
//           ))}
//         </Row>
//       )}

//       <CommentsModal
//         movieId={selectedMovieId}
//         onHide={() => setSelectedMovieId(null)}
//       />
//     </Container>
//   );
// };

// export default MyList;