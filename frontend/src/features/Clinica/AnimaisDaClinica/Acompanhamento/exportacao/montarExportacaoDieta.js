import { montarFormulaDieta } from "../components/Dieta/formulaDieta";
import { colors } from "../../../../../theme/colors";
import { arredondar, formatarNumeroLivreBR, simNao } from "./formatacaoExportacao";
import {
  ehGato,
  rotuloEcc,
  rotuloEspecie,
  rotuloSexo,
  TIPO_EMAGRECIMENTO,
  TIPO_LACTACAO,
} from "./rotulosExportacao";

const RACAO_NAO_INFORMADA = "Ração não informada";

/** Texto do aviso do emagrecimento, o mesmo da tela de detalhes da dieta. */
export const AVISO_ALVO_EMAGRECIMENTO =
  "As semanas depois do alvo mostram a energia de manutenção do peso alvo. Aumente a quantidade de ração aos poucos até esse valor e reavalie o animal (Guimarães e Tudury, 2006; Carciofi, 2013).";

const lerPrevisoes = (dieta) => {
  if (!dieta?.previsoesJson) return [];
  try {
    const lista = JSON.parse(dieta.previsoesJson);
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
};

/**
 * Perda real por semana de um registro, como na tela: compara com o último peso registrado antes
 * dele (ou com o peso inicial da dieta) e divide pelas semanas entre os dois.
 */
export const calcularVariacaoSemanal = (registro, registros, pesoInicial) => {
  const anterior = (registros || [])
    .filter((r) => r.semana < registro.semana)
    .sort((a, b) => b.semana - a.semana)[0];
  const pesoBase = anterior ? anterior.pesoReal : pesoInicial;
  if (!pesoBase) return null;
  const semanas = Math.max(registro.semana - (anterior ? anterior.semana : 0), 1);
  const kg = (pesoBase - registro.pesoReal) / semanas;
  return { kg: arredondar(kg, 3), percentual: arredondar((kg / pesoBase) * 100, 2) };
};

/**
 * Conteúdo da exportação de uma dieta (PDF e Excel): dados do animal, orientação ao tutor,
 * anexo técnico com a fórmula, previsão semanal, pesagens e a série do gráfico semanal.
 *
 * @param {object} historico - AnimalCompletoDto.
 * @param {object} consulta - a consulta (ConsultaDetalhadaDto) cuja avaliação gerou a dieta.
 * @param {object} dieta - DietaResumidaDto da avaliação.
 */
export const montarExportacaoDieta = (historico, consulta, dieta) => {
  const animal = historico || {};
  const avaliacao = consulta?.avaliacao || {};
  const especie = animal.especie;
  const isGato = ehGato(especie);
  const isEmagrecimento = dieta.tipoDieta === TIPO_EMAGRECIMENTO;
  const isLactacao = dieta.tipoDieta === TIPO_LACTACAO;

  const kcal = dieta.necessidadeEnergeticaKcal ?? 0;
  const gramas = dieta.quantidadeAlimentoGramas ?? 0;
  const temRacao = dieta.racaoUtilizada && dieta.racaoUtilizada !== RACAO_NAO_INFORMADA;
  const gramasPorKcal = temRacao && kcal > 0 ? gramas / kcal : null;
  const pesoAlvo = dieta.pesoObjetivo ?? dieta.pesoIdeal ?? null;

  const tutor = (animal.tutores || []).find((t) => t.id === consulta?.tutorId);

  const dadosAnimal = [
    { rotulo: "Animal", valor: animal.nome },
    { rotulo: "Espécie", valor: rotuloEspecie(especie) },
    { rotulo: "Raça", valor: animal.raca?.nome },
    { rotulo: "Sexo", valor: rotuloSexo(animal.sexo) },
    { rotulo: "Idade", valor: animal.idadeFormatada },
    { rotulo: "Tutor", valor: tutor?.nome },
    { rotulo: "Data da avaliação", valor: consulta?.dataConsulta, tipo: "data" },
    { rotulo: "Peso na avaliação", valor: avaliacao.peso, tipo: "numero", casas: 2, sufixo: "kg" },
    { rotulo: "ECC na avaliação", valor: rotuloEcc(avaliacao.condicaoCorporal, especie) },
  ];

  const orientacao = [
    { rotulo: "Ração", valor: dieta.racaoUtilizada },
    { rotulo: "Quantidade por dia", valor: temRacao ? gramas : null, tipo: "numero", casas: 2, sufixo: "g" },
    { rotulo: "Energia por dia", valor: kcal, tipo: "numero", casas: 2, sufixo: "kcal" },
    { rotulo: "Tipo de dieta", valor: dieta.tipoDietaLabel },
    ...(isEmagrecimento ? [{ rotulo: "Peso alvo", valor: pesoAlvo, tipo: "numero", casas: 2, sufixo: "kg" }] : []),
    ...(dieta.duracaoEstimada ? [{ rotulo: "Duração do plano", valor: `${dieta.duracaoEstimada} semanas` }] : []),
    { rotulo: "Situação", valor: dieta.statusLabel },
    { rotulo: "Início", valor: dieta.dataInicio, tipo: "data" },
    ...(dieta.dataConclusao ? [{ rotulo: "Conclusão", valor: dieta.dataConclusao, tipo: "data" }] : []),
  ];

  const tecnico = [
    { rotulo: "Diretriz", valor: dieta.diretrizLabel },
    { rotulo: "Perfil metabólico", valor: dieta.perfilNutricional },
    { rotulo: "Multiplicador (K)", valor: dieta.fatorK, tipo: "numero", casas: 2 },
    { rotulo: "Potência", valor: dieta.expoente, tipo: "numero", casas: 2 },
    ...(dieta.fatorCrescimento != null ? [{ rotulo: "Fator de crescimento", valor: dieta.fatorCrescimento, tipo: "numero", casas: 2 }] : []),
    ...(dieta.pesoAtual != null ? [{ rotulo: "Peso usado no cálculo", valor: dieta.pesoAtual, tipo: "numero", casas: 2, sufixo: "kg" }] : []),
    ...(dieta.tipoDieta === 2 && dieta.pesoObjetivo != null
      ? [{ rotulo: "Peso adulto estimado", valor: dieta.pesoObjetivo, tipo: "numero", casas: 2, sufixo: "kg" }]
      : []),
    ...(dieta.tipoDieta === 4 && !isGato ? [{ rotulo: "Adicional de gestação", valor: simNao(dieta.hasAdicionalGestacaoCao) }] : []),
    ...(dieta.semanaGestacao ? [{ rotulo: "Semana de gestação", valor: dieta.semanaGestacao, tipo: "numero", casas: 0 }] : []),
    ...(dieta.numeroFilhotes ? [{ rotulo: "Número de filhotes", valor: dieta.numeroFilhotes, tipo: "numero", casas: 0 }] : []),
    ...(dieta.semanaLactacao ? [{ rotulo: "Semana de lactação", valor: dieta.semanaLactacao, tipo: "numero", casas: 0 }] : []),
    ...(isEmagrecimento
      ? [
          { rotulo: "Nível de restrição", valor: dieta.nivelRestricaoLabel },
          { rotulo: "Fator de restrição", valor: dieta.fatorRestricao, tipo: "numero", casas: 2 },
          { rotulo: "Perda semanal prevista", valor: dieta.percentualPerdaSemanal, tipo: "numero", casas: 1, sufixo: "%" },
          { rotulo: "Perda semanal prevista (kg)", valor: dieta.perdaSemanalKg, tipo: "numero", casas: 3, sufixo: "kg" },
        ]
      : []),
    { rotulo: "Valores alterados pelo profissional", valor: simNao(dieta.isCustomizado) },
  ];

  // Mesma chamada do FormulaPreview em DetalhesDieta, com K e potência em pt-BR
  const formula = montarFormulaDieta(
    {
      tipoDieta: dieta.tipoDieta,
      isGato,
      multiplicadorCustom: dieta.fatorK,
      potencia: dieta.expoente,
      pesoAtual: dieta.pesoAtual,
      pesoObjetivo: dieta.pesoObjetivo,
      perfilMetabolicoLabel: dieta.perfilNutricional,
      hasAdicionalGestacaoCao: dieta.hasAdicionalGestacaoCao,
      numeroFilhotes: dieta.numeroFilhotes,
      semanaLactacao: dieta.semanaLactacao,
      fatorRestricao: dieta.fatorRestricao,
      diretriz: dieta.diretriz,
      fatorCrescimento: dieta.fatorCrescimento,
    },
    { formatarNumero: formatarNumeroLivreBR }
  );

  const registros = [...(dieta.registrosPeso || [])].sort((a, b) => a.semana - b.semana);
  const previsoes = lerPrevisoes(dieta);

  const linhasPrevisao = previsoes.map((p) => {
    const registro = registros.find((r) => r.semana === p.semana);
    const variacao = registro ? calcularVariacaoSemanal(registro, registros, dieta.pesoAtual) : null;
    return {
      semana: p.semana,
      pesoProjetado: isEmagrecimento ? (p.alvoAtingido ? "Alvo atingido" : p.pesoProjetado) : null,
      kcal: p.kcal,
      gramas: gramasPorKcal != null && typeof p.kcal === "number" ? arredondar(p.kcal * gramasPorKcal, 2) : null,
      pesoReal: registro ? registro.pesoReal : null,
      variacaoKg: variacao ? variacao.kg : null,
      variacaoPercentual: variacao ? variacao.percentual : null,
    };
  });

  const colunasPrevisao = [
    { titulo: "Semana", chave: "semana", tipo: "numero", casas: 0 },
    ...(isEmagrecimento ? [{ titulo: "Peso previsto (kg)", chave: "pesoProjetado", tipo: "numero", casas: 2 }] : []),
    { titulo: "Energia (kcal/dia)", chave: "kcal", tipo: "numero", casas: 2 },
    { titulo: "Ração (g/dia)", chave: "gramas", tipo: "numero", casas: 1 },
    ...(isEmagrecimento
      ? [
          { titulo: "Peso real (kg)", chave: "pesoReal", tipo: "numero", casas: 2 },
          { titulo: "Perda real (kg/sem)", chave: "variacaoKg", tipo: "numero", casas: 2 },
          { titulo: "Perda real (%/sem)", chave: "variacaoPercentual", tipo: "numero", casas: 1 },
        ]
      : []),
  ];

  const pesagens = registros.map((r) => {
    const variacao = calcularVariacaoSemanal(r, registros, dieta.pesoAtual);
    return {
      semana: r.semana,
      data: r.dataRegistro,
      pesoReal: r.pesoReal,
      variacaoKg: variacao ? variacao.kg : null,
      variacaoPercentual: variacao ? variacao.percentual : null,
      observacao: r.observacao || null,
    };
  });

  const colunasPesagens = [
    { titulo: "Semana", chave: "semana", tipo: "numero", casas: 0 },
    { titulo: "Data", chave: "data", tipo: "data" },
    { titulo: "Peso real (kg)", chave: "pesoReal", tipo: "numero", casas: 2 },
    { titulo: "Perda (kg/sem)", chave: "variacaoKg", tipo: "numero", casas: 2 },
    { titulo: "Perda (%/sem)", chave: "variacaoPercentual", tipo: "numero", casas: 1 },
    { titulo: "Observação", chave: "observacao" },
  ];

  // Gráfico semanal: peso previsto x real no emagrecimento; energia por semana na lactação
  let grafico = null;
  if (isEmagrecimento && previsoes.length > 0) {
    const pontos = [];
    if (typeof dieta.pesoAtual === "number") {
      pontos.push({ rotulo: "Início", estimado: dieta.pesoAtual, real: dieta.pesoAtual });
    }
    previsoes.forEach((p) => {
      const registro = registros.find((r) => r.semana === p.semana);
      pontos.push({ rotulo: `S${p.semana}`, estimado: p.pesoProjetado, real: registro ? registro.pesoReal : null });
    });
    grafico = {
      tipo: "peso",
      titulo: "Evolução do peso: previsto x real",
      aba: "Gráfico",
      unidade: "kg",
      pontos,
      series: [
        { chave: "estimado", nome: "Peso previsto", cor: colors.verde.claro, tracejado: true },
        { chave: "real", nome: "Peso real", cor: colors.grafico.real },
      ],
      referencia: typeof pesoAlvo === "number" && pesoAlvo > 0 ? { valor: pesoAlvo, rotulo: "Alvo" } : null,
    };
  } else if (isLactacao && previsoes.length >= 2) {
    // Com uma semana só (fim da lactação) o gráfico seria um ponto solto: a tabela basta
    grafico = {
      tipo: "energia",
      titulo: "Energia por semana de lactação",
      aba: "Gráfico",
      unidade: "kcal/dia",
      pontos: previsoes.map((p) => ({ rotulo: `S${p.semana}`, kcal: p.kcal })),
      series: [{ chave: "kcal", nome: "Energia (kcal/dia)", cor: colors.verde.medio }],
      referencia: null,
    };
  }

  // Tabela da série na aba do gráfico no Excel
  if (grafico) {
    grafico.tabela = {
      colunas: [
        { titulo: "Semana", chave: "rotulo" },
        ...grafico.series.map((s) => ({ titulo: `${s.nome} (${grafico.unidade})`, chave: s.chave, tipo: "numero", casas: 2 })),
      ],
      linhas: grafico.pontos,
    };
  }

  const avisos = [];
  if (isEmagrecimento) avisos.push(AVISO_ALVO_EMAGRECIMENTO);

  return {
    nomeAnimal: animal.nome || "",
    tipoDietaLabel: dieta.tipoDietaLabel || "",
    titulo: `Prescrição dietética: ${animal.nome || ""}`,
    dadosAnimal,
    orientacao,
    observacoes: dieta.observacoes || null,
    avisos,
    tecnico,
    formula,
    previsao: { colunas: colunasPrevisao, linhas: linhasPrevisao },
    pesagens: { colunas: colunasPesagens, linhas: pesagens },
    graficos: grafico ? [grafico] : [],
  };
};
