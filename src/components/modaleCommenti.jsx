import { useEffect, useState } from "react";
import { Modal, ListGroup, Badge, Form, Button, Spinner, Alert } from "react-bootstrap";
import { FaTrash } from "react-icons/fa";
import { COMMENTS_URL, authHeaders } from "../config";

const CommentsModal = ({ movieId, onHide }) => {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [rate, setRate] = useState("");
  const [text, setText] = useState("");

  const fetchComments = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const request = await fetch(COMMENTS_URL + movieId, {
        headers: authHeaders(),
      });
      if (!request.ok) throw new Error("Errore nel caricamento dei commenti");
      const data = await request.json();
      setComments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (movieId) {
      fetchComments();
    }
  }, [movieId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const request = await fetch(COMMENTS_URL, {
        method: "POST",
        headers: {
          ...authHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          comment: text,
          rate: rate,
          elementId: movieId,
        }),
      });

      if (!request.ok) throw new Error("Errore nell'invio del commento");

      setText("");
      setRate("");
      fetchComments();
    } catch (err) {
      setError(err.message);
    }
  };

  // eliminazione di un commento
  const handleDelete = async (commentId) => {
    if (!window.confirm("Vuoi davvero eliminare questo commento?")) return;

    try {
      const request = await fetch(COMMENTS_URL + commentId, {
        method: "DELETE",
        headers: authHeaders(),
      });

      if (!request.ok) throw new Error("Non puoi eliminare questo commento");

      // tolgo il commento dalla lista senza ricaricare tutto
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Modal show={movieId !== null} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Movie comments</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {isLoading && (
          <div className="text-center my-3">
            <Spinner animation="border" variant="danger" />
          </div>
        )}

        {error && <Alert variant="danger">{error}</Alert>}

        {!isLoading && comments.length === 0 && (
          <p className="text-center text-muted">Nessun commento, scrivi il primo!</p>
        )}

        <ListGroup className="mb-4">
          {comments.map((c) => (
            <ListGroup.Item
              key={c._id}
              className="d-flex align-items-center justify-content-between"
            >
              <div className="d-flex align-items-center gap-3">
                <Badge pill bg="info">{c.rate}</Badge>
                {c.comment}
              </div>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => handleDelete(c._id)}
              >
                <FaTrash />
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>

        <h5 className="text-center mb-3">Add a comment</h5>

        <Form onSubmit={handleSubmit}>
          <div className="text-center mb-3">
            {[1, 2, 3, 4, 5].map((n) => (
              <Form.Check
                key={n}
                inline
                type="radio"
                name="rate"
                id={`rate-${n}`}
                label={n}
                value={n}
                checked={rate === String(n)}
                onChange={(e) => setRate(e.target.value)}
                required
              />
            ))}
          </div>

          <Form.Control
            type="text"
            placeholder="Write your comment"
            className="mb-3"
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />

          <div className="text-center">
            <Button type="submit" variant="primary">Submit</Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default CommentsModal;