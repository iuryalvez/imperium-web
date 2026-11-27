import { calcularVariacaoSemanal, montarExportacaoDieta } from "./montarExportacaoDieta";
import { formulaComoTexto } from "../components/Dieta/formulaDieta";
import {
  dietaEmagrecimento,
  dietaLactacao,
  dietaManutencao,
  historico,
} from "./__fixtures__/historicoExportacao";

const consulta = historico.consultas[1];
const campo = (lista, rotulo) => lista.find((c) => c.rotulo === rotulo);

describe("montarExportacaoDieta: emagrecimento", () => {
  const conteudo = montarExportacaoDieta(historico, consulta, dietaEmagrecimento);

  it("traz os dados do animal e da avaliação, com o tutor da consulta", () => {
    expect(conteudo.titulo).toBe("Prescrição dietética: Rex Júnior");
    expect(campo(conteudo.dadosAnimal, "Tutor").valor).toBe("Maria Fictícia");
    expect(campo(conteudo.dadosAnimal, "Peso na avaliação").valor).toBe(30);
    expect(campo(conteudo.dadosAnimal, "ECC na avaliação").valor).toBe("7 - Sobrepeso");
  });

  it("orientação ao tutor com quantidade, energia, peso alvo e duração", () => {
    expect(campo(conteudo.orientacao, "Quantidade por dia")).toEqual(
      expect.objectContaining({ valor: 164.25, tipo: "numero", sufixo: "g" })
    );
    expect(campo(conteudo.orientacao, "Energia por dia").valor).toBe(618.06);
    expect(campo(conteudo.orientacao, "Peso alvo").valor).toBe(24);
    expect(campo(conteudo.orientacao, "Duração do plano").valor).toBe("15 semanas");
    expect(conteudo.observacoes).toBe("Dividir em duas refeições.");
    expect(conteudo.avisos).toHaveLength(1);
  });

  it("anexo técnico com restrição e a fórmula com vírgula decimal", () => {
    expect(campo(conteudo.tecnico, "Nível de restrição").valor).toBe("Moderada");
    expect(campo(conteudo.tecnico, "Fator de restrição").valor).toBe(0.6);
    expect(campo(conteudo.tecnico, "Valores alterados pelo profissional").valor).toBe("Não");
    expect(formulaComoTexto(conteudo.formula.formula)).toBe("[95 × (24kg)^0,75] × 0,6");
    expect(formulaComoTexto(conteudo.formula.nota)).toContain("peso alvo");
  });

  it("previsão semanal com peso real, perda arredondada e 'Alvo atingido'", () => {
    const [s1, s2, s3] = conteudo.previsao.linhas;

    expect(s1).toEqual({ semana: 1, pesoProjetado: 29.55, kcal: 618.06, gramas: 164.25, pesoReal: 29.6, variacaoKg: 0.4, variacaoPercentual: 1.33 });
    expect(s2.variacaoKg).toBe(0.5);
    expect(s2.variacaoPercentual).toBe(1.69);
    expect(s3.pesoProjetado).toBe("Alvo atingido");
    expect(s3.pesoReal).toBeNull();
    expect(s3.gramas).toBeCloseTo((1030.11 * 164.25) / 618.06, 2);
    expect(conteudo.previsao.colunas.map((c) => c.chave)).toContain("variacaoPercentual");
  });

  it("pesagens em ordem de semana, com a observação", () => {
    expect(conteudo.pesagens.linhas.map((p) => p.semana)).toEqual([1, 2]);
    expect(conteudo.pesagens.linhas[0]).toEqual(
      expect.objectContaining({ data: "2026-11-08", pesoReal: 29.6, observacao: "Comeu bem" })
    );
  });

  it("gráfico previsto x real começa no peso inicial e tem o alvo", () => {
    expect(conteudo.graficos[0].tipo).toBe("peso");
    expect(conteudo.graficos[0].pontos.map((p) => p.rotulo)).toEqual(["Início", "S1", "S2", "S3"]);
    expect(conteudo.graficos[0].pontos[1]).toEqual({ rotulo: "S1", estimado: 29.55, real: 29.6 });
    expect(conteudo.graficos[0].pontos[3].real).toBeNull();
    expect(conteudo.graficos[0].referencia).toEqual({ valor: 24, rotulo: "Alvo" });
  });
});

