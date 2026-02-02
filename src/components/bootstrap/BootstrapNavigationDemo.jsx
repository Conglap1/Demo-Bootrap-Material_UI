import React, { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  NavDropdown,
  Breadcrumb,
  Pagination,
  Tabs,
  Tab,
  Offcanvas,
  Button
} from 'react-bootstrap';

export default function BootstrapNavigationDemo() {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const [activePage, setActivePage] = useState(3);

  const handleClose = () => setShowOffcanvas(false);
  const handleShow = () => setShowOffcanvas(true);

  // Generate pagination items
  const items = [];
  for (let number = 1; number <= 5; number++) {
    items.push(
      <Pagination.Item 
        key={number} 
        active={number === activePage}
        onClick={() => setActivePage(number)}
      >
        {number}
      </Pagination.Item>,
    );
  }

  return (
    <Container fluid className="py-4">
      <h2 className="mb-4">Bootstrap Navigation Demo</h2>

      {/* Navbar */}
      <div className="mb-5">
        <h4 className="mb-3">Navbar</h4>
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-3">
          <Container fluid>
            <Navbar.Brand href="#">Brand</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#" active>Home</Nav.Link>
                <Nav.Link href="#">Features</Nav.Link>
                <Nav.Link href="#">Pricing</Nav.Link>
                <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                  <NavDropdown.Item href="#">Action</NavDropdown.Item>
                  <NavDropdown.Item href="#">Another action</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="#">Something else</NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Navbar bg="primary" variant="dark" expand="lg" className="mb-3">
          <Container fluid>
            <Navbar.Brand href="#">Primary Navbar</Navbar.Brand>
            <Navbar.Toggle />
            <Navbar.Collapse>
              <Nav className="me-auto">
                <Nav.Link href="#">Link 1</Nav.Link>
                <Nav.Link href="#">Link 2</Nav.Link>
                <Nav.Link href="#">Link 3</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Navbar bg="light" expand="lg">
          <Container fluid>
            <Navbar.Brand href="#">Light Navbar</Navbar.Brand>
            <Navbar.Toggle />
            <Navbar.Collapse>
              <Nav className="me-auto">
                <Nav.Link href="#">Home</Nav.Link>
                <Nav.Link href="#">About</Nav.Link>
                <Nav.Link href="#">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>

      {/* Nav */}
      <div className="mb-5">
        <h4 className="mb-3">Nav</h4>
        <Row>
          <Col md={6} className="mb-3">
            <h5>Basic Nav</h5>
            <Nav defaultActiveKey="/home">
              <Nav.Link href="/home">Active</Nav.Link>
              <Nav.Link eventKey="link-1">Link</Nav.Link>
              <Nav.Link eventKey="link-2">Link</Nav.Link>
              <Nav.Link eventKey="disabled" disabled>Disabled</Nav.Link>
            </Nav>
          </Col>
          <Col md={6} className="mb-3">
            <h5>Pills Nav</h5>
            <Nav variant="pills" defaultActiveKey="/home">
              <Nav.Item>
                <Nav.Link href="/home">Active</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="link-1">Link 1</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="link-2">Link 2</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="disabled" disabled>Disabled</Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
        </Row>
        <Row>
          <Col md={6} className="mb-3">
            <h5>Tabs Nav</h5>
            <Nav variant="tabs" defaultActiveKey="/home">
              <Nav.Item>
                <Nav.Link href="/home">Active</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="link-1">Link 1</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="link-2">Link 2</Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
          <Col md={6} className="mb-3">
            <h5>Vertical Nav</h5>
            <Nav className="flex-column" variant="pills" defaultActiveKey="/home">
              <Nav.Link href="/home">Home</Nav.Link>
              <Nav.Link eventKey="link-1">Profile</Nav.Link>
              <Nav.Link eventKey="link-2">Messages</Nav.Link>
            </Nav>
          </Col>
        </Row>
      </div>

      {/* Tabs with Content */}
      <div className="mb-5">
        <h4 className="mb-3">Tabs with Content</h4>
        <Tabs defaultActiveKey="home" className="mb-3">
          <Tab eventKey="home" title="Home">
            <p>This is the home tab content. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </Tab>
          <Tab eventKey="profile" title="Profile">
            <p>This is the profile tab content. Sed do eiusmod tempor incididunt ut labore.</p>
          </Tab>
          <Tab eventKey="contact" title="Contact">
            <p>This is the contact tab content. Ut enim ad minim veniam, quis nostrud.</p>
          </Tab>
          <Tab eventKey="disabled" title="Disabled" disabled>
            <p>Disabled tab content.</p>
          </Tab>
        </Tabs>

        <h5 className="mt-4">Pills Tabs</h5>
        <Tabs defaultActiveKey="first" variant="pills" className="mb-3">
          <Tab eventKey="first" title="First">
            <p>First tab content.</p>
          </Tab>
          <Tab eventKey="second" title="Second">
            <p>Second tab content.</p>
          </Tab>
          <Tab eventKey="third" title="Third">
            <p>Third tab content.</p>
          </Tab>
        </Tabs>
      </div>

      {/* Breadcrumb */}
      <div className="mb-5">
        <h4 className="mb-3">Breadcrumb</h4>
        <Breadcrumb>
          <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="#">Library</Breadcrumb.Item>
          <Breadcrumb.Item active>Data</Breadcrumb.Item>
        </Breadcrumb>

        <Breadcrumb>
          <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="#">Category</Breadcrumb.Item>
          <Breadcrumb.Item href="#">Subcategory</Breadcrumb.Item>
          <Breadcrumb.Item active>Current Page</Breadcrumb.Item>
        </Breadcrumb>
      </div>

      {/* Pagination */}
      <div className="mb-5">
        <h4 className="mb-3">Pagination</h4>
        <h5>Basic Pagination</h5>
        <Pagination>
          <Pagination.First />
          <Pagination.Prev />
          {items}
          <Pagination.Next />
          <Pagination.Last />
        </Pagination>

        <h5>With Ellipsis</h5>
        <Pagination>
          <Pagination.First />
          <Pagination.Prev />
          <Pagination.Item>{1}</Pagination.Item>
          <Pagination.Ellipsis />
          <Pagination.Item>{10}</Pagination.Item>
          <Pagination.Item>{11}</Pagination.Item>
          <Pagination.Item active>{12}</Pagination.Item>
          <Pagination.Item>{13}</Pagination.Item>
          <Pagination.Item>{14}</Pagination.Item>
          <Pagination.Ellipsis />
          <Pagination.Item>{20}</Pagination.Item>
          <Pagination.Next />
          <Pagination.Last />
        </Pagination>

        <h5>Sizes</h5>
        <div className="mb-2">
          <Pagination size="lg">
            <Pagination.Prev />
            <Pagination.Item>{1}</Pagination.Item>
            <Pagination.Item>{2}</Pagination.Item>
            <Pagination.Item>{3}</Pagination.Item>
            <Pagination.Next />
          </Pagination>
        </div>
        <div>
          <Pagination size="sm">
            <Pagination.Prev />
            <Pagination.Item>{1}</Pagination.Item>
            <Pagination.Item>{2}</Pagination.Item>
            <Pagination.Item>{3}</Pagination.Item>
            <Pagination.Next />
          </Pagination>
        </div>
      </div>

      {/* Offcanvas */}
      <div className="mb-5">
        <h4 className="mb-3">Offcanvas (Drawer)</h4>
        <div className="d-flex gap-2 flex-wrap">
          <Button variant="primary" onClick={handleShow}>
            Open Offcanvas
          </Button>
        </div>

        <Offcanvas show={showOffcanvas} onHide={handleClose}>
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Offcanvas</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <p>Some text as placeholder. In real life you can have the elements you have chosen.</p>
            <Nav className="flex-column">
              <Nav.Link href="#">Dashboard</Nav.Link>
              <Nav.Link href="#">Orders</Nav.Link>
              <Nav.Link href="#">Products</Nav.Link>
              <Nav.Link href="#">Customers</Nav.Link>
              <Nav.Link href="#">Settings</Nav.Link>
            </Nav>
          </Offcanvas.Body>
        </Offcanvas>
      </div>
    </Container>
  );
}
