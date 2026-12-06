import { render, screen } from "@testing-library/react";
import ModalDetalhesCalculoRacao from "./ModalDetalhesCalculosRacao";

// jsdom não tem matchMedia (usado pelo Grid do antd). Função comum, e não jest.fn: o CRA
// reseta os mocks antes de cada teste (resetMocks).
const semEfeito = () => {};
window.matchMedia = (query) => ({
  matches: false,
  media: query,
  addListener: semEfeito,
  removeListener: semEfeito,
  addEventListener: semEfeito,
  removeEventListener: semEfeito,
});

const racao = {
  nome: "Ração Teste",
  especie: "Cao",
  isPorcentagem: true,
  umidade: 10,
  proteinaBruta: 25,
  extratoEtereo: 12,
  fibraBruta: 3,
  materiaMineral: 7,
  extrativoNaoNitrogenado: 43,
  energiaBruta: 4.5,
};

describe("ModalDetalhesCalculoRacao", () => {
  test("escreve a sigla EE (e não EEA) para o extrato etéreo", () => {
    const { container } = render(<ModalDetalhesCalculoRacao racao={racao} />);
    expect(screen.getByText("Extrato Etéreo (EE)")).toBeInTheDocument();
    expect(container.textContent).toContain("(9,4 × g EE)");
    expect(container.textContent).not.toContain("EEA");
  });
});
