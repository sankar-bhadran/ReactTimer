import React, { useState } from "react";

const Accordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const data = [
    { title: "Section 1", content: "This is the content of section 1." },
    { title: "Section 2", content: "Here goes section 2's content." },
    { title: "Section 3", content: "Content of section 3 is visible here." },
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      {data.map((item, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>
          <div
            style={{
              background: "#eee",
              padding: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
            onClick={() => toggleAccordion(index)}
          >
            {item.title}
          </div>
          {activeIndex === index && (
            <div style={{ padding: "10px", background: "#f9f9f9" }}>
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
