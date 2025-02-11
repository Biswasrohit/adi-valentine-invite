import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  // Set initial position near "Yes" button
  const yesButtonRef = useRef(null);
  const noButtonRef = useRef(null);

  const [noPosition, setNoPosition] = useState({ top: 0, left: 180 });
  const isFirstRender = useRef(true); // Tracks initial render

  // Set initial position once, when the component first renders
  const setInitialPosition = () => {
    if (isFirstRender.current && yesButtonRef.current) {
      const rect = yesButtonRef.current.getBoundingClientRect();
      setNoPosition({
        top: rect.top + window.scrollY + 20,
        left: rect.left + 180,
      });
      isFirstRender.current = false; // Prevent further updates
    }
  };

  const moveNoButton = () => {
    const maxX = window.innerWidth - 400; // Keeps button inside screen width
    const maxY = window.innerHeight - 720; // Keeps button inside screen height

    let newX = Math.random() * maxX;
    let newY = Math.random() * maxY;

    // Ensure it doesn't move off-screen
    newX = Math.max(10, Math.min(newX, maxX - 50));
    newY = Math.max(10, Math.min(newY, maxY - 50));

    setNoPosition({ top: newY, left: newX });
  };

  return (
    <div className="home-container" onLoad={setInitialPosition}>
      <h1>Hey! Will you be my Valentine?</h1>
      <div className="button-container">
        <button
          ref={yesButtonRef}
          className="yes-button"
          onClick={() => navigate("/options")}
        >
          Yes
        </button>
        <button
          ref={noButtonRef}
          className="no-button"
          style={{
            position: "absolute",
            top: `${noPosition.top}px`,
            left: `${noPosition.left}px`,
          }}
          onMouseOver={moveNoButton} // Moves only when hovered
        >
          No
        </button>
      </div>
    </div>
  );
}

export default Home;
