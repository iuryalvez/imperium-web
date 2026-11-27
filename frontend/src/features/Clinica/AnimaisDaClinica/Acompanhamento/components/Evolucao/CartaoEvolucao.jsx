import React, { useMemo, useState } from "react";
import { Card, Segmented, Typography } from "antd";
import GraficoEvolucao from "./GraficoEvolucao";
import { MINIMO_PONTOS_EVOLUCAO, faixaIdealEcc, montarSeriesEvolucao } from "./seriesEvolucao";
import { ehGato } from "../../exportacao/rotulosExportacao";

const { Title, Text } = Typography;

const OPCOES = [
  { label: "ECC", value: "ecc" },
  { label: "Peso", value: "peso" },
];

const AVISOS = {
  ecc: "São necessárias ao menos duas avaliações com ECC para ver a evolução.",
  peso: "São necessárias ao menos duas avaliações para ver a evolução do peso.",
};

/**
 * Cartão "Evolução" do acompanhamento (RF70): ECC e peso nas avaliações, um de cada vez,
 * para ocupar a altura de um gráfico só na coluna lateral. Só leitura: todos os perfis veem.
 *
 * @param {object} props.historico - AnimalCompletoDto do acompanhamento.
 */
const CartaoEvolucao = ({ historico }) => {
  const [aba, setAba] = useState("ecc");
  const series = useMemo(() => montarSeriesEvolucao(historico), [historico]);
  const pontos = series[aba];
  const isGato = ehGato(historico?.especie);

  return (
    <Card className="shadow-sm border-cinza-desativado" styles={{ body: { padding: "16px 24px" } }}>
      <div className="flex flex-wrap justify-between items-center mb-3 gap-3">
        <Title level={4} className="text-verde-escuro m-0">
          Evolução
        </Title>
        <Segmented options={OPCOES} value={aba} onChange={setAba} aria-label="Gráfico de evolução" />
      </div>

      {pontos.length >= MINIMO_PONTOS_EVOLUCAO ? (
        <>
          <GraficoEvolucao
            tipo={aba}
            pontos={pontos}
            faixaIdeal={aba === "ecc" ? faixaIdealEcc(historico?.especie) : undefined}
          />
          {/* Legenda da faixa fora do gráfico: dentro, o rótulo ficaria sobre os pontos */}
          {aba === "ecc" && (
            <Text type="secondary" className="text-xs">
              Faixa verde: ECC ideal ({isGato ? "5" : "4 e 5"}, WSAVA). Toque ou passe o mouse num ponto para ver a classificação.
            </Text>
          )}
        </>
      ) : (
        <Text type="secondary">{AVISOS[aba]}</Text>
      )}
    </Card>
  );
};

export default CartaoEvolucao;
