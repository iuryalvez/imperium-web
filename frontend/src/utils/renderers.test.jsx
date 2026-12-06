import { render, screen } from "@testing-library/react";
import { getRotuloDoPerfil, renderPerfis } from "./renderers";

describe("perfis", () => {
  test("o rótulo leva acento e caixa mista; o valor do enum não muda", () => {
    expect(getRotuloDoPerfil("VETERINARIO")).toBe("Veterinário");
    expect(getRotuloDoPerfil("TECNICO")).toBe("Técnico");
    expect(getRotuloDoPerfil("SECRETARIO")).toBe("Secretário");
    expect(getRotuloDoPerfil("GESTOR")).toBe("Gestor");
  });

  test("renderPerfis mostra os rótulos", () => {
    render(renderPerfis(["GESTOR", "VETERINARIO"]));
    expect(screen.getByText("Gestor")).toBeInTheDocument();
    expect(screen.getByText("Veterinário")).toBeInTheDocument();
  });
});
