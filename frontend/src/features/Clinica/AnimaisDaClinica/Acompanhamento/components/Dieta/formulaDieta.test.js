import { montarFormulaDieta, formulaComoTexto } from "./formulaDieta";

describe("montarFormulaDieta", () => {
  test("escreve K e a potência com vírgula decimal", () => {
    const { formula } = montarFormulaDieta({
      tipoDieta: 1,
      isGato: false,
      multiplicadorCustom: 130,
      potencia: 0.75,
      pesoAtual: 10,
    });
    expect(formulaComoTexto(formula)).toBe("130 × (10kg)^0,75");
    expect(formulaComoTexto(formula)).not.toContain(".");
  });
});
