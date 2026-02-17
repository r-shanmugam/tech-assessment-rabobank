import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Home from "../src/pages/Home";
import * as api from "../src/services/spacexApi";
import { BrowserRouter } from "react-router-dom";

const mockLaunches = [
  { id: "1", name: "Falcon 9", date_utc: "2020-01-01", links: { patch: { small: "", large: "" }, webcast: "" }, details: "Test launch" },
  { id: "2", name: "Starship", date_utc: "2021-01-01", links: { patch: { small: "", large: "" }, webcast: "" }, details: "Another test" },
];

jest.spyOn(api, "getAllLaunches").mockResolvedValue(mockLaunches);

test("renders launches and filters by search", async () => {
  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );

  expect(await screen.findByText("Falcon 9")).toBeInTheDocument();

  fireEvent.change(screen.getByPlaceholderText("Search launches..."), {
    target: { value: "Starship" },
  });

  expect(await screen.findByText("Starship")).toBeInTheDocument();
  expect(screen.queryByText("Falcon 9")).not.toBeInTheDocument();
});
