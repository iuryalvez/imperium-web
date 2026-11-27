import { colors } from "../../../../../theme/colors";
import { AVISO_LGPD, formatarValor } from "./formatacaoExportacao";

// Geração dos PDFs (A4 retrato) com jsPDF e jspdf-autotable, carregados só na hora de exportar.
// As funções `montarPdf...` devolvem o documento jsPDF (testável); `gerarPdf...` devolvem o Blob.

const MARGEM = 14;
const LARGURA_PAGINA = 210;
const ALTURA_PAGINA = 297;
const LARGURA_UTIL = LARGURA_PAGINA - 2 * MARGEM;
const LIMITE_INFERIOR = ALTURA_PAGINA - 18; // espaço do rodapé
const TOPO_PAGINAS_SEGUINTES = 22; // abaixo do cabeçalho reduzido

const hexParaRgb = (hex) => {
  const v = hex.replace("#", "");
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
};
const COR = {
  titulo: hexParaRgb(colors.verde.escuro),
  secao: hexParaRgb(colors.verde.medio),
  fundoTabela: hexParaRgb(colors.verde.fraco),
  borda: hexParaRgb(colors.cinza.borda),
  texto: [33, 33, 33],
  suave: [110, 110, 110],
};

// A fonte padrão (Helvetica, WinAnsi) não tem alguns símbolos: troca por texto equivalente.
const TROCAS_WINANSI = { "−": "-", "≈": "~", "≥": ">=", "≤": "<=", "→": "->" };
const EXTRAS_WINANSI = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
export const paraWinAnsi = (texto) =>
  Array.from(`${texto ?? ""}`)
    .map((c) => {
      if (TROCAS_WINANSI[c] !== undefined) return TROCAS_WINANSI[c];
      return c.charCodeAt(0) <= 0xff || EXTRAS_WINANSI.includes(c) ? c : "?";
    })
    .join("");

const carregarBibliotecas = async () => {
  const [{ jsPDF }, autotable] = await Promise.all([import("jspdf"), import("jspdf-autotable")]);
  return { jsPDF, autoTable: autotable.autoTable || autotable.default };
};

/** Estado do desenho: o documento e a posição vertical atual. */
const criarPagina = (jsPDF, autoTable) => {
  const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
  return { doc, autoTable, y: MARGEM };
};

const garantirEspaco = (p, altura) => {
  if (p.y + altura > LIMITE_INFERIOR) {
    p.doc.addPage();
    p.y = TOPO_PAGINAS_SEGUINTES;
  }
};

const desenharCabecalho = (p, cabecalho, titulo, subtitulo) => {
  const { doc } = p;
  let xTexto = MARGEM;
  if (cabecalho.logo?.dataUrl) {
    const altura = 14;
    const largura = (cabecalho.logo.largura / cabecalho.logo.altura) * altura;
    doc.addImage(cabecalho.logo.dataUrl, "PNG", MARGEM, MARGEM, largura, altura, "logo", "FAST");
    xTexto = MARGEM + largura + 4;
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...COR.titulo);
  doc.text(paraWinAnsi(cabecalho.nomeClinica || "Clínica"), xTexto, MARGEM + 4);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COR.suave);
  let yContato = MARGEM + 8.5;
  cabecalho.contato.forEach((linha) => {
    const partes = doc.splitTextToSize(paraWinAnsi(linha), LARGURA_PAGINA - MARGEM - xTexto);
    doc.text(partes, xTexto, yContato);
    yContato += 3.6 * partes.length;
  });
  p.y = Math.max(MARGEM + 16, yContato) + 1;

  doc.setDrawColor(...COR.secao);
  doc.setLineWidth(0.6);
  doc.line(MARGEM, p.y, LARGURA_PAGINA - MARGEM, p.y);
  p.y += 7;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.setTextColor(...COR.titulo);
  doc.text(paraWinAnsi(titulo), MARGEM, p.y);
  p.y += 5;
  if (subtitulo) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...COR.secao);
    doc.text(paraWinAnsi(subtitulo), MARGEM, p.y);
    p.y += 4.5;
  }
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COR.suave);
  doc.text(paraWinAnsi(cabecalho.textoGeracao), MARGEM, p.y);
  p.y += 6;
};

