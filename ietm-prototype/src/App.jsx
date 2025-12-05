import { useState } from "react";
import data from "./data/manual.json";
import SideBar from "./components/sideBar";
import ContentView from "./components/contentView";
import TroubleShooting from "./components/troubleShooting";
import SearchBar from "./components/searchBar";
import "./App.css";

function App() {
  let [selected, setSelected] = useState(null);
  let [search, setSearch] = useState("");

  let filteredSection = [];
  if (!search.trim() === "") {
    filteredSection = data.sections;
  } else {
    filteredSection = data.sections.filter((item) => {
      return item.title.toLowerCase().includes(search.toLowerCase());
    });
  }

  return (
    <div className="appContainer">
      <SideBar section={filteredSection} onSelect={setSelected} />

      <div className="mainBar">
        <SearchBar searchQuery={setSearch} />

        {!selected && <p style={{color: 'gray'}}>Please select a section from the left menu.</p>}

        {selected && <ContentView section={selected} />}

        <h2>Troubleshooting Guide </h2>
        <TroubleShooting data={data.troubleshooting} />
      </div>
    </div>
  );
}

export default App;
