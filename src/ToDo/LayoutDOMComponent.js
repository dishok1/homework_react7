import React, { useState, useLayoutEffect, useRef } from "react";

function LayoutDOMComponent() {
  const [count, setCount] = useState(0);
  const [buttonColor, setButtonColor] = useState("#4f46e5");
  const containerRef = useRef();

  useLayoutEffect(() => {
    if (count > 0) {
      const p = document.createElement("p");
      p.textContent = `new${count}`;
      containerRef.current.appendChild(p);
    }
  }, [count]);

  const toggleColor = () => {
    setButtonColor((c) => (c === "#4f46e5" ? "#ef4444" : "#4f46e5"));
  };

  return (
    <div>
      <button
        style={{ cursor: "pointer", backgroundColor: buttonColor, borderRadius: "8px" }}
        onClick={() => {
          setCount((c) => c + 1);
          toggleColor();
        }}
      >
        Add
      </button>
      <div ref={containerRef}></div>
    </div>
  );
}

export default LayoutDOMComponent;
