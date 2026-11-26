import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BotaoExportar from "./BotaoExportar";

// O Grid.useBreakpoint do antd usa matchMedia, que o jsdom não tem
beforeAll(() => {
  window.matchMedia =
    window.matchMedia ||
    ((query) => ({
      matches: query.includes("min-width"),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));
});

describe("BotaoExportar", () => {
  it("mostra o rótulo e abre o menu com PDF e Excel", async () => {
    render(<BotaoExportar rotulo="Exportar dados do paciente" onExportar={jest.fn()} />);

    userEvent.click(screen.getByRole("button", { name: /exportar dados do paciente/i }));

    expect(await screen.findByText("PDF")).toBeInTheDocument();
    expect(screen.getByText("Excel (.xlsx)")).toBeInTheDocument();
  });

  it("chama onExportar com o formato escolhido", async () => {
    const onExportar = jest.fn();
    render(<BotaoExportar rotulo="Exportar dados da dieta" onExportar={onExportar} />);

    userEvent.click(screen.getByRole("button", { name: /exportar dados da dieta/i }));
    userEvent.click(await screen.findByText("Excel (.xlsx)"));
    await waitFor(() => expect(onExportar).toHaveBeenCalledWith("xlsx"));

    userEvent.click(screen.getByRole("button", { name: /exportar dados da dieta/i }));
    userEvent.click(await screen.findByText("PDF"));
    await waitFor(() => expect(onExportar).toHaveBeenCalledWith("pdf"));
  });

  it("enquanto gera, mostra 'Gerando...' e não abre o menu", () => {
    const onExportar = jest.fn();
    render(<BotaoExportar rotulo="Exportar dados do paciente" onExportar={onExportar} carregando />);

    const botao = screen.getByRole("button", { name: /exportar dados do paciente/i });
    expect(botao).toHaveTextContent("Gerando...");
    userEvent.click(botao);

    expect(screen.queryByText("PDF")).not.toBeInTheDocument();
    expect(onExportar).not.toHaveBeenCalled();
  });
});
