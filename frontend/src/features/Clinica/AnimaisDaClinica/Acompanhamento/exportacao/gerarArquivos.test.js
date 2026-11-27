/** @jest-environment node */
// Gera os arquivos de verdade (sem mock do ExcelJS e do jsPDF) e confere o conteúdo.
import ExcelJS from "exceljs";
import { montarPlanilhaAnimal, montarPlanilhaDieta } from "./gerarExcel";
import { montarPdfAnimal, montarPdfDieta, paraWinAnsi } from "./gerarPdf";
import { montarCabecalho } from "./formatacaoExportacao";
import { montarExportacaoAnimal } from "./montarExportacaoAnimal";
import { montarExportacaoDieta } from "./montarExportacaoDieta";
import {
  dietaEmagrecimento,
  dietaManutencao,
  historico,
  historicoUmaAvaliacao,
  identificacaoCompleta,
} from "./__fixtures__/historicoExportacao";

// PNG 1×1 verde, no lugar do gráfico renderizado pelo navegador
const IMAGEM = {
  dataUrl:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGNgYGAAAAAEAAH2FzhVAAAAAElFTkSuQmCC",
  largura: 800,
  altura: 360,
};
const cabecalho = montarCabecalho(identificacaoCompleta, "", "Iury Teste", new Date(2026, 10, 25, 14, 30));
const consulta = historico.consultas[1];

/** Grava e relê a planilha, como o usuário abriria o arquivo. */
const reler = async (wb) => {
  const lida = new ExcelJS.Workbook();
  await lida.xlsx.load(await wb.xlsx.writeBuffer());
  return lida;
};
const linhaDoCampo = (aba, rotulo) => {
  let achada = null;
  aba.eachRow((linha) => {
    if (linha.getCell(1).value === rotulo) achada = linha;
  });
  return achada;
};

describe("Excel da dieta", () => {
  let wb;
  beforeAll(async () => {
    wb = await reler(await montarPlanilhaDieta(montarExportacaoDieta(historico, consulta, dietaEmagrecimento), cabecalho, [IMAGEM]));
  });

  it("tem as abas da dieta, da previsão, das pesagens e do gráfico", () => {
    expect(wb.worksheets.map((a) => a.name)).toEqual(["Dieta", "Previsão semanal", "Pesagens", "Gráfico"]);
  });

  it("a aba Dieta começa pela identificação da clínica e pelo aviso LGPD", () => {
    const aba = wb.getWorksheet("Dieta");
    expect(aba.getCell("A1").value).toBe("Vet Fictícia");
    expect(aba.getCell("A2").value).toBe("CNPJ 11.222.333/0001-81");
    const textos = [];
    aba.eachRow((l) => textos.push(l.getCell(1).value));
    expect(textos).toContain("Prescrição dietética: Rex Júnior");
    expect(textos).toContain("Contém dados pessoais (LGPD). Uso restrito ao atendimento.");
  });

  it("números são números, com formato e unidade ao lado", () => {
    const linha = linhaDoCampo(wb.getWorksheet("Dieta"), "Quantidade por dia");
    expect(linha.getCell(2).value).toBe(164.25);
    expect(linha.getCell(2).numFmt).toBe("#,##0.00");
    expect(linha.getCell(3).value).toBe("g");
  });

  it("a fórmula vai em texto, com ^ no expoente", () => {
    expect(linhaDoCampo(wb.getWorksheet("Dieta"), "Fórmula").getCell(2).value).toBe("[95 × (24kg)^0,75] × 0,6");
  });

  it("previsão com cabeçalho congelado, filtro e 'Alvo atingido' em texto", () => {
    const aba = wb.getWorksheet("Previsão semanal");
    expect(aba.views[0]).toEqual(expect.objectContaining({ state: "frozen", ySplit: 1 }));
    expect(aba.autoFilter).toBeTruthy();
    expect(aba.getRow(1).getCell(1).value).toBe("Semana");
    expect(aba.getRow(2).getCell(5).value).toBe(29.6);
    expect(aba.getRow(4).getCell(2).value).toBe("Alvo atingido");
  });

  it("datas das pesagens são datas do Excel, sem hora", () => {
    const celula = wb.getWorksheet("Pesagens").getRow(2).getCell(2);
    expect(celula.value).toBeInstanceOf(Date);
    expect(celula.value.toISOString()).toBe("2026-11-08T00:00:00.000Z");
    expect(celula.numFmt).toBe("dd/mm/yyyy");
  });

  it("a aba Gráfico tem a imagem e os dados da série", () => {
    expect(wb.model.media).toHaveLength(1);
    const aba = wb.getWorksheet("Gráfico");
    const valores = [];
    aba.eachRow((l) => valores.push(l.getCell(1).value));
    expect(valores).toEqual(expect.arrayContaining(["Semana", "Início", "S1", "S3"]));
  });
});

