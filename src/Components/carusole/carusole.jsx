import React, { useState } from "react";
// import img1 from
const Carusole = () => {
  const images = [
    "/bannerImage_1678008213310.jpg",
    "/bannerImage_1678008213314.jpg",
    "/bannerImage_1678008369245.jpg",
    "/gImage_1676627413214.jpg",
  ];
  const [up, setUp] = useState(0);

  return (
    <div>
      <button
        onClick={() =>
          setUp((prev) => (prev === 0 ? images.length - 1 : prev - 1))
        }
      >
        Left
      </button>
      <img src={images[up]} width={200} alt={`banner-${up}`} />
      <button
        onClick={() =>
          setUp((prev) => (prev === images.length - 1 ? 0 : prev + 1))
        }
      >
        Right
      </button>
    </div>
  );
};

export default Carusole;
