import React from "react";
import dayjs from "dayjs";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceArea,
} from "recharts";
import { colors } from "../../../../../../theme/colors";
import { formatarDataBR } from "../../exportacao/formatacaoExportacao";

const TICKS_ECC = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const formatarPeso = (valor) =>
  typeof valor === "number"
    ? `${valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg`
    : "-";

/**
 * Gráfico de evolução nas avaliações, com o eixo X proporcional à data da consulta.
 * - tipo "ecc": eixo Y fixo de 1 a 9 e a faixa ideal da espécie sombreada.
 * - tipo "peso": peso e peso ideal (tracejado) em kg.
 *
 * @param {"ecc"|"peso"} props.tipo
 * @param {Array} props.pontos - série de montarSeriesEvolucao (ecc ou peso), em ordem cronológica.
 * @param {{y1, y2}} [props.faixaIdeal] - só no ECC (faixaIdealEcc).
 */
const GraficoEvolucao = ({ tipo, pontos, faixaIdeal }) => {
  const isEcc = tipo === "ecc";
  const temPesoIdeal = !isEcc && pontos.some((p) => p.pesoIdeal != null);

  return (
    <div className="w-full h-[240px]" data-testid={`grafico-evolucao-${tipo}`}>
      <ResponsiveContainer>
        <LineChart data={pontos} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={colors.cinza.borda} />
          <XAxis
            dataKey="x"
            type="number"
            scale="time"
            domain={["dataMin", "dataMax"]}
            padding={{ left: 12, right: 12 }}
            tickFormatter={(v) => dayjs(v).format("DD/MM/YY")}
            tick={{ fontSize: 11 }}
            tickCount={4}
            interval="preserveStartEnd"
          />
          {isEcc ? (
            <YAxis domain={[1, 9]} ticks={TICKS_ECC} allowDecimals={false} tick={{ fontSize: 11 }} width={24} />
          ) : (
            <YAxis
              // Limites inteiros, para os ticks não saírem quebrados (15,7; 13,9...)
              domain={[(min) => Math.max(0, Math.floor(min - 0.5)), (max) => Math.ceil(max + 0.5)]}
              tickFormatter={(v) => v.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}
              tick={{ fontSize: 11 }}
              width={36}
            />
          )}
          {isEcc && faixaIdeal && (
            <ReferenceArea
              y1={faixaIdeal.y1}
              y2={faixaIdeal.y2}
              fill={colors.ecc.ideal}
              fillOpacity={0.15}
              stroke="none"
              ifOverflow="hidden"
            />
          )}
          <Tooltip
            labelFormatter={(v) => formatarDataBR(v)}
            formatter={(valor, nome, item) =>
              isEcc ? [item?.payload?.rotulo ?? valor, "ECC"] : [formatarPeso(valor), nome]
            }
          />
          {temPesoIdeal && <Legend verticalAlign="top" height={24} wrapperStyle={{ fontSize: 12 }} />}
          {isEcc ? (
            <Line
              type="linear"
              dataKey="ecc"
              name="ECC"
              stroke={colors.grafico.real}
              strokeWidth={2.5}
              dot={{ r: 4 }}
            />
          ) : (
            <Line
              type="monotone"
              dataKey="peso"
              name="Peso"
              stroke={colors.grafico.real}
              strokeWidth={2.5}
              dot={{ r: 4 }}
            />
          )}
          {temPesoIdeal && (
            <Line
              type="monotone"
              dataKey="pesoIdeal"
              name="Peso ideal"
              stroke={colors.grafico.alvo}
              strokeWidth={2}
              strokeDasharray="5 3"
              dot={{ r: 3 }}
              connectNulls
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GraficoEvolucao;
