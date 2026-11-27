import { renderHook, act } from "@testing-library/react";
import { message } from "antd";
import { useAuth } from "../../../../../services/AuthContext";
import { identificacaoDaClinicaAPI } from "../../../../../api/clinica/identificacaoDaClinicaAPI";
import { gerarPdfAnimal, gerarPdfDieta } from "./gerarPdf";
import { gerarExcelAnimal, gerarExcelDieta } from "./gerarExcel";
import { baixarArquivo, imagemParaDataUrl } from "./arquivosExportacao";
import { renderizarGraficoPng } from "./GraficoExportacao";
import { useExportacao } from "./useExportacao";
import { dietaEmagrecimento, historico, identificacaoCompleta } from "./__fixtures__/historicoExportacao";

jest.mock("../../../../../services/AuthContext", () => ({ useAuth: jest.fn() }));
jest.mock("../../../../../api/clinica/identificacaoDaClinicaAPI", () => ({
  identificacaoDaClinicaAPI: { obter: jest.fn() },
}));
jest.mock("./gerarPdf", () => ({ gerarPdfAnimal: jest.fn(), gerarPdfDieta: jest.fn() }));
jest.mock("./gerarExcel", () => ({ gerarExcelAnimal: jest.fn(), gerarExcelDieta: jest.fn() }));
jest.mock("./arquivosExportacao", () => ({ baixarArquivo: jest.fn(), imagemParaDataUrl: jest.fn() }));
jest.mock("./GraficoExportacao", () => ({ renderizarGraficoPng: jest.fn() }));
jest.mock("antd", () => ({ ...jest.requireActual("antd"), message: { success: jest.fn(), error: jest.fn() } }));

const BLOB = { tipo: "blob-falso" };
const PNG = { dataUrl: "data:image/png;base64,AA==", largura: 800, altura: 360 };
const LOGO = { dataUrl: "data:image/png;base64,BB==", largura: 200, altura: 208 };
const hoje = () => new Date().toISOString().slice(0, 10);

beforeEach(() => {
  jest.clearAllMocks();
  useAuth.mockReturnValue({ nomeClinica: "Clínica do Token", userName: "Iury Teste" });
  identificacaoDaClinicaAPI.obter.mockResolvedValue({ succeeded: true, data: identificacaoCompleta });
  imagemParaDataUrl.mockResolvedValue(LOGO);
  renderizarGraficoPng.mockResolvedValue(PNG);
  [gerarPdfAnimal, gerarPdfDieta, gerarExcelAnimal, gerarExcelDieta].forEach((g) => g.mockResolvedValue(BLOB));
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => console.error.mockRestore());

describe("useExportacao", () => {
  it("exporta o paciente em PDF com o cabeçalho da clínica, o logo e o gráfico", async () => {
    const { result } = renderHook(() => useExportacao(historico));

    await act(() => result.current.exportarAnimal("pdf"));

    expect(gerarPdfAnimal).toHaveBeenCalledTimes(1);
    const [conteudo, cabecalho, imagens] = gerarPdfAnimal.mock.calls[0];
    expect(conteudo.titulo).toBe("Ficha do animal: Rex Júnior");
    expect(cabecalho.nomeClinica).toBe("Vet Fictícia");
    expect(cabecalho.contato[0]).toBe("CNPJ 11.222.333/0001-81");
    expect(cabecalho.geradoPor).toBe("Iury Teste");
    expect(cabecalho.logo).toBe(LOGO);
    // Um PNG por gráfico (peso e ECC), na ordem de conteudo.graficos
    expect(renderizarGraficoPng).toHaveBeenCalledTimes(2);
    expect(imagens).toEqual([PNG, PNG]);
    expect(baixarArquivo).toHaveBeenCalledWith(BLOB, `animal_rex_junior_${hoje()}.pdf`);
    expect(result.current.exportando).toBeNull();
  });

  it("exporta a dieta em Excel, achando a consulta pela dieta", async () => {
    const { result } = renderHook(() => useExportacao(historico));

    await act(() => result.current.exportarDieta("xlsx", dietaEmagrecimento));

    const [conteudo] = gerarExcelDieta.mock.calls[0];
    expect(conteudo.titulo).toBe("Prescrição dietética: Rex Júnior");
    expect(conteudo.dadosAnimal.find((c) => c.rotulo === "Tutor").valor).toBe("Maria Fictícia");
    expect(baixarArquivo).toHaveBeenCalledWith(BLOB, `dieta_rex_junior_emagrecimento_${hoje()}.xlsx`);
  });

  it("marca o que está sendo exportado enquanto gera", async () => {
    let liberar;
    gerarExcelAnimal.mockReturnValue(new Promise((resolve) => (liberar = resolve)));
    const { result } = renderHook(() => useExportacao(historico));

    let promessa;
    act(() => {
      promessa = result.current.exportarAnimal("xlsx");
    });
    await act(async () => {
      await Promise.resolve();
    });
    expect(result.current.exportando).toBe("animal-xlsx");

    await act(async () => {
      liberar(BLOB);
      await promessa;
    });
    expect(result.current.exportando).toBeNull();
  });

  it("busca a identificação da clínica uma vez só por tela", async () => {
    const { result } = renderHook(() => useExportacao(historico));

    await act(() => result.current.exportarAnimal("pdf"));
    await act(() => result.current.exportarAnimal("xlsx"));

    expect(identificacaoDaClinicaAPI.obter).toHaveBeenCalledTimes(1);
    expect(imagemParaDataUrl).toHaveBeenCalledTimes(1);
  });

  it("se a identificação falhar, o arquivo sai com o nome da clínica do token", async () => {
    identificacaoDaClinicaAPI.obter.mockRejectedValue({ message: "Not Found" });
    const { result } = renderHook(() => useExportacao(historico));

    await act(() => result.current.exportarAnimal("pdf"));

    const [, cabecalho] = gerarPdfAnimal.mock.calls[0];
    expect(cabecalho.nomeClinica).toBe("Clínica do Token");
    expect(cabecalho.contato).toEqual([]);
    expect(baixarArquivo).toHaveBeenCalled();
    expect(message.error).not.toHaveBeenCalled();
  });

  it("se o gráfico falhar, o arquivo sai sem ele", async () => {
    renderizarGraficoPng.mockRejectedValue(new Error("canvas"));
    const { result } = renderHook(() => useExportacao(historico));

    await act(() => result.current.exportarAnimal("pdf"));

    expect(gerarPdfAnimal.mock.calls[0][2]).toEqual([null, null]);
    expect(baixarArquivo).toHaveBeenCalled();
  });

  it("se a geração falhar, avisa o usuário e não baixa nada", async () => {
    gerarPdfDieta.mockRejectedValue(new Error("falhou"));
    const { result } = renderHook(() => useExportacao(historico));

    await act(() => result.current.exportarDieta("pdf", dietaEmagrecimento));

    expect(message.error).toHaveBeenCalledWith("Não foi possível gerar o arquivo.");
    expect(baixarArquivo).not.toHaveBeenCalled();
    expect(result.current.exportando).toBeNull();
  });

  it("sem histórico carregado não faz nada", async () => {
    const { result } = renderHook(() => useExportacao(null));

    await act(() => result.current.exportarAnimal("pdf"));

    expect(identificacaoDaClinicaAPI.obter).not.toHaveBeenCalled();
    expect(gerarPdfAnimal).not.toHaveBeenCalled();
  });
});