/** Cabeçalho reduzido nas páginas 2+ e rodapé com aviso LGPD e "Página X de Y" em todas. */
const desenharMolduras = (p, cabecalho, titulo) => {
  const { doc } = p;
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    if (i > 1) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(...COR.suave);
      doc.text(paraWinAnsi(`${cabecalho.nomeClinica} · ${titulo}`), MARGEM, MARGEM);
      doc.setDrawColor(...COR.borda);
      doc.setLineWidth(0.3);
      doc.line(MARGEM, MARGEM + 2, LARGURA_PAGINA - MARGEM, MARGEM + 2);
    }
    doc.setDrawColor(...COR.borda);
    doc.setLineWidth(0.3);
    doc.line(MARGEM, ALTURA_PAGINA - 12, LARGURA_PAGINA - MARGEM, ALTURA_PAGINA - 12);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...COR.suave);
    doc.text(paraWinAnsi(AVISO_LGPD), MARGEM, ALTURA_PAGINA - 8);
    doc.text(`Página ${i} de ${total}`, LARGURA_PAGINA - MARGEM, ALTURA_PAGINA - 8, { align: "right" });
  }
};

const desenharSecao = (p, titulo) => {
  garantirEspaco(p, 14);
  p.y += 2;
  p.doc.setFont("helvetica", "bold");
  p.doc.setFontSize(11);
  p.doc.setTextColor(...COR.secao);
  p.doc.text(paraWinAnsi(titulo), MARGEM, p.y);
  p.y += 2;
};

const estiloTabela = {
  styles: { font: "helvetica", fontSize: 9, textColor: COR.texto, cellPadding: 1.6, lineColor: COR.borda, lineWidth: 0.1 },
  headStyles: { fillColor: COR.fundoTabela, textColor: COR.titulo, fontStyle: "bold" },
  margin: { left: MARGEM, right: MARGEM, top: TOPO_PAGINAS_SEGUINTES, bottom: ALTURA_PAGINA - LIMITE_INFERIOR },
};

/**
 * Campos "rótulo | valor" (vazios são omitidos). Com `pares`, dois campos por linha
 * (rótulo | valor | rótulo | valor), para caber mais na página.
 */
const desenharCampos = (p, campos, { pares = false } = {}) => {
  const itens = campos
    .filter((c) => c.valor !== null && c.valor !== undefined && c.valor !== "")
    .map((c) => [paraWinAnsi(c.rotulo), paraWinAnsi(formatarValor(c.valor, c))]);
  if (itens.length === 0) return;
  const rotulo = { fontStyle: "bold", textColor: COR.suave };
  let linhas = itens;
  let columnStyles = { 0: { ...rotulo, cellWidth: 55 } };
  if (pares) {
    linhas = [];
    for (let i = 0; i < itens.length; i += 2) linhas.push([...itens[i], ...(itens[i + 1] || ["", ""])]);
    columnStyles = { 0: { ...rotulo, cellWidth: 34 }, 1: { cellWidth: 57 }, 2: { ...rotulo, cellWidth: 34 } };
  }
  p.autoTable(p.doc, {
    ...estiloTabela,
    startY: p.y,
    theme: "plain",
    body: linhas,
    columnStyles,
  });
  p.y = p.doc.lastAutoTable.finalY + 3;
};

const desenharParagrafo = (p, texto, { tamanho = 9, cor = COR.texto, estilo = "normal" } = {}) => {
  p.doc.setFont("helvetica", estilo);
  p.doc.setFontSize(tamanho);
  p.doc.setTextColor(...cor);
  const linhas = p.doc.splitTextToSize(paraWinAnsi(texto), LARGURA_UTIL);
  const altura = linhas.length * tamanho * 0.42;
  garantirEspaco(p, altura + 2);
  p.y += 3;
  p.doc.text(linhas, MARGEM, p.y);
  p.y += altura + 1;
};

