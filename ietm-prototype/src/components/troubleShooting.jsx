import React from "react";
import { useState } from "react";

export default function TroubleShooting({ data }) {
  let [solution, setSolution] = useState("");

  return (
    <div className="trouble">
      <h2>{data.question}</h2>
      {data &&
        data.options.map((item, idx) => (
          <button key={idx} onClick={() => setSolution(item.answer)}>
            {item.option}
          </button>
        ))}

      {solution && <p className="result">{solution}</p>}
    </div>
  );
}
