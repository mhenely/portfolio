import type { ReactElement, ReactNode } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { SecretsProvider } from "../secrets/SecretsProvider";

function AllProviders({ children }: { children: ReactNode }) {
  return (
    <MemoryRouter>
      <SecretsProvider>{children}</SecretsProvider>
    </MemoryRouter>
  );
}

export function renderWithProviders(
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">,
) {
  return render(ui, { wrapper: AllProviders, ...options });
}

export * from "@testing-library/react";
