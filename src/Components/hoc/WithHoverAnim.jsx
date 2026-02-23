import { useState } from "react";

const WithHoverAnim = (WrappedComponent) => {
  const HoverAnimComponent = () => {
    const [isHover, setIsHover] = useState(false);

    const handleMouseEnter = () => setIsHover(true);
    const handleMouseLeave = () => setIsHover(false);

    return (
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={isHover ? { backgroundColor: "green" } : {}}
      >
        <WrappedComponent />
      </div>
    );
  };

  return HoverAnimComponent;
};

export default WithHoverAnim;
