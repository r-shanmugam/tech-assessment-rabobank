import React from "react";
import { render, screen } from "@testing-library/react";
import LaunchDetails from "../src/pages/LaunchDetails";
import * as api from "../src/services/spacexApi";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const mockLaunches = [
  { id: "1", name: "Falcon 9", date_utc: "2020-01-01", links: { patch: { small: "", large: "" }, webcast: "" }, details: "Test launch" },
];

jest.spyOn(api, "getAllLaunches").mockResolvedValue(mockLaunches);

test("renders launch details", async () => {
  render(
    <MemoryRouter initialEntries={["/launch/1"]}>
      <Routes>
        <Route path="/launch/:id" element={<LaunchDetails />} />
      </Routes>
    </MemoryRouter>
  );

  expect(await screen.findByText("Falcon 9")).toBeInTheDocument();
  expect(await screen.findByText("Test launch")).toBeInTheDocument();
});
