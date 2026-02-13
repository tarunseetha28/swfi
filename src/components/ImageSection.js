import React from "react";
import "../App.css";

function ImageSection({ leftImage, rightImage, rightText }) {
  return (
    <div className="image-section">
      <div className="image-section-container">
        <div className="image-section-left">
          <img src={leftImage} alt="Left section" />
        </div>
        <div className="image-section-right">
          <img src={rightImage} alt="Right section" />
          {rightText && <p className="image-section-text">{rightText}</p>}
        </div>
      </div>
    </div>
  );
}

export default ImageSection;