describe("montarExportacaoDieta: lactação", () => {
  const consultaLactacao = { ...consulta, avaliacao: { ...consulta.avaliacao, dieta: dietaLactacao } };
  const conteudo = montarExportacaoDieta({ ...historico, sexo: "Femea" }, consultaLactacao, dietaLactacao);

  it("previsão sem colunas de peso e com a ração por semana", () => {
    expect(conteudo.previsao.colunas.map((c) => c.chave)).toEqual(["semana", "kcal", "gramas"]);
    expect(conteudo.previsao.linhas[0]).toEqual(expect.objectContaining({ semana: 3, kcal: 2200, gramas: 550 }));
  });

  it("gráfico de energia por semana", () => {
    expect(conteudo.graficos[0].tipo).toBe("energia");
    expect(conteudo.graficos[0].pontos).toEqual([
      { rotulo: "S3", kcal: 2200 },
      { rotulo: "S4", kcal: 2400 },
    ]);
  });

  it("com uma semana só de previsão (fim da lactação) não há gráfico", () => {
    const ultimaSemana = { ...dietaLactacao, previsoesJson: JSON.stringify([{ semana: 4, kcal: 2400 }]) };
    const unica = montarExportacaoDieta({ ...historico, sexo: "Femea" }, consultaLactacao, ultimaSemana);
    expect(unica.previsao.linhas).toHaveLength(1);
    expect(unica.graficos).toEqual([]);
  });

  it("campos de lactação no anexo e fórmula com os filhotes", () => {
    expect(campo(conteudo.tecnico, "Número de filhotes").valor).toBe(6);
    expect(campo(conteudo.tecnico, "Semana de lactação").valor).toBe(2);
    expect(formulaComoTexto(conteudo.formula.formula)).toBe("145 × (25kg)^0,75 + (25kg × ((24 × 4) + (12 × 2)) × L)");
    expect(conteudo.avisos).toEqual([]);
  });
});

describe("montarExportacaoDieta: manutenção sem ração", () => {
  const conteudo = montarExportacaoDieta(historico, consulta, dietaManutencao);

  it("sem ração informada, não há quantidade em gramas", () => {
    expect(campo(conteudo.orientacao, "Quantidade por dia").valor).toBeNull();
    expect(campo(conteudo.orientacao, "Energia por dia").valor).toBe(1100.123);
  });

  it("sem previsão semanal, sem pesagens e sem gráfico", () => {
    expect(conteudo.previsao.linhas).toEqual([]);
    expect(conteudo.pesagens.linhas).toEqual([]);
    expect(conteudo.graficos).toEqual([]);
  });

  it("marca os valores alterados pelo profissional e escreve K e potência com vírgula", () => {
    expect(campo(conteudo.tecnico, "Valores alterados pelo profissional").valor).toBe("Sim");
    expect(formulaComoTexto(conteudo.formula.formula)).toBe("130 × (20kg)^0,75");
    expect(conteudo.formula.nota).toBeNull();
  });

  it("previsoesJson inválido não quebra a exportação", () => {
    const quebrada = montarExportacaoDieta(historico, consulta, { ...dietaManutencao, previsoesJson: "{não é json" });
    expect(quebrada.previsao.linhas).toEqual([]);
  });
});

describe("calcularVariacaoSemanal", () => {
  const registros = [
    { semana: 1, pesoReal: 29.6 },
    { semana: 3, pesoReal: 28.6 },
  ];

  it("a primeira pesagem compara com o peso inicial", () => {
    expect(calcularVariacaoSemanal(registros[0], registros, 30)).toEqual({ kg: 0.4, percentual: 1.33 });
  });

  it("divide pelas semanas entre a pesagem anterior e a atual", () => {
    expect(calcularVariacaoSemanal(registros[1], registros, 30)).toEqual({ kg: 0.5, percentual: 1.69 });
  });

  it("sem peso de referência não calcula", () => {
    expect(calcularVariacaoSemanal(registros[0], registros, null)).toBeNull();
  });
});
