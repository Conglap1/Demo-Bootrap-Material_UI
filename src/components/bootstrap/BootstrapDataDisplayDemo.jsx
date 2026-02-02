import React from 'react';
import {
  Container,
  Row,
  Col,
  Table,
  Badge,
  ListGroup,
  Card,
  Image,
  Figure,
  ProgressBar,
  Accordion
} from 'react-bootstrap';

export default function BootstrapDataDisplayDemo() {
  return (
    <Container fluid className="py-4">
      <h2 className="mb-4">Bootstrap Data Display Demo</h2>

      {/* Tables */}
      <div className="mb-5">
        <h4 className="mb-3">Tables</h4>
        <Row>
          <Col lg={6} className="mb-4">
            <h5>Basic Table</h5>
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Username</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Mark</td>
                  <td>Otto</td>
                  <td>@mdo</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Jacob</td>
                  <td>Thornton</td>
                  <td>@fat</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Larry</td>
                  <td>Bird</td>
                  <td>@twitter</td>
                </tr>
              </tbody>
            </Table>
          </Col>
          <Col lg={6} className="mb-4">
            <h5>Dark Table</h5>
            <Table variant="dark" striped bordered hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Username</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Mark</td>
                  <td>Otto</td>
                  <td>@mdo</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Jacob</td>
                  <td>Thornton</td>
                  <td>@fat</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Larry</td>
                  <td>Bird</td>
                  <td>@twitter</td>
                </tr>
              </tbody>
            </Table>
          </Col>
        </Row>
      </div>

      {/* Badges */}
      <div className="mb-5">
        <h4 className="mb-3">Badges</h4>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <Badge bg="primary">Primary</Badge>
          <Badge bg="secondary">Secondary</Badge>
          <Badge bg="success">Success</Badge>
          <Badge bg="danger">Danger</Badge>
          <Badge bg="warning" text="dark">Warning</Badge>
          <Badge bg="info">Info</Badge>
          <Badge bg="light" text="dark">Light</Badge>
          <Badge bg="dark">Dark</Badge>
        </div>
        <h5>Pill Badges</h5>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <Badge pill bg="primary">Primary</Badge>
          <Badge pill bg="secondary">Secondary</Badge>
          <Badge pill bg="success">Success</Badge>
          <Badge pill bg="danger">Danger</Badge>
          <Badge pill bg="warning" text="dark">Warning</Badge>
          <Badge pill bg="info">Info</Badge>
        </div>
      </div>

      {/* List Groups */}
      <div className="mb-5">
        <h4 className="mb-3">List Groups</h4>
        <Row>
          <Col md={4} className="mb-3">
            <h5>Basic List</h5>
            <ListGroup>
              <ListGroup.Item>Cras justo odio</ListGroup.Item>
              <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
              <ListGroup.Item>Morbi leo risus</ListGroup.Item>
              <ListGroup.Item>Porta ac consectetur ac</ListGroup.Item>
              <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
            </ListGroup>
          </Col>
          <Col md={4} className="mb-3">
            <h5>Active & Disabled</h5>
            <ListGroup>
              <ListGroup.Item active>Active item</ListGroup.Item>
              <ListGroup.Item>Normal item</ListGroup.Item>
              <ListGroup.Item disabled>Disabled item</ListGroup.Item>
              <ListGroup.Item>Another item</ListGroup.Item>
            </ListGroup>
          </Col>
          <Col md={4} className="mb-3">
            <h5>Colored Items</h5>
            <ListGroup>
              <ListGroup.Item variant="primary">Primary</ListGroup.Item>
              <ListGroup.Item variant="secondary">Secondary</ListGroup.Item>
              <ListGroup.Item variant="success">Success</ListGroup.Item>
              <ListGroup.Item variant="danger">Danger</ListGroup.Item>
              <ListGroup.Item variant="warning">Warning</ListGroup.Item>
              <ListGroup.Item variant="info">Info</ListGroup.Item>
            </ListGroup>
          </Col>
        </Row>
      </div>

      {/* Cards */}
      <div className="mb-5">
        <h4 className="mb-3">Cards</h4>
        <Row>
          <Col md={4} className="mb-3">
            <Card>
              <Card.Img variant="top" src="https://via.placeholder.com/300x150" />
              <Card.Body>
                <Card.Title>Card Title</Card.Title>
                <Card.Text>
                  Some quick example text to build on the card title and make up the
                  bulk of the card's content.
                </Card.Text>
                <Card.Link href="#">Card Link</Card.Link>
                <Card.Link href="#">Another Link</Card.Link>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-3">
            <Card bg="primary" text="white">
              <Card.Header>Header</Card.Header>
              <Card.Body>
                <Card.Title>Primary Card Title</Card.Title>
                <Card.Text>
                  Some quick example text to build on the card title.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-3">
            <Card bg="dark" text="white">
              <Card.Header>Header</Card.Header>
              <Card.Body>
                <Card.Title>Dark Card Title</Card.Title>
                <Card.Text>
                  Some quick example text to build on the card title.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row>
          <Col md={6} className="mb-3">
            <Card>
              <Card.Header>Featured</Card.Header>
              <Card.Body>
                <Card.Title>Special title treatment</Card.Title>
                <Card.Text>
                  With supporting text below as a natural lead-in to additional content.
                </Card.Text>
              </Card.Body>
              <ListGroup className="list-group-flush">
                <ListGroup.Item>Cras justo odio</ListGroup.Item>
                <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
                <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
              </ListGroup>
              <Card.Footer className="text-muted">2 days ago</Card.Footer>
            </Card>
          </Col>
          <Col md={6} className="mb-3">
            <Card border="success">
              <Card.Header>Quote</Card.Header>
              <Card.Body>
                <blockquote className="blockquote mb-0">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
                    posuere erat a ante.
                  </p>
                  <footer className="blockquote-footer">
                    Someone famous in <cite title="Source Title">Source Title</cite>
                  </footer>
                </blockquote>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Progress Bars */}
      <div className="mb-5">
        <h4 className="mb-3">Progress Bars</h4>
        <div className="mb-3">
          <ProgressBar now={60} />
        </div>
        <div className="mb-3">
          <ProgressBar now={40} label="40%" />
        </div>
        <div className="mb-3">
          <ProgressBar striped variant="success" now={40} />
        </div>
        <div className="mb-3">
          <ProgressBar striped animated variant="info" now={60} />
        </div>
        <div className="mb-3">
          <ProgressBar>
            <ProgressBar striped variant="success" now={35} key={1} />
            <ProgressBar variant="warning" now={20} key={2} />
            <ProgressBar striped variant="danger" now={10} key={3} />
          </ProgressBar>
        </div>
      </div>

      {/* Accordion */}
      <div className="mb-5">
        <h4 className="mb-3">Accordion</h4>
        <Accordion defaultActiveKey="0">
          <Accordion.Item eventKey="0">
            <Accordion.Header>Accordion Item #1</Accordion.Header>
            <Accordion.Body>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
              minim veniam, quis nostrud exercitation ullamco laboris.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header>Accordion Item #2</Accordion.Header>
            <Accordion.Body>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="2">
            <Accordion.Header>Accordion Item #3</Accordion.Header>
            <Accordion.Body>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>

      {/* Images */}
      <div className="mb-5">
        <h4 className="mb-3">Images</h4>
        <Row className="align-items-center">
          <Col md={4} className="mb-3 text-center">
            <Image src="https://via.placeholder.com/150" rounded />
            <p className="mt-2">Rounded</p>
          </Col>
          <Col md={4} className="mb-3 text-center">
            <Image src="https://via.placeholder.com/150" roundedCircle />
            <p className="mt-2">Rounded Circle</p>
          </Col>
          <Col md={4} className="mb-3 text-center">
            <Image src="https://via.placeholder.com/150" thumbnail />
            <p className="mt-2">Thumbnail</p>
          </Col>
        </Row>
      </div>

      {/* Figure */}
      <div className="mb-5">
        <h4 className="mb-3">Figure</h4>
        <Figure>
          <Figure.Image
            width={400}
            height={200}
            alt="400x200"
            src="https://via.placeholder.com/400x200"
          />
          <Figure.Caption>
            A caption for the above image.
          </Figure.Caption>
        </Figure>
      </div>
    </Container>
  );
}
