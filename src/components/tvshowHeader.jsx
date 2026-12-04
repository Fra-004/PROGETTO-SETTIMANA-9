import { Container, Dropdown } from "react-bootstrap";
import { BsGridFill, BsGrid3X3GapFill } from "react-icons/bs";

const TvShowsHeader = () => {
  return (
    <Container fluid className=" pt-3 px-4 mb-2 text-light mt-0">
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center">
          <h2 className="text-white mb-0 me-4">TV Shows</h2>
          <Dropdown>
            <Dropdown.Toggle
              variant="dark"
              size="sm"
              className="rounded-0 border border-secondary"
            >
              Genres
            </Dropdown.Toggle>
            <Dropdown.Menu variant="dark">
              <Dropdown.Item>Comedy</Dropdown.Item>
              <Dropdown.Item>Drama</Dropdown.Item>
              <Dropdown.Item>Thriller</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>

        <div className="d-flex align-items-center gap-3 text-white fs-5">
          <BsGridFill role="button" />
          <BsGrid3X3GapFill role="button" />
        </div>
      </div>
    </Container>
  );
};

export default TvShowsHeader;