import { useState } from "react";
import inspirations from "../data/Inspirations.js";
import FancyText from "./FancyText.jsx";
import Color from "./Color.jsx";

export default function InspirationGenerator({ children }) {
  const [index, setIndex] = useState(0);
  const inspiration = inspirations[index];
  const next = () => setIndex((index + 1) % inspirations.length);

  return (
    <>

      <div className="contentHolder">
        <p>Inspirational {inspiration.type}:</p>
        {inspiration.type === "quote"
          ? (
            <FancyText text={inspiration.value} />
          )
          : (
            <Color value={inspiration.value} />
          )}

        <button
          className="buttonStyle"
          onClick={next}
        >
          Inspire me again
        </button>
      </div>

      {children}
    </>
  );
}
