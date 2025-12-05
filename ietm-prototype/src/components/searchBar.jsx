import React from "react";

export default function SearchBar({ searchQuery }) {
  return (
    <div className="inputBar">
      <input
        type="text"
        placeholder="Search Sections..."
        onChange={(e) => searchQuery(e.target.value)}
      />
    </div>
  );
}
