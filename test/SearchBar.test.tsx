import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "../src/components/Search/SearchBar";

test("calls onSearch when typing", () => {
  const onSearch = jest.fn();
  render(<SearchBar onSearch={onSearch} initialValue="" />);

  fireEvent.change(screen.getByPlaceholderText("Search launches..."), {
    target: { value: "Falcon" },
  });

  expect(onSearch).toHaveBeenCalledWith("Falcon");
});
