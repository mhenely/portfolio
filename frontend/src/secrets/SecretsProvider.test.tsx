import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import { SecretsProvider, useSecrets } from "./SecretsProvider";

beforeEach(() => localStorage.clear());

function Probe() {
  const { count, total, discover } = useSecrets();
  return (
    <button onClick={() => discover("palette")}>
      {count}/{total}
    </button>
  );
}

test("discovering a secret increments the count and persists it", async () => {
  const user = userEvent.setup();
  render(
    <SecretsProvider>
      <Probe />
    </SecretsProvider>,
  );

  const btn = screen.getByRole("button");
  expect(btn).toHaveTextContent("0/5");

  await user.click(btn);

  expect(btn).toHaveTextContent("1/5");
  expect(await screen.findByRole("status")).toHaveTextContent("palette");
  expect(
    JSON.parse(localStorage.getItem("mh.portfolio.secrets") ?? "[]"),
  ).toContain("palette");
});

test("rehydrates found secrets from storage", () => {
  localStorage.setItem(
    "mh.portfolio.secrets",
    JSON.stringify(["palette", "konami"]),
  );
  render(
    <SecretsProvider>
      <Probe />
    </SecretsProvider>,
  );
  expect(screen.getByRole("button")).toHaveTextContent("2/5");
});
