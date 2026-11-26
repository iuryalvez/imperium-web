import React from "react";
import { colors } from "../../../../../../../theme/colors";
import { montarFormulaDieta } from "../formulaDieta";

// Desenha os trechos de montarFormulaDieta (sobrescrito em <sup>, negrito em <strong>)
const renderTrechos = (trechos) =>
  trechos.map((p, i) => {
    if (p.sobrescrito) return <sup key={i}>{p.texto}</sup>;
    if (p.negrito) return <strong key={i}>{p.texto}</strong>;
    return <React.Fragment key={i}>{p.texto}</React.Fragment>;
  });

/**
 * Mostra a fórmula da necessidade energética com os valores da dieta.
 * O texto vem de montarFormulaDieta (formulaDieta.js), o mesmo usado no PDF da dieta.
 */
const FormulaPreview = (props) => {
  const { formula, nota } = montarFormulaDieta(props);

  return (
    <div
      className="p-3 rounded-md mb-4 font-mono text-sm shadow-sm"
      style={{
        backgroundColor: colors.verde.fraco,
        borderColor: colors.verde.claro,
        borderWidth: 1,
        borderStyle: "solid",
        color: colors.verde.escuro,
      }}
    >
      <div className="font-semibold mb-2" style={{ fontSize: "0.8rem", textTransform: "uppercase" }}>
        Fórmula de Cálculo da Necessidade Energética:
      </div>
      <div className="text-base text-center break-words">
        {renderTrechos(formula)}
      </div>
      {nota && (
        <div className="mt-2 text-xs text-center opacity-80 font-sans">
          {renderTrechos(nota)}
        </div>
      )}
    </div>
  );
};

export default FormulaPreview;
