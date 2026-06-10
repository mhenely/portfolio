import userEvent from "@testing-library/user-event";
import { renderWithProviders, screen, act } from "../test/test-utils";
import CommandPalette from "./CommandPalette";

beforeEach(() => localStorage.clear());

function openPalette() {
  act(() => {
    window.dispatchEvent(new CustomEvent("palette:open"));
  });
}

test("opens on the palette:open event and filters commands", async () => {
  const user = userEvent.setup();
  renderWithProviders(<CommandPalette />);

  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

  openPalette();
  expect(
    await screen.findByRole("dialog", { name: "Command palette" }),
  ).toBeInTheDocument();

  await user.type(screen.getByRole("combobox"), "sudo");
  const options = screen.getAllByRole("option");
  expect(options).toHaveLength(1);
  expect(options[0]).toHaveTextContent("sudo hire-me");
});

test("closes on Escape", async () => {
  const user = userEvent.setup();
  renderWithProviders(<CommandPalette />);

  openPalette();
  await screen.findByRole("dialog");

  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("opening the palette records the secret", async () => {
  renderWithProviders(<CommandPalette />);
  openPalette();
  await screen.findByRole("dialog");

  expect(
    JSON.parse(localStorage.getItem("mh.portfolio.secrets") ?? "[]"),
  ).toContain("palette");
});
