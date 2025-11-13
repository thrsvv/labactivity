import React from 'react';
import './Skills.css';

// Add or remove your skills here
const mySkills = [
  'React',
  'Java',
  'HTML',
  'Responsive Design',
  'CSS',
];

function Skills() {
  return (
    <div className="container">
      <h2>My Skills</h2>
      <div className="skills-grid">
        {mySkills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;