import React, { useState } from 'react';
import { Container, Tabs, Tab } from 'react-bootstrap';
import BootstrapInputsDemo from './BootstrapInputsDemo';
import BootstrapDataDisplayDemo from './BootstrapDataDisplayDemo';
import BootstrapFeedbackDemo from './BootstrapFeedbackDemo';
import BootstrapNavigationDemo from './BootstrapNavigationDemo';
import BootstrapLayoutDemo from './BootstrapLayoutDemo';
import BootstrapUtilsDemo from './BootstrapUtilsDemo';

export default function BootstrapDemo() {
  const [key, setKey] = useState('inputs');

  return (
    <Container fluid className="py-3" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <h1 className="text-center mb-4">
        <span className="text-primary">Bootstrap</span> Components Demo
      </h1>
      
      <Tabs
        id="bootstrap-demo-tabs"
        activeKey={key}
        onSelect={(k) => setKey(k)}
        className="mb-3"
        fill
      >
        <Tab eventKey="inputs" title="Inputs">
          <BootstrapInputsDemo />
        </Tab>
        <Tab eventKey="dataDisplay" title="Data Display">
          <BootstrapDataDisplayDemo />
        </Tab>
        <Tab eventKey="feedback" title="Feedback">
          <BootstrapFeedbackDemo />
        </Tab>
        <Tab eventKey="navigation" title="Navigation">
          <BootstrapNavigationDemo />
        </Tab>
        <Tab eventKey="layout" title="Layout">
          <BootstrapLayoutDemo />
        </Tab>
        <Tab eventKey="utils" title="Utilities">
          <BootstrapUtilsDemo />
        </Tab>
      </Tabs>
    </Container>
  );
}
