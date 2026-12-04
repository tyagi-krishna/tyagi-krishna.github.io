import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Experience &amp; <strong className="purple">Projects</strong>
        </h1>
        <p className="project-intro">
          Selected production work and a backend project, aligned with my
          current resume.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Vegazva Engineering — Project Lead & Senior Backend Developer"
              description="Lead four backend developers on an enterprise B2B commerce platform handling 20,000+ daily API requests. Architected a multi-tenant HRMS platform from scratch, built real-time MQTT sensor pipelines, extended Keycloak authorization with custom RBAC, and delivered OpenSearch discovery across 10,000+ records with sub-second latency."
              ghLink={null}
            />
          </Col>

          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Innobit Systems — Member Technical Staff"
              description="Built backend infrastructure for a multi-tenant SaaS commerce platform supporting 50+ merchants. Delivered order, returns, and refund APIs; integrated payment, tax, fraud, and shipping providers; and optimized production queries to reduce API response times from 20+ seconds to under 2 seconds."
              ghLink={null}
            />
          </Col>

          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Event-Driven E-Commerce Platform"
              description="Built a Spring Boot microservices platform using Kafka, Redis, MySQL, and Docker with database-per-service architecture and the Transactional Outbox pattern. Implemented idempotent consumers, retries and dead-letter topics, concurrency-safe inventory reservation, cache-aside caching, API rate limiting, and failure-recovery simulations."
              ghLink="https://github.com/tyagi-krishna/Event-Based-E-Commerce"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
