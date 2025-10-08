import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";

function Header() {
  return (
    <Navbar
      expand="lg"
      style={{
        backgroundColor: "#5f5dce", // بنفسجي ناعم
        padding: "10px 0",
      }}
    >
      <Container fluid>
        <Navbar.Brand
          as={Link}
          to="/"
          style={{ color: "white", fontWeight: "bold", fontSize: "1.3rem" }}
        >
          🎓 Find My School
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav" className="justify-content-end">
          <Nav>
          
            <Nav.Link
              as={Link}
              to="/login"
              style={linkStyle}
            >
              دخول
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/signup"
              style={linkStyle}
            >
              تسجيل
            </Nav.Link>
                           <Nav.Link
              as={Link}
              to="/about"
              style={linkStyle}
            >
              من نحن
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/contact"
              style={linkStyle}
            >
              تواصل معنا
            </Nav.Link>
             <Nav.Link
              as={Link}
              to="/search"
              style={linkStyle}
            >
              ابحث عن مدرسة
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/"
              style={linkStyle}
            >
              الرئيسية
            </Nav.Link>
         
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

// 🎨 تنسيق الروابط
const linkStyle = {
  color: "white",
  marginLeft: "20px",
  fontWeight: "bold",
  transition: "0.3s",
  textDecoration: "none",
};

export default Header;
