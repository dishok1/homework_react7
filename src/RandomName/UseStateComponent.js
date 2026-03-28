import React, { useState } from "react";

const UseStateComponent = () => {
  const names = ["Max", "Tom", "Jhon", "Ivan", "Dmitry"];
  const colors = ["red", "green", "blue", "purple", "orange"];

  const [currentName, setCurrentName] = useState("...");
  const [buttonColor, setButtonColor] = useState(colors[0]);

  const showRandomName = () => {
    const randomIndex = Math.floor(Math.random() * names.length);
    setCurrentName(names[randomIndex]);

    const colorIndex = Math.floor(Math.random() * colors.length);
    setButtonColor(colors[colorIndex]);
  };

  return (
    <div>
      <h3>Hello</h3>
      <p>{currentName}</p>

      <button
        style={{ cursor: "pointer", background: buttonColor, color: "white",  borderRadius: "12px"  }}
        onClick={showRandomName}
      >
        Name
      </button>
    </div>
  );
};

export default UseStateComponent;
