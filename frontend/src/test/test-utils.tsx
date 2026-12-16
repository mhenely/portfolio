import type { ReactElement } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

/** Render inside a router, optionally starting at a given path. */
export function renderWithProviders(
  ui: ReactElement,
  {
    route = "/",
    ...options
  }: Omit<RenderOptions, "wrapper"> & { route?: string } = {},
) {
  return render(ui, {
    wrapper: ({ children }) => (
      <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
    ),
    ...options,
  });
}

export * from "@testing-library/react";
