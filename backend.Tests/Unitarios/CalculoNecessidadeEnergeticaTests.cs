using backend.Domain.AtendimentoAnimal.Entities;
using backend.Domain.AtendimentoAnimal.Enums;
using backend.Domain.SaudeAnimal.Entities;
using backend.Domain.SaudeAnimal.Enums;
using backend.Domain.SaudeAnimal.Services;
using System.Text.Json;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace backend.Tests.Unitarios
{
    /// <summary>
    /// Testes unitários (sem banco nem API) do cálculo de necessidade energética.
    /// Os valores esperados vêm das fórmulas do NRC (2006), calculados à parte.
    /// </summary>
    public class CalculoNecessidadeEnergeticaTests
    {
        private readonly CalculoNecessidadeEnergetica _calculo = new(NullLogger<CalculoNecessidadeEnergetica>.Instance);

        [Fact]
        public void CalcularManutencao_Cao10KgComK130EP075_Retorna731Kcal()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Peso = 10 };
            var dieta = new Dieta { TipoDieta = TipoDieta.Manutencao, MultiplicadorEnergetico = 130, Potencia = 0.75 };

            var resultado = _calculo.CalcularManutencao(animal, dieta);

            // 130 × 10^0,75
            Assert.Equal(731.044, resultado);
            Assert.Equal(130, dieta.FatorK);
            Assert.Equal(0.75, dieta.Expoente);
        }

        [Fact]
        public void CalcularManutencao_SemPeso_LancaArgumentException()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Peso = null };
            var dieta = new Dieta { TipoDieta = TipoDieta.Manutencao, MultiplicadorEnergetico = 130, Potencia = 0.75 };

            Assert.Throws<ArgumentException>(() => _calculo.CalcularManutencao(animal, dieta));
        }

        [Fact]
        public void CalcularManutencao_SemMultiplicadorOuPotencia_LancaInvalidOperationException()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Peso = 10 };
            var dieta = new Dieta { TipoDieta = TipoDieta.Manutencao, MultiplicadorEnergetico = null, Potencia = 0.75 };

            Assert.Throws<InvalidOperationException>(() => _calculo.CalcularManutencao(animal, dieta));
        }

        [Fact]
        public void CalcularManutencao_FatorDiferenteDoPerfil_MarcaComoCustomizado()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Peso = 10 };
            var dieta = new Dieta { TipoDieta = TipoDieta.Manutencao, MultiplicadorEnergetico = 999, Potencia = 0.75 };

            _calculo.CalcularManutencao(animal, dieta);

            Assert.True(dieta.IsCustomizado);
        }

        [Fact]
        public void CalcularNecessidadeTotal_CrescimentoCao_UsaFormulaDoNrc()
        {
            // Filhote de 5 kg com peso adulto de 20 kg (p = 0,25): 130 × 5^0,75 × 3,2 × (e^(−0,87p) − 0,1)
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Macho, Peso = 5 };
            var dieta = new Dieta { TipoDieta = TipoDieta.Crescimento, MultiplicadorEnergetico = 130, Potencia = 0.75, PesoObjetivo = 20 };

            Assert.Equal(979.984, _calculo.CalcularNecessidadeTotal(animal, dieta));
        }

        [Fact]
        public void CalcularNecessidadeTotal_CrescimentoGato_UsaFormulaDoNrc()
        {
            // Filhote de 1 kg com peso adulto de 4 kg (p = 0,25): 100 × 1^0,67 × 6,7 × (e^(−0,189p) − 0,66)
            var animal = new Animal { Especie = EspecieAnimal.Gato, Sexo = Sexo.Femea, Peso = 1 };
            var dieta = new Dieta { TipoDieta = TipoDieta.Crescimento, MultiplicadorEnergetico = 100, Potencia = 0.67, PesoObjetivo = 4 };

            Assert.Equal(196.879, _calculo.CalcularNecessidadeTotal(animal, dieta));
        }

        [Fact]
        public void CalcularNecessidadeTotal_CrescimentoSemPesoAdultoConhecido_LancaInvalidOperationException()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Macho, Peso = 5 };
            var dieta = new Dieta { TipoDieta = TipoDieta.Crescimento, MultiplicadorEnergetico = 130, Potencia = 0.75 };

            Assert.Throws<InvalidOperationException>(() => _calculo.CalcularNecessidadeTotal(animal, dieta));
        }

        [Fact]
        public void CalcularEmagrecimento_Cao38KgAlvo34Moderada_UsaManutencaoDoPesoAlvo()
        {
            // Guimarães e Tudury (2006): 130 × 34^0,75 × 0,60 ≈ 1098 kcal
            var animal = new Animal { Especie = EspecieAnimal.Cao, Peso = 38 };
            var dieta = new Dieta
            {
                TipoDieta = TipoDieta.Emagrecimento, PerfilMetabolico = PerfilMetabolico.CaoEmEmagrecimento,
                MultiplicadorEnergetico = 130, Potencia = 0.75, PesoObjetivo = 34, NivelRestricao = NivelRestricao.Moderada,
            };

            var resultado = _calculo.CalcularEmagrecimento(animal, dieta);

            Assert.Equal(Math.Round(130 * Math.Pow(34, 0.75) * 0.60, 3), resultado);
            Assert.Equal(1098, Math.Round(resultado));
        }

        [Fact]
        public void CalcularEmagrecimento_Cao_DescricaoDoPerfilFicaNoSingular()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Peso = 38 };
            var dieta = new Dieta
            {
                TipoDieta = TipoDieta.Emagrecimento, PerfilMetabolico = PerfilMetabolico.CaoEmEmagrecimento,
                MultiplicadorEnergetico = 130, Potencia = 0.75, PesoObjetivo = 34, NivelRestricao = NivelRestricao.Moderada,
            };

            _calculo.CalcularEmagrecimento(animal, dieta);

            Assert.StartsWith("Cão em emagrecimento (NRC, 2006) – Restrição", dieta.PerfilNutricional);
            Assert.DoesNotContain("Cães em emagrecimento", dieta.PerfilNutricional);
        }

        [Fact]
        public void CalcularEmagrecimento_Previsoes_TemAMesmaEnergiaEmTodasAsSemanasAteOAlvo()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Peso = 38 };
            var dieta = new Dieta
            {
                TipoDieta = TipoDieta.Emagrecimento, PerfilMetabolico = PerfilMetabolico.CaoEmEmagrecimento,
                MultiplicadorEnergetico = 130, Potencia = 0.75, PesoObjetivo = 34, NivelRestricao = NivelRestricao.Moderada,
            };

            var resultado = _calculo.CalcularEmagrecimento(animal, dieta);

            var previsoes = JsonDocument.Parse(dieta.PrevisoesJson!).RootElement.EnumerateArray().ToList();
            Assert.Equal(NivelRestricaoDados.DuracaoPlanoEmagrecimentoSemanas, previsoes.Count);
            var emRestricao = previsoes.Where(p => !p.GetProperty("alvoAtingido").GetBoolean()).ToList();
            Assert.NotEmpty(emRestricao);
            Assert.All(emRestricao, p => Assert.Equal(resultado, p.GetProperty("kcal").GetDouble()));
            // A projeção do peso é linear: perde os mesmos kg toda semana (1,5% de 38 kg = 0,57 kg)
            Assert.Equal(38 - 0.57, emRestricao[1].GetProperty("pesoInicio").GetDouble(), 3);
            Assert.Equal(38 - 2 * 0.57, emRestricao[2].GetProperty("pesoInicio").GetDouble(), 3);
        }

        [Fact]
        public void CalcularGestacao_Gata4KgComKEPDoPerfil_Retorna140xPC067SemPrevisoes()
        {
            var (k, p, _, _, _) = PerfilMetabolicoDados.Dados[PerfilMetabolico.GataEmGestacao];
            var animal = new Animal { Especie = EspecieAnimal.Gato, Sexo = Sexo.Femea, Peso = 4 };
            var dieta = new Dieta
            {
                TipoDieta = TipoDieta.Gestacao, PerfilMetabolico = PerfilMetabolico.GataEmGestacao,
                MultiplicadorEnergetico = k, Potencia = p, PesoAtual = 4, SemanaGestacao = 5, PrevisoesJson = "[]",
            };

            var resultado = _calculo.CalcularGestacao(animal, dieta);

            Assert.Equal(140, k);
            Assert.Equal(0.67, p);
            Assert.Equal(Math.Round(140 * Math.Pow(4, 0.67), 3), resultado);
            Assert.Equal(354, Math.Round(resultado));
            Assert.Null(dieta.PrevisoesJson);
            Assert.False(dieta.IsCustomizado);
        }

        [Fact]
        public void CalcularGestacao_GataNaSemana9EOutraNa1_TemAMesmaEnergia()
        {
            var animal = new Animal { Especie = EspecieAnimal.Gato, Sexo = Sexo.Femea, Peso = 4 };
            Dieta Nova(int semana) => new()
            {
                TipoDieta = TipoDieta.Gestacao, PerfilMetabolico = PerfilMetabolico.GataEmGestacao,
                MultiplicadorEnergetico = 140, Potencia = 0.67, PesoAtual = 4, SemanaGestacao = semana,
            };

            Assert.Equal(_calculo.CalcularGestacao(animal, Nova(1)), _calculo.CalcularGestacao(animal, Nova(9)));
        }

        [Theory]
        [InlineData(EspecieAnimal.Gato)]
        [InlineData(EspecieAnimal.Cao)]
        public void CalcularGestacao_Semana10_LancaInvalidOperationException(EspecieAnimal especie)
        {
            var animal = new Animal { Especie = especie, Sexo = Sexo.Femea, Peso = 4 };
            var dieta = new Dieta
            {
                TipoDieta = TipoDieta.Gestacao, MultiplicadorEnergetico = 140, Potencia = 0.67, PesoAtual = 4, SemanaGestacao = 10,
            };

            var erro = Assert.Throws<InvalidOperationException>(() => _calculo.CalcularGestacao(animal, dieta));
            Assert.Contains("entre 1 e 9", erro.Message);
        }

        [Fact]
        public void CalcularLactacao_Cadela27Kg7FilhotesSemana1ComPerfil_Retorna4390Kcal()
        {
            // Exemplo do Carciofi: 145 × 27^0,75 + 27 × (24 × 4 + 12 × 3) × 0,75 ≈ 4390 kcal
            var (k, p, _, _, _) = PerfilMetabolicoDados.Dados[PerfilMetabolico.CadelaEmLactacao];
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Femea, Peso = 27 };
            var dieta = new Dieta
            {
                TipoDieta = TipoDieta.Lactacao, PerfilMetabolico = PerfilMetabolico.CadelaEmLactacao,
                MultiplicadorEnergetico = k, Potencia = p, NumeroFilhotes = 7, SemanaLactacao = 1,
            };

            var resultado = _calculo.CalcularLactacao(animal, dieta);

            Assert.Equal(145, k);
            Assert.Equal(0.75, p);
            Assert.Equal(4390, Math.Round(resultado));
            Assert.False(dieta.IsCustomizado);
        }

        [Fact]
        public void PerfilGataEmLactacao_PreencheK100EP067()
        {
            var (k, p, _, _, _) = PerfilMetabolicoDados.Dados[PerfilMetabolico.GataEmLactacao];

            Assert.Equal(100, k);
            Assert.Equal(0.67, p);
        }

        [Fact]
        public void CalcularSemanaAtual_GestacaoQuePassariaDe9_FicaLimitadaA9()
        {
            var inicio = new DateOnly(2030, 1, 1);
            var dieta = new Dieta
            {
                TipoDieta = TipoDieta.Gestacao, SemanaGestacao = 7, Status = StatusDieta.EmAndamento, DataInicio = inicio,
            };

            Assert.Equal(8, DietaPlanoHelper.CalcularSemanaAtual(dieta, inicio.AddDays(7)));
            Assert.Equal(9, DietaPlanoHelper.CalcularSemanaAtual(dieta, inicio.AddDays(70)));
        }

        [Fact]
        public void PerfilCadelaEmGestacao_PreencheK130EP075DoNrc()
        {
            var (k, p, _, especie, sexo) = PerfilMetabolicoDados.Dados[PerfilMetabolico.CadelaEmGestacao];

            Assert.Equal(130, k);
            Assert.Equal(0.75, p);
            Assert.Equal(EspecieAnimal.Cao, especie);
            Assert.Equal(Sexo.Femea, sexo);
        }

        [Theory]
        [InlineData(EspecieAnimal.Cao, CondicaoCorporal.PoucoAbaixoDoIdeal, "4 - Ideal")]
        [InlineData(EspecieAnimal.Gato, CondicaoCorporal.PoucoAbaixoDoIdeal, "4 - Magro")]
        [InlineData(EspecieAnimal.Cao, CondicaoCorporal.Ideal, "5 - Ideal")]
        [InlineData(EspecieAnimal.Gato, CondicaoCorporal.PoucoAcimaDoIdeal, "6 - Sobrepeso")]
        public void CondicaoCorporalRotulo_DependeDaEspecieNoPonto4(EspecieAnimal especie, CondicaoCorporal condicao, string esperado)
        {
            Assert.Equal(esperado, CondicaoCorporalRotulo.Obter(condicao, especie));
        }

        // =====================================================================
        // Lactação da cadela com mais de 8 filhotes
        // NRC (2006, p. 37–38 e Tab. 15-7, p. 361): m é o número de filhotes do 5º ao 8º;
        // acima de 8, a produção de leite por filhote não aumenta de forma notável.
        // FEDIAF (2025, Tab. VII-8b, p. 56) também vai só até 8 filhotes.
        // =====================================================================

        [Theory]
        [InlineData(3, 3, 0)]
        [InlineData(4, 4, 0)]
        [InlineData(6, 4, 2)]
        [InlineData(8, 4, 4)]
        [InlineData(10, 4, 4)]
        [InlineData(15, 4, 4)]
        public void FilhotesDaLactacaoCao_NrcTab15_7_MLimitadoA4(int filhotes, int nEsperado, int mEsperado)
        {
            Assert.Equal((nEsperado, mEsperado), CalculoNecessidadeEnergetica.FilhotesDaLactacaoCao(filhotes));
        }

        [Fact]
        public void CalcularLactacao_Cadela22Kg10FilhotesSemana3_NrcP37Tab15_7_UsaOValorDe8Filhotes()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Femea, Peso = 22 };
            var dieta = DietaLactacaoCadela(10, 3);

            var resultado = _calculo.CalcularLactacao(animal, dieta);

            // 145 × 22^0,75 + 22 × (24 × 4 + 12 × 4) × 1,1 = 1472,9 + 3484,8 = 4957,7 (antes, extrapolando: 5538,5)
            Assert.Equal(4957.74, resultado, 2);
            // 4ª semana (L = 1,2): 1472,9 + 22 × 144 × 1,2 = 5274,5
            var previsoes = JsonDocument.Parse(dieta.PrevisoesJson!).RootElement.EnumerateArray().ToList();
            Assert.Single(previsoes);
            Assert.Equal(5274.54, previsoes[0].GetProperty("kcal").GetDouble(), 2);
        }

        [Fact]
        public void CalcularLactacao_Cadela22Kg10Filhotes_NrcP37_IgualA8Filhotes()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Femea, Peso = 22 };

            var com10 = _calculo.CalcularLactacao(animal, DietaLactacaoCadela(10, 3));
            var com8 = _calculo.CalcularLactacao(animal, DietaLactacaoCadela(8, 3));

            Assert.Equal(com8, com10);
        }

        private static Dieta DietaLactacaoCadela(int filhotes, int semana) => new()
        {
            TipoDieta = TipoDieta.Lactacao, PerfilMetabolico = PerfilMetabolico.CadelaEmLactacao,
            MultiplicadorEnergetico = 145, Potencia = 0.75, NumeroFilhotes = filhotes, SemanaLactacao = semana,
        };

        // =====================================================================
        // FEDIAF (2025) como segunda diretriz. Valores calculados à mão.
        // =====================================================================

        private static Dieta DietaComPerfil(TipoDieta tipo, PerfilMetabolico perfil, DiretrizNutricional diretriz)
        {
            var (k, p, _, _, _) = PerfilMetabolicoDados.Dados[perfil];
            return new Dieta { TipoDieta = tipo, PerfilMetabolico = perfil, MultiplicadorEnergetico = k, Potencia = p, Diretriz = diretriz };
        }

        [Fact]
        public void CalcularManutencao_Cao10KgFediaf3a7Anos_FediafTabVII6P54_Retorna618_6Kcal()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Peso = 10 };
            var dieta = DietaComPerfil(TipoDieta.Manutencao, PerfilMetabolico.CaoFediaf3a7Anos, DiretrizNutricional.FEDIAF);

            var resultado = _calculo.CalcularManutencao(animal, dieta);

            // 110 × 10^0,75 = 618,6
            Assert.Equal(618.58, resultado, 2);
            Assert.False(dieta.IsCustomizado);
            Assert.Contains("FEDIAF, 2025, Tab. VII-6", dieta.PerfilNutricional);
            Assert.Contains("95–130", dieta.PerfilNutricional);
        }

        [Fact]
        public void CalcularManutencao_GatoCastrado4KgFediaf_FediafTabVII9P57_Retorna189_9Kcal()
        {
            var animal = new Animal { Especie = EspecieAnimal.Gato, Peso = 4 };
            var dieta = DietaComPerfil(TipoDieta.Manutencao, PerfilMetabolico.GatoFediafCastradoInterno, DiretrizNutricional.FEDIAF);

            // 75 × 4^0,67 = 189,9
            Assert.Equal(189.86, _calculo.CalcularManutencao(animal, dieta), 2);
        }

        [Fact]
        public void CalcularCrescimento_Cao15KgAdulto30KgFediaf_FediafTabVII8bP56_Retorna1422_3Kcal()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Macho, Peso = 15 };
            var dieta = DietaComPerfil(TipoDieta.Crescimento, PerfilMetabolico.CaoFilhoteFediafCrescimento, DiretrizNutricional.FEDIAF);
            dieta.PesoObjetivo = 30;

            var resultado = _calculo.CalcularNecessidadeTotal(animal, dieta);

            // r = 15 / 30 = 0,5; (254,1 − 135 × 0,5) × 15^0,75 = 186,6 × 7,622 = 1422,3
            Assert.Equal(1422.26, resultado, 2);
            Assert.Equal(254.1, dieta.FatorK);
            Assert.Null(dieta.FatorCrescimento);
        }

        [Fact]
        public void CalcularCrescimento_Cao15KgAdulto30KgNrc_NrcTab15_2_Retorna1735Kcal()
        {
            // Mesmo filhote pelo NRC (2006, Tab. 15-2): 130 × 15^0,75 × 3,2 × (e^(−0,87 × 0,5) − 0,1) = 1735,2
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Macho, Peso = 15 };
            var dieta = new Dieta { TipoDieta = TipoDieta.Crescimento, MultiplicadorEnergetico = 130, Potencia = 0.75, PesoObjetivo = 30 };

            Assert.Equal(1735.24, _calculo.CalcularNecessidadeTotal(animal, dieta), 2);
            Assert.Equal(DiretrizNutricional.NRC, dieta.Diretriz);
        }

        [Theory]
        [InlineData(2.0, 318.21)]  // 100 × 2^0,67 × 2,0
        [InlineData(2.5, 397.77)]  // 100 × 2^0,67 × 2,5
        public void CalcularCrescimento_GatoFilhote2Kg3MesesComFator_FediafTabVII10P57(double fator, double esperado)
        {
            var animal = new Animal { Especie = EspecieAnimal.Gato, Sexo = Sexo.Macho, Peso = 2, Nascimento = DateTime.Today.AddMonths(-3) };
            var dieta = DietaComPerfil(TipoDieta.Crescimento, PerfilMetabolico.GatoFilhoteFediafCrescimento, DiretrizNutricional.FEDIAF);
            dieta.PesoObjetivo = 4;
            dieta.FatorCrescimento = fator;

            Assert.Equal(esperado, _calculo.CalcularNecessidadeTotal(animal, dieta), 2);
            Assert.Equal(fator, dieta.FatorCrescimento);
        }

        [Fact]
        public void CalcularCrescimento_GatoFilhote2Kg3MesesSemFator_FediafTabVII10_UsaCentroDaFaixa2_25()
        {
            var animal = new Animal { Especie = EspecieAnimal.Gato, Sexo = Sexo.Macho, Peso = 2, Nascimento = DateTime.Today.AddMonths(-3) };
            var dieta = DietaComPerfil(TipoDieta.Crescimento, PerfilMetabolico.GatoFilhoteFediafCrescimento, DiretrizNutricional.FEDIAF);
            dieta.PesoObjetivo = 4;

            var resultado = _calculo.CalcularNecessidadeTotal(animal, dieta);

            // Até 4 meses: (2,0 + 2,5) ÷ 2 = 2,25; 100 × 2^0,67 × 2,25 = 358,0
            Assert.Equal(357.99, resultado, 2);
            Assert.Equal(2.25, dieta.FatorCrescimento);
            Assert.Contains("fator 2,25", dieta.PerfilNutricional);
        }

        [Theory]
        [InlineData(0, 2.25)]
        [InlineData(4, 2.25)]
        [InlineData(5, 1.875)]
        [InlineData(9, 1.875)]
        [InlineData(10, 1.5)]
        [InlineData(12, 1.5)]
        public void FatorCrescimentoGatoFediaf_PorIdade_FediafTabVII10_CentroDaFaixa(int meses, double esperado)
        {
            Assert.Equal(esperado, CalculoNecessidadeEnergetica.FatorCrescimentoGatoFediaf(meses));
        }

        [Fact]
        public void IdadeEmMeses_ContaSoMesesCompletos()
        {
            var nascimento = new DateTime(2026, 1, 20);
            Assert.Equal(2, CalculoNecessidadeEnergetica.IdadeEmMeses(nascimento, new DateTime(2026, 4, 19)));
            Assert.Equal(3, CalculoNecessidadeEnergetica.IdadeEmMeses(nascimento, new DateTime(2026, 4, 20)));
        }

        [Fact]
        public void CalcularCrescimento_GatoFilhoteCom13MesesFediaf_FediafTabVII10_LancaInvalidOperation()
        {
            var animal = new Animal { Especie = EspecieAnimal.Gato, Peso = 3, Nascimento = DateTime.Today.AddMonths(-13) };
            var dieta = DietaComPerfil(TipoDieta.Crescimento, PerfilMetabolico.GatoFilhoteFediafCrescimento, DiretrizNutricional.FEDIAF);
            dieta.PesoObjetivo = 4;

            Assert.Throws<InvalidOperationException>(() => _calculo.CalcularNecessidadeTotal(animal, dieta));
        }

        [Fact]
        public void CalcularCrescimento_GatoFilhoteComFatorForaDaFaixa_FediafTabVII10_LancaInvalidOperation()
        {
            var animal = new Animal { Especie = EspecieAnimal.Gato, Peso = 2, Nascimento = DateTime.Today.AddMonths(-3) };
            var dieta = DietaComPerfil(TipoDieta.Crescimento, PerfilMetabolico.GatoFilhoteFediafCrescimento, DiretrizNutricional.FEDIAF);
            dieta.PesoObjetivo = 4;
            dieta.FatorCrescimento = 3.0;

            Assert.Throws<InvalidOperationException>(() => _calculo.CalcularNecessidadeTotal(animal, dieta));
        }

        [Fact]
        public void CalcularGestacao_Cadela22KgFediafCincoUltimasSemanas_FediafTabVII8b_Retorna1912_9Kcal()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Femea, Peso = 22 };
            var dieta = DietaComPerfil(TipoDieta.Gestacao, PerfilMetabolico.CadelaFediafGestacao, DiretrizNutricional.FEDIAF);
            dieta.SemanaGestacao = 6;
            dieta.HasAdicionalGestacaoCao = true;

            var resultado = _calculo.CalcularGestacao(animal, dieta);

            // 132 × 22^0,75 + 26 × 22 = 1340,9 + 572 = 1912,9 (pelo NRC, com 130: 1892,6)
            Assert.Equal(1912.88, resultado, 2);
            Assert.Contains("FEDIAF, 2025, Tab. VII-8b", dieta.PerfilNutricional);
        }

        [Fact]
        public void CalcularGestacao_Cadela22KgNrc_NrcTab15_6_Retorna1892_6Kcal()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Femea, Peso = 22 };
            var dieta = DietaComPerfil(TipoDieta.Gestacao, PerfilMetabolico.CadelaEmGestacao, DiretrizNutricional.NRC);
            dieta.SemanaGestacao = 6;
            dieta.HasAdicionalGestacaoCao = true;

            // 130 × 22^0,75 + 26 × 22 = 1892,6
            Assert.Equal(1892.57, _calculo.CalcularGestacao(animal, dieta), 2);
        }

        [Theory]
        [InlineData(PerfilMetabolico.CaoAtivo, DiretrizNutricional.FEDIAF)]
        [InlineData(PerfilMetabolico.CadelaEmGestacao, DiretrizNutricional.FEDIAF)]
        [InlineData(PerfilMetabolico.CaoFediaf3a7Anos, DiretrizNutricional.NRC)]
        [InlineData(PerfilMetabolico.CadelaFediafGestacao, DiretrizNutricional.NRC)]
        public void Calcular_PerfilDeOutraDiretriz_LancaInvalidOperation(PerfilMetabolico perfil, DiretrizNutricional diretriz)
        {
            var tipo = perfil is PerfilMetabolico.CadelaEmGestacao or PerfilMetabolico.CadelaFediafGestacao ? TipoDieta.Gestacao : TipoDieta.Manutencao;
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Femea, Peso = 10 };
            var dieta = DietaComPerfil(tipo, perfil, diretriz);
            dieta.SemanaGestacao = 6;

            var erro = Assert.Throws<InvalidOperationException>(() => _calculo.CalcularNecessidadeTotal(animal, dieta));
            Assert.Contains("não pertence à diretriz", erro.Message);
        }

        [Theory]
        [InlineData(DiretrizNutricional.NRC)]
        [InlineData(DiretrizNutricional.FEDIAF)]
        public void CalcularLactacao_PerfilCompartilhado_ValeNasDuasDiretrizes(DiretrizNutricional diretriz)
        {
            // FEDIAF (2025, Tab. VII-8b) usa a mesma equação e os mesmos fatores do NRC (2006, Tab. 15-7).
            var animal = new Animal { Especie = EspecieAnimal.Cao, Sexo = Sexo.Femea, Peso = 22 };
            var dieta = DietaLactacaoCadela(6, 3);
            dieta.Diretriz = diretriz;

            // 145 × 22^0,75 + 22 × (24 × 4 + 12 × 2) × 1,1 = 1472,9 + 2904 = 4376,9
            Assert.Equal(4376.94, _calculo.CalcularLactacao(animal, dieta), 2);
        }

        [Fact]
        public void CalcularManutencao_KEditadoNaFediaf_DescricaoCitaAFediaf()
        {
            var animal = new Animal { Especie = EspecieAnimal.Cao, Peso = 10 };
            var dieta = new Dieta
            {
                TipoDieta = TipoDieta.Manutencao, PerfilMetabolico = PerfilMetabolico.CaoEmManutencao,
                MultiplicadorEnergetico = 100, Potencia = 0.75, Diretriz = DiretrizNutricional.FEDIAF,
            };

            _calculo.CalcularManutencao(animal, dieta);

            Assert.True(dieta.IsCustomizado);
            Assert.EndsWith("(FEDIAF, 2025)", dieta.PerfilNutricional);
        }

        [Theory]
        [InlineData(TipoDieta.Manutencao, EspecieAnimal.Cao, PerfilMetabolico.CaoEmManutencao)]
        [InlineData(TipoDieta.Crescimento, EspecieAnimal.Cao, PerfilMetabolico.CaoFilhoteFediafCrescimento)]
        [InlineData(TipoDieta.Crescimento, EspecieAnimal.Gato, PerfilMetabolico.GatoFilhoteFediafCrescimento)]
        [InlineData(TipoDieta.Gestacao, EspecieAnimal.Cao, PerfilMetabolico.CadelaFediafGestacao)]
        [InlineData(TipoDieta.Gestacao, EspecieAnimal.Gato, PerfilMetabolico.GataEmGestacao)]
        [InlineData(TipoDieta.Lactacao, EspecieAnimal.Cao, PerfilMetabolico.CadelaEmLactacao)]
        public void Resolver_FediafSemPerfil_UsaOPerfilDaFediaf(TipoDieta tipo, EspecieAnimal especie, PerfilMetabolico esperado)
        {
            var animal = new Animal { Especie = especie, Peso = 10 };
            var dieta = new Dieta { TipoDieta = tipo, Diretriz = DiretrizNutricional.FEDIAF };

            var perfil = PerfilMetabolicoResolver.Resolver(animal, dieta);

            Assert.Equal(esperado, perfil);
            Assert.True(PerfilMetabolicoDados.PertenceA(perfil!.Value, DiretrizNutricional.FEDIAF));
        }

        [Fact]
        public void PerfisFediaf_TemValoresDasTabelasDaFediaf2025()
        {
            // FEDIAF (2025): Tab. VII-6 (p. 54), VII-7 (p. 55), VII-8b (p. 56), VII-9 e VII-10 (p. 57).
            var esperados = new Dictionary<PerfilMetabolico, (double k, double p)>
            {
                { PerfilMetabolico.CaoFediaf1a2Anos, (130, 0.75) },
                { PerfilMetabolico.CaoFediaf3a7Anos, (110, 0.75) },
                { PerfilMetabolico.CaoFediafAcima7Anos, (95, 0.75) },
                { PerfilMetabolico.CaoFediafAtividadeBaixa, (95, 0.75) },
                { PerfilMetabolico.CaoFediafModeradaBaixoImpacto, (110, 0.75) },
                { PerfilMetabolico.CaoFediafModeradaAltoImpacto, (125, 0.75) },
                { PerfilMetabolico.CaoFediafAtividadeAlta, (162.5, 0.75) },  // centro de 150–175
                { PerfilMetabolico.CaoFediafTendenciaObesidade, (90, 0.75) }, // ≤ 90
                { PerfilMetabolico.CaoFediafDogueAlemao, (200, 0.75) },
                { PerfilMetabolico.CaoFediafTerraNova, (105, 0.75) },
                { PerfilMetabolico.GatoFediafCastradoInterno, (75, 0.67) },
                { PerfilMetabolico.GatoFediafAtivo, (100, 0.67) },
                { PerfilMetabolico.CaoFilhoteFediafCrescimento, (254.1, 0.75) },
                { PerfilMetabolico.GatoFilhoteFediafCrescimento, (100, 0.67) },
                { PerfilMetabolico.CadelaFediafGestacao, (132, 0.75) },
            };

            foreach (var (perfil, (k, p)) in esperados)
            {
                var dados = PerfilMetabolicoDados.Dados[perfil];
                Assert.Equal(k, dados.multiplicador);
                Assert.Equal(p, dados.potencia);
                Assert.Equal(new[] { DiretrizNutricional.FEDIAF }, PerfilMetabolicoDados.Diretrizes(perfil));
                Assert.Contains("FEDIAF, 2025", dados.descricao);
            }
        }

        [Fact]
        public void PerfisSemAtributo_SaoDoNrc()
        {
            Assert.Equal(new[] { DiretrizNutricional.NRC }, PerfilMetabolicoDados.Diretrizes(PerfilMetabolico.CaoAtivo));
            Assert.Equal(new[] { DiretrizNutricional.NRC, DiretrizNutricional.FEDIAF }, PerfilMetabolicoDados.Diretrizes(PerfilMetabolico.GataEmGestacao));
        }
    }
}
