using backend.Domain.AtendimentoAnimal.Entities;
using backend.Domain.AtendimentoAnimal.Enums;
using Xunit;

namespace backend.Tests.Unitarios
{
    /// <summary>
    /// Fase da vida calculada pela idade (e, no cão, pelo porte), conforme as diretrizes da AAHA:
    /// cães, Creevy et al. (2019), aproximadas por idades fixas e corte de 25 kg; gatos, AAHA/AAFP,
    /// Quimby et al. (2021), com quatro fases e sem geriátrico.
    /// </summary>
    public class FaseVidaTests
    {
        private static DateTime NascidoHa(int anos, int mesesExtras = 0) =>
            DateTime.Today.AddYears(-anos).AddMonths(-mesesExtras).AddDays(-1);

        [Theory]
        [InlineData(0, 6, FaseVidaAnimal.Filhote)]
        [InlineData(1, 0, FaseVidaAnimal.Jovem)]
        [InlineData(6, 0, FaseVidaAnimal.Jovem)]
        [InlineData(7, 0, FaseVidaAnimal.Adulto)]
        [InlineData(10, 0, FaseVidaAnimal.Adulto)]
        [InlineData(11, 0, FaseVidaAnimal.Senior)]
        [InlineData(15, 0, FaseVidaAnimal.Senior)]
        [InlineData(20, 0, FaseVidaAnimal.Senior)]
        public void FaseVida_GatoPorIdade_SegueAahaAafp2021(int anos, int meses, FaseVidaAnimal esperada)
        {
            var gato = new Animal { Especie = EspecieAnimal.Gato, Nascimento = NascidoHa(anos, meses), Peso = 4 };

            Assert.Equal(esperada, gato.FaseVida);
        }

        [Theory]
        [InlineData(0, 6, FaseVidaAnimal.Filhote)]
        [InlineData(2, 0, FaseVidaAnimal.Jovem)]
        [InlineData(3, 0, FaseVidaAnimal.Adulto)]
        [InlineData(6, 0, FaseVidaAnimal.Adulto)]
        [InlineData(7, 0, FaseVidaAnimal.Senior)]
        [InlineData(10, 0, FaseVidaAnimal.Senior)]
        [InlineData(11, 0, FaseVidaAnimal.Geriatrico)]
        public void FaseVida_CaoAbaixoDe25Kg_SegueIdadesFixas(int anos, int meses, FaseVidaAnimal esperada)
        {
            var cao = new Animal { Especie = EspecieAnimal.Cao, Nascimento = NascidoHa(anos, meses), Peso = 24.9 };

            Assert.Equal(esperada, cao.FaseVida);
        }

        [Theory]
        [InlineData(2, 0, FaseVidaAnimal.Jovem)]
        [InlineData(5, 0, FaseVidaAnimal.Adulto)]
        [InlineData(6, 0, FaseVidaAnimal.Senior)]
        [InlineData(8, 0, FaseVidaAnimal.Senior)]
        [InlineData(9, 0, FaseVidaAnimal.Geriatrico)]
        public void FaseVida_CaoAPartirDe25Kg_TerminaAdultoESeniorMaisCedo(int anos, int meses, FaseVidaAnimal esperada)
        {
            var cao = new Animal { Especie = EspecieAnimal.Cao, Nascimento = NascidoHa(anos, meses), Peso = 25.0 };

            Assert.Equal(esperada, cao.FaseVida);
        }
    }
}
