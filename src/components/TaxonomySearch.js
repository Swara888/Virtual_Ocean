import React, { useState } from "react";
import taxonomyData from "../data/taxonomyData";

const TaxonomySearch = () => {
  const [query, setQuery] = useState("");

  const results = taxonomyData.filter(fish =>
    fish.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h2>🔍 Species Search</h2>
      <input
        type="text"
        placeholder="Search species..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="taxonomy-grid">
        {results.map(fish => (
          <div className="taxonomy-card" key={fish.id}>
            <h3>{fish.name}</h3>
            <p>Family: {fish.family}</p>
            <p style={{color: fish.eDNA==="Detected"?"green":"red"}}>eDNA: {fish.eDNA}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaxonomySearch;