describe("Excel do animal", () => {
  it("tem Animal, Tutores, Avaliações e os gráficos de peso e ECC; as avaliações têm data e peso numéricos", async () => {
    const wb = await reler(await montarPlanilhaAnimal(montarExportacaoAnimal(historico), cabecalho, [IMAGEM, IMAGEM]));
    expect(wb.worksheets.map((a) => a.name)).toEqual(["Animal", "Tutores", "Avaliações", "Gráfico peso", "Gráfico ECC"]);
    expect(wb.model.media).toHaveLength(2);
    const linha = wb.getWorksheet("Avaliações").getRow(2);
    expect(linha.getCell(1).value).toBeInstanceOf(Date);
    expect(linha.getCell(2).value).toBe(30);
  });

  it("a aba Gráfico ECC tem a data, o escore e a classificação de cada avaliação", async () => {
    const wb = await reler(await montarPlanilhaAnimal(montarExportacaoAnimal(historico), cabecalho, [IMAGEM, IMAGEM]));
    const linhas = [];
    wb.getWorksheet("Gráfico ECC").eachRow((l) => linhas.push([l.getCell(1).value, l.getCell(2).value, l.getCell(3).value]));
    const cabecalhoTabela = linhas.findIndex((l) => l[0] === "Data");
    expect(linhas[cabecalhoTabela]).toEqual(["Data", "ECC", "Classificação"]);
    expect(linhas[cabecalhoTabela + 1][0]).toBeInstanceOf(Date);
    expect(linhas[cabecalhoTabela + 1].slice(1)).toEqual([8, "8 - Obesidade"]);
  });

  it("com uma avaliação só não cria a aba Gráfico", async () => {
    const wb = await reler(await montarPlanilhaAnimal(montarExportacaoAnimal(historicoUmaAvaliacao), cabecalho, []));
    expect(wb.worksheets.map((a) => a.name)).toEqual(["Animal", "Tutores", "Avaliações"]);
  });

  it("dieta de manutenção sem previsão gera só a aba Dieta", async () => {
    const wb = await reler(await montarPlanilhaDieta(montarExportacaoDieta(historico, consulta, dietaManutencao), cabecalho, []));
    expect(wb.worksheets.map((a) => a.name)).toEqual(["Dieta"]);
  });
});

describe("PDF", () => {
  const textoDoPdf = (doc) => Buffer.from(doc.output("arraybuffer")).toString("latin1");

  it("PDF da dieta: orientação na página 1, anexo técnico depois, rodapé com página e LGPD", async () => {
    const doc = await montarPdfDieta(montarExportacaoDieta(historico, consulta, dietaEmagrecimento), cabecalho, [IMAGEM]);
    const texto = textoDoPdf(doc);

    expect(doc.getNumberOfPages()).toBe(2);
    expect(texto).toContain("Orientação ao tutor");
    expect(texto).toContain("Anexo técnico");
    expect(texto).toContain("Oferecer 164,25 g por dia de Ração Fictícia Light");
    expect(texto).toContain("Página 1 de 2");
    expect(texto).toContain("Contém dados pessoais \\(LGPD\\)"); // no PDF os parênteses do texto vão escapados
    expect(texto).toContain("CNPJ 11.222.333/0001-81");
  });

  it("PDF do paciente traz o tutor e os gráficos do peso e do ECC", async () => {
    const doc = await montarPdfAnimal(montarExportacaoAnimal(historico), cabecalho, [IMAGEM, IMAGEM]);
    const texto = textoDoPdf(doc);

    expect(texto).toContain("Ficha do animal: Rex Júnior");
    expect(texto).toContain("Maria Fictícia");
    expect(texto).toContain("Evolução do peso nas avaliações");
    expect(texto).toContain("Evolução do escore de condição corporal");
  });

  it("PDF do paciente com uma avaliação só cabe numa página, sem gráficos", async () => {
    const doc = await montarPdfAnimal(montarExportacaoAnimal(historicoUmaAvaliacao), cabecalho, []);
    const texto = textoDoPdf(doc);

    expect(doc.getNumberOfPages()).toBe(1);
    expect(texto).not.toContain("Evolução do peso nas avaliações");
  });

  it("paraWinAnsi troca os símbolos que a fonte padrão não tem", () => {
    expect(paraWinAnsi("(254 − 135) ≈ 119 ≥ 100 → ok")).toBe("(254 - 135) ~ 119 >= 100 -> ok");
    expect(paraWinAnsi("Ração – 1,5 kg × PC")).toBe("Ração – 1,5 kg × PC");
    expect(paraWinAnsi("ⓘ")).toBe("?");
  });
});
