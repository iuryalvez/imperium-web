import { formatarDataBR, simNao } from "./formatacaoExportacao";
import { rotuloEcc, rotuloEspecie, rotuloGrauAtividade, rotuloReprodutivo, rotuloSexo } from "./rotulosExportacao";
import { formatarTelefone } from "../../../../../utils/formatters";
import { colors } from "../../../../../theme/colors";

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

  // Série do gráfico em ordem cronológica
  const seriePeso = [...avaliadas].reverse().map((c) => ({
    rotulo: formatarDataBR(c.dataConsulta),
    peso: c.avaliacao.peso,
    pesoIdeal: c.avaliacao.pesoIdeal ?? null,
  }));

  // Com uma avaliação só o gráfico seria um ponto solto: entra a partir de duas
  const grafico =
    seriePeso.length >= 2
      ? {
          tipo: "peso",
          titulo: "Evolução do peso nas avaliações",
          unidade: "kg",
          pontos: seriePeso,
          series: [
            { chave: "peso", nome: "Peso", cor: colors.grafico.real },
            ...(seriePeso.some((s) => s.pesoIdeal != null)
              ? [{ chave: "pesoIdeal", nome: "Peso ideal", cor: colors.grafico.alvo, tracejado: true }]
              : []),
          ],
          referencia: null,
        }
      : null;

  return {
    nomeAnimal: animal.nome || "",
    titulo: `Ficha do animal: ${animal.nome || ""}`,
    cadastro,
    tutores: { colunas: colunasTutores, linhas: tutores },
    avaliacoes: { colunas: colunasAvaliacoes, linhas: avaliacoes },
    seriePeso,
    grafico,
  };
};
