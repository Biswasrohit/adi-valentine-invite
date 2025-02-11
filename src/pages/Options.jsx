import { useState } from "react";
import "./Options.css";
import charlie from "../images/charlie.jpg";
import ruby from "../images/rubys.jpg";
import rosemary from "../images/rosemary.jpg";
import bowlero from "../images/bowlero.jpg";
import movie from "../images/harry.webp";
import escapegame from "../images/escapegame.jpg";
import brenner from "../images/brenner.jpeg";
import grace from "../images/grace.jpg";
import martha from "../images/berry.jpg";

function Options() {
  // State to track selected options
  const [selectedOptions, setSelectedOptions] = useState({
    dinner: null,
    activity: null,
    dessert: null,
  });

  const dinnerOptions = [
    {
      name: "C as in Charlie",
      address: "5 Bleecker St, New York, NY 10012",
      link: "https://www.c-asincharlie.com/",
      cuisine: "Korean",
      image: charlie,
    },
    {
      name: "Little Ruby's Soho",
      address: "219 Mulberry St, New York, NY 10012",
      link: "https://www.rubyscafe.com",
      cuisine: "Australian",
      image: ruby,
    },
    {
      name: "Rosemary's Greenwich",
      address: "18 Greenwich Ave, New York, NY 10011",
      link: "https://www.rosemarysnyc.com",
      cuisine: "Italian",
      image: rosemary,
    },
  ];

  const activityOptions = [
    {
      name: "Bowlero Queens",
      address: "69-10 34th Ave, Woodside, NY 11377",
      link: "https://www.bowlero.com/location/bowlero-queens/",
      image: bowlero,
    },
    {
      name: "Movie Night",
      address: "Wherever Farhin is!",
      link: "https://www.linkedin.com/in/rohitbiswas3/",
      image: movie,
    },
    {
      name: "The Escape Game NYC",
      address: "295 Madison Ave, New York, NY 10017",
      link: "https://theescapegame.com/newyorkcity/",
      image: escapegame,
    },
  ];

  const dessertOptions = [
    {
      name: "Max Brenner",
      address: "841 Broadway, New York, NY 10003",
      link: "https://maxbrenner.com/",
      image: brenner,
    },
    {
      name: "Grace St",
      address: "17 W 32nd St, New York, NY 10001",
      link: "https://www.bygracestreet.com/",
      image: grace,
    },
    {
      name: "Farhin's Choice!",
      address: "Wherever Farhin is!",
      link: "https://www.linkedin.com/in/farhin-bhuiyan/",
      image: martha,
    },
  ];

  // Function to handle selection
  const handleSelection = (category, option) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [category]: prev[category] === option ? null : option, // Toggle selection
    }));
  };

  return (
    <div className="options-container">
      <h2>Choose Your Ideal Date:</h2>

      {/* Dinner Section */}
      <div className="category">
        <h3>Dinner</h3>
        <div className="card-container">
          {dinnerOptions.map((restaurant, index) => (
            <div
              key={index}
              className={`card ${
                selectedOptions.dinner === restaurant ? "selected" : ""
              }`}
              onClick={() => handleSelection("dinner", restaurant)}
            >
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="card-image"
              />
              <div className="card-title-container">
                <a
                  href={restaurant.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {restaurant.name}
                </a>
              </div>
              <p>{restaurant.address}</p>
              <p className="cuisine">{restaurant.cuisine}</p>
            </div>
          ))}
        </div>
        {selectedOptions.dinner && (
          <p className="selection-message">
            🍽️ You chose {selectedOptions.dinner.name} for dinner!
          </p>
        )}
      </div>

      {/* Activity Section */}
      <div className="category">
        <h3>Activity</h3>
        <div className="card-container">
          {activityOptions.map((activity, index) => (
            <div
              key={index}
              className={`card ${
                selectedOptions.activity === activity ? "selected" : ""
              }`}
              onClick={() => handleSelection("activity", activity)}
            >
              <img
                src={activity.image}
                alt={activity.name}
                className="card-image"
              />
              <div className="card-title-container">
                <a
                  href={activity.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {activity.name}
                </a>
              </div>
              <p>{activity.address}</p>
            </div>
          ))}
        </div>
        {selectedOptions.activity && (
          <p className="selection-message">
            🎉 You chose {selectedOptions.activity.name} for the activity!
          </p>
        )}
      </div>

      {/* Dessert Section */}
      <div className="category">
        <h3>Dessert</h3>
        <div className="card-container">
          {dessertOptions.map((dessert, index) => (
            <div
              key={index}
              className={`card ${
                selectedOptions.dessert === dessert ? "selected" : ""
              }`}
              onClick={() => handleSelection("dessert", dessert)}
            >
              <img
                src={dessert.image}
                alt={dessert.name}
                className="card-image"
              />
              <div className="card-title-container">
                <a
                  href={dessert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dessert.name}
                </a>
              </div>
              <p>{dessert.address}</p>
            </div>
          ))}
        </div>
        {selectedOptions.dessert && (
          <p className="selection-message">
            🍰 You chose {selectedOptions.dessert.name} for dessert!
          </p>
        )}
      </div>

      {/* Final Message */}
      {selectedOptions.dinner &&
        selectedOptions.activity &&
        selectedOptions.dessert && (
          <p className="final-message">
            💖 Thank you for being my Valentine! 💖
          </p>
        )}
    </div>
  );
}

export default Options;
