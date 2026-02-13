import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const yesButtonRef = useRef(null);
  const [noPosition, setNoPosition] = useState({ top: 0, left: 0 });
  const [noVisible, setNoVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (yesButtonRef.current) {
        const rect = yesButtonRef.current.getBoundingClientRect();
        setNoPosition({
          top: rect.top + window.scrollY,
          left: rect.right + 30,
        });
        setNoVisible(true);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const moveNoButton = () => {
    const btnWidth = 160;
    const btnHeight = 70;
    const maxX = window.innerWidth - btnWidth - 20;
    const maxY = window.innerHeight - btnHeight - 20;

    let newX = Math.random() * maxX;
    let newY = Math.random() * maxY;

    newX = Math.max(10, Math.min(newX, maxX));
    newY = Math.max(10, Math.min(newY, maxY));

    setNoPosition({ top: newY, left: newX });
  };

  return (
    <div className="home-container">
      <div className="floating-hearts">
        <span className="heart heart-1"></span>
        <span className="heart heart-2"></span>
        <span className="heart heart-3"></span>
        <span className="heart heart-4"></span>
        <span className="heart heart-5"></span>
      </div>

      <h1 className="home-title">
        Stuti, will you be my Valentine?
      </h1>

      <div className="button-container">
        <button
          ref={yesButtonRef}
          className="yes-button"
          onClick={() => navigate("/options")}
        >
          Yes
        </button>
        <button
          className="no-button"
          style={{
            position: "fixed",
            top: `${noPosition.top}px`,
            left: `${noPosition.left}px`,
            opacity: noVisible ? 1 : 0,
          }}
          onMouseOver={moveNoButton}
        >
          No
        </button>
      </div>
    </div>
  );
}

export default Home;
