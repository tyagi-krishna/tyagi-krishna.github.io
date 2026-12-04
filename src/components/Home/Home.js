import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hello!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I’m <strong className="main-name">Krishna Tyagi</strong>
              </h1>

              <p className="home-intro">
                Project Lead and Senior Backend Developer in Gurugram, building
                Java and Spring Boot platforms. I lead a four-person backend
                team and design multi-tenant systems, distributed services, and
                event-driven workflows.
              </p>

              <div className="home-typewriter">
                <Type />
              </div>
            </Col>

            <Col md={5} className="home-illustration">
              <img
                src={homeLogo}
                alt="home pic"
                className="img-fluid"
                style={{ maxHeight: "450px" }}
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
