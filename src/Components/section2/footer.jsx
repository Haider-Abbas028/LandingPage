import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
const footer = () => {
  return (
    <div className="h-50 bg-gray-800 text-white p-6 m-2 flex flex-col  gap-6 items-center justify-center">
      <div>Haider Abbas © 2026. All rights reserved.</div>

      <div className="flex  gap-4 ">
        <a
          href="https://github.com/Haider-Abbas028"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon icon={faGithub} size="2x" />
        </a>
        <a
          href="https://www.instagram.com/haider_abbas028/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon icon={faInstagram} size="2x" />
        </a>
        <a
          href="https://www.linkedin.com/in/haider-abbas-69a730338/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon icon={faLinkedin} size="2x" />
        </a>
      </div>
    </div>
  );
};

export default footer;
