import React from "react";
import { Col, Row } from "react-bootstrap";
import { DiJava, DiGit, DiMysql, DiPython } from "react-icons/di";
import {
  SiSpringboot,
  SiPostgresql,
  SiSpringsecurity,
  SiDocker,
  SiJavascript,
  SiApachekafka,
  SiRabbitmq,
  SiRedis,
} from "react-icons/si";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="Java — core backend language for scalable services">
        <DiJava />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="Spring Boot — REST APIs, microservices, and enterprise applications">
        <SiSpringboot />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="MySQL — relational databases, indexing, and optimization">
        <DiMysql />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="PostgreSQL — advanced SQL, JSONB, and complex queries">
        <SiPostgresql />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="Spring Security — OAuth2, JWT, RBAC, and Keycloak">
        <SiSpringsecurity />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="Docker — containerization, deployment, and orchestration">
        <SiDocker />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="Git — version control, branching strategies, and CI/CD">
        <DiGit />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="JavaScript — application development">
        <SiJavascript />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="Python — programming and scripting">
        <DiPython />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="Apache Kafka — event-driven microservices and message processing">
        <SiApachekafka />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="RabbitMQ — asynchronous messaging and workflow processing">
        <SiRabbitmq />
      </Col>

      <Col xs={4} md={2} className="tech-icons" data-tooltip="Redis — caching and distributed application support">
        <SiRedis />
      </Col>

    </Row>
  );
}

export default Techstack;
