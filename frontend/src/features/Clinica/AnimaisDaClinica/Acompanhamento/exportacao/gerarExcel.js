import { colors } from "../../../../../theme/colors";
import { AVISO_LGPD, formatoNumeroExcel, paraDataExcel } from "./formatacaoExportacao";
import { formulaComoTexto } from "../components/Dieta/formulaDieta";

// Geração das planilhas (.xlsx) com ExcelJS, carregado só na hora de exportar.
// Números e datas são gravados como valores de verdade (com formato), para o usuário filtrar e calcular.
// As funções `montarPlanilha...` devolvem o Workbook (testável); `gerarExcel...` devolvem o Blob.

export const TIPO_XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
const FORMATO_DATA = "dd/mm/yyyy";

const argb = (hex) => `FF${hex.replace("#", "").toUpperCase()}`;
const COR_TITULO = argb(colors.verde.escuro);
const COR_CABECALHO = argb(colors.verde.fraco);

const carregarExcelJS = async () => {
  const modulo = await import("exceljs");
  return modulo.default?.Workbook ? modulo.default : modulo;
};

/** Valor da célula + formato, a partir do tipo do campo/coluna dos montadores. */
const celula = (valor, { tipo = "texto", casas = 2 } = {}) => {
  if (valor === null || valor === undefined || valor === "") return { valor: null };
  if (tipo === "numero" && typeof valor === "number") return { valor, formato: formatoNumeroExcel(casas) };
  if (tipo === "data") return { valor: paraDataExcel(valor), formato: FORMATO_DATA };
  return { valor: String(valor) };
};

/** Bloco de identificação no topo de uma aba (clínica, contato, título, geração, LGPD). */
const escreverIdentificacao = (aba, cabecalho, titulo) => {
  const linhaNome = aba.addRow([cabecalho.nomeClinica]);
  linhaNome.font = { bold: true, size: 13, color: { argb: COR_TITULO } };
  cabecalho.contato.forEach((linha) => {
    aba.addRow([linha]).font = { size: 9, color: { argb: "FF6E6E6E" } };
  });
  const linhaTitulo = aba.addRow([titulo]);
  linhaTitulo.font = { bold: true, size: 12, color: { argb: COR_TITULO } };
  aba.addRow([cabecalho.textoGeracao]).font = { size: 9, color: { argb: "FF6E6E6E" } };
  aba.addRow([AVISO_LGPD]).font = { size: 9, italic: true, color: { argb: "FF6E6E6E" } };
  aba.addRow([]);
};

const estilizarCabecalho = (linha) => {
  linha.font = { bold: true, color: { argb: COR_TITULO } };
  linha.eachCell((c) => {
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: COR_CABECALHO } };
    c.border = { bottom: { style: "thin", color: { argb: argb(colors.verde.claro) } } };
  });
};

/** Aba "Campo | Valor" (campos vazios são omitidos). */
const escreverCampos = (aba, campos) => {
  estilizarCabecalho(aba.addRow(["Campo", "Valor", "Unidade"]));
  campos
    .filter((c) => c.valor !== null && c.valor !== undefined && c.valor !== "")
    .forEach((c) => {
      const { valor, formato } = celula(c.valor, c);
      const linha = aba.addRow([c.rotulo, valor, c.sufixo || null]);
      linha.getCell(1).font = { bold: true };
      if (formato) linha.getCell(2).numFmt = formato;
      linha.getCell(2).alignment = { horizontal: "left" };
    });
  aba.getColumn(1).width = 34;
  aba.getColumn(2).width = 48;
  aba.getColumn(3).width = 10;
};

/**
 * Aba de tabela { colunas, linhas } com cabeçalho congelado e filtro.
 * Sem linhas, grava só o cabeçalho e "Sem registros".
 */
const escreverTabela = (wb, nome, { colunas, linhas }) => {
  const aba = wb.addWorksheet(nome, { views: [{ state: "frozen", ySplit: 1 }] });
  estilizarCabecalho(aba.addRow(colunas.map((c) => c.titulo)));
  if (!linhas || linhas.length === 0) {
    aba.addRow(["Sem registros"]);
  } else {
    linhas.forEach((l) => {
      const valores = colunas.map((c) => celula(l[c.chave], c));
      const linha = aba.addRow(valores.map((v) => v.valor));
      valores.forEach((v, i) => {
        if (v.formato) linha.getCell(i + 1).numFmt = v.formato;
      });
    });
    aba.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: colunas.length } };
  }
  colunas.forEach((c, i) => {
    aba.getColumn(i + 1).width = Math.max(12, c.titulo.length + 4, c.tipo ? 0 : 24);
  });
  return aba;
};

