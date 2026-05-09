import { useState } from "react";
import "./App.css";

export const StarRating = ({ value = 0, numberOfStars = 5 }) => {
  const [hoverValue, setHoverValue] = useState(null);
  const [rating, setRating] = useState(Math.max(0, value - 1));

  return (
    <div className="star-rating">
      {[...Array(numberOfStars)].map((_, index) => {
        const isActive = hoverValue !== null ? index <= hoverValue : index <= rating;
        const className = isActive ? "active" : "";

        return (
          <button
            key={index}
            className={className}
            onClick={() => setRating(index)}
            onMouseEnter={() => setHoverValue(index)}
            onMouseLeave={() => setHoverValue(null)}
          >
            <span className="star">★</span>
          </button>
        );
      })}
    </div>
  );
};
