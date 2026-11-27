import { simNao } from "./formatacaoExportacao";
import { ehGato, rotuloEcc, rotuloEspecie, rotuloGrauAtividade, rotuloReprodutivo, rotuloSexo } from "./rotulosExportacao";
import { formatarTelefone } from "../../../../../utils/formatters";
import { colors } from "../../../../../theme/colors";
import { MINIMO_PONTOS_EVOLUCAO, faixaIdealEcc, montarSeriesEvolucao } from "../components/Evolucao/seriesEvolucao";

/**
 * Conteúdo da exportação do animal (PDF e Excel), a partir do historico-completo.
 * Não formata números: cada campo leva o tipo, e quem desenha (PDF) ou grava (Excel) formata.
 *
 * O contato do tutor só aparece quando o backend o enviou (o TECNICO recebe só o nome).
 *
 * @param {object} historico - AnimalCompletoDto (GET acompanhamentos/{id}/historico-completo).
 */
export const montarExportacaoAnimal = (historico) => {
  const animal = historico || {};
  const especie = animal.especie;

  const cadastro = [
    { rotulo: "Nome", valor: animal.nome },
    { rotulo: "Espécie", valor: rotuloEspecie(especie) },
    { rotulo: "Raça", valor: animal.raca?.nome },
    { rotulo: "Sexo", valor: rotuloSexo(animal.sexo) },
    { rotulo: "Nascimento", valor: animal.nascimento, tipo: "data" },
    { rotulo: "Idade", valor: animal.idadeFormatada },
    { rotulo: "Castrado", valor: simNao(animal.isCastrado) },
    { rotulo: "Fase de vida", valor: animal.faseVidaAtualLabel },
    { rotulo: "Peso atual", valor: animal.pesoAtual, tipo: "numero", casas: 2, sufixo: "kg" },
    { rotulo: "ECC atual", valor: animal.condicaoCorporalAtualLabel },
    { rotulo: "Acompanhamento desde", valor: animal.acompanhamento?.dataInicio, tipo: "data" },
  ];

  const tutores = (animal.tutores || []).map((t) => ({
    nome: t.nome,
    telefone: t.telefone ? formatarTelefone(t.telefone) : null,
    email: t.email || null,
  }));
  const tutoresTemContato = tutores.some((t) => t.telefone || t.email);
  const colunasTutores = [
    { titulo: "Nome", chave: "nome" },
    ...(tutoresTemContato
      ? [
          { titulo: "Telefone", chave: "telefone" },
          { titulo: "E-mail", chave: "email" },
        ]
      : []),
  ];

  // Só consultas com avaliação e não canceladas; mais recente primeiro
  const avaliadas = (animal.consultas || [])
    .filter((c) => c.avaliacao && c.status !== "Cancelada")
    .sort((a, b) => new Date(b.dataConsulta) - new Date(a.dataConsulta));

  const avaliacoes = avaliadas.map((c) => ({
    data: c.dataConsulta,
    peso: c.avaliacao.peso,
    pesoIdeal: c.avaliacao.pesoIdeal ?? null,
    ecc: rotuloEcc(c.avaliacao.condicaoCorporal, especie),
    grauAtividade: rotuloGrauAtividade(c.avaliacao.grauAtividade),
    reprodutivo: rotuloReprodutivo(c.avaliacao),
    profissional: c.profissionalResponsavel || null,
  }));

  const colunasAvaliacoes = [
    { titulo: "Data", chave: "data", tipo: "data" },
    { titulo: "Peso (kg)", chave: "peso", tipo: "numero", casas: 2 },
    { titulo: "Peso ideal (kg)", chave: "pesoIdeal", tipo: "numero", casas: 2 },
    { titulo: "ECC", chave: "ecc" },
    { titulo: "Atividade", chave: "grauAtividade" },
    ...(avaliacoes.some((a) => a.reprodutivo) ? [{ titulo: "Situação reprodutiva", chave: "reprodutivo" }] : []),
    { titulo: "Profissional", chave: "profissional" },
  ];

  // Gráficos de evolução do peso e do ECC, com a mesma série da tela (eixo proporcional à data).
  // Cada um só entra com duas ou mais avaliações: com uma, seria um ponto solto.
  const series = montarSeriesEvolucao(animal);
  const graficos = [];

  if (series.peso.length >= MINIMO_PONTOS_EVOLUCAO) {
    const temPesoIdeal = series.peso.some((s) => s.pesoIdeal != null);
    graficos.push({
      tipo: "peso",
      titulo: "Evolução do peso nas avaliações",
      aba: "Gráfico peso",
      unidade: "kg",
      eixoX: "data",
      pontos: series.peso,
      series: [
        { chave: "peso", nome: "Peso", cor: colors.grafico.real },
        ...(temPesoIdeal ? [{ chave: "pesoIdeal", nome: "Peso ideal", cor: colors.grafico.alvo, tracejado: true }] : []),
      ],
      referencia: null,
      tabela: {
        colunas: [
          { titulo: "Data", chave: "data", tipo: "data" },
          { titulo: "Peso (kg)", chave: "peso", tipo: "numero", casas: 2 },
          { titulo: "Peso ideal (kg)", chave: "pesoIdeal", tipo: "numero", casas: 2 },
        ],
        linhas: series.peso,
      },
    });
  }

  if (series.ecc.length >= MINIMO_PONTOS_EVOLUCAO) {
    graficos.push({
      tipo: "ecc",
      titulo: "Evolução do escore de condição corporal (ECC)",
      aba: "Gráfico ECC",
      unidade: "ECC",
      eixoX: "data",
      pontos: series.ecc,
      series: [{ chave: "ecc", nome: "ECC", cor: colors.grafico.real, linear: true }],
      referencia: null,
      dominioY: [1, 9],
      ticksY: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      faixa: {
        ...faixaIdealEcc(especie),
        rotulo: `Faixa ideal (${ehGato(especie) ? "5" : "4 e 5"}, WSAVA)`,
        cor: colors.ecc.ideal,
      },
      tabela: {
        colunas: [
          { titulo: "Data", chave: "data", tipo: "data" },
          { titulo: "ECC", chave: "ecc", tipo: "numero", casas: 0 },
          { titulo: "Classificação", chave: "rotulo" },
        ],
        linhas: series.ecc,
      },
    });
  }

  return {
    nomeAnimal: animal.nome || "",
    titulo: `Ficha do animal: ${animal.nome || ""}`,
    cadastro,
    tutores: { colunas: colunasTutores, linhas: tutores },
    avaliacoes: { colunas: colunasAvaliacoes, linhas: avaliacoes },
    graficos,
  };
};
