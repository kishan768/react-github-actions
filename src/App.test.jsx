import { render, screen } from "@testing-library/react";
import App from "./App";
import { expect, test } from "vitest";

test("renders both headings", () => {
  render(<App />);
  expect(screen.getByText(/code step by step/i)).toBeInTheDocument();
  expect(screen.getByText(/react github actions/i)).toBeInTheDocument();
});
