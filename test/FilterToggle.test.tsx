import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import FilterToggle from "../src/components/FilterToggle/FilterToggle";

test("toggles favourites filter", () => {
  const onToggle = jest.fn();
  render(<FilterToggle showFavourites={false} onToggle={onToggle} />);

  fireEvent.click(screen.getByRole("checkbox"));
  expect(onToggle).toHaveBeenCalled();
});