/** Tabela { colunas, linhas } dos montadores; sem linhas, escreve "Sem registros". */
const desenharTabela = (p, { colunas, linhas }) => {
  if (!linhas || linhas.length === 0) {
    desenharParagrafo(p, "Sem registros.", { cor: COR.suave });
    return;
  }
  p.autoTable(p.doc, {
    ...estiloTabela,
    startY: p.y + 1,
    theme: "grid",
    head: [colunas.map((c) => paraWinAnsi(c.titulo))],
    body: linhas.map((l) => colunas.map((c) => paraWinAnsi(formatarValor(l[c.chave], c)))),
    columnStyles: Object.fromEntries(colunas.map((c, i) => [i, c.tipo === "numero" ? { halign: "right" } : {}])),
  });
  p.y = p.doc.lastAutoTable.finalY + 3;
};

/** Trechos { texto, sobrescrito?, negrito? } de montarFormulaDieta, com quebra de linha simples. */
const desenharTrechos = (p, trechos, { tamanho = 11, cor = COR.titulo } = {}) => {
  const { doc } = p;
  const alturaLinha = tamanho * 0.5;
  garantirEspaco(p, alturaLinha * 2);
  let x = MARGEM + 3;
  p.y += alturaLinha;
  doc.setTextColor(...cor);
  trechos.forEach((t) => {
    const fonte = t.sobrescrito ? tamanho * 0.7 : tamanho;
    doc.setFont("helvetica", t.negrito ? "bold" : "normal");
    doc.setFontSize(fonte);
    // Quebra por palavras para caber na largura
    const palavras = paraWinAnsi(t.texto).split(/(\s+)/).filter(Boolean);
    palavras.forEach((palavra) => {
      const largura = doc.getTextWidth(palavra);
      if (x + largura > LARGURA_PAGINA - MARGEM - 3 && x > MARGEM + 3) {
        x = MARGEM + 3;
        p.y += alturaLinha;
        garantirEspaco(p, alturaLinha);
      }
      doc.text(palavra, x, t.sobrescrito ? p.y - tamanho * 0.16 : p.y);
      x += largura;
    });
  });
  p.y += alturaLinha * 0.6;
};

const desenharFormula = (p, formula) => {
  const inicio = p.y;
  desenharTrechos(p, formula.formula, { tamanho: 11 });
  if (formula.nota) desenharTrechos(p, formula.nota, { tamanho: 8.5, cor: COR.suave });
  // Moldura verde clara atrás da fórmula (desenhada depois, só a borda, para não cobrir o texto)
  p.doc.setDrawColor(...COR.secao);
  p.doc.setLineWidth(0.3);
  p.doc.roundedRect(MARGEM, inicio + 1, LARGURA_UTIL, p.y - inicio, 1.5, 1.5, "S");
  p.y += 4;
};

/** Seção com a imagem PNG do gráfico; título e imagem vão juntos para a próxima página se não couberem. */
const desenharSecaoComGrafico = (p, titulo, imagem) => {
  if (!imagem?.dataUrl) return;
  const largura = LARGURA_UTIL;
  const altura = (imagem.altura / imagem.largura) * largura;
  garantirEspaco(p, altura + 18);
  desenharSecao(p, titulo);
  // "FAST" comprime a imagem (sem isso o jsPDF grava o PNG sem compressão e o arquivo passa de 4 MB)
  p.doc.addImage(imagem.dataUrl, "PNG", MARGEM, p.y + 1, largura, altura, undefined, "FAST");
  p.y += altura + 4;
};

/** Uma seção por gráfico; o gráfico sem imagem (falhou ao desenhar) fica de fora. */
const desenharGraficos = (p, graficos = [], imagens = []) => {
  graficos.forEach((g, i) => desenharSecaoComGrafico(p, g.titulo, imagens[i]));
};

/** Destaque da quantidade diária na orientação ao tutor. */
const desenharDestaque = (p, texto) => {
  const { doc } = p;
  garantirEspaco(p, 16);
  p.y += 2;
  doc.setFillColor(...COR.fundoTabela);
  doc.setDrawColor(...COR.secao);
  doc.setLineWidth(0.3);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  const linhas = doc.splitTextToSize(paraWinAnsi(texto), LARGURA_UTIL - 8);
  const altura = linhas.length * 5.4 + 5;
  doc.roundedRect(MARGEM, p.y, LARGURA_UTIL, altura, 1.5, 1.5, "FD");
  doc.setTextColor(...COR.titulo);
  doc.text(linhas, MARGEM + 4, p.y + 6.2);
  p.y += altura + 3;
};

