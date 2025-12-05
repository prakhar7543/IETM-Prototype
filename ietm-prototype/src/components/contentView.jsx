import React from "react";

export default function ContentView({ section }) {
  return (
    <div className="contentBox">
      <h2>{section.title}</h2>
      <p>{section.content}</p>
      <h4>Images:</h4>
      <div className="contentImages">
        {section.images.map((item, idx) => (
          <div key={idx}>
            <img src={`/images/${item}`} alt="content-image" />
          </div>
        ))}
      </div>

      <div className="steps">
        {section.steps.length > 0 && (
          <ol>
            {section.steps.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
