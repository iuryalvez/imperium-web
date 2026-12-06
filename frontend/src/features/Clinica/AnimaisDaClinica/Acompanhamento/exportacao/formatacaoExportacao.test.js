import {
  arredondar,
  formatarDataBR,
  formatarNumeroBR,
  formatarNumeroLivreBR,
  formatarValor,
  formatoNumeroExcel,
  linhasContatoClinica,
  montarCabecalho,
  nomeArquivoExportacao,
  nomeExibicaoClinica,
  paraDataExcel,
} from "./formatacaoExportacao";
import { rotuloEcc, rotuloEspecie, rotuloReprodutivo, rotuloSexo } from "./rotulosExportacao";
import { identificacaoCompleta } from "./__fixtures__/historicoExportacao";

describe("números e datas em pt-BR", () => {
  it("usa vírgula decimal e ponto de milhar", () => {
    expect(formatarNumeroBR(1234.5)).toBe("1.234,50");
    expect(formatarNumeroBR(0.75, 1)).toBe("0,8");
    expect(formatarNumeroLivreBR(0.75)).toBe("0,75");
    expect(formatarNumeroLivreBR(130)).toBe("130");
  });

  it("valor que não é número vira traço", () => {
    expect(formatarNumeroBR(null)).toBe("-");
    expect(formatarNumeroBR(NaN)).toBe("-");
    expect(formatarNumeroLivreBR(undefined)).toBe("-");
  });

  it("datas saem em DD/MM/AAAA, de DateOnly ou de data e hora", () => {
    expect(formatarDataBR("2026-11-25")).toBe("25/11/2026");
    expect(formatarDataBR("2026-03-01T10:00:00")).toBe("01/03/2026");
    expect(formatarDataBR(null)).toBe("-");
  });

  it("data do Excel vai em meia-noite UTC, sem a hora do fuso", () => {
    expect(paraDataExcel("2026-11-08").toISOString()).toBe("2026-11-08T00:00:00.000Z");
    expect(paraDataExcel(null)).toBeNull();
  });

  it("arredonda para as casas pedidas", () => {
    expect(arredondar(0.3999999999999986, 3)).toBe(0.4);
    expect(arredondar(1.689189, 2)).toBe(1.69);
    expect(arredondar("Alvo atingido", 2)).toBe("Alvo atingido");
  });

  it("formatarValor respeita tipo, casas e sufixo", () => {
    expect(formatarValor(29.1, { tipo: "numero", casas: 2, sufixo: "kg" })).toBe("29,10 kg");
    expect(formatarValor("Alvo atingido", { tipo: "numero" })).toBe("Alvo atingido");
    expect(formatarValor("2026-11-08", { tipo: "data" })).toBe("08/11/2026");
    expect(formatarValor("", {})).toBe("-");
    expect(formatarValor(null, { tipo: "numero", sufixo: "kg" })).toBe("-");
  });

  it("formato de número do Excel acompanha as casas", () => {
    expect(formatoNumeroExcel(0)).toBe("#,##0");
    expect(formatoNumeroExcel(2)).toBe("#,##0.00");
  });
});

describe("nome do arquivo", () => {
  const data = new Date(2026, 10, 25);

  it("tira acentos, espaços e parênteses, e termina com a data ISO", () => {
    expect(nomeArquivoExportacao("animal", "Rex Júnior", null, "pdf", data)).toBe("animal_rex_junior_2026-11-25.pdf");
    expect(nomeArquivoExportacao("dieta", "Bento (teste emagrecimento)", "Emagrecimento", "xlsx", data)).toBe(
      "dieta_bento_teste_emagrecimento_emagrecimento_2026-11-25.xlsx"
    );
  });

  it("sem nome do animal usa 'animal'", () => {
    expect(nomeArquivoExportacao("dieta", "", "Lactação", "pdf", data)).toBe("dieta_animal_lactacao_2026-11-25.pdf");
  });
});

describe("cabeçalho da clínica", () => {
  it("prefere o nome fantasia e cai para o nome da clínica e depois para o AuthContext", () => {
    expect(nomeExibicaoClinica(identificacaoCompleta)).toBe("Vet Fictícia");
    expect(nomeExibicaoClinica({ nomeClinica: "Clínica X" })).toBe("Clínica X");
    expect(nomeExibicaoClinica(null, "Clínica do Token")).toBe("Clínica do Token");
  });

  it("monta as linhas de contato formatadas", () => {
    expect(linhasContatoClinica(identificacaoCompleta)).toEqual([
      "CNPJ 11.222.333/0001-81",
      "Tel. (62) 3333-4444 · WhatsApp (62) 99999-8888",
      "contato@vet.test · @vet.ficticia",
      "Rua Fictícia, 10, Sala 2 · Centro · Goiânia/GO · CEP 74000-000",
    ]);
  });

  it("clínica sem contato não gera nenhuma linha (decisão: omitir)", () => {
    expect(linhasContatoClinica({ nomeClinica: "Só o nome" })).toEqual([]);
    expect(linhasContatoClinica(null)).toEqual([]);
  });

  it("só o que estiver preenchido entra", () => {
    expect(linhasContatoClinica({ whatsapp: "62999998888", cidade: "Goiânia" })).toEqual([
      "WhatsApp (62) 99999-8888",
      "Goiânia",
    ]);
  });

  it("montarCabecalho usa o AuthContext quando a identificação falhou", () => {
    const cab = montarCabecalho(null, "Clínica do Token", "Iury Teste", new Date(2026, 10, 25, 14, 30));
    expect(cab.nomeClinica).toBe("Clínica do Token");
    expect(cab.contato).toEqual([]);
    expect(cab.textoGeracao).toBe("Gerado em 25/11/2026 14:30 por Iury Teste no IMPERIUM");
  });

  it("sem usuário, o texto de geração não tem 'por'", () => {
    expect(montarCabecalho(null, "X", "", new Date(2026, 10, 25, 9, 5)).textoGeracao).toBe(
      "Gerado em 25/11/2026 09:05 no IMPERIUM"
    );
  });
});

describe("rótulos", () => {
  it("espécie e sexo vindos do historico-completo", () => {
    expect(rotuloEspecie("Cao")).toBe("Cão");
    expect(rotuloEspecie("Gato")).toBe("Gato");
    expect(rotuloSexo("Femea")).toBe("Fêmea");
    expect(rotuloSexo("Macho")).toBe("Macho");
  });

  it("ECC no formato da ficha, com a classe da espécie", () => {
    expect(rotuloEcc(5, "Cao")).toBe("5 - Ideal");
    expect(rotuloEcc(4, "Gato")).toBe("4 - Magro");
    expect(rotuloEcc(null, "Cao")).toBeNull();
  });

  it("situação reprodutiva só quando há", () => {
    expect(rotuloReprodutivo({ isGestante: true, semanaGestacao: 6 })).toBe("Gestante (semana 6)");
    expect(rotuloReprodutivo({ isLactanteNumeroFilhotes: 5, semanaLactacao: 2 })).toBe("Lactante (5 filhote(s), semana 2)");
    expect(rotuloReprodutivo({ isGestante: false, isLactanteNumeroFilhotes: 0 })).toBeNull();
  });
});
