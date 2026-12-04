import React from "react";
import Card from "react-bootstrap/Card";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            I’m <span className="purple">Krishna Tyagi</span>, a backend
            engineer in <span className="purple">Gurugram, India</span>,
            specializing in Java, Spring Boot, multi-tenant SaaS, and
            distributed systems.
            <br />
            <br />
            <b>Vegazva Engineering Private Limited · Gurugram</b>
            <br />
            Project Lead and Senior Backend Developer (Jul 2026–present);
            Backend Developer (Dec 2025–Jun 2026). I lead four backend
            developers on an enterprise B2B commerce platform handling 20,000+
            daily API requests. I architected a multi-tenant HRMS platform from
            scratch, including tenant isolation, built real-time MQTT data
            pipelines, and delivered sub-second OpenSearch discovery across
            10,000+ records.
            <br />
            <br />
            <b>Innobit Systems Private Limited · Greater Noida</b>
            <br />
            Member Technical Staff (Jun 2025–Dec 2025); Member Technical Staff
            Trainee (Dec 2024–Jun 2025). I built backend services for a
            multi-tenant SaaS platform supporting 50+ merchants, integrated
            payment, tax, fraud, and shipping services, and reduced API response
            times from 20+ seconds to under 2 seconds.
            <br />
            <br />
            I earned a B.Tech in Computer Science (AI Specialization) from ABES
            Institute of Technology in June 2025. My technical focus includes
            microservices, event-driven architecture, Kafka, RabbitMQ, MQTT,
            OpenSearch, MySQL, PostgreSQL, Redis, Keycloak, and AWS.
          </p>

          <footer className="blockquote-footer">
            Krishna Tyagi — krishnatyagi.cs@gmail.com | (+91) 6397279142
          </footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
