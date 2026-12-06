// Regras dos perfis metabólicos no formulário de dieta: diretriz, espécie, perfil padrão por tipo de dieta
// e o fator de crescimento do gato filhote pela FEDIAF. Espelha o backend (DiretrizNutricional e PerfilMetabolico).

export const DIRETRIZ = { NRC: 1, FEDIAF: 2 };

export const OPCOES_DIRETRIZ = [
  { value: DIRETRIZ.NRC, label: "NRC (2006)" },
  { value: DIRETRIZ.FEDIAF, label: "FEDIAF (2025)" },
];

export const TIPO_DIETA = { MANUTENCAO: 1, CRESCIMENTO: 2, LACTACAO: 3, GESTACAO: 4, EMAGRECIMENTO: 5 };

export const ESPECIE = { CAO: 1, GATO: 2 };

// Perfil sem a lista de diretrizes (resposta antiga) é do NRC, como no backend.
export const pertenceADiretriz = (perfil, diretriz) =>
  (perfil?.diretrizes?.length ? perfil.diretrizes : [DIRETRIZ.NRC]).includes(diretriz ?? DIRETRIZ.NRC);

/**
 * Perfis que aparecem para o tipo de dieta, a espécie e a diretriz escolhidos.
 * Na lactação do cão e na gestação, os perfis de manutenção também entram (a base da equação é a manutenção).
 * O perfil já selecionado continua na lista, para a edição não perder o valor.
 */
export const filtrarPerfis = (perfis, { tipoDieta, especie, diretriz, perfilAtual }) =>
  (perfis || []).filter((p) => {
    if (perfilAtual && p.value === perfilAtual) return true;
    if (p.especie !== especie) return false;
    if (!pertenceADiretriz(p, diretriz)) return false;

    let dietaMatch = p.tiposDieta?.includes(tipoDieta);
    if (tipoDieta === TIPO_DIETA.LACTACAO && especie === ESPECIE.CAO) {
      dietaMatch = dietaMatch || p.tiposDieta?.includes(TIPO_DIETA.MANUTENCAO);
    }
    if (tipoDieta === TIPO_DIETA.GESTACAO) {
      dietaMatch = dietaMatch || p.tiposDieta?.includes(TIPO_DIETA.MANUTENCAO);
    }
    return !!dietaMatch;
  });

/**
 * Perfil padrão do tipo de dieta (lactação e gestação): o perfil próprio daquele tipo, da espécie e da
 * diretriz, com K preenchido. Exemplo: cadela gestante → 130 no NRC e 132 na FEDIAF.
 */
export const perfilPadrao = (perfis, { tipoDieta, especie, diretriz }) =>
  (perfis || []).find(
    (p) =>
      p.especie === especie &&
      p.k != null &&
      p.tiposDieta?.length === 1 &&
      p.tiposDieta[0] === tipoDieta &&
      pertenceADiretriz(p, diretriz),
  )?.value;

// Perfil base sugerido no emagrecimento. NRC: Cão inativo (95) e Gato doméstico magro ou ideal (100).
// FEDIAF: os perfis com o mesmo K, Cão com atividade baixa (95) e Gato ativo (100).
export const PERFIL_SUGERIDO_EMAGRECIMENTO = {
  [DIRETRIZ.NRC]: { [ESPECIE.CAO]: 8, [ESPECIE.GATO]: 2 },
  [DIRETRIZ.FEDIAF]: { [ESPECIE.CAO]: 23, [ESPECIE.GATO]: 31 },
};

/** Idade em meses completos (igual ao backend), ou null sem data de nascimento. */
export const idadeEmMeses = (nascimento, referencia = new Date()) => {
  if (!nascimento) return null;
  const n = new Date(nascimento);
  if (Number.isNaN(n.getTime())) return null;
  let meses = (referencia.getFullYear() - n.getFullYear()) * 12 + referencia.getMonth() - n.getMonth();
  if (referencia.getDate() < n.getDate()) meses -= 1;
  return Math.max(meses, 0);
};

/**
 * Faixa do fator de crescimento do gato pela idade (FEDIAF, 2025, Tab. VII-10) e o centro usado como padrão:
 * até 4 meses 2,0–2,5 (2,25); de 4 a 9 meses 1,75–2,0 (1,875); de 9 a 12 meses 1,5. Acima de 12 meses, null.
 */
export const faixaFatorCrescimentoGato = (meses) => {
  if (meses == null || meses > 12) return null;
  if (meses <= 4) return { minimo: 2.0, maximo: 2.5, padrao: 2.25, idade: "até 4 meses" };
  if (meses <= 9) return { minimo: 1.75, maximo: 2.0, padrao: 1.875, idade: "de 4 a 9 meses" };
  return { minimo: 1.5, maximo: 1.5, padrao: 1.5, idade: "de 9 a 12 meses" };
};
