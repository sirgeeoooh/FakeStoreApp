import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

function NavBar({ cartItemCount = 0, wishlistCount = 0 }) {
  const location = useLocation();

  return (
    <Navbar expand="lg" bg="light" variant="light">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Seaside Store
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto" activeKey={location.pathname}>
            <Nav.Link as={Link} to="/" eventKey="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/products" eventKey="/products">
              Products
            </Nav.Link>
            <Nav.Link as={Link} to="/add-product" eventKey="/add-product">
              Add Product
            </Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/wishlist" className="position-relative me-3">
              <i className="bi bi-heart" style={{ fontSize: "1.5rem" }}></i>
              {wishlistCount > 0 && (
                <Badge
                  bg="danger"
                  className="position-absolute top-0 start-100 translate-middle"
                  style={{ fontSize: "0.7rem" }}>
                  {wishlistCount}
                </Badge>
              )}
            </Nav.Link>
            <Nav.Link as={Link} to="/cart" className="position-relative">
              <i className="bi bi-cart3" style={{ fontSize: "1.5rem" }}></i>
              {cartItemCount > 0 && (
                <Badge
                  bg="primary"
                  className="position-absolute top-0 start-100 translate-middle"
                  style={{ fontSize: "0.7rem" }}>
                  {cartItemCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
