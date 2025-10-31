import React from 'react';
import { Navbar, Nav, Container, Card, Row, Col, Button, Form } from 'react-bootstrap';

function App() {
  return (
    <>
      <div className="App">
        {/* ---------------- Navbar Section ---------------- */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">My React-Bootstrap App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* ---------------- Heading Section ---------------- */}
        <Container className="mt-5 text-center">
          <h1>Welcome to My App!</h1>
          <p className="text-muted">Check out these cool cards below!</p>
        </Container>

        {/* ---------------- Cards Section ---------------- */}
        <Container className="mt-4">
          <Row>
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1594235048794-fae8583a5af5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTI4NDF8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwb2ZmaWNlfGVufDB8fHx8MTY5NDA2NjI1Mw&ixlib=rb-4.0.3&q=80&w=400"
                />
                <Card.Body>
                  <Card.Title>Our Startup Team</Card.Title>
                  <Card.Text>
                    Meet our dynamic startup team working together to bring ideas to life.
                  </Card.Text>
                  <Button variant="primary">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTI4NDF8MHwxfHNlYXJjaHwyfHxzdGFydHVwJTIwb2ZmaWNlfGVufDB8fHx8MTY5NDA2NjI2MA&ixlib=rb-4.0.3&q=80&w=400"
                />
                <Card.Body>
                  <Card.Title>Modern Workspace</Card.Title>
                  <Card.Text>
                    A bright and modern workspace designed for collaboration and creativity.
                  </Card.Text>
                  <Button variant="success">Discover</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTI4NDF8MHwxfHNlYXJjaHwzfHxzdGFydHVwJTIwb2ZmaWNlfGVufDB8fHx8MTY5NDA2NjI2OA&ixlib=rb-4.0.3&q=80&w=400"
                />
                <Card.Body>
                  <Card.Title>Team Collaboration</Card.Title>
                  <Card.Text>
                    Collaborating on innovative projects in a vibrant office environment.
                  </Card.Text>
                  <Button variant="warning">Explore</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>

        {/* ---------------- Contact Form Section ---------------- */}
        <Container className="mt-5 mb-5">
          <h2 className="text-center mb-4">Contact Us</h2>
          <Form>
            {/* Name Field */}
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" />
            </Form.Group>

            {/* Email Field */}
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" />
            </Form.Group>

            {/* Message Field */}
            <Form.Group className="mb-3" controlId="formMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Your message..." />
            </Form.Group>

            {/* Submit Button */}
            <Button variant="primary" type="submit">
              Submit
            </Button>
          </Form>
        </Container>
      </div>
    </>
  );
}

export default App;
