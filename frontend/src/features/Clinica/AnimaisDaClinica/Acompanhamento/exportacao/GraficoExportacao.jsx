import React from "react";
import { createRoot } from "react-dom/client";
import { CartesianGrid, Customized, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { colors } from "../../../../../theme/colors";
import { svgParaPng } from "./arquivosExportacao";

// Gráfico dos arquivos exportados: tamanho fixo e sem animação, para virar PNG do mesmo jeito
// em qualquer tela (o gráfico é desenhado fora da área visível e removido em seguida).

export const LARGURA_GRAFICO = 800;
export const ALTURA_GRAFICO = 360;

/** Legenda desenhada dentro do SVG (a <Legend> do Recharts é HTML e não entraria no PNG). */
const LegendaSvg = ({ series }) => (
  <g transform="translate(72, 14)">
    {series.map((s, i) => (
      <g key={s.chave} transform={`translate(${i * 170}, 0)`}>
        <line x1={0} y1={0} x2={22} y2={0} stroke={s.cor || colors.verde.medio} strokeWidth={2.5} strokeDasharray={s.tracejado ? "5 3" : undefined} />
        <text x={28} y={4} fontSize={12} fill="#333333">
          {s.nome}
        </text>
      </g>
    ))}
  </g>
);

const numeroBR = (v, casas = 1) =>
  typeof v === "number" ? v.toLocaleString("pt-BR", { maximumFractionDigits: casas }) : v;

/**
 * @param {object} props.grafico - { pontos: [{ rotulo, ...valores }], series: [{ chave, nome, cor, tracejado }],
 *   unidade, referencia: { valor, rotulo } | null } (montarExportacaoAnimal / montarExportacaoDieta).
 */
export const GraficoExportacao = ({ grafico }) => (
  <LineChart
    width={LARGURA_GRAFICO}
    height={ALTURA_GRAFICO}
    data={grafico.pontos}
    margin={{ top: 34, right: 24, left: 8, bottom: 20 }}
    style={{ fontFamily: "Helvetica, Arial, sans-serif" }}
  >
    <CartesianGrid strokeDasharray="3 3" stroke={colors.cinza.borda} />
    <XAxis dataKey="rotulo" tick={{ fontSize: 12 }} />
    <YAxis
      domain={["auto", "auto"]}
      // kg com uma casa; kcal sem casas (senão "5.272,7" não cabe no eixo)
      tickFormatter={(v) => numeroBR(v, grafico.unidade === "kg" ? 1 : 0)}
      tick={{ fontSize: 12 }}
      width={72}
      label={{ value: grafico.unidade, angle: -90, position: "insideLeft", fontSize: 12 }}
    />
    <Customized component={<LegendaSvg series={grafico.series} />} />
    {grafico.referencia && (
      <ReferenceLine
        y={grafico.referencia.valor}
        stroke={colors.grafico.alvo}
        strokeDasharray="6 4"
        label={{
          value: `${grafico.referencia.rotulo} ${numeroBR(grafico.referencia.valor)} ${grafico.unidade}`,
          position: "insideBottomRight",
          fontSize: 11,
          fill: colors.grafico.alvo,
        }}
      />
    )}
    {grafico.series.map((s) => (
      <Line
        key={s.chave}
        type="monotone"
        dataKey={s.chave}
        name={s.nome}
        stroke={s.cor || colors.verde.medio}
        strokeWidth={2.5}
        strokeDasharray={s.tracejado ? "5 3" : undefined}
        dot={{ r: 3.5 }}
        connectNulls
        isAnimationActive={false}
      />
    ))}
  </LineChart>
);

const esperarQuadro = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));

/**
 * Desenha o gráfico fora da tela, converte em PNG e limpa.
 * @returns {Promise<{ dataUrl, largura, altura } | null>} null se o gráfico não renderizar.
 */
export const renderizarGraficoPng = async (grafico) => {
  if (!grafico?.pontos?.length) return null;
  const conteiner = document.createElement("div");
  conteiner.setAttribute("aria-hidden", "true");
  Object.assign(conteiner.style, { position: "fixed", left: "-10000px", top: "0", width: `${LARGURA_GRAFICO}px`, background: "#FFFFFF" });
  document.body.appendChild(conteiner);
  const raiz = createRoot(conteiner);
  try {
    raiz.render(<GraficoExportacao grafico={grafico} />);
    // Espera o React montar e o Recharts desenhar o SVG
    let svg = null;
    for (let i = 0; i < 10 && !svg; i++) {
      await esperarQuadro();
      svg = conteiner.querySelector("svg.recharts-surface");
    }
    return svg ? await svgParaPng(svg) : null;
  } finally {
    raiz.unmount();
    conteiner.remove();
  }
};
