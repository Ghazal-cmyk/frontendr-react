import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logged in with Email: ${email}`);
  };


  const handleFacebookLogin = () => {
    window.open("https://www.facebook.com/login/", "_blank");
  };

  const handleGoogleLogin = () => {
    window.open("https://accounts.google.com/signin", "_blank");
  };

  return (
    <section style={{ backgroundColor: "#5b66a8ff", minHeight: "100vh" }} className="d-flex align-items-center">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="text-white bg-dark shadow" style={{ borderRadius: "1rem" }}>
              <Card.Body className="p-5 text-center"style={{ borderRadius: "15px",background: "#29295fff", color: "white" }}>

                <h2 className="fw-bold mb-2 text-uppercase">Login</h2>
                <p className="text-white-50 mb-4">Enter your login details</p>

                <Form onSubmit={handleLogin}>
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Control
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <div className="d-flex justify-content-between mb-3">
                    <Link to="/forgot-password" className="text-white-50 small">Forgot password?</Link>
                  </div>

                  <Button type="submit" className="btn btn-outline-light btn-lg w-100 mb-3">
                    Login 
                  </Button>
                </Form>

                <hr className="bg-white" />

                <div className="d-flex justify-content-center gap-3 mt-3">
                  <Button onClick={handleFacebookLogin} className="facebook-btn">
                    Facebook
                  </Button>
                  <Button onClick={handleGoogleLogin} className="google-btn">
                    Google
                  </Button>
                </div>

                <p className="mt-4 mb-0">
                  Don't have an account? <Link to="/signup" className="text-red-50 fw-bold">Sign Up</Link>
                </p>

              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Login;
