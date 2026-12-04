import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Project Lead & Senior Backend Developer",
          "Java & Spring Boot",
          "Distributed Systems",
          "Multi-Tenant SaaS"
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