const textoQuantidade = (conteudo) => {
  const campo = (rotulo) => conteudo.orientacao.find((c) => c.rotulo === rotulo);
  const gramas = campo("Quantidade por dia");
  const racao = campo("Ração");
  const kcal = campo("Energia por dia");
  if (gramas?.valor == null) return `Energia por dia: ${formatarValor(kcal?.valor, kcal || {})}`;
  return `Oferecer ${formatarValor(gramas.valor, gramas)} por dia de ${racao?.valor || "ração"} (${formatarValor(kcal?.valor, kcal || {})}).`;
};

/**
 * PDF do animal: cadastro, tutores, avaliações e gráficos de evolução do peso e do ECC.
 * @param {object} conteudo - de montarExportacaoAnimal.
 * @param {object} cabecalho - de montarCabecalho (+ logo opcional).
 * @param {Array<{dataUrl, largura, altura}|null>} imagens - PNG de cada gráfico de `conteudo.graficos`, na mesma ordem.
 */
export const montarPdfAnimal = async (conteudo, cabecalho, imagens = []) => {
  const { jsPDF, autoTable } = await carregarBibliotecas();
  const p = criarPagina(jsPDF, autoTable);

  desenharCabecalho(p, cabecalho, conteudo.titulo);
  desenharSecao(p, "Cadastro");
  desenharCampos(p, conteudo.cadastro, { pares: true });
  desenharSecao(p, "Tutores");
  desenharTabela(p, conteudo.tutores);
  desenharSecao(p, "Avaliações");
  desenharTabela(p, conteudo.avaliacoes);
  desenharGraficos(p, conteudo.graficos, imagens);

  desenharMolduras(p, cabecalho, conteudo.titulo);
  return p.doc;
};

/**
 * PDF da dieta: página 1 com a orientação ao tutor; depois o anexo técnico.
 * @param {object} conteudo - de montarExportacaoDieta.
 * @param {object} cabecalho - de montarCabecalho (+ logo opcional).
 * @param {Array<{dataUrl, largura, altura}|null>} imagens - PNG do gráfico semanal (lista com um ou nenhum).
 */
export const montarPdfDieta = async (conteudo, cabecalho, imagens = []) => {
  const { jsPDF, autoTable } = await carregarBibliotecas();
  const p = criarPagina(jsPDF, autoTable);

  // Parte 1: orientação ao tutor
  desenharCabecalho(p, cabecalho, conteudo.titulo, "Orientação ao tutor");
  desenharSecao(p, "Paciente");
  desenharCampos(p, conteudo.dadosAnimal, { pares: true });
  desenharSecao(p, "Plano alimentar");
  desenharDestaque(p, textoQuantidade(conteudo));
  desenharCampos(p, conteudo.orientacao, { pares: true });
  desenharGraficos(p, conteudo.graficos, imagens);
  if (conteudo.observacoes) {
    desenharSecao(p, "Observações");
    desenharParagrafo(p, conteudo.observacoes);
  }
  conteudo.avisos.forEach((aviso) => desenharParagrafo(p, aviso, { tamanho: 8.5, cor: COR.suave }));

  // Parte 2: anexo técnico
  p.doc.addPage();
  p.y = TOPO_PAGINAS_SEGUINTES;
  p.doc.setFont("helvetica", "bold");
  p.doc.setFontSize(14);
  p.doc.setTextColor(...COR.titulo);
  p.doc.text("Anexo técnico", MARGEM, p.y);
  p.y += 3;
  desenharSecao(p, "Cálculo da necessidade energética");
  desenharCampos(p, conteudo.tecnico);
  desenharFormula(p, conteudo.formula);
  if (conteudo.previsao.linhas.length > 0) {
    desenharSecao(p, "Previsão semanal");
    desenharTabela(p, conteudo.previsao);
  }
  if (conteudo.pesagens.linhas.length > 0) {
    desenharSecao(p, "Pesagens registradas");
    desenharTabela(p, conteudo.pesagens);
  }

  desenharMolduras(p, cabecalho, conteudo.titulo);
  return p.doc;
};

export const gerarPdfAnimal = async (...args) => (await montarPdfAnimal(...args)).output("blob");
export const gerarPdfDieta = async (...args) => (await montarPdfDieta(...args)).output("blob");
