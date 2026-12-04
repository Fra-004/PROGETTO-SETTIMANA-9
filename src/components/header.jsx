import { useState } from "react";
import { IoIosNotifications } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { FaUser, FaBars } from "react-icons/fa";
import AccountModal from "./modaleAccount";

// page = pagina da mostrare (null = pagina non ancora esistente)
const LINKS = [
  { label: "Home", page: null },
  { label: "TV Shows", page: "home" },
  { label: "Movies", page: null },
  { label: "Recently Added", page: null },
  { label: "My List", page: "mylist" },
];

const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("currentUser"));
  } catch {
    return null;
  }
};

function Header({ onSearch, currentPage, onNavigate }) {
  const [text, setText] = useState("");
  const [showAccount, setShowAccount] = useState(false);
  const [user, setUser] = useState(getCurrentUser);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(text.trim());
  };

  const handleLogin = (loggedUser) => {
    setUser(loggedUser);
    localStorage.setItem("currentUser", JSON.stringify(loggedUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  // clic su un link
  const handleLinkClick = (e, page) => {
    e.preventDefault(); // il link non deve ricaricare né cambiare indirizzo
    if (page) onNavigate(page);
    setMenuOpen(false);
  };

  const renderLinks = () =>
    LINKS.map((link) => (
      <li key={link.label}>
        <a
          href="#"
          className={`nav-link-netflix ${link.page === currentPage ? "active" : ""}`}
          onClick={(e) => handleLinkClick(e, link.page)}
        >
          {link.label}
        </a>
      </li>
    ));

  const searchInput = (
    <input
      className="form-control form-control-sm search-netflix"
      type="search"
      placeholder="Cerca e premi Invio"
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );

  return (
    <header className="header-netflix px-3 px-md-4 py-3">
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3 gap-lg-4">
          <button
            className="btn btn-link text-white p-0 d-lg-none fs-4 lh-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Apri menu"
          >
            {menuOpen ? <IoClose /> : <FaBars />}
          </button>

          <span
            className="netflix-logo"
            role="button"
            onClick={() => onNavigate("home")}
          >
            NETFLIX
          </span>

          <nav className="d-none d-lg-block">
            <ul className="d-flex list-unstyled gap-3 mb-0">{renderLinks()}</ul>
          </nav>
        </div>

        <div className="d-flex align-items-center gap-3 text-white">
          <form onSubmit={handleSubmit} className="d-none d-md-block">
            {searchInput}
          </form>

          <span className="small fw-bold d-none d-sm-inline">KIDS</span>

          <IoIosNotifications className="fs-5" role="button" />

          <div
            className="d-flex align-items-center gap-2"
            role="button"
            onClick={() => setShowAccount(true)}
          >
            <FaUser className="fs-6" />
            {user && <span className="small d-none d-sm-inline">{user.name}</span>}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="d-md-none mt-3">
        {searchInput}
      </form>

      {menuOpen && (
        <nav className="d-lg-none mt-3 border-top border-secondary pt-3">
          <ul className="d-flex flex-column list-unstyled gap-3 mb-0">{renderLinks()}</ul>
        </nav>
      )}

      <AccountModal
        show={showAccount}
        onHide={() => setShowAccount(false)}
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
    </header>
  );
}

export default Header;