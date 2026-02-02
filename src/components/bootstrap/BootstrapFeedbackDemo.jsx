import React, { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Alert,
  Button,
  Modal,
  Toast,
  ToastContainer,
  Spinner,
  Placeholder
} from 'react-bootstrap';

export default function BootstrapFeedbackDemo() {
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [alerts, setAlerts] = useState({
    primary: true,
    secondary: true,
    success: true,
    danger: true,
    warning: true,
    info: true,
  });

  return (
    <Container fluid className="py-4">
      <h2 className="mb-4">Bootstrap Feedback Demo</h2>

      {/* Alerts */}
      <div className="mb-5">
        <h4 className="mb-3">Alerts</h4>
        <Row>
          <Col lg={6}>
            <Alert variant="primary">
              This is a primary alert—check it out!
            </Alert>
            <Alert variant="secondary">
              This is a secondary alert—check it out!
            </Alert>
            <Alert variant="success">
              This is a success alert—check it out!
            </Alert>
            <Alert variant="danger">
              This is a danger alert—check it out!
            </Alert>
            <Alert variant="warning">
              This is a warning alert—check it out!
            </Alert>
            <Alert variant="info">
              This is an info alert—check it out!
            </Alert>
            <Alert variant="light">
              This is a light alert—check it out!
            </Alert>
            <Alert variant="dark">
              This is a dark alert—check it out!
            </Alert>
          </Col>
          <Col lg={6}>
            <h5>Dismissible Alerts</h5>
            {alerts.primary && (
              <Alert variant="primary" onClose={() => setAlerts({...alerts, primary: false})} dismissible>
                <Alert.Heading>Hey, nice to see you!</Alert.Heading>
                <p>This alert can be dismissed. Click the X button.</p>
              </Alert>
            )}
            {alerts.success && (
              <Alert variant="success" onClose={() => setAlerts({...alerts, success: false})} dismissible>
                <Alert.Heading>Well done!</Alert.Heading>
                <p>You successfully read this important alert message.</p>
              </Alert>
            )}
            {alerts.danger && (
              <Alert variant="danger" onClose={() => setAlerts({...alerts, danger: false})} dismissible>
                <Alert.Heading>Oh snap! You got an error!</Alert.Heading>
                <p>Change this and that and try again.</p>
              </Alert>
            )}
            <Button 
              variant="outline-primary" 
              size="sm"
              onClick={() => setAlerts({primary: true, secondary: true, success: true, danger: true, warning: true, info: true})}
            >
              Reset Alerts
            </Button>
          </Col>
        </Row>
      </div>

      {/* Modals */}
      <div className="mb-5">
        <h4 className="mb-3">Modals</h4>
        <div className="d-flex gap-2 flex-wrap">
          <Button variant="primary" onClick={() => setShowModal(true)}>
            Open Modal
          </Button>
        </div>

        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Modal heading</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Modal body text goes here.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id dolor id nibh ultricies vehicula ut id elit.</p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => setShowModal(false)}>
              Save Changes
            </Button>
          </Modal.Footer>
        </Modal>
      </div>

      {/* Toast */}
      <div className="mb-5">
        <h4 className="mb-3">Toasts</h4>
        <Button variant="primary" onClick={() => setShowToast(true)}>
          Show Toast
        </Button>
        
        <ToastContainer position="top-end" className="p-3" style={{ zIndex: 1 }}>
          <Toast show={showToast} onClose={() => setShowToast(false)} delay={3000} autohide>
            <Toast.Header>
              <strong className="me-auto">Bootstrap</strong>
              <small>just now</small>
            </Toast.Header>
            <Toast.Body>Hello, this is a toast message!</Toast.Body>
          </Toast>
        </ToastContainer>

        <Row className="mt-3">
          <Col md={4}>
            <Toast>
              <Toast.Header closeButton={false}>
                <strong className="me-auto">Bootstrap</strong>
                <small>11 mins ago</small>
              </Toast.Header>
              <Toast.Body>Hello, world! This is a toast message.</Toast.Body>
            </Toast>
          </Col>
          <Col md={4}>
            <Toast bg="success">
              <Toast.Header>
                <strong className="me-auto">Success</strong>
                <small className="text-muted">just now</small>
              </Toast.Header>
              <Toast.Body className="text-white">Success! Operation completed.</Toast.Body>
            </Toast>
          </Col>
          <Col md={4}>
            <Toast bg="danger">
              <Toast.Header>
                <strong className="me-auto">Error</strong>
                <small className="text-muted">just now</small>
              </Toast.Header>
              <Toast.Body className="text-white">Error! Something went wrong.</Toast.Body>
            </Toast>
          </Col>
        </Row>
      </div>

      {/* Spinners */}
      <div className="mb-5">
        <h4 className="mb-3">Spinners</h4>
        <h5>Border Spinners</h5>
        <div className="d-flex gap-3 mb-3">
          <Spinner animation="border" variant="primary" />
          <Spinner animation="border" variant="secondary" />
          <Spinner animation="border" variant="success" />
          <Spinner animation="border" variant="danger" />
          <Spinner animation="border" variant="warning" />
          <Spinner animation="border" variant="info" />
          <Spinner animation="border" variant="light" />
          <Spinner animation="border" variant="dark" />
        </div>

        <h5>Growing Spinners</h5>
        <div className="d-flex gap-3 mb-3">
          <Spinner animation="grow" variant="primary" />
          <Spinner animation="grow" variant="secondary" />
          <Spinner animation="grow" variant="success" />
          <Spinner animation="grow" variant="danger" />
          <Spinner animation="grow" variant="warning" />
          <Spinner animation="grow" variant="info" />
        </div>

        <h5>Sizes</h5>
        <div className="d-flex gap-3 align-items-center mb-3">
          <Spinner animation="border" size="sm" />
          <Spinner animation="border" />
          <Spinner animation="border" style={{ width: '3rem', height: '3rem' }} />
        </div>

        <h5>Buttons with Spinners</h5>
        <div className="d-flex gap-2">
          <Button variant="primary" disabled>
            <Spinner
              as="span"
              animation="border"
              size="sm"
              role="status"
              aria-hidden="true"
            />
            <span className="visually-hidden">Loading...</span>
          </Button>
          <Button variant="primary" disabled>
            <Spinner
              as="span"
              animation="border"
              size="sm"
              role="status"
              aria-hidden="true"
            />
            {' '}Loading...
          </Button>
          <Button variant="primary" disabled>
            <Spinner
              as="span"
              animation="grow"
              size="sm"
              role="status"
              aria-hidden="true"
            />
            {' '}Loading...
          </Button>
        </div>
      </div>

      {/* Placeholders (Skeleton) */}
      <div className="mb-5">
        <h4 className="mb-3">Placeholders (Skeleton Loading)</h4>
        <Row>
          <Col md={6}>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title placeholder-glow">
                  <span className="placeholder col-6"></span>
                </h5>
                <p className="card-text placeholder-glow">
                  <span className="placeholder col-7"></span>
                  <span className="placeholder col-4"></span>
                  <span className="placeholder col-4"></span>
                  <span className="placeholder col-6"></span>
                  <span className="placeholder col-8"></span>
                </p>
                <Placeholder.Button variant="primary" xs={6} />
              </div>
            </div>
          </Col>
          <Col md={6}>
            <div className="card">
              <div className="card-body">
                <Placeholder as="h5" animation="wave">
                  <Placeholder xs={6} />
                </Placeholder>
                <Placeholder as="p" animation="wave">
                  <Placeholder xs={7} /> <Placeholder xs={4} /> <Placeholder xs={4} />{' '}
                  <Placeholder xs={6} /> <Placeholder xs={8} />
                </Placeholder>
                <Placeholder.Button variant="secondary" xs={6} />
              </div>
            </div>
          </Col>
        </Row>
      </div>

      {/* Progress in different contexts */}
      <div className="mb-5">
        <h4 className="mb-3">Loading States</h4>
        <Row>
          <Col md={6}>
            <div className="d-flex align-items-center">
              <strong>Loading...</strong>
              <Spinner animation="border" className="ms-auto" role="status" aria-hidden="true" />
            </div>
          </Col>
          <Col md={6}>
            <div className="d-flex align-items-center">
              <strong>Please wait...</strong>
              <Spinner animation="grow" className="ms-auto" role="status" aria-hidden="true" />
            </div>
          </Col>
        </Row>
      </div>
    </Container>
  );
}
