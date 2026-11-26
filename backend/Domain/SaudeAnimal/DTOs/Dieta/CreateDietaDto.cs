using System.ComponentModel.DataAnnotations;
using backend.Domain.SaudeAnimal.Entities;
using backend.Domain.SaudeAnimal.Enums;

namespace backend.Domain.SaudeAnimal.DTOs.Dieta
{
    public class CreateDietaDto
    {
        [Required]
        public int AvaliacaoId { get; set; }
        
        [Required]
        public int AcompanhamentoId { get; set; }

        [Required]
        public int RacaoId { get; set; }

        [Required]
        [EnumDataType(typeof(TipoDieta))]
        public TipoDieta TipoDieta { get; set; }

        public double? PesoAtual { get; set; }
        public double? PesoObjetivo { get; set; }
        public double? PesoIdeal { get; set; }
        public int? DuracaoEstimada { get; set; }

        public PerfilMetabolico? PerfilMetabolico { get; set; }

        // Diretriz do cálculo; sem valor, a dieta nova fica com NRC e a existente mantém a dela.
        [EnumDataType(typeof(DiretrizNutricional))]
        public DiretrizNutricional? Diretriz { get; set; }

        // Crescimento do gato pela FEDIAF: fator da idade (1,5 a 2,5); sem valor, o sistema usa o centro da faixa da idade.
        [Range(1.5, 2.5, ErrorMessage = "O fator de crescimento deve estar entre 1,5 e 2,5 (FEDIAF, 2025, Tab. VII-10).")]
        public double? FatorCrescimento { get; set; }
        
        // Customização opcional pelo usuário
        public double? MultiplicadorEnergetico { get; set; }
        public double? Potencia { get; set; }
        public string? Observacoes { get; set; }
        public int? NumeroFilhotes { get; set; }
        public int? SemanaLactacao { get; set; }
        public int? SemanaGestacao { get; set; }
        public bool? HasAdicionalGestacaoCao { get; set; }
        public string? PrevisoesJson { get; set; }

        // Emagrecimento (Peso Alvo é enviado em PesoObjetivo)
        public NivelRestricao? NivelRestricao { get; set; }
    }
}