import React from "react";
import Ocean from "./components/Ocean";
import FishMap from "./components/FishMap";
import Dashboard from "./components/Dashboard";
import TaxonomySearch from "./components/TaxonomySearch";
import OtolithViewer from "./components/OtolithViewer";
import "./styles.css";

function App() {
  return (
    <div className="app-container">
      <h1>🌊 CMLRE Marine Data Prototype</h1>
      <Ocean />
      <div className="section">
        <FishMap />
      </div>
      <div className="section">
        <Dashboard />
        <TaxonomySearch />
      </div>
      <div className="section">
        <OtolithViewer />
      </div>
    </div>
  );
}

export default App;
