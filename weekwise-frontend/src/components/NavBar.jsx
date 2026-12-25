import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { NavLink } from "react-router";

const NavBar = ({onLogout}) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
      <Container>
        <Navbar.Brand>WeekWise</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" eventKey="/">Dashboard</Nav.Link>
            <Nav.Link as={NavLink} to="/expenses" eventKey="/expenses">Expenses</Nav.Link>
            <Nav.Link as={NavLink} to="/budget" eventKey="/budget">Budget</Nav.Link>
            <Button variant="outline-light" onClick={onLogout}>Log out</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
