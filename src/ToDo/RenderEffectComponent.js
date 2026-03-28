import React, { useState, useEffect } from "react";

const RenderEffectComponent = () => {
  const [count, setCount] = useState(0);
  const [buttonColor, setButtonColor] = useState("blue");

  useEffect(() => {
    console.log("Component rendered");
  });

  const toggleColor = () => {
    setButtonColor((c) => (c === "blue" ? "#ef4444" : "blue"));
  };

  return (
    <div>
      <h3 style={{ color: "blue"  }}>Render Effect Component</h3>
      <p> {count}</p>
      <button style={{ cursor: "pointer", borderRadius: "8px", backgroundColor: buttonColor  }} onClick={() => {
    setCount((c) => c + 1);
    toggleColor();
  }}>Add</button>
    </div>
  );
};

export default RenderEffectComponent;
