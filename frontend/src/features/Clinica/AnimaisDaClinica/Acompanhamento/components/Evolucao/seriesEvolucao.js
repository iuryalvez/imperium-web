import dayjs from "dayjs";
import { ehGato, rotuloEcc } from "../../exportacao/rotulosExportacao";

// Séries de evolução do ECC e do peso nas avaliações, usadas pelo cartão "Evolução" da tela
// e pelos gráficos do PDF e do Excel do paciente. Funções puras, sem React.

/** Com menos pontos que isso o gráfico seria um ponto solto: a tela mostra um aviso e o arquivo não traz o gráfico. */
export const MINIMO_PONTOS_EVOLUCAO = 2;

/**
 * Faixa ideal do ECC sombreada no gráfico (WSAVA): 4–5 no cão e só 5 no gato.
 * Vai meio ponto para cada lado, para o gato não ficar com uma faixa de altura zero.
 */
export const faixaIdealEcc = (especie) => (ehGato(especie) ? { y1: 4.5, y2: 5.5 } : { y1: 3.5, y2: 5.5 });

/**
 * Séries em ordem cronológica, com `x` em milissegundos para o eixo proporcional ao tempo.
 * Entram as consultas com avaliação e não canceladas. No ECC, só as avaliações com ECC
 * (no cão ele é opcional): a avaliação sem ECC fica fora do ECC e continua no peso.
 *
 * @param {object} historico - AnimalCompletoDto (GET acompanhamentos/{id}/historico-completo).
 * @returns {{ ecc: Array<{x, data, ecc, rotulo}>, peso: Array<{x, data, peso, pesoIdeal}> }}
 */
export const montarSeriesEvolucao = (historico) => {
  const especie = historico?.especie;
  const avaliadas = (historico?.consultas || [])
    .filter((c) => c.avaliacao && c.status !== "Cancelada")
    .map((c) => ({ ...c, x: dayjs(c.dataConsulta).valueOf() }))
    .sort((a, b) => a.x - b.x);

  const peso = avaliadas
    .filter((c) => typeof c.avaliacao.peso === "number")
    .map((c) => ({ x: c.x, data: c.dataConsulta, peso: c.avaliacao.peso, pesoIdeal: c.avaliacao.pesoIdeal ?? null }));

  const ecc = avaliadas
    .filter((c) => c.avaliacao.condicaoCorporal)
    .map((c) => ({
      x: c.x,
      data: c.dataConsulta,
      ecc: c.avaliacao.condicaoCorporal,
      rotulo: rotuloEcc(c.avaliacao.condicaoCorporal, especie),
    }));

  return { ecc, peso };
};
