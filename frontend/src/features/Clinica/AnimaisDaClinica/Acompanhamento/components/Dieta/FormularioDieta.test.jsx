import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import FormularioDieta from "./FormularioDieta";
import { acompanhamentoAPI } from "../../../../../../api/clinica/acompanhamentoAPI";

jest.mock("../../../../../../api/clinica/acompanhamentoAPI", () => ({
  acompanhamentoAPI: { getPerfisMetabolicos: jest.fn(), getNiveisRestricao: jest.fn() },
}));
jest.mock("../../../../../../api/clinica/racoesDaClinicaAPI", () => ({
  racoesDaClinicaAPI: { opcoes: () => Promise.resolve([]) },
}));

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

// O jsdom não entende um seletor do CSS do dropdown do antd e quebra no getComputedStyle.
// O teste não depende de estilo, então devolve um estilo vazio.
window.getComputedStyle = () => ({ getPropertyValue: () => "", overflow: "", overflowX: "", overflowY: "" });

const perfis = [
  { value: 4, label: "Cão Ativo (130 × PC^0,75)", tiposDieta: [1, 5], k: 130, p: 0.75, especie: 1 },
  { value: 8, label: "Cão Inativo (95 × PC^0,75)", tiposDieta: [1, 5], k: 95, p: 0.75, especie: 1 },
  { value: 18, label: "Cão em emagrecimento", tiposDieta: [5], k: null, p: null, especie: 1, diretrizes: [1, 2] },
  { value: 23, label: "Cão com Atividade Baixa (95 × PC^0,75) – FEDIAF (2025)", tiposDieta: [1, 5], k: 95, p: 0.75, especie: 1, diretrizes: [2] },
  { value: 27, label: "Cão com Tendência à Obesidade (90 × PC^0,75) – FEDIAF (2025)", tiposDieta: [1, 5], k: 90, p: 0.75, especie: 1, diretrizes: [2] },
];
const niveis = [{ value: 2, label: "Moderada", fator: 0.6, percentualPerdaSemanal: 0.015 }];

// Dieta de emagrecimento já salva com Cão Ativo (K 130), como na edição
const dietaSalva = {
  id: 1, especieAnimal: 1, tipoDieta: 5, pesoAtual: 38, pesoObjetivo: 34, nivelRestricao: 2,
  perfilMetabolico: 4, multiplicadorEnergetico: 130, potencia: 0.75,
};

const perfilExibido = () => document.querySelector("#perfilMetabolico")
  .closest(".ant-select").querySelector(".ant-select-selection-item").getAttribute("title");

const renderFormulario = async () => {
  acompanhamentoAPI.getPerfisMetabolicos.mockResolvedValue(perfis);
  acompanhamentoAPI.getNiveisRestricao.mockResolvedValue(niveis);
  render(<FormularioDieta onFinish={jest.fn()} initialValues={dietaSalva} />);
  await waitFor(() => expect(perfilExibido()).toBe("Cão Ativo (130 × PC^0,75)"));
};

test("trocar o perfil com um já selecionado muda na primeira escolha e preenche K e P do novo perfil", async () => {
  await renderFormulario();

  fireEvent.mouseDown(document.querySelector("#perfilMetabolico"));
  const lista = await screen.findByRole("listbox");
  fireEvent.click(within(document.body).getAllByText("Cão Inativo (95 × PC^0,75)").pop());
  expect(lista).toBeTruthy();

  await waitFor(() => expect(perfilExibido()).toBe("Cão Inativo (95 × PC^0,75)"));
  expect(document.querySelector("#multiplicadorEnergetico").value).toBe("95,0");
});

test("editar o K à mão passa o perfil para o genérico da dieta", async () => {
  await renderFormulario();

  const campoK = document.querySelector("#multiplicadorEnergetico");
  fireEvent.change(campoK, { target: { value: "110" } });

  await waitFor(() => expect(perfilExibido()).toBe("Cão em emagrecimento"));
});

const opcoesDoSelect = async (id) => {
  fireEvent.mouseDown(document.querySelector(id));
  await screen.findAllByRole("listbox");
  return Array.from(document.querySelectorAll(".ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option"))
    .map((o) => o.getAttribute("title"));
};

test("a diretriz começa em NRC (2006) e a lista mostra só os perfis do NRC", async () => {
  await renderFormulario();

  expect(document.querySelector("#diretriz").closest(".ant-select").textContent).toContain("NRC (2006)");
  const opcoes = await opcoesDoSelect("#perfilMetabolico");
  expect(opcoes).toContain("Cão Inativo (95 × PC^0,75)");
  expect(opcoes.some((o) => o?.includes("FEDIAF"))).toBe(false);
});

test("trocar a diretriz para FEDIAF (2025) limpa o perfil, sugere o da FEDIAF e filtra a lista", async () => {
  await renderFormulario();

  fireEvent.mouseDown(document.querySelector("#diretriz"));
  await screen.findAllByRole("listbox");
  fireEvent.click(within(document.body).getAllByText("FEDIAF (2025)").pop());

  // Emagrecimento pela FEDIAF: a sugestão é o perfil de K 95 (atividade baixa), com K e P preenchidos
  await waitFor(() => expect(perfilExibido()).toBe("Cão com Atividade Baixa (95 × PC^0,75) – FEDIAF (2025)"));
  expect(document.querySelector("#multiplicadorEnergetico").value).toBe("95,0");
  const opcoes = await opcoesDoSelect("#perfilMetabolico");
  expect(opcoes).not.toContain("Cão Inativo (95 × PC^0,75)");
  expect(opcoes).toContain("Cão com Tendência à Obesidade (90 × PC^0,75) – FEDIAF (2025)");
});
