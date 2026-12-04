import { useState } from "react";
import { Modal, Form, Button, Alert } from "react-bootstrap";

// legge la lista degli utenti registrati dal localStorage
const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem("users")) || [];
  } catch {
    return [];
  }
};

const AccountModal = ({ show, onHide, user, onLogin, onLogout }) => {
  const [mode, setMode] = useState("register"); // "register" oppure "login"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setError(null);
  };

  const changeMode = (newMode) => {
    setMode(newMode);
    resetForm();
  };

  const handleClose = () => {
    resetForm();
    onHide();
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const users = getUsers();

    // controllo che l'email non sia già registrata
    if (users.some((u) => u.email === email)) {
      setError("Esiste già un account con questa email");
      return;
    }

    const newUser = { name, email, password };
    localStorage.setItem("users", JSON.stringify([...users, newUser]));

    onLogin({ name, email });
    handleClose();
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const users = getUsers();

    const found = users.find((u) => u.email === email && u.password === password);

    if (!found) {
      setError("Email o password errati");
      return;
    }

    onLogin({ name: found.name, email: found.email });
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered contentClassName="bg-dark text-white">
      <Modal.Header closeButton closeVariant="white" className="border-secondary">
        <Modal.Title>
          {user ? "Il tuo account" : mode === "register" ? "Registrati" : "Accedi"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* UTENTE GIÀ CONNESSO */}
        {user ? (
          <div className="text-center">
            <p className="fs-5 mb-1">Ciao, {user.name}!</p>
            <p className="text-secondary">{user.email}</p>
            <Button
              variant="danger"
              onClick={() => {
                onLogout();
                handleClose();
              }}
            >
              Esci
            </Button>
          </div>
        ) : (
          /* FORM DI REGISTRAZIONE / LOGIN */
          <Form onSubmit={mode === "register" ? handleRegister : handleLogin}>
            {error && <Alert variant="danger">{error}</Alert>}

            {mode === "register" && (
              <Form.Group className="mb-3">
                <Form.Label>Nome</Form.Label>
                <Form.Control
                  type="text"
                  className="bg-dark text-white border-secondary"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </Form.Group>
            )}

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                className="bg-dark text-white border-secondary"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                className="bg-dark text-white border-secondary"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </Form.Group>

            <Button type="submit" variant="danger" className="w-100 mb-3">
              {mode === "register" ? "Registrati" : "Accedi"}
            </Button>

            <p className="text-center text-secondary small mb-0">
              {mode === "register" ? (
                <>
                  Hai già un account?{" "}
                  <span role="button" className="text-white" onClick={() => changeMode("login")}>
                    Accedi
                  </span>
                </>
              ) : (
                <>
                  Non hai un account?{" "}
                  <span role="button" className="text-white" onClick={() => changeMode("register")}>
                    Registrati
                  </span>
                </>
              )}
            </p>
          </Form>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default AccountModal;