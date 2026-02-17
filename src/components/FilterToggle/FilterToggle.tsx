import React from "react";
import "./FilterToggle.css";

interface Props {
  showFavourites: boolean;
  onToggle: () => void;
}

const FilterToggle: React.FC<Props> = ({ showFavourites, onToggle }) => {
  return (
    <div className="filter-toggle">
      <label className="switch">
        <input
          type="checkbox"
          checked={showFavourites}
          onChange={onToggle}
        />
        <span className="slider round"></span>
      </label>
      <span className="label-text">Show only favourites</span>
    </div>
  );
};

export default FilterToggle;
