import React, { useState } from "react";
import '../styles.css'; // assuming all CSS is in single styles.css

const OtolithViewer = () => {
  const [images, setImages] = useState([
    "https://upload.wikimedia.org/wikipedia/commons/0/0c/Removing_a_red_snapper_otolith.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Black_rockfish_otolith_cross_section_-_USGS.jpg/1200px-Black_rockfish_otolith_cross_section_-_USGS.jpg?20111022221832",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Otolithes_de_Trachurus_trachurus_%28Ifremer_00668-78054_-_31387%29.jpg/1200px-Otolithes_de_Trachurus_trachurus_%28Ifremer_00668-78054_-_31387%29.jpg?20241113234038"
  ]);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const uploadedImages = files.map(file => URL.createObjectURL(file));
    setImages([...images, ...uploadedImages]);
  };

  return (
    <div>
      <h2>🦴 Otolith Morphology</h2>
      <input type="file" accept="image/*" multiple onChange={handleUpload} />
      <div className="otolith-grid">
        {images.map((img, idx) => (
          <img key={idx} src={img} alt={`Otolith ${idx + 1}`} />
        ))}
      </div>
    </div>
  );
};

export default OtolithViewer;
