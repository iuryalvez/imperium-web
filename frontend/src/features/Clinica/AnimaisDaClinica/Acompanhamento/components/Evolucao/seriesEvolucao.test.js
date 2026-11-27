import { faixaIdealEcc, montarSeriesEvolucao } from "./seriesEvolucao";

const consulta = (id, dataConsulta, avaliacao, status = "Concluída") => ({ id, dataConsulta, status, avaliacao });
const avaliacao = (peso, condicaoCorporal, pesoIdeal = null) => ({ id: peso, peso, pesoIdeal, condicaoCorporal });

describe("montarSeriesEvolucao", () => {
  it("gato com todos os ECC: série em ordem cronológica com o rótulo do gato", () => {
    // O backend manda da mais recente para a mais antiga
    const historico = {
      especie: "Gato",
      consultas: [
        consulta(3, "2026-09-01T10:00:00", avaliacao(4.8, 5)),
        consulta(2, "2026-06-01T10:00:00", avaliacao(5.4, 7)),
        consulta(1, "2026-03-01T10:00:00", avaliacao(4.1, 4)),
      ],
    };

    const { ecc, peso } = montarSeriesEvolucao(historico);

    expect(ecc.map((p) => p.ecc)).toEqual([4, 7, 5]);
    expect(ecc.map((p) => p.rotulo)).toEqual(["4 - Magro", "7 - Sobrepeso", "5 - Ideal"]);
    expect(peso.map((p) => p.peso)).toEqual([4.1, 5.4, 4.8]);
    expect(ecc[0].x).toBeLessThan(ecc[1].x);
    expect(ecc[0].data).toBe("2026-03-01T10:00:00");
  });

  it("no cão o 4 é Ideal", () => {
    const historico = {
      especie: "Cao",
      consultas: [consulta(1, "2026-03-01T10:00:00", avaliacao(20, 4))],
    };

    expect(montarSeriesEvolucao(historico).ecc[0].rotulo).toBe("4 - Ideal");
  });

  it("cão com avaliação sem ECC: fica fora do ECC e continua no peso", () => {
    const historico = {
      especie: "Cao",
      consultas: [
        consulta(3, "2026-09-01T10:00:00", avaliacao(28, 6, 25)),
        consulta(2, "2026-06-01T10:00:00", avaliacao(29, null, 25)),
        consulta(1, "2026-03-01T10:00:00", avaliacao(30, 7, 25)),
      ],
    };

    const { ecc, peso } = montarSeriesEvolucao(historico);

    expect(ecc.map((p) => p.ecc)).toEqual([7, 6]);
    expect(peso.map((p) => p.peso)).toEqual([30, 29, 28]);
    expect(peso[0].pesoIdeal).toBe(25);
  });

  it("tira consultas canceladas e sem avaliação", () => {
    const historico = {
      especie: "Cao",
      consultas: [
        consulta(4, "2026-10-01T10:00:00", null, "Pendente"),
        consulta(3, "2026-09-01T10:00:00", avaliacao(28, 6), "Cancelada"),
        consulta(1, "2026-03-01T10:00:00", avaliacao(30, 7)),
      ],
    };

    const { ecc, peso } = montarSeriesEvolucao(historico);

    expect(ecc).toHaveLength(1);
    expect(peso).toHaveLength(1);
    expect(peso[0].pesoIdeal).toBeNull();
  });

  it("histórico vazio ou ausente devolve séries vazias", () => {
    expect(montarSeriesEvolucao({ especie: "Cao", consultas: [] })).toEqual({ ecc: [], peso: [] });
    expect(montarSeriesEvolucao(null)).toEqual({ ecc: [], peso: [] });
  });
});

describe("faixaIdealEcc", () => {
  it("cão: 4 e 5 (de 3,5 a 5,5)", () => {
    expect(faixaIdealEcc("Cao")).toEqual({ y1: 3.5, y2: 5.5 });
  });

  it("gato: só 5 (de 4,5 a 5,5)", () => {
    expect(faixaIdealEcc("Gato")).toEqual({ y1: 4.5, y2: 5.5 });
  });
});
