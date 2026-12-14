import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the practice tagline", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/live your life/i);
});
