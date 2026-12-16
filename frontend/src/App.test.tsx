import userEvent from "@testing-library/user-event";
import { beforeAll, expect, test, vi } from "vitest";
import App from "./App";
import { projects } from "./data/profile";
import { renderWithProviders, screen, within } from "./test/test-utils";

beforeAll(() => {
  window.scrollTo = vi.fn() as typeof window.scrollTo;
  Element.prototype.scrollIntoView = vi.fn();
});

test.each(["Governance", "Software", "About", "Resume"])(
  "the navigation opens the %s page",
  async (name) => {
    renderWithProviders(<App />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    await userEvent.click(within(nav).getByRole("link", { name }));
    expect(screen.getByRole("heading", { level: 1, name })).toBeInTheDocument();
    expect(document.title).toBe(`${name} | Matt Henely`);
  },
);

test("home page links lead to sections that exist", () => {
  const { container, unmount } = renderWithProviders(<App />);
  const targets = [...container.querySelectorAll("main h3 a")].map((a) =>
    a.getAttribute("href")!.split("#"),
  );
  unmount();
  expect(targets).toHaveLength(5);
  for (const [route, id] of targets) {
    const page = renderWithProviders(<App />, { route });
    expect(page.queryByText("This page doesn’t exist")).toBeNull();
    if (id) expect(page.container.querySelector(`#${id}`)).not.toBeNull();
    page.unmount();
  }
});

test.each(projects.filter((p) => p.kind === "software"))(
  "the Software page lists $title",
  (p) => {
    renderWithProviders(<App />, { route: "/software" });
    expect(
      screen.getByRole("heading", { level: 2, name: p.title }),
    ).toBeInTheDocument();
  },
);

test.each(projects.filter((p) => p.hasCaseStudy))(
  "$title has a case study",
  (p) => {
    renderWithProviders(<App />, { route: `/projects/${p.slug}` });
    expect(
      screen.getByRole("heading", { level: 1, name: p.title }),
    ).toBeInTheDocument();
  },
);

test("the BitBuilder pages link to each other", async () => {
  renderWithProviders(<App />, { route: "/projects/bitbuilder" });
  await userEvent.click(
    screen.getByRole("link", { name: "Read the AI risk assessment" }),
  );
  await userEvent.click(
    screen.getByRole("link", { name: "See how BitBuilder was built" }),
  );
  expect(
    screen.getByRole("heading", { level: 1, name: "BitBuilder" }),
  ).toBeInTheDocument();
});

test.each(["/resume", "/top-secret"])("%s shows the resume", (route) => {
  renderWithProviders(<App />, { route });
  expect(
    screen.getByRole("heading", { level: 1, name: "Resume" }),
  ).toBeInTheDocument();
});

test("an unknown address shows the not-found page", () => {
  renderWithProviders(<App />, { route: "/nope" });
  expect(screen.getByText("This page doesn’t exist")).toBeInTheDocument();
});

test("the menu button opens and closes the navigation", async () => {
  renderWithProviders(<App />);
  // by label, since CSS hides the button above phone widths
  const button = screen.getByLabelText("Open menu");
  await userEvent.click(button);
  expect(button).toHaveAttribute("aria-expanded", "true");
  const nav = screen.getByRole("navigation", { name: "Primary" });
  await userEvent.click(within(nav).getByRole("link", { name: "Resume" }));
  expect(button).toHaveAttribute("aria-expanded", "false");
});
