// Utilitários de arquivo da exportação: baixar o arquivo, converter o SVG de um gráfico em PNG
// e carregar uma imagem (logo) como data URL. Usam a API do navegador, sem biblioteca.

/** Dispara o download de um Blob com o nome dado. */
export const baixarArquivo = (blob, nome) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = nome;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Libera a URL depois que o navegador começou o download
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const carregarImagem = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Não foi possível carregar a imagem."));
    img.src = src;
  });

/**
 * Converte o <svg> de um gráfico (Recharts) em PNG.
 * @param {SVGSVGElement} svg
 * @param {number} [escala=2] - densidade da imagem (2 = nítida na impressão).
 * @returns {Promise<{ dataUrl: string, largura: number, altura: number }>}
 */
export const svgParaPng = async (svg, escala = 2) => {
  const largura = Number(svg.getAttribute("width")) || svg.clientWidth;
  const altura = Number(svg.getAttribute("height")) || svg.clientHeight;
  const copia = svg.cloneNode(true);
  copia.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copia.setAttribute("width", largura);
  copia.setAttribute("height", altura);
  // Fora da página o SVG perde a fonte do CSS e cairia numa serifada
  copia.setAttribute("font-family", "Helvetica, Arial, sans-serif");
  const xml = new XMLSerializer().serializeToString(copia);
  const img = await carregarImagem(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`);

  const canvas = document.createElement("canvas");
  canvas.width = largura * escala;
  canvas.height = altura * escala;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.scale(escala, escala);
  ctx.drawImage(img, 0, 0, largura, altura);
  return { dataUrl: canvas.toDataURL("image/png"), largura, altura };
};

/**
 * Carrega uma imagem (ex.: o logo importado pelo webpack) como PNG em data URL,
 * reduzida para no máximo `larguraMaxima` px (o logo ocupa ~14 mm no PDF).
 * @returns {Promise<{ dataUrl: string, largura: number, altura: number }>}
 */
export const imagemParaDataUrl = async (src, larguraMaxima = 200) => {
  const img = await carregarImagem(src);
  const escala = Math.min(1, larguraMaxima / img.naturalWidth);
  const largura = Math.round(img.naturalWidth * escala);
  const altura = Math.round(img.naturalHeight * escala);
  const canvas = document.createElement("canvas");
  canvas.width = largura;
  canvas.height = altura;
  canvas.getContext("2d").drawImage(img, 0, 0, largura, altura);
  return { dataUrl: canvas.toDataURL("image/png"), largura, altura };
};
