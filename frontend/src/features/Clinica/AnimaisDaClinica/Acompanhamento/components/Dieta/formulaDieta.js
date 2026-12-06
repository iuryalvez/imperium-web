import { DIRETRIZ } from "./perfisMetabolicos";

/**
 * Monta a fórmula da necessidade energética de uma dieta como uma lista de trechos, para ser
 * desenhada na tela (FormulaPreview) e no PDF da dieta com o mesmo texto.
 *
 * Cada trecho é `{ texto, sobrescrito?, negrito? }`. A nota de rodapé segue o mesmo formato
 * (ou é `null` quando o tipo de dieta não tem nota).
 *
 * @param {object} params - as mesmas props do FormulaPreview (tipoDieta, isGato, multiplicadorCustom,
 *   potencia, pesoAtual, pesoObjetivo, perfilMetabolicoLabel, hasAdicionalGestacaoCao, numeroFilhotes,
 *   semanaLactacao, fatorRestricao, diretriz, fatorCrescimento).
 * @param {object} [opcoes]
 * @param {(n: number) => string} [opcoes.formatarNumero] - como escrever K e potência quando são números.
 *   O padrão escreve com vírgula decimal (0.75 → "0,75"), igual à tela; o PDF passa o formato pt-BR.
 * @returns {{ formula: Array<{texto: string, sobrescrito?: boolean}>, nota: Array<{texto: string, negrito?: boolean}> | null }}
 */
export const montarFormulaDieta = (
  {
    tipoDieta,
    isGato,
    multiplicadorCustom,
    potencia,
    pesoAtual,
    pesoObjetivo,
    perfilMetabolicoLabel,
    hasAdicionalGestacaoCao,
    numeroFilhotes,
    semanaLactacao,
    fatorRestricao,
    diretriz = DIRETRIZ.NRC,
    fatorCrescimento,
  },
  { formatarNumero = (n) => String(n).replace(".", ",") } = {}
) => {
  const isFediaf = diretriz === DIRETRIZ.FEDIAF;
  const fmt = (v) => (typeof v === "number" ? formatarNumero(v) : v);

  // Valores padrão lidos do rótulo do perfil (ex.: "Cão Inativo (95 × PC^0,75)")
  let defaultK = "K";
  let defaultP = "P";
  if (perfilMetabolicoLabel) {
    const match = perfilMetabolicoLabel.match(/(\d+(?:,\d+)?)\s*×\s*PC\^(\d+(?:,\d+)?)/);
    if (match) {
      defaultK = match[1];
      defaultP = match[2];
    }
  }

  const kFinal = fmt(multiplicadorCustom !== undefined && multiplicadorCustom !== null ? multiplicadorCustom : defaultK);
  const pFinal = fmt(potencia !== undefined && potencia !== null ? potencia : defaultP);

  const pesoFormatado = pesoAtual ? `${pesoAtual}`.replace(".", ",") : "Peso";
  const pesoAlvoFormatado = pesoObjetivo ? `${pesoObjetivo}`.replace(".", ",") : "Peso alvo";

  // p = PCa / PCm, quando há os dois pesos
  let pValor = "p";
  let pFootnote = "Onde p = (Peso Atual / Peso Adulto Estimado)";
  if (tipoDieta === 2 && pesoAtual && pesoObjetivo && pesoObjetivo > 0) {
    pValor = (pesoAtual / pesoObjetivo).toFixed(3).replace(".", ",");
    pFootnote = `Onde p = (${pesoFormatado} / ${pesoObjetivo.toString().replace(".", ",")}) = ${pValor}`;
  }

  const t = (texto) => ({ texto });
  const sup = (texto) => ({ texto, sobrescrito: true });
  const b = (texto) => ({ texto, negrito: true });
  const base = (peso = pesoFormatado) => [t(`${kFinal} × (${peso}kg)`), sup(`${pFinal}`)];

  const montarFormula = () => {
    // Crescimento
    if (tipoDieta === 2) {
      // FEDIAF (2025): cão, Tab. VII-8b; gato, Tab. VII-10 (manutenção × fator da idade)
      if (isFediaf && isGato) {
        const fatorTexto = fatorCrescimento != null ? `${fatorCrescimento}`.replace(".", ",") : "fator";
        return [...base(), t(` × ${fatorTexto}`)];
      }
      if (isFediaf) {
        return [t(`(${kFinal} − 135 × ${pValor}) × (${pesoFormatado}kg)`), sup(`${pFinal}`)];
      }
      if (isGato) {
        return [...base(), t(" × 6,7 × [e"), sup(`-0,189(${pValor})`), t(" - 0,66]")];
      }
      return [...base(), t(" × 3,2 × [e"), sup(`-0,87(${pValor})`), t(" - 0,1]")];
    }

    // Lactação: L varia com a semana
    if (tipoDieta === 3) {
      if (isGato) {
        const cte = numeroFilhotes ? (numeroFilhotes < 3 ? 18 : numeroFilhotes > 4 ? 70 : 60) : "C";
        return [...base(), t(` + (${cte} × ${pesoFormatado}kg × L)`)];
      }
      const nForm = numeroFilhotes && numeroFilhotes <= 4 ? numeroFilhotes : numeroFilhotes ? 4 : "n";
      // m vai do 5º ao 8º filhote (NRC, 2006, Tab. 15-7): acima de 8, fica em 4.
      const mForm = numeroFilhotes && numeroFilhotes > 4 ? Math.min(numeroFilhotes - 4, 4) : numeroFilhotes ? 0 : "m";
      return [...base(), t(` + (${pesoFormatado}kg × ((24 × ${nForm}) + (12 × ${mForm})) × L)`)];
    }

    // Gestação: gata usa K × (PC)^P, sem adicional
    if (tipoDieta === 4) {
      if (!isGato && hasAdicionalGestacaoCao) {
        return [...base(), t(` + 26 × (${pesoFormatado}kg)`)];
      }
      return base();
    }

    // Emagrecimento: sobre o peso alvo
    if (tipoDieta === 5) {
      const fatorTexto =
        fatorRestricao !== undefined && fatorRestricao !== null ? fatorRestricao.toString().replace(".", ",") : "R";
      return [t(`[${kFinal} × (${pesoAlvoFormatado}kg)`), sup(`${pFinal}`), t(`] × ${fatorTexto}`)];
    }

    // Manutenção
    return base();
  };

  const montarNota = () => {
    if (tipoDieta === 2 && !(isFediaf && isGato)) {
      return [t("* "), b(isFediaf ? pFootnote.replace("p =", "r =") : pFootnote)];
    }
    if (tipoDieta === 2 && isFediaf && isGato) {
      return [
        t("* O "),
        b("fator"),
        t(" depende da idade: 2,0–2,5 até 4 meses; 1,75–2,0 de 4 a 9; 1,5 de 9 a 12 (FEDIAF, 2025, Tab. VII-10)."),
      ];
    }
    if (tipoDieta === 3) {
      return [t("* "), b("L"), t(` é o Fator de Lactação, que varia conforme a semana de lactação (${semanaLactacao || "X"}).`)];
    }
    if (tipoDieta === 5) {
      return [t("* Energia calculada sobre o "), b("peso alvo"), t(", fixa em todas as semanas até atingi-lo.")];
    }
    return null;
  };

  return { formula: montarFormula(), nota: montarNota() };
};

/** Junta os trechos em texto corrido; o sobrescrito vira `^`, para o Excel e para leitura. */
export const formulaComoTexto = (trechos) =>
  (trechos || []).map((p) => (p.sobrescrito ? `^${p.texto}` : p.texto)).join("");
