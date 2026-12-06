import dayjs from "dayjs";
import { formatarCEP, formatarCNPJ, formatarTelefone } from "../../../../../utils/formatters";

// Formatação comum dos arquivos exportados (PDF e Excel): números e datas em pt-BR,
// nome do arquivo e linhas de contato da clínica. Funções puras, sem React.

export const SEM_VALOR = "-";

/** Formatos de exportação (também a extensão do arquivo). */
export const FORMATOS = { PDF: "pdf", EXCEL: "xlsx" };

/** Número em pt-BR com casas fixas (1234.5 → "1.234,50"). Valor não numérico vira "-". */
export const formatarNumeroBR = (valor, casas = 2) =>
  typeof valor === "number" && Number.isFinite(valor)
    ? valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas })
    : SEM_VALOR;

/** Número em pt-BR sem casas fixas (0.75 → "0,75", 130 → "130"). */
export const formatarNumeroLivreBR = (valor) =>
  typeof valor === "number" && Number.isFinite(valor)
    ? valor.toLocaleString("pt-BR", { maximumFractionDigits: 4 })
    : SEM_VALOR;

/** Data DD/MM/AAAA. Aceita "2026-11-25" (DateOnly), data e hora ISO ou Date. */
export const formatarDataBR = (data) => (data ? dayjs(data).format("DD/MM/YYYY") : SEM_VALOR);

/** Data e hora DD/MM/AAAA HH:mm. */
export const formatarDataHoraBR = (data) => (data ? dayjs(data).format("DD/MM/YYYY HH:mm") : SEM_VALOR);

/**
 * Data para célula do Excel, ou null. O ExcelJS grava a data em UTC; por isso o dia vai em
 * meia-noite UTC, senão a célula ganharia a hora do fuso (03:00 no Brasil).
 */
export const paraDataExcel = (data) => {
  if (!data) return null;
  const d = dayjs(data);
  return new Date(Date.UTC(d.year(), d.month(), d.date()));
};

/** Arredonda para as casas dadas (evita 0,39999… nas planilhas). */
export const arredondar = (valor, casas) =>
  typeof valor === "number" && Number.isFinite(valor) ? Math.round(valor * 10 ** casas) / 10 ** casas : valor;

/** Remove acentos, troca o que não é letra ou número por "_" e deixa minúsculo. */
export const normalizarParaArquivo = (texto) =>
  (texto || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

/**
 * Nome do arquivo no padrão tipo_nome[_complemento]_AAAA-MM-DD.extensao.
 * Ex.: ("dieta", "Rex Júnior", "Emagrecimento", "xlsx") → "dieta_rex_junior_emagrecimento_2026-11-25.xlsx".
 */
export const nomeArquivoExportacao = (tipo, nomeAnimal, complemento, extensao, data = new Date()) => {
  const partes = [tipo, nomeAnimal || "animal", complemento].map(normalizarParaArquivo).filter(Boolean);
  return `${partes.join("_")}_${dayjs(data).format("YYYY-MM-DD")}.${extensao}`;
};

/** Nome que aparece no cabeçalho: nome fantasia ou, sem ele, o nome da clínica. */
export const nomeExibicaoClinica = (identificacao, nomeClinicaReserva = "") =>
  identificacao?.nomeFantasia || identificacao?.nomeClinica || nomeClinicaReserva || "";

/**
 * Linhas de contato da clínica, só com o que estiver preenchido (sem o nome, que vai no título).
 * Ex.: ["CNPJ 11.222.333/0001-81", "Tel. (62) 3333-4444 · WhatsApp (62) 99999-8888", "contato@... · @vet", "Rua X, 10, Sala 2 · Centro · Goiânia/GO · CEP 74000-000"]
 */
export const linhasContatoClinica = (identificacao) => {
  if (!identificacao) return [];
  const juntar = (itens) => itens.filter(Boolean).join(" · ");

  const cnpj = identificacao.cnpj ? `CNPJ ${formatarCNPJ(identificacao.cnpj)}` : null;
  const telefones = juntar([
    identificacao.telefone && `Tel. ${formatarTelefone(identificacao.telefone)}`,
    identificacao.whatsapp && `WhatsApp ${formatarTelefone(identificacao.whatsapp)}`,
  ]);
  const online = juntar([identificacao.email, identificacao.instagram]);
  const rua = [identificacao.logradouro, identificacao.complemento].filter(Boolean).join(", ");
  const cidade = [identificacao.cidade, identificacao.uf].filter(Boolean).join("/");
  const endereco = juntar([rua, identificacao.bairro, cidade, identificacao.cep && `CEP ${formatarCEP(identificacao.cep)}`]);

  return [cnpj, telefones, online, endereco].filter(Boolean);
};

/** Aviso de dados pessoais no rodapé dos arquivos. */
export const AVISO_LGPD = "Contém dados pessoais (LGPD). Uso restrito ao atendimento.";

/**
 * Cabeçalho comum dos arquivos: clínica, contato, data e quem gerou.
 * @param {object|null} identificacao - GetClinicaIdentificacaoDto (pode faltar: usa o nome do AuthContext).
 * @param {string} nomeClinicaReserva - nomeClinica do AuthContext.
 * @param {string} geradoPor - userName do AuthContext.
 * @param {Date} [geradoEm]
 */
export const montarCabecalho = (identificacao, nomeClinicaReserva, geradoPor, geradoEm = new Date()) => ({
  nomeClinica: nomeExibicaoClinica(identificacao, nomeClinicaReserva),
  contato: linhasContatoClinica(identificacao),
  geradoEm,
  geradoPor: geradoPor || "",
  textoGeracao: `Gerado em ${formatarDataHoraBR(geradoEm)}${geradoPor ? ` por ${geradoPor}` : ""} no IMPERIUM`,
});

/** Texto de "sim/não". */
export const simNao = (valor) => (valor ? "Sim" : "Não");

/**
 * Valores dos montadores são guardados "crus" com o tipo ao lado, para o PDF escrever o texto
 * em pt-BR e o Excel gravar número de verdade:
 *   { tipo: "numero", casas: 2, sufixo: "kg" } | { tipo: "data" } | { tipo: "texto" } (padrão)
 */
export const formatarValor = (valor, { tipo = "texto", casas = 2, sufixo } = {}) => {
  if (valor === null || valor === undefined || valor === "") return SEM_VALOR;
  if (tipo === "numero") {
    if (typeof valor === "string") return valor; // ex.: "Alvo atingido" na coluna de peso previsto
    const texto = formatarNumeroBR(valor, casas);
    return texto !== SEM_VALOR && sufixo ? `${texto} ${sufixo}` : texto;
  }
  if (tipo === "data") return formatarDataBR(valor);
  return String(valor);
};

/** Formato de número do Excel para as casas pedidas (0 → "#,##0", 2 → "#,##0.00"). */
export const formatoNumeroExcel = (casas = 2) => (casas > 0 ? `#,##0.${"0".repeat(casas)}` : "#,##0");
