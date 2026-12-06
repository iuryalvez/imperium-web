import {
  DIRETRIZ,
  ESPECIE,
  TIPO_DIETA,
  faixaFatorCrescimentoGato,
  filtrarPerfis,
  idadeEmMeses,
  perfilPadrao,
  pertenceADiretriz,
} from "./perfisMetabolicos";

// Amostra dos perfis como o endpoint perfis-metabolicos devolve (ids iguais aos do backend).
const NRC = [DIRETRIZ.NRC];
const FEDIAF = [DIRETRIZ.FEDIAF];
const AMBAS = [DIRETRIZ.NRC, DIRETRIZ.FEDIAF];
const perfis = [
  { value: 2, label: "Gato Magro ou Ideal (100 × PC^0,67)", tiposDieta: [1, 5, 3, 2], k: 100, p: 0.67, especie: 2, diretrizes: NRC },
  { value: 4, label: "Cão Ativo (130 × PC^0,75)", tiposDieta: [1, 5, 2], k: 130, p: 0.75, especie: 1, diretrizes: NRC },
  { value: 10, label: "Gata em Lactação", tiposDieta: [3], k: 100, p: 0.67, especie: 2, diretrizes: AMBAS },
  { value: 11, label: "Cadela em Lactação", tiposDieta: [3], k: 145, p: 0.75, especie: 1, diretrizes: AMBAS },
  { value: 12, label: "Cão em manutenção customizado", tiposDieta: [1], k: null, p: null, especie: 1, diretrizes: AMBAS },
  { value: 14, label: "Cadela em Gestação (130)", tiposDieta: [4], k: 130, p: 0.75, especie: 1, diretrizes: NRC },
  { value: 15, label: "Gata em Gestação (140)", tiposDieta: [4], k: 140, p: 0.67, especie: 2, diretrizes: AMBAS },
  { value: 21, label: "Cão de 3 a 7 Anos (110)", tiposDieta: [1, 5], k: 110, p: 0.75, especie: 1, diretrizes: FEDIAF },
  { value: 31, label: "Gato Ativo (100)", tiposDieta: [1, 5], k: 100, p: 0.67, especie: 2, diretrizes: FEDIAF },
  { value: 32, label: "Cão Filhote em Crescimento FEDIAF", tiposDieta: [2], k: 254.1, p: 0.75, especie: 1, diretrizes: FEDIAF },
  { value: 33, label: "Gato Filhote em Crescimento FEDIAF", tiposDieta: [2], k: 100, p: 0.67, especie: 2, diretrizes: FEDIAF },
  { value: 34, label: "Cadela em Gestação (132)", tiposDieta: [4], k: 132, p: 0.75, especie: 1, diretrizes: FEDIAF },
];
const ids = (lista) => lista.map((p) => p.value);

test("perfil sem lista de diretrizes é do NRC, como no backend", () => {
  expect(pertenceADiretriz({ value: 1 }, DIRETRIZ.NRC)).toBe(true);
  expect(pertenceADiretriz({ value: 1 }, DIRETRIZ.FEDIAF)).toBe(false);
});

test("a manutenção do cão mostra só os perfis da diretriz escolhida, mais o genérico", () => {
  const filtro = { tipoDieta: TIPO_DIETA.MANUTENCAO, especie: ESPECIE.CAO };
  expect(ids(filtrarPerfis(perfis, { ...filtro, diretriz: DIRETRIZ.NRC }))).toEqual([4, 12]);
  expect(ids(filtrarPerfis(perfis, { ...filtro, diretriz: DIRETRIZ.FEDIAF }))).toEqual([12, 21]);
});

test("a espécie vem do campo especie, e não do nome do perfil", () => {
  const gato = filtrarPerfis(perfis, { tipoDieta: TIPO_DIETA.MANUTENCAO, especie: ESPECIE.GATO, diretriz: DIRETRIZ.FEDIAF });
  expect(ids(gato)).toEqual([31]);
});

test("a gestação do cão inclui os perfis de manutenção da mesma diretriz", () => {
  const fediaf = filtrarPerfis(perfis, { tipoDieta: TIPO_DIETA.GESTACAO, especie: ESPECIE.CAO, diretriz: DIRETRIZ.FEDIAF });
  expect(ids(fediaf)).toEqual([12, 21, 34]);
});

test("o perfil já selecionado continua na lista na edição", () => {
  const lista = filtrarPerfis(perfis, { tipoDieta: TIPO_DIETA.MANUTENCAO, especie: ESPECIE.CAO, diretriz: DIRETRIZ.FEDIAF, perfilAtual: 4 });
  expect(ids(lista)).toContain(4);
});

test.each([
  // NRC (2006) e FEDIAF (2025)
  [TIPO_DIETA.GESTACAO, ESPECIE.CAO, DIRETRIZ.NRC, 14],
  [TIPO_DIETA.GESTACAO, ESPECIE.CAO, DIRETRIZ.FEDIAF, 34],
  [TIPO_DIETA.GESTACAO, ESPECIE.GATO, DIRETRIZ.NRC, 15],
  [TIPO_DIETA.GESTACAO, ESPECIE.GATO, DIRETRIZ.FEDIAF, 15],
  [TIPO_DIETA.LACTACAO, ESPECIE.CAO, DIRETRIZ.NRC, 11],
  [TIPO_DIETA.LACTACAO, ESPECIE.CAO, DIRETRIZ.FEDIAF, 11],
  [TIPO_DIETA.LACTACAO, ESPECIE.GATO, DIRETRIZ.NRC, 10],
  [TIPO_DIETA.LACTACAO, ESPECIE.GATO, DIRETRIZ.FEDIAF, 10],
  [TIPO_DIETA.CRESCIMENTO, ESPECIE.CAO, DIRETRIZ.FEDIAF, 32],
  [TIPO_DIETA.CRESCIMENTO, ESPECIE.GATO, DIRETRIZ.FEDIAF, 33],
])("perfil padrão do tipo %i, espécie %i, diretriz %i é o %i", (tipoDieta, especie, diretriz, esperado) => {
  expect(perfilPadrao(perfis, { tipoDieta, especie, diretriz })).toBe(esperado);
});

test("idade em meses conta só meses completos", () => {
  expect(idadeEmMeses("2026-01-20T00:00:00", new Date(2026, 3, 19))).toBe(2);
  expect(idadeEmMeses("2026-01-20T00:00:00", new Date(2026, 3, 20))).toBe(3);
  expect(idadeEmMeses(null)).toBeNull();
});

test.each([
  // FEDIAF (2025, Tab. VII-10, p. 57): centro da faixa
  [3, 2.0, 2.5, 2.25],
  [4, 2.0, 2.5, 2.25],
  [5, 1.75, 2.0, 1.875],
  [9, 1.75, 2.0, 1.875],
  [10, 1.5, 1.5, 1.5],
  [12, 1.5, 1.5, 1.5],
])("gato filhote com %i meses: faixa %f a %f, padrão %f", (meses, minimo, maximo, padrao) => {
  expect(faixaFatorCrescimentoGato(meses)).toMatchObject({ minimo, maximo, padrao });
});

test("acima de 12 meses não há fator de crescimento na FEDIAF", () => {
  expect(faixaFatorCrescimentoGato(13)).toBeNull();
  expect(faixaFatorCrescimentoGato(null)).toBeNull();
});
