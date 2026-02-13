import { useState } from "react";
import "../App.css";

const ImageAccordionItem = ({ image, content, isOpen, onToggle }) => {
  return (
    <div className={`image-accordion-item ${isOpen ? "open" : ""}`}>
      {/* Title (Image) */}
      <button
        className="image-accordion-header"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <img src={image} alt="Accordion title" />
      </button>

      {/* Content */}
      <div className="image-accordion-content">
        <div className="image-accordion-content-inner">{content}</div>
      </div>
    </div>
  );
};

const ImageAccordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="image-accordion">
      {items.map((item, index) => (
        <ImageAccordionItem
          key={index}
          image={item.image}
          content={item.content}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  );
};

export default ImageAccordion;
