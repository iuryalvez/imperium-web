import { DESCRICOES_ECC } from "../components/Avaliacao/SeletorCondicaoCorporal/descricoesEcc";

// Rótulos em texto dos valores que o historico-completo traz como código (espécie, sexo, ECC...).

export const ehGato = (especie) => `${especie || ""}`.toLowerCase() === "gato";

export const rotuloEspecie = (especie) => {
  if (!especie) return null;
  return ehGato(especie) ? "Gato" : "Cão";
};

export const rotuloSexo = (sexo) => {
  if (!sexo) return null;
  if (sexo === "Femea") return "Fêmea";
  return sexo;
};

const GRAUS_ATIVIDADE = { 1: "Inativo", 2: "Moderado", 3: "Alto" };
export const rotuloGrauAtividade = (grau) => GRAUS_ATIVIDADE[grau] ?? null;

/** ECC com a classe da espécie, no formato da ficha do animal: 6 → "6 - Sobrepeso". */
export const rotuloEcc = (escore, especie) => {
  if (!escore) return null;
  const classe = DESCRICOES_ECC[ehGato(especie) ? "gato" : "cao"]?.[escore]?.classe;
  return classe ? `${escore} - ${classe}` : `${escore}`;
};

/** Situação reprodutiva registrada na avaliação, ou null quando não há. */
export const rotuloReprodutivo = (avaliacao) => {
  if (!avaliacao) return null;
  if (avaliacao.isGestante) {
    return avaliacao.semanaGestacao ? `Gestante (semana ${avaliacao.semanaGestacao})` : "Gestante";
  }
  if (avaliacao.isLactanteNumeroFilhotes > 0) {
    const semana = avaliacao.semanaLactacao ? `, semana ${avaliacao.semanaLactacao}` : "";
    return `Lactante (${avaliacao.isLactanteNumeroFilhotes} filhote(s)${semana})`;
  }
  return null;
};

export const TIPO_EMAGRECIMENTO = 5;
export const TIPO_LACTACAO = 3;
