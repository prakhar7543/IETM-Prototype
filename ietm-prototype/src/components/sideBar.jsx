import React from "react";

export default function SideBar({ section, onSelect }) {
  return (
    <div className="sideBar">
      <h2>TOC</h2>
      {section &&
        section.map((item, idx) => (
          <div className="sideBarItem" key={idx} onClick={() => onSelect(item)}>
            {item.title}
          </div>
        ))}
    </div>
  );
}
