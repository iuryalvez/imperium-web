namespace backend.Domain.GestaoClinica.DTOs
{
    /// <summary>
    /// Identificação e contato da clínica, para o cabeçalho dos arquivos exportados (PDF e Excel).
    /// Lido por todos os perfis da clínica; por isso não traz campos internos (Id, status, logo, datas).
    /// </summary>
    public class GetClinicaIdentificacaoDto
    {
        public string? NomeClinica { get; set; }
        public string? NomeFantasia { get; set; }
        public string? Cnpj { get; set; }
        public string? Telefone { get; set; }
        public string? Whatsapp { get; set; }
        public string? Email { get; set; }
        public string? Instagram { get; set; }
        public string? Cep { get; set; }
        public string? Logradouro { get; set; }
        public string? Complemento { get; set; }
        public string? Bairro { get; set; }
        public string? Cidade { get; set; }
        public string? Uf { get; set; }
    }
}
