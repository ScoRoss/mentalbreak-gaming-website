import React from 'react';
import { Navbar, Nav, Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand href="#home">Mentalbreak Gaming</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#about">About Us</Nav.Link>
              <Nav.Link href="#games">Our Games</Nav.Link>
              <Nav.Link href="#contact">Contact Us</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <header id="home" className="hero-section text-center text-white d-flex align-items-center justify-content-center">
        <Container>
          <h1 className="display-3">Mentalbreak Gaming</h1>
          <p className="lead">Creating worlds one breakdown at a time.</p>
        </Container>
      </header>

      <section id="about" className="py-5">
        <Container>
          <Row>
            <Col md={8} className="mx-auto text-center">
              <h2>About Us</h2>
              <p className="lead">We are a passionate team of developers and artists dedicated to creating unique and immersive gaming experiences. Our philosophy is to push the boundaries of interactive entertainment and to always put the player first.</p>
            </Col>
          </Row>
        </Container>
      </section>

      <section id="games" className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-4">Our Games</h2>
          <Row>
            <Col md={4}>
              <Card className="mb-4">
                <div className="game-placeholder-image"></div>
                <Card.Body>
                  <Card.Title>Drifted Galaxy</Card.Title>
                  <Card.Text>
                    An open-world space exploration game where you chart unknown sectors, trade with alien species, and battle pirates in a procedurally generated galaxy.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section id="contact" className="py-5">
        <Container>
          <h2 className="text-center mb-4">Contact Us</h2>
          <Row>
            <Col md={6} className="mx-auto">
              <Form>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicSubject">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control type="text" placeholder="Subject" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={3} />
                </Form.Group>

                <Button variant="primary" type="submit">
                  Submit
                </Button>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>

      <footer className="bg-dark text-white text-center py-3">
        <Container>
          <p>&copy; 2025 Mentalbreak Gaming. All Rights Reserved.</p>
        </Container>
      </footer>
    </div>
  );
}

export default App;