// Dados fictícios no formato do historico-completo (AnimalCompletoDto), usados nos testes da exportação.

export const dietaEmagrecimento = {
  id: 21,
  tipoDieta: 5,
  tipoDietaLabel: "Emagrecimento",
  quantidadeAlimentoGramas: 164.25,
  necessidadeEnergeticaKcal: 618.06,
  racaoUtilizada: "Ração Fictícia Light",
  observacoes: "Dividir em duas refeições.",
  pesoAtual: 30,
  pesoObjetivo: 24,
  fatorK: 95,
  expoente: 0.75,
  perfilNutricional: "Cães inativos – Restrição Moderada (60% NE)",
  diretriz: 1,
  diretrizLabel: "NRC",
  isCustomizado: false,
  duracaoEstimada: 15,
  status: 2,
  statusLabel: "Em andamento",
  dataInicio: "2026-11-01",
  nivelRestricaoLabel: "Moderada",
  fatorRestricao: 0.6,
  percentualPerdaSemanal: 1.5,
  perdaSemanalKg: 0.45,
  previsoesJson: JSON.stringify([
    { semana: 1, pesoInicio: 30, pesoProjetado: 29.55, kcal: 618.06, alvoAtingido: false },
    { semana: 2, pesoInicio: 29.55, pesoProjetado: 29.1, kcal: 618.06, alvoAtingido: false },
    { semana: 3, pesoInicio: 24, pesoProjetado: 24, kcal: 1030.11, alvoAtingido: true },
  ]),
  registrosPeso: [
    { id: 2, semana: 2, dataRegistro: "2026-11-15", pesoReal: 29.1, observacao: null },
    { id: 1, semana: 1, dataRegistro: "2026-11-08", pesoReal: 29.6, observacao: "Comeu bem" },
  ],
};

export const dietaLactacao = {
  id: 22,
  tipoDieta: 3,
  tipoDietaLabel: "Lactação",
  quantidadeAlimentoGramas: 500,
  necessidadeEnergeticaKcal: 2000,
  racaoUtilizada: "Ração Fictícia Filhotes",
  pesoAtual: 25,
  fatorK: 145,
  expoente: 0.75,
  perfilNutricional: "Cadela em lactação",
  diretriz: 1,
  diretrizLabel: "NRC",
  numeroFilhotes: 6,
  semanaLactacao: 2,
  status: 1,
  statusLabel: "Aberta",
  previsoesJson: JSON.stringify([
    { semana: 3, kcal: 2200 },
    { semana: 4, kcal: 2400 },
  ]),
  registrosPeso: [],
};

export const dietaManutencao = {
  id: 23,
  tipoDieta: 1,
  tipoDietaLabel: "Manutenção",
  quantidadeAlimentoGramas: 300.5,
  necessidadeEnergeticaKcal: 1100.123,
  racaoUtilizada: "Ração não informada",
  pesoAtual: 20,
  fatorK: 130,
  expoente: 0.75,
  perfilNutricional: "Cão ativo (130 × PC^0,75)",
  diretriz: 1,
  diretrizLabel: "NRC",
  isCustomizado: true,
  status: 1,
  statusLabel: "Aberta",
  previsoesJson: null,
  registrosPeso: [],
};

const tutorComContato = { id: 5, nome: "Maria Fictícia", telefone: "62999998888", email: "maria@exemplo.test" };

export const historico = {
  id: 8,
  nome: "Rex Júnior",
  especie: "Cao",
  sexo: "Macho",
  nascimento: "2020-03-10T00:00:00",
  isCastrado: true,
  idadeFormatada: "6 anos",
  faseVidaAtualLabel: "Adulto",
  pesoAtual: 29.1,
  condicaoCorporalAtualLabel: "7 - Sobrepeso",
  raca: { id: 3, nome: "Labrador" },
  acompanhamento: { id: 8, dataInicio: "2026-10-01" },
  tutores: [tutorComContato],
  consultas: [
    {
      id: 1,
      dataConsulta: "2026-10-01T10:00:00",
      tutorId: 5,
      profissionalResponsavel: "Dra. Ana",
      status: "Concluída",
      avaliacao: { id: 11, peso: 31, pesoIdeal: 24, condicaoCorporal: 8, grauAtividade: 1, isGestante: false, isLactanteNumeroFilhotes: 0 },
    },
    {
      id: 2,
      dataConsulta: "2026-11-01T10:00:00",
      tutorId: 5,
      profissionalResponsavel: "Dra. Ana",
      status: "Concluída",
      avaliacao: {
        id: 12,
        peso: 30,
        pesoIdeal: 24,
        condicaoCorporal: 7,
        grauAtividade: 2,
        isGestante: false,
        isLactanteNumeroFilhotes: 0,
        dieta: dietaEmagrecimento,
      },
    },
    { id: 3, dataConsulta: "2026-11-10T10:00:00", tutorId: 5, status: "Cancelada", avaliacao: null },
    { id: 4, dataConsulta: "2026-11-20T10:00:00", tutorId: 5, status: "Pendente", avaliacao: null },
  ],
};

/** O mesmo histórico como o TECNICO recebe: tutor só com o nome. */
export const historicoDoTecnico = {
  ...historico,
  tutores: [{ id: 5, nome: "Maria Fictícia", telefone: null, email: null }],
};

/** Animal com uma avaliação só (o gráfico do paciente não entra). */
export const historicoUmaAvaliacao = {
  ...historico,
  consultas: [historico.consultas[1]],
};

export const identificacaoCompleta = {
  nomeClinica: "Clínica Fictícia Ltda",
  nomeFantasia: "Vet Fictícia",
  cnpj: "11222333000181",
  telefone: "6233334444",
  whatsapp: "62999998888",
  email: "contato@vet.test",
  instagram: "@vet.ficticia",
  cep: "74000000",
  logradouro: "Rua Fictícia, 10",
  complemento: "Sala 2",
  bairro: "Centro",
  cidade: "Goiânia",
  uf: "GO",
};
