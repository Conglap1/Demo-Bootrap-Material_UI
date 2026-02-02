import React, { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  ButtonGroup,
  ToggleButton,
  InputGroup,
  FloatingLabel,
  Dropdown,
  DropdownButton,
  SplitButton
} from 'react-bootstrap';

export default function BootstrapInputsDemo() {
  const [radioValue, setRadioValue] = useState('1');
  const [checkboxValue, setCheckboxValue] = useState([]);

  const radios = [
    { name: 'Active', value: '1' },
    { name: 'Radio', value: '2' },
    { name: 'Radio', value: '3' },
  ];

  return (
    <Container fluid className="py-4">
      <h2 className="mb-4">Bootstrap Inputs Demo</h2>

      {/* Text Inputs */}
      <div className="mb-5">
        <h4 className="mb-3">Text Inputs</h4>
        <Row className="g-3">
          <Col md={4}>
            <Form.Group>
              <Form.Label>Default Input</Form.Label>
              <Form.Control type="text" placeholder="Enter text" />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Email Input</Form.Label>
              <Form.Control type="email" placeholder="name@example.com" />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Password Input</Form.Label>
              <Form.Control type="password" placeholder="Password" />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Disabled Input</Form.Label>
              <Form.Control type="text" placeholder="Disabled" disabled />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Readonly Input</Form.Label>
              <Form.Control type="text" value="Readonly value" readOnly />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Textarea</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Enter message" />
            </Form.Group>
          </Col>
        </Row>
      </div>

      {/* Floating Labels */}
      <div className="mb-5">
        <h4 className="mb-3">Floating Labels</h4>
        <Row className="g-3">
          <Col md={4}>
            <FloatingLabel controlId="floatingInput" label="Email address">
              <Form.Control type="email" placeholder="name@example.com" />
            </FloatingLabel>
          </Col>
          <Col md={4}>
            <FloatingLabel controlId="floatingPassword" label="Password">
              <Form.Control type="password" placeholder="Password" />
            </FloatingLabel>
          </Col>
          <Col md={4}>
            <FloatingLabel controlId="floatingSelect" label="Select option">
              <Form.Select>
                <option>Open this select menu</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </Form.Select>
            </FloatingLabel>
          </Col>
        </Row>
      </div>

      {/* Input Groups */}
      <div className="mb-5">
        <h4 className="mb-3">Input Groups</h4>
        <Row className="g-3">
          <Col md={4}>
            <InputGroup>
              <InputGroup.Text>@</InputGroup.Text>
              <Form.Control placeholder="Username" />
            </InputGroup>
          </Col>
          <Col md={4}>
            <InputGroup>
              <Form.Control placeholder="Recipient's username" />
              <InputGroup.Text>@example.com</InputGroup.Text>
            </InputGroup>
          </Col>
          <Col md={4}>
            <InputGroup>
              <InputGroup.Text>$</InputGroup.Text>
              <Form.Control placeholder="Amount" />
              <InputGroup.Text>.00</InputGroup.Text>
            </InputGroup>
          </Col>
        </Row>
      </div>

      {/* Buttons */}
      <div className="mb-5">
        <h4 className="mb-3">Buttons</h4>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="success">Success</Button>
          <Button variant="warning">Warning</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="info">Info</Button>
          <Button variant="light">Light</Button>
          <Button variant="dark">Dark</Button>
          <Button variant="link">Link</Button>
        </div>

        <h5 className="mb-2">Outline Buttons</h5>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <Button variant="outline-primary">Primary</Button>
          <Button variant="outline-secondary">Secondary</Button>
          <Button variant="outline-success">Success</Button>
          <Button variant="outline-warning">Warning</Button>
          <Button variant="outline-danger">Danger</Button>
          <Button variant="outline-info">Info</Button>
        </div>

        <h5 className="mb-2">Button Sizes</h5>
        <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
          <Button variant="primary" size="lg">Large</Button>
          <Button variant="primary">Default</Button>
          <Button variant="primary" size="sm">Small</Button>
        </div>
      </div>

      {/* Button Groups */}
      <div className="mb-5">
        <h4 className="mb-3">Button Groups</h4>
        <div className="mb-3">
          <ButtonGroup>
            <Button variant="primary">Left</Button>
            <Button variant="primary">Middle</Button>
            <Button variant="primary">Right</Button>
          </ButtonGroup>
        </div>
        <div className="mb-3">
          <ButtonGroup vertical>
            <Button variant="secondary">Top</Button>
            <Button variant="secondary">Middle</Button>
            <Button variant="secondary">Bottom</Button>
          </ButtonGroup>
        </div>
      </div>

      {/* Toggle Buttons */}
      <div className="mb-5">
        <h4 className="mb-3">Toggle Buttons (Radio)</h4>
        <ButtonGroup>
          {radios.map((radio, idx) => (
            <ToggleButton
              key={idx}
              id={`radio-${idx}`}
              type="radio"
              variant={idx % 2 ? 'outline-success' : 'outline-primary'}
              name="radio"
              value={radio.value}
              checked={radioValue === radio.value}
              onChange={(e) => setRadioValue(e.currentTarget.value)}
            >
              {radio.name}
            </ToggleButton>
          ))}
        </ButtonGroup>
      </div>

      {/* Checkboxes and Radios */}
      <div className="mb-5">
        <h4 className="mb-3">Checkboxes & Radios</h4>
        <Row>
          <Col md={4}>
            <Form.Check type="checkbox" label="Default checkbox" />
            <Form.Check type="checkbox" label="Checked checkbox" defaultChecked />
            <Form.Check type="checkbox" label="Disabled checkbox" disabled />
          </Col>
          <Col md={4}>
            <Form.Check type="radio" name="radioGroup" label="Default radio" />
            <Form.Check type="radio" name="radioGroup" label="Second radio" />
            <Form.Check type="radio" name="radioGroup" label="Disabled radio" disabled />
          </Col>
          <Col md={4}>
            <Form.Check type="switch" label="Default switch" />
            <Form.Check type="switch" label="Checked switch" defaultChecked />
            <Form.Check type="switch" label="Disabled switch" disabled />
          </Col>
        </Row>
      </div>

      {/* Select */}
      <div className="mb-5">
        <h4 className="mb-3">Select</h4>
        <Row className="g-3">
          <Col md={4}>
            <Form.Select>
              <option>Default select</option>
              <option value="1">One</option>
              <option value="2">Two</option>
              <option value="3">Three</option>
            </Form.Select>
          </Col>
          <Col md={4}>
            <Form.Select size="lg">
              <option>Large select</option>
              <option value="1">One</option>
              <option value="2">Two</option>
            </Form.Select>
          </Col>
          <Col md={4}>
            <Form.Select size="sm">
              <option>Small select</option>
              <option value="1">One</option>
              <option value="2">Two</option>
            </Form.Select>
          </Col>
        </Row>
      </div>

      {/* Range */}
      <div className="mb-5">
        <h4 className="mb-3">Range</h4>
        <Form.Label>Default range</Form.Label>
        <Form.Range />
        <Form.Label>Disabled range</Form.Label>
        <Form.Range disabled />
      </div>

      {/* Dropdowns */}
      <div className="mb-5">
        <h4 className="mb-3">Dropdowns</h4>
        <div className="d-flex flex-wrap gap-2">
          <Dropdown>
            <Dropdown.Toggle variant="primary">
              Dropdown Button
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item href="#">Action</Dropdown.Item>
              <Dropdown.Item href="#">Another action</Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item href="#">Something else</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <DropdownButton variant="success" title="Dropdown button">
            <Dropdown.Item href="#">Action</Dropdown.Item>
            <Dropdown.Item href="#">Another action</Dropdown.Item>
            <Dropdown.Item href="#">Something else</Dropdown.Item>
          </DropdownButton>

          <SplitButton variant="warning" title="Split button">
            <Dropdown.Item href="#">Action</Dropdown.Item>
            <Dropdown.Item href="#">Another action</Dropdown.Item>
            <Dropdown.Item href="#">Something else</Dropdown.Item>
          </SplitButton>
        </div>
      </div>

      {/* File Input */}
      <div className="mb-5">
        <h4 className="mb-3">File Input</h4>
        <Form.Group controlId="formFile" className="mb-3">
          <Form.Label>Default file input</Form.Label>
          <Form.Control type="file" />
        </Form.Group>
        <Form.Group controlId="formFileMultiple" className="mb-3">
          <Form.Label>Multiple files input</Form.Label>
          <Form.Control type="file" multiple />
        </Form.Group>
      </div>

      {/* Color Picker */}
      <div className="mb-5">
        <h4 className="mb-3">Color Picker</h4>
        <Form.Label htmlFor="colorInput">Color picker</Form.Label>
        <Form.Control
          type="color"
          id="colorInput"
          defaultValue="#563d7c"
          title="Choose your color"
        />
      </div>
    </Container>
  );
}
