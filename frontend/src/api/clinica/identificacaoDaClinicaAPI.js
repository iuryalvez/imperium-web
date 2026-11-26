import api from "../index";
import endpoints from "../../services/Endpoints";

// Identificação e contato da clínica do vínculo atual, usados no cabeçalho dos arquivos exportados.
// A clínica vem do token no backend; nada é enviado.
export const identificacaoDaClinicaAPI = {
  obter: async () => {
    try {
      const response = await api.get(endpoints.clinica.identificacao);
      return response.data; // ServiceResult: { succeeded, data: { nomeClinica, nomeFantasia, ... } }
    } catch (error) {
      console.error("Erro ao buscar a identificação da clínica:", error);
      throw error.response ? error.response.data : error;
    }
  },
};
