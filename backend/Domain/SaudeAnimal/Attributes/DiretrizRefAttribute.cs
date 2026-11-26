using backend.Domain.SaudeAnimal.Enums;

namespace backend.Domain.SaudeAnimal.Attributes
{
    /// <summary>
    /// Diretrizes a que um perfil metabólico pertence. Perfil sem o atributo é do NRC (2006).
    /// Perfis com os mesmos valores nas duas fontes (genéricos, lactação e gata gestante) levam as duas.
    /// </summary>
    [AttributeUsage(AttributeTargets.Field)]
    public class DiretrizRefAttribute : Attribute
    {
        public DiretrizNutricional[] Diretrizes { get; }

        public DiretrizRefAttribute(params DiretrizNutricional[] diretrizes)
        {
            Diretrizes = diretrizes;
        }
    }
}
