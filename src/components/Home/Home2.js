import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineMail,
} from "react-icons/ai";
import { FaLinkedinIn, FaPhone } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m a Project Lead and Senior Backend Developer based in Gurugram.
              I lead a four-developer backend team for an enterprise B2B commerce
              platform serving more than 20,000 API requests per day.
              <br />
              <br />
              My work spans
              <i>
                <b className="purple"> Java, Spring Boot, multi-tenant SaaS, and distributed systems </b>
              </i>
              from architecture and API contracts through code reviews and
              production releases.
              <br />
              <br />
              I’ve built
              <i>
                <b className="purple"> a multi-tenant HRMS platform, real-time MQTT pipelines, and event-driven services </b>
              </i>
              and delivered OpenSearch discovery across 10,000+ records with
              sub-second search latency. I also improved production API
              response times from 20+ seconds to under 2 seconds.
              <br />
              <br />
              My toolkit includes Java, Spring Boot, MySQL, PostgreSQL, Redis,
              Kafka, RabbitMQ, MQTT, OpenSearch, Keycloak, Docker, and AWS.
            </p>
          </Col>

          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>

        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/tyagi-krishna"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/tyagi-krishna"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="mailto:krishnatyagi.cs@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiOutlineMail />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="tel:+916397279142"
                  className="icon-colour home-social-icons"
                >
                  <FaPhone />
                </a>
              </li>

              {/* Removed Instagram since you want professional-only presence */}
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
