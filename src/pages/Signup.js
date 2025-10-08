import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import "./Signup.css";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("طالب");

  const handleSignup = (e) => {
    e.preventDefault();
    alert(`Account created!\nUsername: ${username}\nEmail: ${email}\nRole: ${role}`);
  };

  const handleFacebookSignup = () => {
    window.open("https://www.facebook.com/login/", "_blank");
  };

  const handleGoogleSignup = () => {
    window.open("https://accounts.google.com/signin", "_blank");
  };

  return (
    <section className="gradient-custom" style={{ minHeight: "100vh" }}>
      <Container className="py-5 h-100">
        <Row className="d-flex justify-content-center align-items-center h-100">
          <Col md={6} lg={5}>
            <Card className="shadow text-dark" style={{ borderRadius: "1rem" }}>
       <Card.Body className="p-5 text-center" style={{ borderRadius: "15px",background: "#29295fff", color: "white" }}>


                <h2 className="fw-bold mb-4 text-uppercase">Sign Up</h2>
                <p className="text-white-50 mb-4">Create your account </p>

                <Form onSubmit={handleSignup}>
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="text"
                      placeholder="Username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </Form.Group>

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

                  <Form.Group className="mb-4">
                    <Form.Select value={role} onChange={(e) => setRole(e.target.value)}>
                      <option value="ولي أمر">ولي أمر/طالب</option>
                      <option value="معلم">معلم</option>
                    </Form.Select>
                  </Form.Group>

                  <Button type="submit" className="btn btn-primary btn-lg w-100 mb-3">
                    Sign Up 
                  </Button>
                </Form>

                <hr className="bg-white" />

                <div className="d-flex justify-content-center gap-3 mt-3">
                  <Button onClick={handleFacebookSignup} className="facebook-btn">
                    Facebook
                  </Button>
                  <Button onClick={handleGoogleSignup} className="google-btn" color="rgba(68, 0, 255, 0)">
                    Google
                  </Button>
                </div>

                <p className="mt-4 mb-0">
                  Already have an account? <Link to="/login" className="text-primary fw-bold">Login</Link>
                </p>

              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Signup;
