import { IoIosNotifications } from "react-icons/io";
import { FaUser } from "react-icons/fa";

function Header() {
  return (
    <div className="d-flex justify-content-between align-items-center px-4 py-3 header-netflix">
     
      <div className="d-flex align-items-center gap-4">
        <span className="netflix-logo">NETFLIX</span>
        <nav>
          <ul className="d-flex list-unstyled gap-3 mb-0">
            <li>
              <a href="#" className="nav-link-netflix">Home</a>
            </li>
            <li>
              <a href="#" className="nav-link-netflix active">TV Shows</a>
            </li>
            <li>
              <a href="#" className="nav-link-netflix">Movies</a>
            </li>
            <li>
              <a href="#" className="nav-link-netflix">Recently Added</a>
            </li>
            <li>
              <a href="#" className="nav-link-netflix">My List</a>
            </li>
          </ul>
        </nav>
      </div>

      {/* Destra: ricerca + KIDS + icone */}
      <div className="d-flex align-items-center gap-3 text-white">
        <form>
          <input
            className="form-control form-control-sm search-netflix"
            type="search"
            placeholder="Cerca e premi Invio"
          />
        </form>
        <span className="small fw-bold">KIDS</span>
        <IoIosNotifications className="fs-5" role="button" />
        <FaUser className="fs-6" role="button" />
      </div>
    </div>
  );
}

export default Header;