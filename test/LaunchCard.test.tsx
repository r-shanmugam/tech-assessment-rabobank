import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import LaunchCard from "../src/components/LaunchCard/LaunchCard";
import { BrowserRouter } from "react-router-dom";

const launch = {
  id: "1",
  name: "Falcon 9",
  date_utc: "2020-01-01",
  links: { patch: { small: "", large: "" }, webcast: "" },
};

test("renders launch card and toggles favourite", () => {
  const toggleFavourite = jest.fn();

  render(
    <BrowserRouter>
      <LaunchCard launch={launch} toggleFavourite={toggleFavourite} isFavourite={false} />
    </BrowserRouter>
  );

  expect(screen.getByText("Falcon 9")).toBeInTheDocument();

  fireEvent.click(screen.getByTestId("FavoriteBorderIcon").parentElement!);
  expect(toggleFavourite).toHaveBeenCalledWith("1");
});
