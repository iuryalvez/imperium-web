import React from "react";
import { render } from "@testing-library/react";
import FormulaPreview from "./FormulaPreview";

// Testes de caracterização: fixam o texto que o FormulaPreview mostra hoje,
// para a fórmula poder ser extraída para uma função pura (usada também no PDF) sem mudar a tela.

const renderizar = (props) => {
  const { container } = render(<FormulaPreview {...props} />);
  const blocos = container.firstChild.children;
  return {
    formula: blocos[1].textContent,
    sobrescritos: Array.from(blocos[1].querySelectorAll("sup")).map((s) => s.textContent),
    nota: blocos[2] ? blocos[2].textContent : null,
    negrito: blocos[2] ? Array.from(blocos[2].querySelectorAll("strong")).map((s) => s.textContent) : [],
  };
};

describe("FormulaPreview", () => {
  it("manutenção usa K e P do rótulo do perfil quando não há valores", () => {
    const r = renderizar({ tipoDieta: 1, pesoAtual: 10.5, perfilMetabolicoLabel: "Cão Inativo (95 × PC^0,75)" });
    expect(r.formula).toBe("95 × (10,5kg)0,75");
    expect(r.sobrescritos).toEqual(["0,75"]);
    expect(r.nota).toBeNull();
  });

  it("manutenção sem peso nem perfil mostra os símbolos", () => {
    expect(renderizar({ tipoDieta: 1 }).formula).toBe("K × (Pesokg)P");
  });

  it("manutenção usa K e potência informados", () => {
    expect(renderizar({ tipoDieta: 1, multiplicadorCustom: 130, potencia: 0.75, pesoAtual: 20 }).formula).toBe("130 × (20kg)0.75");
  });

  it("crescimento de cão (NRC) mostra p calculado e a nota", () => {
    const r = renderizar({ tipoDieta: 2, multiplicadorCustom: 130, potencia: 0.75, pesoAtual: 5, pesoObjetivo: 20 });
    expect(r.formula).toBe("130 × (5kg)0.75 × 3,2 × [e-0,87(0,250) - 0,1]");
    expect(r.sobrescritos).toEqual(["0.75", "-0,87(0,250)"]);
    expect(r.nota).toBe("* Onde p = (5 / 20) = 0,250");
  });

  it("crescimento de gato (NRC) sem peso adulto mantém p simbólico", () => {
    const r = renderizar({ tipoDieta: 2, isGato: true, multiplicadorCustom: 100, potencia: 0.67, pesoAtual: 2 });
    expect(r.formula).toBe("100 × (2kg)0.67 × 6,7 × [e-0,189(p) - 0,66]");
    expect(r.nota).toBe("* Onde p = (Peso Atual / Peso Adulto Estimado)");
  });

  it("crescimento de cão (FEDIAF) troca p por r na nota", () => {
    const r = renderizar({ tipoDieta: 2, diretriz: 2, multiplicadorCustom: 254.1, potencia: 0.75, pesoAtual: 5, pesoObjetivo: 20 });
    expect(r.formula).toBe("(254.1 − 135 × 0,250) × (5kg)0.75");
    expect(r.nota).toBe("* Onde r = (5 / 20) = 0,250");
    expect(r.negrito).toEqual(["Onde r = (5 / 20) = 0,250"]);
  });

  it("crescimento de gato (FEDIAF) usa o fator da idade", () => {
    const r = renderizar({ tipoDieta: 2, diretriz: 2, isGato: true, multiplicadorCustom: 100, potencia: 0.67, pesoAtual: 2, fatorCrescimento: 1.75 });
    expect(r.formula).toBe("100 × (2kg)0.67 × 1,75");
    expect(r.nota).toBe("* O fator depende da idade: 2,0–2,5 até 4 meses; 1,75–2,0 de 4 a 9; 1,5 de 9 a 12 (FEDIAF, 2025, Tab. VII-10).");
    expect(r.negrito).toEqual(["fator"]);
  });

  it("lactação de cadela com 6 filhotes", () => {
    const r = renderizar({ tipoDieta: 3, multiplicadorCustom: 145, potencia: 0.75, pesoAtual: 25, numeroFilhotes: 6, semanaLactacao: 2 });
    expect(r.formula).toBe("145 × (25kg)0.75 + (25kg × ((24 × 4) + (12 × 2)) × L)");
    expect(r.nota).toBe("* L é o Fator de Lactação, que varia conforme a semana de lactação (2).");
  });

  it("lactação de cadela com 10 filhotes limita m a 4", () => {
    expect(renderizar({ tipoDieta: 3, multiplicadorCustom: 145, potencia: 0.75, pesoAtual: 25, numeroFilhotes: 10 }).formula)
      .toBe("145 × (25kg)0.75 + (25kg × ((24 × 4) + (12 × 4)) × L)");
  });

  it("lactação sem filhotes mostra n, m e X", () => {
    const r = renderizar({ tipoDieta: 3, pesoAtual: 25 });
    expect(r.formula).toBe("K × (25kg)P + (25kg × ((24 × n) + (12 × m)) × L)");
    expect(r.nota).toBe("* L é o Fator de Lactação, que varia conforme a semana de lactação (X).");
  });

  it("lactação de gata usa a constante pelo número de filhotes", () => {
    expect(renderizar({ tipoDieta: 3, isGato: true, multiplicadorCustom: 100, potencia: 0.67, pesoAtual: 4, numeroFilhotes: 2 }).formula)
      .toBe("100 × (4kg)0.67 + (18 × 4kg × L)");
    expect(renderizar({ tipoDieta: 3, isGato: true, multiplicadorCustom: 100, potencia: 0.67, pesoAtual: 4, numeroFilhotes: 4 }).formula)
      .toBe("100 × (4kg)0.67 + (60 × 4kg × L)");
    expect(renderizar({ tipoDieta: 3, isGato: true, multiplicadorCustom: 100, potencia: 0.67, pesoAtual: 4, numeroFilhotes: 5 }).formula)
      .toBe("100 × (4kg)0.67 + (70 × 4kg × L)");
  });

  it("gestação de cadela com adicional", () => {
    const r = renderizar({ tipoDieta: 4, multiplicadorCustom: 130, potencia: 0.75, pesoAtual: 20, hasAdicionalGestacaoCao: true });
    expect(r.formula).toBe("130 × (20kg)0.75 + 26 × (20kg)");
    expect(r.nota).toBeNull();
  });

  it("gestação de gata ignora o adicional", () => {
    expect(renderizar({ tipoDieta: 4, isGato: true, multiplicadorCustom: 140, potencia: 0.67, pesoAtual: 4, hasAdicionalGestacaoCao: true }).formula)
      .toBe("140 × (4kg)0.67");
  });

  it("emagrecimento usa o peso alvo e o fator de restrição", () => {
    const r = renderizar({ tipoDieta: 5, multiplicadorCustom: 95, potencia: 0.75, pesoAtual: 30, pesoObjetivo: 24.5, fatorRestricao: 0.6 });
    expect(r.formula).toBe("[95 × (24,5kg)0.75] × 0,6");
    expect(r.nota).toBe("* Energia calculada sobre o peso alvo, fixa em todas as semanas até atingi-lo.");
    expect(r.negrito).toEqual(["peso alvo"]);
  });

  it("emagrecimento sem dados mostra R e Peso alvo", () => {
    expect(renderizar({ tipoDieta: 5 }).formula).toBe("[K × (Peso alvokg)P] × R");
  });
});
