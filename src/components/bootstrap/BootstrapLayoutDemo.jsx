import React from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Stack
} from 'react-bootstrap';

export default function BootstrapLayoutDemo() {
  return (
    <Container fluid className="py-4">
      <h2 className="mb-4">Bootstrap Layout Demo</h2>

      {/* Container */}
      <div className="mb-5">
        <h4 className="mb-3">Containers</h4>
        <div className="bg-light p-3 border mb-2">
          <code>.container-fluid</code> - Full width container
        </div>
        <Container className="bg-primary text-white p-3 mb-2">
          <code>.container</code> - Fixed width container
        </Container>
      </div>

      {/* Grid System */}
      <div className="mb-5">
        <h4 className="mb-3">Grid System</h4>
        
        <h5>Equal Width Columns</h5>
        <Row className="mb-3">
          <Col className="bg-primary text-white p-3 border">Col</Col>
          <Col className="bg-secondary text-white p-3 border">Col</Col>
          <Col className="bg-success text-white p-3 border">Col</Col>
        </Row>

        <h5>Specific Column Widths</h5>
        <Row className="mb-3">
          <Col md={8} className="bg-info text-white p-3 border">md=8</Col>
          <Col md={4} className="bg-warning p-3 border">md=4</Col>
        </Row>

        <Row className="mb-3">
          <Col md={4} className="bg-danger text-white p-3 border">md=4</Col>
          <Col md={4} className="bg-dark text-white p-3 border">md=4</Col>
          <Col md={4} className="bg-light p-3 border">md=4</Col>
        </Row>

        <h5>Responsive Breakpoints</h5>
        <Row className="mb-3">
          <Col xs={12} sm={6} md={4} lg={3} xl={2} className="bg-primary text-white p-3 border mb-2">
            xs=12 sm=6 md=4 lg=3 xl=2
          </Col>
          <Col xs={12} sm={6} md={4} lg={3} xl={2} className="bg-secondary text-white p-3 border mb-2">
            xs=12 sm=6 md=4 lg=3 xl=2
          </Col>
          <Col xs={12} sm={6} md={4} lg={3} xl={2} className="bg-success text-white p-3 border mb-2">
            xs=12 sm=6 md=4 lg=3 xl=2
          </Col>
          <Col xs={12} sm={6} md={4} lg={3} xl={2} className="bg-warning p-3 border mb-2">
            xs=12 sm=6 md=4 lg=3 xl=2
          </Col>
        </Row>

        <h5>Offset Columns</h5>
        <Row className="mb-3">
          <Col md={{ span: 4, offset: 4 }} className="bg-info text-white p-3 border">
            md: span 4, offset 4
          </Col>
        </Row>
        <Row className="mb-3">
          <Col md={{ span: 3, offset: 3 }} className="bg-success text-white p-3 border">
            md: span 3, offset 3
          </Col>
          <Col md={{ span: 3, offset: 3 }} className="bg-danger text-white p-3 border">
            md: span 3, offset 3
          </Col>
        </Row>
      </div>

      {/* Row Columns */}
      <div className="mb-5">
        <h4 className="mb-3">Row Columns</h4>
        <Row xs={1} md={2} lg={4} className="g-4">
          {[1, 2, 3, 4].map((num) => (
            <Col key={num}>
              <Card>
                <Card.Body>
                  <Card.Title>Card {num}</Card.Title>
                  <Card.Text>
                    This is a card using row-cols to control layout.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Gutters */}
      <div className="mb-5">
        <h4 className="mb-3">Gutters (Gap)</h4>
        <h5>No Gutters (g-0)</h5>
        <Row className="g-0 mb-3">
          <Col className="bg-primary text-white p-3">No gap</Col>
          <Col className="bg-secondary text-white p-3">No gap</Col>
          <Col className="bg-success text-white p-3">No gap</Col>
        </Row>

        <h5>Large Gutters (g-4)</h5>
        <Row className="g-4 mb-3">
          <Col className="bg-primary text-white p-3">Gap 4</Col>
          <Col className="bg-secondary text-white p-3">Gap 4</Col>
          <Col className="bg-success text-white p-3">Gap 4</Col>
        </Row>
      </div>

      {/* Stack */}
      <div className="mb-5">
        <h4 className="mb-3">Stack</h4>
        <h5>Vertical Stack</h5>
        <Stack gap={3} className="mb-4">
          <div className="bg-light border p-2">First item</div>
          <div className="bg-light border p-2">Second item</div>
          <div className="bg-light border p-2">Third item</div>
        </Stack>

        <h5>Horizontal Stack</h5>
        <Stack direction="horizontal" gap={3} className="mb-4">
          <div className="bg-light border p-2">First</div>
          <div className="bg-light border p-2">Second</div>
          <div className="bg-light border p-2">Third</div>
        </Stack>

        <h5>Horizontal Stack with Auto Margins</h5>
        <Stack direction="horizontal" gap={3}>
          <div className="bg-light border p-2">First</div>
          <div className="bg-light border p-2 ms-auto">Auto margin</div>
          <div className="vr" />
          <div className="bg-light border p-2">Third</div>
        </Stack>
      </div>

      {/* Flex Utilities */}
      <div className="mb-5">
        <h4 className="mb-3">Flex Utilities</h4>
        
        <h5>Justify Content</h5>
        <div className="d-flex justify-content-start bg-light p-2 mb-2">
          <div className="bg-primary text-white p-2">Start</div>
        </div>
        <div className="d-flex justify-content-center bg-light p-2 mb-2">
          <div className="bg-primary text-white p-2">Center</div>
        </div>
        <div className="d-flex justify-content-end bg-light p-2 mb-2">
          <div className="bg-primary text-white p-2">End</div>
        </div>
        <div className="d-flex justify-content-between bg-light p-2 mb-2">
          <div className="bg-primary text-white p-2">Between</div>
          <div className="bg-primary text-white p-2">Between</div>
        </div>
        <div className="d-flex justify-content-around bg-light p-2 mb-2">
          <div className="bg-primary text-white p-2">Around</div>
          <div className="bg-primary text-white p-2">Around</div>
        </div>

        <h5 className="mt-4">Align Items</h5>
        <div className="d-flex align-items-start bg-light p-2 mb-2" style={{ height: '100px' }}>
          <div className="bg-success text-white p-2">Start</div>
        </div>
        <div className="d-flex align-items-center bg-light p-2 mb-2" style={{ height: '100px' }}>
          <div className="bg-success text-white p-2">Center</div>
        </div>
        <div className="d-flex align-items-end bg-light p-2 mb-2" style={{ height: '100px' }}>
          <div className="bg-success text-white p-2">End</div>
        </div>
      </div>

      {/* Display Utilities */}
      <div className="mb-5">
        <h4 className="mb-3">Display Utilities</h4>
        <Row>
          <Col md={6}>
            <p><code>d-none</code> - Hidden on all</p>
            <p><code>d-sm-none</code> - Hidden on sm+</p>
            <p><code>d-md-block</code> - Block on md+</p>
            <p><code>d-lg-flex</code> - Flex on lg+</p>
          </Col>
          <Col md={6}>
            <div className="d-none d-md-block bg-primary text-white p-3 mb-2">
              Visible on md and up
            </div>
            <div className="d-block d-md-none bg-danger text-white p-3">
              Visible only on xs and sm
            </div>
          </Col>
        </Row>
      </div>

      {/* Spacing */}
      <div className="mb-5">
        <h4 className="mb-3">Spacing Utilities</h4>
        <Row>
          <Col md={6}>
            <h5>Margin</h5>
            <div className="bg-light p-2 mb-1"><code>m-0</code> to <code>m-5</code></div>
            <div className="bg-light p-2 mb-1"><code>mt-</code> margin-top</div>
            <div className="bg-light p-2 mb-1"><code>mb-</code> margin-bottom</div>
            <div className="bg-light p-2 mb-1"><code>ms-</code> margin-start (left)</div>
            <div className="bg-light p-2 mb-1"><code>me-</code> margin-end (right)</div>
            <div className="bg-light p-2 mb-1"><code>mx-</code> margin horizontal</div>
            <div className="bg-light p-2 mb-1"><code>my-</code> margin vertical</div>
          </Col>
          <Col md={6}>
            <h5>Padding</h5>
            <div className="bg-light p-2 mb-1"><code>p-0</code> to <code>p-5</code></div>
            <div className="bg-light p-2 mb-1"><code>pt-</code> padding-top</div>
            <div className="bg-light p-2 mb-1"><code>pb-</code> padding-bottom</div>
            <div className="bg-light p-2 mb-1"><code>ps-</code> padding-start</div>
            <div className="bg-light p-2 mb-1"><code>pe-</code> padding-end</div>
            <div className="bg-light p-2 mb-1"><code>px-</code> padding horizontal</div>
            <div className="bg-light p-2 mb-1"><code>py-</code> padding vertical</div>
          </Col>
        </Row>
      </div>
    </Container>
  );
}
