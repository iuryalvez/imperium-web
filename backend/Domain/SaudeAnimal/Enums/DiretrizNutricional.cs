using System.ComponentModel.DataAnnotations;

namespace backend.Domain.SaudeAnimal.Enums
{
    /// <summary>
    /// Diretriz usada no cálculo da dieta. Fica gravada na dieta para que o cálculo possa ser conferido depois,
    /// mesmo quando o K é editado e o perfil passa para o genérico.
    /// </summary>
    public enum DiretrizNutricional
    {
        [Display(Name = "NRC (2006)")]
        NRC = 1,

        [Display(Name = "FEDIAF (2025)")]
        FEDIAF = 2
    }
}