/** Aba "Gráfico" com a imagem PNG e os dados da série logo abaixo. */
const escreverGrafico = (wb, titulo, imagem, serie) => {
  const aba = wb.addWorksheet("Gráfico");
  aba.addRow([titulo]).font = { bold: true, size: 12, color: { argb: COR_TITULO } };
  const largura = 720;
  let linhaDados = 3;
  if (imagem?.dataUrl) {
    const altura = Math.round((imagem.altura / imagem.largura) * largura);
    const id = wb.addImage({ base64: imagem.dataUrl, extension: "png" });
    aba.addImage(id, { tl: { col: 0, row: 1 }, ext: { width: largura, height: altura } });
    linhaDados = Math.ceil(altura / 20) + 4; // altura padrão da linha ≈ 20 px
  }
  if (serie) {
    aba.getRow(linhaDados).values = serie.colunas.map((c) => c.titulo);
    estilizarCabecalho(aba.getRow(linhaDados));
    serie.linhas.forEach((l, i) => {
      const linha = aba.getRow(linhaDados + 1 + i);
      serie.colunas.forEach((c, j) => {
        const { valor, formato } = celula(l[c.chave], c);
        linha.getCell(j + 1).value = valor;
        if (formato) linha.getCell(j + 1).numFmt = formato;
      });
    });
    serie.colunas.forEach((_, j) => {
      aba.getColumn(j + 1).width = 18;
    });
  }
  return aba;
};

const novaPlanilha = (ExcelJS, cabecalho) => {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Imperium";
  wb.created = cabecalho.geradoEm;
  return wb;
};

/**
 * Planilha do animal: abas Animal, Tutores, Avaliações e Gráfico.
 * @param {object} conteudo - de montarExportacaoAnimal.
 * @param {object} cabecalho - de montarCabecalho.
 * @param {{dataUrl, largura, altura}|null} graficoPeso
 */
export const montarPlanilhaAnimal = async (conteudo, cabecalho, graficoPeso) => {
  const ExcelJS = await carregarExcelJS();
  const wb = novaPlanilha(ExcelJS, cabecalho);

  const aba = wb.addWorksheet("Animal");
  escreverIdentificacao(aba, cabecalho, conteudo.titulo);
  escreverCampos(aba, conteudo.cadastro);

  escreverTabela(wb, "Tutores", conteudo.tutores);
  escreverTabela(wb, "Avaliações", conteudo.avaliacoes);
  if (conteudo.grafico) {
    escreverGrafico(wb, conteudo.grafico.titulo, graficoPeso, {
      colunas: [
        { titulo: "Data", chave: "rotulo" },
        { titulo: "Peso (kg)", chave: "peso", tipo: "numero", casas: 2 },
        { titulo: "Peso ideal (kg)", chave: "pesoIdeal", tipo: "numero", casas: 2 },
      ],
      linhas: conteudo.seriePeso,
    });
  }
  return wb;
};

/**
 * Planilha da dieta: abas Dieta (paciente, plano, cálculo e fórmula), Previsão semanal, Pesagens e Gráfico.
 * @param {object} conteudo - de montarExportacaoDieta.
 * @param {object} cabecalho - de montarCabecalho.
 * @param {{dataUrl, largura, altura}|null} graficoSemanal
 */
export const montarPlanilhaDieta = async (conteudo, cabecalho, graficoSemanal) => {
  const ExcelJS = await carregarExcelJS();
  const wb = novaPlanilha(ExcelJS, cabecalho);

  const aba = wb.addWorksheet("Dieta");
  escreverIdentificacao(aba, cabecalho, conteudo.titulo);
  escreverCampos(aba, [
    ...conteudo.dadosAnimal,
    ...conteudo.orientacao,
    ...(conteudo.observacoes ? [{ rotulo: "Observações", valor: conteudo.observacoes }] : []),
    ...conteudo.tecnico,
    { rotulo: "Fórmula", valor: formulaComoTexto(conteudo.formula.formula) },
    ...(conteudo.formula.nota ? [{ rotulo: "Nota da fórmula", valor: formulaComoTexto(conteudo.formula.nota) }] : []),
  ]);

  if (conteudo.previsao.linhas.length > 0) escreverTabela(wb, "Previsão semanal", conteudo.previsao);
  if (conteudo.pesagens.linhas.length > 0) escreverTabela(wb, "Pesagens", conteudo.pesagens);
  if (conteudo.grafico) {
    escreverGrafico(wb, conteudo.grafico.titulo, graficoSemanal, {
      colunas: [
        { titulo: "Semana", chave: "rotulo" },
        ...conteudo.grafico.series.map((s) => ({ titulo: `${s.nome} (${conteudo.grafico.unidade})`, chave: s.chave, tipo: "numero", casas: 2 })),
      ],
      linhas: conteudo.grafico.pontos,
    });
  }
  return wb;
};

const paraBlob = async (wb) => new Blob([await wb.xlsx.writeBuffer()], { type: TIPO_XLSX });

export const gerarExcelAnimal = async (...args) => paraBlob(await montarPlanilhaAnimal(...args));
export const gerarExcelDieta = async (...args) => paraBlob(await montarPlanilhaDieta(...args));
