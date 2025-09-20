import React, { useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import fishData from "../data/fishData";

const FishMap = () => {
  const [tempDelta, setTempDelta] = useState(0);

  const adjustedData = fishData.map(fish => ({
    ...fish,
    lat: fish.lat + tempDelta * 0.1,
    abundance: Math.max(10, fish.abundance - tempDelta * 5),
  }));

  const getColor = abundance => {
    if (abundance > 40) return "#0077ff"; // blue
    if (abundance > 20) return "#00ff77"; // green
    return "#ff4444"; // red
  };

  return (
    <div className="fish-map-container">
      <h2>🌊 Fish Distribution Map</h2>
      <label className="slider-label">
        Temperature Change: {tempDelta}°C
        <input
          type="range"
          min="-2"
          max="5"
          step="1"
          value={tempDelta}
          onChange={e => setTempDelta(Number(e.target.value))}
        />
      </label>
      <MapContainer center={[15.8, 73.9]} zoom={8} style={{ height: "400px", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {adjustedData.map(fish => (
          <CircleMarker
            key={fish.id}
            center={[fish.lat, fish.lng]}
            radius={fish.abundance / 5}
            color={getColor(fish.abundance)}
            fillOpacity={0.6}
          >
            <Tooltip>
              <strong>{fish.name}</strong> <br/>
              Abundance: {fish.abundance} <br/>
              Temp Preference: 24-28°C
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
};

export default FishMap;
