import React from "react";
import '../styles/main.css'
import '../styles/skills.css'

function Skills() {
  const skills = ["React", "JavaScript", "HTML", "CSS", "Node.js"];
  return (
    <ul className="skills">
      {skills.map((skill, index) =>(
        <li key = {index}>{skill}</li>
      ))}
    </ul>
  );
}

export default Skills;  