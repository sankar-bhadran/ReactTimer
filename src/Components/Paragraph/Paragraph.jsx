import React from "react";
import WithHoverAnim from "../hoc/WithHoverAnim";

const Paragraph = () => {
  return (
    <div>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas fugit
        itaque similique enim nihil, libero quod! Qui aspernatur dignissimos
        sequi optio obcaecati, eos, possimus provident soluta rem mollitia
        nostrum quis.
      </p>
    </div>
  );
};

export default Paragraph;

export const ParagraphWithAnim = WithHoverAnim(Paragraph);
