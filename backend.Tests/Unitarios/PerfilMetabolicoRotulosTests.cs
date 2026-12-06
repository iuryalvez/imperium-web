using backend.Domain.General.Extensions;
using backend.Domain.SaudeAnimal.Enums;
using backend.Domain.SaudeAnimal.Services;
using System.Text.RegularExpressions;
using Xunit;

namespace backend.Tests.Unitarios
{
    /// <summary>Os rótulos dos perfis metabólicos ficam no singular e só com a primeira letra maiúscula.</summary>
    public class PerfilMetabolicoRotulosTests
    {
        private static readonly Regex Plural = new(@"^(Cães|Gatos|Cadelas|Gatas)\b");

        [Fact]
        public void Descricoes_FicamNoSingular()
        {
            foreach (var (perfil, dados) in PerfilMetabolicoDados.Dados)
                Assert.False(Plural.IsMatch(dados.descricao), $"{perfil}: '{dados.descricao}' está no plural");
        }

        [Fact]
        public void NomesDeExibicao_FicamNoSingularEComCaixaDeFraseNoInicio()
        {
            foreach (var perfil in Enum.GetValues<PerfilMetabolico>())
            {
                var nome = perfil.GetDisplayName();
                Assert.False(Plural.IsMatch(nome), $"{perfil}: '{nome}' está no plural");
                Assert.DoesNotContain("Customizado", nome);
                Assert.DoesNotContain(" Em ", nome);
                Assert.DoesNotContain(" Anos", nome);
            }
        }

        [Fact]
        public void PerfilDeEmagrecimento_TemOMesmoNomeNoSeletorENaDescricao()
        {
            Assert.Equal("Cão em emagrecimento", PerfilMetabolico.CaoEmEmagrecimento.GetDisplayName());
            Assert.Equal("Cão em emagrecimento", PerfilMetabolicoDados.Dados[PerfilMetabolico.CaoEmEmagrecimento].descricao);
            Assert.Equal("Gato em emagrecimento", PerfilMetabolico.GatoEmEmagrecimento.GetDisplayName());
            Assert.Equal("Gato em emagrecimento", PerfilMetabolicoDados.Dados[PerfilMetabolico.GatoEmEmagrecimento].descricao);
        }
    }
}
