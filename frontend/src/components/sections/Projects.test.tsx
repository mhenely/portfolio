import userEvent from "@testing-library/user-event";
import { renderWithProviders, screen } from "../../test/test-utils";
import Projects from "./Projects";

test("shows the default featured project and swaps on click", async () => {
  const user = userEvent.setup();
  renderWithProviders(<Projects />);

  // BitBuilder is featured by default, so it isn't a "feature me" button yet
  expect(screen.getByText("featured")).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Feature BitBuilder" }),
  ).not.toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Feature Pick-Yum" }),
  ).toBeInTheDocument();

  // promote Pick-Yum
  await user.click(screen.getByRole("button", { name: "Feature Pick-Yum" }));

  // now BitBuilder drops into the grid as a feature-able card
  expect(
    screen.getByRole("button", { name: "Feature BitBuilder" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Feature Pick-Yum" }),
  ).not.toBeInTheDocument();
});
