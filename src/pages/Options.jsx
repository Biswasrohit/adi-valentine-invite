import { useState } from "react";
import "./Options.css";
import charlie from "../images/charlie.jpg";
import ruby from "../images/rubys.jpg";
import rosemary from "../images/rosemary.jpg";
import brenner from "../images/brenner.jpeg";
import grace from "../images/grace.jpg";
import martha from "../images/berry.jpg";
import milkmocha from "../images/milkmocha.gif";

function Options() {
  const [selectedOptions, setSelectedOptions] = useState({
    dinner: null,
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
      name: "Levain Bakery",
      address: "167 W 74th St, New York, NY 10023",
      link: "https://www.levainbakery.com/",
      image: martha,
    },
  ];

  const handleSelection = (category, option) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [category]: prev[category] === option ? null : option,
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
            You chose {selectedOptions.dinner.name} for dinner!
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
            You chose {selectedOptions.dessert.name} for dessert!
          </p>
        )}
      </div>

      {/* Final Message */}
      {selectedOptions.dinner && selectedOptions.dessert && (
        <div className="final-message">
          <p>Thank you for being my Valentine!</p>
          <img src={milkmocha} alt="Valentine's GIF" className="final-gif" />
        </div>
      )}
    </div>
  );
}

export default Options;
