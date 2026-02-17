import React from "react";
import "./FilterToggle.css";

interface Props {
  showFavourites: boolean;
  onToggle: () => void;
}

const FilterToggle: React.FC<Props> = ({ showFavourites, onToggle }) => {
  return (
    <div className="filter-toggle">
      <label>
        <input
          type="checkbox"
          checked={showFavourites}
          onChange={onToggle}
        />
        Show only favourites
      </label>
    </div>
  );
};

export default FilterToggle;
