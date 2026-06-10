import { renderWithProviders, screen } from "../../test/test-utils";
import Nav from "./Nav";

test("renders the brand and all section links", () => {
  renderWithProviders(<Nav />);

  expect(screen.getByText("Matt Henely")).toBeInTheDocument();
  for (const label of ["Projects", "About", "Skills", "Contact"]) {
    expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
  }
});

test("exposes a command-palette trigger", () => {
  renderWithProviders(<Nav />);
  expect(
    screen.getByRole("button", { name: /command palette/i }),
  ).toBeInTheDocument();
});
