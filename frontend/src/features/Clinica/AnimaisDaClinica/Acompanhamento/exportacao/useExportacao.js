import { useCallback, useRef, useState } from "react";
import { message } from "antd";
import { useAuth } from "../../../../../services/AuthContext";
import { identificacaoDaClinicaAPI } from "../../../../../api/clinica/identificacaoDaClinicaAPI";
import logoImperium from "../../../../../assets/imperium-logo.png";
import { montarCabecalho, nomeArquivoExportacao } from "./formatacaoExportacao";
import { montarExportacaoAnimal } from "./montarExportacaoAnimal";
import { montarExportacaoDieta } from "./montarExportacaoDieta";
import { gerarPdfAnimal, gerarPdfDieta } from "./gerarPdf";
import { gerarExcelAnimal, gerarExcelDieta } from "./gerarExcel";
import { baixarArquivo, imagemParaDataUrl } from "./arquivosExportacao";
import { renderizarGraficoPng } from "./GraficoExportacao";

export { FORMATOS } from "./formatacaoExportacao";

const GERADORES = {
  animal: { pdf: gerarPdfAnimal, xlsx: gerarExcelAnimal },
  dieta: { pdf: gerarPdfDieta, xlsx: gerarExcelDieta },
};

/**
 * Exportação do animal e das dietas em PDF e Excel, gerada no navegador a partir do histórico
 * que a tela já carregou (o isolamento e o filtro do contato do tutor já vêm do backend).
 *
 * @param {object|null} historico - AnimalCompletoDto do acompanhamento.
 * @returns {{ exportando: string|null, exportarAnimal: (formato) => Promise, exportarDieta: (formato, dieta) => Promise }}
 *   `exportando` é "animal-pdf", "dieta-12-xlsx"... enquanto o arquivo é gerado.
 */
export const useExportacao = (historico) => {
  const { nomeClinica, userName } = useAuth();
  const [exportando, setExportando] = useState(null);
  const identificacaoRef = useRef(null);
  const logoRef = useRef(null);

  // Identificação da clínica: buscada uma vez por tela; se falhar, o cabeçalho usa só o nome do AuthContext
  const obterCabecalho = useCallback(async () => {
    if (!identificacaoRef.current) {
      try {
        const resposta = await identificacaoDaClinicaAPI.obter();
        identificacaoRef.current = resposta?.data || null;
      } catch {
        identificacaoRef.current = null;
      }
    }
    if (!logoRef.current) {
      try {
        logoRef.current = await imagemParaDataUrl(logoImperium);
      } catch {
        logoRef.current = null;
      }
    }
    return { ...montarCabecalho(identificacaoRef.current, nomeClinica, userName), logo: logoRef.current };
  }, [nomeClinica, userName]);

  const exportar = useCallback(
    async (tipo, formato, chave, montar, complementoNome) => {
      if (!historico) return;
      setExportando(chave);
      try {
        const cabecalho = await obterCabecalho();
        const conteudo = montar();
        // Um PNG por gráfico, na mesma ordem; se um falhar, o arquivo sai sem ele (com os dados)
        const imagens = [];
        for (const grafico of conteudo.graficos || []) {
          try {
            imagens.push(await renderizarGraficoPng(grafico));
          } catch {
            imagens.push(null);
          }
        }
        const blob = await GERADORES[tipo][formato](conteudo, cabecalho, imagens);
        baixarArquivo(blob, nomeArquivoExportacao(tipo, conteudo.nomeAnimal, complementoNome, formato));
      } catch (erro) {
        console.error("Erro ao gerar o arquivo de exportação:", erro);
        message.error("Não foi possível gerar o arquivo.");
      } finally {
        setExportando(null);
      }
    },
    [historico, obterCabecalho]
  );

  const exportarAnimal = useCallback(
    (formato) => exportar("animal", formato, `animal-${formato}`, () => montarExportacaoAnimal(historico)),
    [exportar, historico]
  );

  const exportarDieta = useCallback(
    (formato, dieta) => {
      const consulta = (historico?.consultas || []).find((c) => c.avaliacao?.dieta?.id === dieta?.id);
      return exportar(
        "dieta",
        formato,
        `dieta-${dieta?.id}-${formato}`,
        () => montarExportacaoDieta(historico, consulta, dieta),
        dieta?.tipoDietaLabel
      );
    },
    [exportar, historico]
  );

  return { exportando, exportarAnimal, exportarDieta };
};
