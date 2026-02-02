import React, { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Carousel,
  Collapse,
  Button,
  Fade,
  CloseButton,
  Ratio
} from 'react-bootstrap';

export default function BootstrapUtilsDemo() {
  const [collapseOpen, setCollapseOpen] = useState(false);
  const [fadeOpen, setFadeOpen] = useState(true);

  return (
    <Container fluid className="py-4">
      <h2 className="mb-4">Bootstrap Utilities Demo</h2>

      {/* Carousel */}
      <div className="mb-5">
        <h4 className="mb-3">Carousel</h4>
        <Carousel>
          <Carousel.Item>
            <div className="bg-primary d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
              <h3 className="text-white">First Slide</h3>
            </div>
            <Carousel.Caption>
              <h3>First slide label</h3>
              <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <div className="bg-secondary d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
              <h3 className="text-white">Second Slide</h3>
            </div>
            <Carousel.Caption>
              <h3>Second slide label</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <div className="bg-success d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
              <h3 className="text-white">Third Slide</h3>
            </div>
            <Carousel.Caption>
              <h3>Third slide label</h3>
              <p>Praesent commodo cursus magna, vel scelerisque nisl.</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </div>

      {/* Collapse */}
      <div className="mb-5">
        <h4 className="mb-3">Collapse</h4>
        <Button
          onClick={() => setCollapseOpen(!collapseOpen)}
          aria-controls="collapse-content"
          aria-expanded={collapseOpen}
          className="mb-3"
        >
          Toggle Collapse
        </Button>
        <Collapse in={collapseOpen}>
          <div id="collapse-content">
            <div className="card card-body">
              This content is collapsible. Click the button above to toggle.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </div>
          </div>
        </Collapse>
      </div>

      {/* Fade */}
      <div className="mb-5">
        <h4 className="mb-3">Fade Transition</h4>
        <Button
          onClick={() => setFadeOpen(!fadeOpen)}
          className="mb-3"
        >
          Toggle Fade
        </Button>
        <Fade in={fadeOpen}>
          <div className="card card-body">
            This content fades in and out. Click the button above to toggle.
          </div>
        </Fade>
      </div>

      {/* Close Button */}
      <div className="mb-5">
        <h4 className="mb-3">Close Button</h4>
        <div className="d-flex gap-3 align-items-center">
          <CloseButton />
          <CloseButton disabled />
          <div className="bg-dark p-2">
            <CloseButton variant="white" />
          </div>
        </div>
      </div>

      {/* Ratio (Aspect Ratios) */}
      <div className="mb-5">
        <h4 className="mb-3">Aspect Ratios</h4>
        <Row>
          <Col md={3} className="mb-3">
            <h6>1:1</h6>
            <Ratio aspectRatio="1x1">
              <div className="bg-primary d-flex align-items-center justify-content-center text-white">
                1x1
              </div>
            </Ratio>
          </Col>
          <Col md={3} className="mb-3">
            <h6>4:3</h6>
            <Ratio aspectRatio="4x3">
              <div className="bg-secondary d-flex align-items-center justify-content-center text-white">
                4x3
              </div>
            </Ratio>
          </Col>
          <Col md={3} className="mb-3">
            <h6>16:9</h6>
            <Ratio aspectRatio="16x9">
              <div className="bg-success d-flex align-items-center justify-content-center text-white">
                16x9
              </div>
            </Ratio>
          </Col>
          <Col md={3} className="mb-3">
            <h6>21:9</h6>
            <Ratio aspectRatio="21x9">
              <div className="bg-danger d-flex align-items-center justify-content-center text-white">
                21x9
              </div>
            </Ratio>
          </Col>
        </Row>
      </div>

      {/* Text Utilities */}
      <div className="mb-5">
        <h4 className="mb-3">Text Utilities</h4>
        <Row>
          <Col md={6}>
            <h5>Text Alignment</h5>
            <p className="text-start">Start aligned text.</p>
            <p className="text-center">Center aligned text.</p>
            <p className="text-end">End aligned text.</p>
          </Col>
          <Col md={6}>
            <h5>Text Transform</h5>
            <p className="text-lowercase">Lowercased text.</p>
            <p className="text-uppercase">Uppercased text.</p>
            <p className="text-capitalize">capitalized text.</p>
          </Col>
        </Row>

        <h5>Text Colors</h5>
        <p className="text-primary">.text-primary</p>
        <p className="text-secondary">.text-secondary</p>
        <p className="text-success">.text-success</p>
        <p className="text-danger">.text-danger</p>
        <p className="text-warning bg-dark">.text-warning</p>
        <p className="text-info bg-dark">.text-info</p>
        <p className="text-muted">.text-muted</p>

        <h5 className="mt-3">Font Weight & Style</h5>
        <p className="fw-bold">Bold text.</p>
        <p className="fw-bolder">Bolder weight text.</p>
        <p className="fw-semibold">Semibold weight text.</p>
        <p className="fw-normal">Normal weight text.</p>
        <p className="fw-light">Light weight text.</p>
        <p className="fst-italic">Italic text.</p>
      </div>

      {/* Background Colors */}
      <div className="mb-5">
        <h4 className="mb-3">Background Colors</h4>
        <div className="p-3 mb-2 bg-primary text-white">.bg-primary</div>
        <div className="p-3 mb-2 bg-secondary text-white">.bg-secondary</div>
        <div className="p-3 mb-2 bg-success text-white">.bg-success</div>
        <div className="p-3 mb-2 bg-danger text-white">.bg-danger</div>
        <div className="p-3 mb-2 bg-warning text-dark">.bg-warning</div>
        <div className="p-3 mb-2 bg-info text-dark">.bg-info</div>
        <div className="p-3 mb-2 bg-light text-dark">.bg-light</div>
        <div className="p-3 mb-2 bg-dark text-white">.bg-dark</div>
      </div>

      {/* Border Utilities */}
      <div className="mb-5">
        <h4 className="mb-3">Borders</h4>
        <Row className="mb-3">
          <Col md={6}>
            <h5>Border</h5>
            <div className="d-flex gap-2 flex-wrap">
              <span className="border p-3 d-inline-block">border</span>
              <span className="border-top p-3 d-inline-block">border-top</span>
              <span className="border-end p-3 d-inline-block">border-end</span>
              <span className="border-bottom p-3 d-inline-block">border-bottom</span>
              <span className="border-start p-3 d-inline-block">border-start</span>
            </div>
          </Col>
          <Col md={6}>
            <h5>Border Colors</h5>
            <div className="d-flex gap-2 flex-wrap">
              <span className="border border-primary p-3 d-inline-block">Primary</span>
              <span className="border border-secondary p-3 d-inline-block">Secondary</span>
              <span className="border border-success p-3 d-inline-block">Success</span>
              <span className="border border-danger p-3 d-inline-block">Danger</span>
            </div>
          </Col>
        </Row>

        <h5>Border Radius</h5>
        <div className="d-flex gap-3 flex-wrap align-items-center">
          <div className="bg-primary text-white p-3 rounded">rounded</div>
          <div className="bg-primary text-white p-3 rounded-top">rounded-top</div>
          <div className="bg-primary text-white p-3 rounded-circle" style={{ width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>circle</div>
          <div className="bg-primary text-white p-3 rounded-pill px-4">rounded-pill</div>
          <div className="bg-primary text-white p-3 rounded-0">rounded-0</div>
        </div>
      </div>

      {/* Shadow Utilities */}
      <div className="mb-5">
        <h4 className="mb-3">Shadows</h4>
        <Row>
          <Col md={3} className="mb-3">
            <div className="shadow-none p-3 bg-light rounded">No shadow</div>
          </Col>
          <Col md={3} className="mb-3">
            <div className="shadow-sm p-3 bg-white rounded">Small shadow</div>
          </Col>
          <Col md={3} className="mb-3">
            <div className="shadow p-3 bg-white rounded">Regular shadow</div>
          </Col>
          <Col md={3} className="mb-3">
            <div className="shadow-lg p-3 bg-white rounded">Larger shadow</div>
          </Col>
        </Row>
      </div>

      {/* Position Utilities */}
      <div className="mb-5">
        <h4 className="mb-3">Position</h4>
        <div className="position-relative bg-light" style={{ height: '200px' }}>
          <div className="position-absolute top-0 start-0 bg-primary text-white p-2">top-0 start-0</div>
          <div className="position-absolute top-0 end-0 bg-secondary text-white p-2">top-0 end-0</div>
          <div className="position-absolute top-50 start-50 translate-middle bg-success text-white p-2">center</div>
          <div className="position-absolute bottom-0 start-0 bg-danger text-white p-2">bottom-0 start-0</div>
          <div className="position-absolute bottom-0 end-0 bg-warning p-2">bottom-0 end-0</div>
        </div>
      </div>

      {/* Sizing Utilities */}
      <div className="mb-5">
        <h4 className="mb-3">Sizing</h4>
        <h5>Width</h5>
        <div className="w-25 p-3 bg-primary text-white mb-2">Width 25%</div>
        <div className="w-50 p-3 bg-secondary text-white mb-2">Width 50%</div>
        <div className="w-75 p-3 bg-success text-white mb-2">Width 75%</div>
        <div className="w-100 p-3 bg-danger text-white mb-2">Width 100%</div>

        <h5 className="mt-3">Max Width</h5>
        <div className="mw-100 bg-info text-white p-2" style={{ width: '200%' }}>Max-width 100%</div>
      </div>

      {/* Visibility */}
      <div className="mb-5">
        <h4 className="mb-3">Visibility</h4>
        <div className="visible bg-primary text-white p-2 mb-2">Visible element</div>
        <div className="invisible bg-secondary text-white p-2 mb-2">Invisible element (takes space)</div>
        <div className="bg-success text-white p-2">Element after invisible</div>
      </div>
    </Container>
  );
}
