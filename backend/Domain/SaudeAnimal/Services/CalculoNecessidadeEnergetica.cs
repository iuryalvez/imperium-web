using backend.Domain.AtendimentoAnimal.Enums;
using backend.Domain.General.Extensions;
using backend.Domain.AtendimentoAnimal.Entities;
using backend.Domain.SaudeAnimal.Entities;
using backend.Domain.SaudeAnimal.Enums;
using System.Text.Json;

namespace backend.Domain.SaudeAnimal.Services
{
    public interface ICalculoNecessidadeEnergetica
    {
        double CalcularGestacao(Animal animal, Dieta dieta);
        double CalcularLactacao(Animal animal, Dieta dieta);
        double CalcularManutencao(Animal animal, Dieta dieta);
        double CalcularNecessidadeTotal(Animal animal, Dieta dieta);
        double CalcularEmagrecimento(Animal animal, Dieta dieta);
    }

    public class CalculoNecessidadeEnergetica : ICalculoNecessidadeEnergetica
    {
        private readonly ILogger<CalculoNecessidadeEnergetica> _logger;

        public CalculoNecessidadeEnergetica(ILogger<CalculoNecessidadeEnergetica> logger)
        {
            _logger = logger;
        }

        public double CalcularNecessidadeTotal(Animal animal, Dieta dieta)
        {
            _logger.LogInformation(
                "Iniciando cálculo de necessidade energética total para o animal ID: {AnimalId} com tipo de dieta: {TipoDieta}.",
                animal.Id, dieta.TipoDieta);

            try
            {
                double resultado = dieta.TipoDieta switch
                {
                    TipoDieta.Manutencao => CalcularManutencao(animal, dieta),
                    TipoDieta.Crescimento => CalcularCrescimento(animal, dieta) ?? 0,
                    TipoDieta.Lactacao => CalcularLactacao(animal, dieta),
                    TipoDieta.Gestacao => CalcularGestacao(animal, dieta),
                    TipoDieta.Emagrecimento => CalcularEmagrecimento(animal, dieta),
                    _ => throw new InvalidOperationException($"Tipo de dieta '{dieta.TipoDieta}' não implementado.")
                };

                var resultadoArredondado = Math.Round(resultado, 3);

                _logger.LogInformation(
                    "Cálculo de necessidade total concluído para o animal ID: {AnimalId}. Resultado: {ResultadoKcal} kcal/dia.",
                    animal.Id, resultadoArredondado);

                return resultadoArredondado;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro ao calcular a necessidade energética total para o animal ID: {AnimalId}.", animal.Id);
                throw;
            }
        }

        public double CalcularManutencao(Animal animal, Dieta dieta)
        {
            _logger.LogInformation("Iniciando cálculo de manutenção para o animal ID: {AnimalId}.", animal.Id);

            try
            {
                if (!animal.Peso.HasValue)
                {
                    throw new ArgumentException("O peso do animal não pode ser nulo para o cálculo de manutenção.");
                }

                var perfil = PerfilMetabolicoResolver.Resolver(animal, dieta);
                
                double multiplicador = 0;
                double potencia = 0;
                string descricao = $"Manutenção ({animal.Especie} - Customizado)";

                dieta.IsCustomizado = false;

                if (!dieta.MultiplicadorEnergetico.HasValue || !dieta.Potencia.HasValue)
                {
                    throw new InvalidOperationException("O Multiplicador (K) e a Potência (P) são obrigatórios para o cálculo.");
                }

                multiplicador = dieta.MultiplicadorEnergetico.Value;
                potencia = dieta.Potencia.Value;

                ValidarCustomizacaoPerfil(dieta, perfil, multiplicador, potencia, ref descricao);

                _logger.LogInformation("Perfil metabólico resolvido: {Perfil}. Multiplicador final: {Multiplicador}, Potência padrão: {Potencia}.",
                    perfil, multiplicador, potencia);

                // Injeta transparência para Manutenção
                dieta.FatorK = multiplicador;
                dieta.Expoente = potencia;
                dieta.PerfilNutricional = descricao;

                var resultado = multiplicador * Math.Pow(animal.Peso.Value, potencia);
                var resultadoArredondado = Math.Round(resultado, 3);

                _logger.LogInformation(
                    "Cálculo de manutenção concluído para o animal ID: {AnimalId}. Resultado: {ResultadoKcal} kcal/dia.",
                    animal.Id, resultadoArredondado);

                return resultadoArredondado;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro no cálculo de manutenção para o animal ID: {AnimalId}.", animal.Id);
                throw;
            }
        }

        private double? CalcularCrescimento(Animal animal, Dieta dieta)
        {
            _logger.LogInformation("Iniciando cálculo para crescimento para o animal ID: {AnimalId}.", animal.Id);

            try
            {
                if (animal.Peso == null || animal.Peso <= 0)
                {
                    _logger.LogWarning("Peso do animal ID: {AnimalId} é nulo ou inválido para cálculo de crescimento.", animal.Id);
                    return null;
                }

                double? pesoMedio = animal.Sexo == Sexo.Macho ? animal.Raca?.PesoMedioMacho : animal.Raca?.PesoMedioFemea;
                double PCa = animal.Peso.Value;
                double PCm;

                // Priority: 1. dieta.PesoObjetivo, 2. animal.PesoIdeal, 3. pesoMedio, 4. animal.PesoMaximo
                if (dieta.PesoObjetivo.HasValue && dieta.PesoObjetivo > 0)
                {
                    PCm = dieta.PesoObjetivo.Value;
                }
                else if (animal.PesoIdeal.HasValue && animal.PesoIdeal > 0)
                {
                    PCm = animal.PesoIdeal.Value;
                }
                else if (pesoMedio.HasValue && pesoMedio > 0)
                {
                    PCm = pesoMedio.Value;
                }
                else if (animal.PesoMaximo.HasValue && animal.PesoMaximo > 0)
                {
                    PCm = animal.PesoMaximo.Value;
                }
                else
                {
                    throw new InvalidOperationException("Peso adulto esperado (PCm) não pôde ser determinado para o cálculo de crescimento.");
                }

                _logger.LogInformation("Cálculo de crescimento para animal ID: {AnimalId}. Peso Atual (PCa): {PCa}, Peso Adulto (PCm): {PCm}.", animal.Id, PCa, PCm);

                double p = PCa / PCm;
                double necessidadeKcal;

                var perfil = PerfilMetabolicoResolver.Resolver(animal, dieta);
                
                double multiplicador = 0;
                double potencia = 0;
                string descricao = $"Crescimento ({animal.Especie} - Customizado)";

                dieta.IsCustomizado = false;

                if (!dieta.MultiplicadorEnergetico.HasValue || !dieta.Potencia.HasValue)
                {
                    throw new InvalidOperationException("O Multiplicador (K) e a Potência (P) são obrigatórios para o cálculo.");
                }

                multiplicador = dieta.MultiplicadorEnergetico.Value;
                potencia = dieta.Potencia.Value;

                ValidarCustomizacaoPerfil(dieta, perfil, multiplicador, potencia, ref descricao);

                if (dieta.Diretriz == DiretrizNutricional.FEDIAF)
                {
                    necessidadeKcal = CalcularCrescimentoFediaf(animal, dieta, PCa, p, multiplicador, potencia, ref descricao);
                }
                else switch (animal.Especie)
                {
                    case EspecieAnimal.Gato:
                        var pesoMetabolicoGato = Math.Pow(PCa, potencia);
                        necessidadeKcal = multiplicador * pesoMetabolicoGato * 6.7 * (Math.Exp(-0.189 * p) - 0.66);
                        break;
                    case EspecieAnimal.Cao:
                        var pesoMetabolicoCao = Math.Pow(PCa, potencia);
                        necessidadeKcal = multiplicador * pesoMetabolicoCao * 3.2 * (Math.Exp(-0.87 * p) - 0.1);
                        break;
                    default:
                        throw new InvalidOperationException($"Espécie '{animal.Especie}' não suportada para cálculo de crescimento.");
                }

                if (dieta.Diretriz != DiretrizNutricional.FEDIAF || animal.Especie != EspecieAnimal.Gato)
                {
                    dieta.FatorCrescimento = null;
                }

                // Injeta transparência para Crescimento
                dieta.FatorK = multiplicador;
                dieta.Expoente = potencia;
                dieta.PerfilNutricional = descricao;

                var resultadoFinal = Math.Max(necessidadeKcal, 0);
                var resultadoArredondado = Math.Round(resultadoFinal, 3);

                _logger.LogInformation(
                    "Cálculo de crescimento concluído para o animal ID: {AnimalId}. Resultado: {ResultadoKcal} kcal/dia.",
                    animal.Id, resultadoArredondado);

                return resultadoArredondado;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro no cálculo de crescimento para o animal ID: {AnimalId}.", animal.Id);
                throw;
            }
        }

        /// <summary>
        /// Crescimento pela FEDIAF (2025).
        /// Cão (Tab. VII-8b, p. 56; 8 semanas a 1 ano): (254,1 − 135 × r) × PC^0,75, com r = PC atual / PC adulto.
        /// O K do formulário é o termo constante (254,1); o 135 é fixo.
        /// Gato (Tab. VII-10, p. 57): manutenção (K × PC^p, 100 × PC^0,67 no perfil) × fator da idade:
        /// 2,0–2,5 até 4 meses; 1,75–2,0 de 4 a 9 meses; 1,5 de 9 a 12 meses.
        /// Sem fator informado, usa o centro da faixa da idade. O fator usado fica gravado na dieta.
        /// </summary>
        private double CalcularCrescimentoFediaf(Animal animal, Dieta dieta, double pesoAtual, double r, double multiplicador, double potencia, ref string descricao)
        {
            switch (animal.Especie)
            {
                case EspecieAnimal.Cao:
                    return (multiplicador - CoeficienteCrescimentoCaoFediaf * r) * Math.Pow(pesoAtual, potencia);

                case EspecieAnimal.Gato:
                    int meses = IdadeEmMeses(animal.Nascimento, DateTime.Today);
                    if (meses > 12)
                    {
                        throw new InvalidOperationException("O crescimento do gato pela FEDIAF (2025, Tab. VII-10) vale só até 12 meses de idade.");
                    }

                    double fator = dieta.FatorCrescimento ?? FatorCrescimentoGatoFediaf(meses);
                    if (fator < 1.5 || fator > 2.5)
                    {
                        throw new InvalidOperationException("O fator de crescimento deve estar entre 1,5 e 2,5 (FEDIAF, 2025, Tab. VII-10).");
                    }

                    dieta.FatorCrescimento = fator;
                    descricao += $" × fator {fator.ToString("0.###", new System.Globalization.CultureInfo("pt-BR"))}";
                    return multiplicador * Math.Pow(pesoAtual, potencia) * fator;

                default:
                    throw new InvalidOperationException($"Espécie '{animal.Especie}' não suportada para cálculo de crescimento.");
            }
        }

        /// <summary>Coeficiente de r no crescimento do cão pela FEDIAF (2025, Tab. VII-8b).</summary>
        public const double CoeficienteCrescimentoCaoFediaf = 135.0;

        /// <summary>
        /// Centro da faixa do fator de crescimento do gato pela idade (FEDIAF, 2025, Tab. VII-10):
        /// até 4 meses (2,0 + 2,5) ÷ 2 = 2,25; de 4 a 9 meses (1,75 + 2,0) ÷ 2 = 1,875; de 9 a 12 meses, 1,5.
        /// </summary>
        public static double FatorCrescimentoGatoFediaf(int meses) => meses switch
        {
            <= 4 => 2.25,
            <= 9 => 1.875,
            _ => 1.5,
        };

        /// <summary>Idade em meses completos na data de referência.</summary>
        public static int IdadeEmMeses(DateTime nascimento, DateTime referencia)
        {
            int meses = (referencia.Year - nascimento.Year) * 12 + referencia.Month - nascimento.Month;
            if (referencia.Day < nascimento.Day) meses--;
            return Math.Max(meses, 0);
        }

        public double CalcularGestacao(Animal animal, Dieta dieta)
        {
            _logger.LogInformation("Iniciando cálculo de gestação para o animal ID: {AnimalId} da espécie: {Especie}.", animal.Id, animal.Especie);

            try
            {
                double necessidadeKcal;
                
                // Puxa o PCa (Peso Atual)
                double PCa = animal.Peso ?? 0;
                if (PCa <= 0)
                {
                    throw new InvalidOperationException("Peso atual não informado ou inválido para o cálculo de gestação.");
                }

                // Resolve o perfil (agora reaproveitando perfis de manutenção)
                var perfil = PerfilMetabolicoResolver.Resolver(animal, dieta);
                double multiplicador = 0;
                double potencia = 0;
                string descricao = $"Gestação ({animal.Especie} - Customizado)";

                dieta.IsCustomizado = false;

                if (!dieta.MultiplicadorEnergetico.HasValue || !dieta.Potencia.HasValue)
                {
                    throw new InvalidOperationException("O Multiplicador (K) e a Potência (P) são obrigatórios para o cálculo.");
                }

                multiplicador = dieta.MultiplicadorEnergetico.Value;
                potencia = dieta.Potencia.Value;

                ValidarCustomizacaoPerfil(dieta, perfil, multiplicador, potencia, ref descricao);

                if (dieta.SemanaGestacao.HasValue
                    && (dieta.SemanaGestacao < 1 || dieta.SemanaGestacao > DietaPlanoHelper.SemanasGestacao))
                {
                    throw new InvalidOperationException($"A semana de gestação deve estar entre 1 e {DietaPlanoHelper.SemanasGestacao}.");
                }

                if (animal.Especie == EspecieAnimal.Gato)
                {
                    // Gata gestante: K × PC^p (recomendação 140 × PC^0,67, preenchida pelo perfil), sem fator de semana.
                    if (!dieta.SemanaGestacao.HasValue)
                    {
                        throw new InvalidOperationException("A semana de gestação é obrigatória para o cálculo de gestação de gatas.");
                    }

                    necessidadeKcal = multiplicador * Math.Pow(PCa, potencia);
                    dieta.PrevisoesJson = null;
                }
                else if (animal.Especie == EspecieAnimal.Cao)
                {
                    necessidadeKcal = multiplicador * Math.Pow(PCa, potencia);

                    // Adiciona + 26 × PC se a flag for verdadeira: fase final da gestação, a partir da quarta semana após o acasalamento (NRC, 2006)
                    if (dieta.HasAdicionalGestacaoCao)
                    {
                        necessidadeKcal += 26.0 * PCa;
                        if (!descricao.Contains("+ 26 × PC"))
                        {
                            descricao += $" + 26 × PC";
                        }
                    }
                }
                else
                {
                    throw new InvalidOperationException($"Espécie '{animal.Especie}' não suportada para cálculo de gestação.");
                }

                // Injeta transparência
                dieta.FatorK = multiplicador;
                dieta.Expoente = potencia;
                dieta.PerfilNutricional = descricao;

                var resultadoFinal = Math.Max(necessidadeKcal, 0);
                var resultadoArredondado = Math.Round(resultadoFinal, 3);
                _logger.LogInformation(
                    "Cálculo de gestação concluído para o animal ID: {AnimalId}. Resultado: {ResultadoKcal} kcal/dia.",
                    animal.Id, resultadoArredondado);
                return resultadoArredondado;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro no cálculo de gestação para o animal ID: {AnimalId}.", animal.Id);
                throw;
            }
        }

        public double CalcularLactacao(Animal animal, Dieta dieta)
        {
            int numeroFilhotes = dieta.NumeroFilhotes ?? throw new InvalidOperationException("Número de filhotes não informado na dieta para cálculo de lactação.");
            int semanaLactacao = dieta.SemanaLactacao ?? throw new InvalidOperationException("Semana de lactação não informada na dieta para cálculo de lactação.");

            _logger.LogInformation(
                "Iniciando cálculo de lactação para o animal ID: {AnimalId}, com {NumeroFilhotes} filhote(s) na {SemanaLactacao}ª semana.",
                animal.Id, numeroFilhotes, semanaLactacao);

            try
            {
                if (semanaLactacao < 1) throw new ArgumentException("Semana de lactação inválida.");
                var peso = animal.Peso ?? throw new InvalidOperationException("Peso não informado para cálculo de lactação.");

                double resultado = 0;
                
                if (animal.Especie == EspecieAnimal.Gato)
                {
                    resultado = CalcularLactacaoGato(animal, peso, numeroFilhotes, semanaLactacao, dieta);
                }
                else
                {
                    resultado = CalcularLactacaoCao(animal, peso, numeroFilhotes, semanaLactacao, dieta);
                }
                
                // Gerar previsões
                dieta.PrevisoesJson = GerarPrevisoesLactacao(animal, peso, numeroFilhotes, semanaLactacao, dieta);

                var resultadoArredondado = Math.Round(resultado, 3);
                _logger.LogInformation(
                    "Cálculo de lactação concluído para o animal ID: {AnimalId}. Resultado: {ResultadoKcal} kcal/dia.",
                    animal.Id, resultadoArredondado);
                return resultadoArredondado;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro no cálculo de lactação para o animal ID: {AnimalId}.", animal.Id);
                throw;
            }
        }

        private double CalcularLactacaoGato(Animal animal, double peso, int numeroFilhotes, int semana, Dieta dieta)
        {
            _logger.LogInformation("Executando cálculo de lactação para Gato. Peso: {Peso}, Filhotes: {NumeroFilhotes}, Semana: {Semana}.", peso, numeroFilhotes, semana);

            var perfil = PerfilMetabolicoResolver.Resolver(animal, dieta);
            double multiplicador = 100;
            double potencia = 0.67;
            string descricao = "Gato em Lactação";

            dieta.IsCustomizado = false;

            if (!dieta.MultiplicadorEnergetico.HasValue || !dieta.Potencia.HasValue)
            {
                throw new InvalidOperationException("O Multiplicador (K) e a Potência (P) são obrigatórios para o cálculo.");
            }

            multiplicador = dieta.MultiplicadorEnergetico.Value;
            potencia = dieta.Potencia.Value;

            ValidarCustomizacaoPerfil(dieta, perfil, multiplicador, potencia, ref descricao);

            var pesoMetabolico = Math.Pow(peso, potencia);
            double manutencao = multiplicador * pesoMetabolico;

            double[] fatores = { 0.9, 0.9, 1.2, 1.2, 1.1, 1.0, 0.8 };
            double fatorL = fatores[Math.Clamp(semana - 1, 0, fatores.Length - 1)];

            double multiplicadorFilhotes = numeroFilhotes switch
            {
                < 3 => 18,
                3 or 4 => 60,
                > 4 => 70,
            };

            _logger.LogInformation("Valores para Gato: Manutenção: {Manutencao}, Fator Lactação: {FatorL}, Constante Filhotes: {Multiplicador}.",
                manutencao, fatorL, multiplicadorFilhotes);

            dieta.FatorK = multiplicador;
            dieta.Expoente = potencia;
            dieta.PerfilNutricional = descricao;

            return manutencao + (multiplicadorFilhotes * peso * fatorL);
        }

        private double CalcularLactacaoCao(Animal animal, double peso, int numeroFilhotes, int semana, Dieta dieta)
        {
            _logger.LogInformation("Executando cálculo de lactação para Cão. Peso: {Peso}, Filhotes: {NumeroFilhotes}, Semana: {Semana}.", peso, numeroFilhotes, semana);

            var perfil = PerfilMetabolicoResolver.Resolver(animal, dieta);

            if (!dieta.MultiplicadorEnergetico.HasValue || !dieta.Potencia.HasValue)
            {
                throw new InvalidOperationException("Para cães em lactação, o cálculo de manutenção deve ser obrigatoriamente personalizado pelo veterinário (informe K e P).");
            }

            double multiplicador = dieta.MultiplicadorEnergetico.Value;
            double potencia = dieta.Potencia.Value;
            
            var pesoMetabolico = Math.Pow(peso, potencia);
            double manutencao = multiplicador * pesoMetabolico;

            double[] fatores = { 0.75, 0.95, 1.1, 1.2 };
            double fatorL = fatores[Math.Clamp(semana - 1, 0, fatores.Length - 1)];

            var (n, m) = FilhotesDaLactacaoCao(numeroFilhotes);

            _logger.LogInformation("Valores para Cão: Manutenção: {Manutencao}, Fator Lactação: {FatorL}, n={n}, m={m}.",
                manutencao, fatorL, n, m);

            string descricao = "Cão em Lactação (Customizado)";
            
            ValidarCustomizacaoPerfil(dieta, perfil, multiplicador, potencia, ref descricao);

            dieta.FatorK = multiplicador;
            dieta.Expoente = potencia;
            dieta.PerfilNutricional = descricao;

            return manutencao + (peso * ((24 * n) + (12 * m)) * fatorL);
        }

        private string GerarPrevisoesLactacao(Animal animal, double peso, int numeroFilhotes, int semanaAtual, Dieta dieta)
        {
            var previsoes = new List<object>();
            
            if (animal.Especie == EspecieAnimal.Gato)
            {
                double multiplicador = dieta.FatorK;
                double potencia = dieta.Expoente;
                double manutencao = multiplicador * Math.Pow(peso, potencia);
                double[] fatores = { 0.9, 0.9, 1.2, 1.2, 1.1, 1.0, 0.8 };
                double constante = numeroFilhotes switch
                {
                    < 3 => 18,
                    3 or 4 => 60,
                    > 4 => 70,
                };

                for (int s = semanaAtual + 1; s <= 7; s++)
                {
                    double fatorL = fatores[Math.Clamp(s - 1, 0, fatores.Length - 1)];
                    double kcal = manutencao + (constante * peso * fatorL);
                    previsoes.Add(new { semana = s, kcal = Math.Round(kcal, 3) });
                }
            }
            else if (animal.Especie == EspecieAnimal.Cao)
            {
                double multiplicador = dieta.FatorK;
                double potencia = dieta.Expoente;
                double manutencao = multiplicador * Math.Pow(peso, potencia);
                double[] fatores = { 0.75, 0.95, 1.1, 1.2 };
                
                var (n, m) = FilhotesDaLactacaoCao(numeroFilhotes);

                for (int s = semanaAtual + 1; s <= 4; s++)
                {
                    double fatorL = fatores[Math.Clamp(s - 1, 0, fatores.Length - 1)];
                    double kcal = manutencao + (peso * ((24 * n) + (12 * m)) * fatorL);
                    previsoes.Add(new { semana = s, kcal = Math.Round(kcal, 3) });
                }
            }

            return JsonSerializer.Serialize(previsoes);
        }

        /// <summary>
        /// Divide a ninhada da cadela em n (1º ao 4º filhote, 24 × PC × L cada) e m (5º ao 8º, 12 × PC × L cada).
        /// NRC (2006, p. 37–38 e Tab. 15-7, p. 361): m vai só até o oitavo filhote, porque acima disso a produção
        /// de leite por filhote não aumenta de forma notável. A FEDIAF (2025, Tab. VII-8b, p. 56) também vai até 8.
        /// Por isso, com mais de 8 filhotes o valor é igual ao de 8.
        /// </summary>
        public static (int n, int m) FilhotesDaLactacaoCao(int numeroFilhotes)
        {
            int n = Math.Clamp(numeroFilhotes, 0, 4);
            int m = Math.Clamp(numeroFilhotes - 4, 0, 4);
            return (n, m);
        }

        public double CalcularEmagrecimento(Animal animal, Dieta dieta)
        {
            _logger.LogInformation("Iniciando cálculo de emagrecimento para o animal ID: {AnimalId}.", animal.Id);

            try
            {
                if (!animal.Peso.HasValue)
                {
                    throw new ArgumentException("O peso do animal não pode ser nulo para o cálculo de emagrecimento.");
                }

                if (!dieta.PesoObjetivo.HasValue || dieta.PesoObjetivo >= animal.Peso.Value)
                {
                    throw new ArgumentException("Para emagrecimento, o peso alvo (PesoObjetivo) deve ser menor que o peso atual.");
                }

                if (!dieta.NivelRestricao.HasValue)
                {
                    throw new ArgumentException("O nível de restrição deve ser informado para o cálculo de emagrecimento.");
                }

                var perfil = PerfilMetabolicoResolver.Resolver(animal, dieta);
                
                double multiplicador = 0;
                double potencia = 0;
                
                var restricaoDados = NivelRestricaoDados.Obter(dieta.NivelRestricao.Value);
                string descricao = $"Emagrecimento ({animal.Especie} - Customizado) – Restrição {dieta.NivelRestricao.Value} ({restricaoDados.fator * 100}% EM)";

                dieta.IsCustomizado = false;

                if (!dieta.MultiplicadorEnergetico.HasValue || !dieta.Potencia.HasValue)
                {
                    throw new InvalidOperationException("O Multiplicador (K) e a Potência (P) são obrigatórios para o cálculo.");
                }

                multiplicador = dieta.MultiplicadorEnergetico.Value;
                potencia = dieta.Potencia.Value;

                ValidarCustomizacaoPerfil(dieta, perfil, multiplicador, potencia, ref descricao);
                
                if (!descricao.Contains("Restrição"))
                {
                    descricao += $" – Restrição {dieta.NivelRestricao.Value} ({restricaoDados.fator * 100}% EM)";
                }

                _logger.LogInformation("Perfil metabólico resolvido para emagrecimento: {Perfil}. Multiplicador final: {Multiplicador}, Potência padrão: {Potencia}.",
                    perfil, multiplicador, potencia);

                dieta.FatorK = multiplicador;
                dieta.Expoente = potencia;
                dieta.PerfilNutricional = descricao;

                // Guimarães e Tudury (2006): manutenção do peso alvo × fração do nível, fixa até atingir o alvo.
                double emBase = multiplicador * Math.Pow(dieta.PesoObjetivo.Value, potencia);
                var resultado = emBase * restricaoDados.fator;
                var resultadoArredondado = Math.Round(resultado, 3);

                dieta.PrevisoesJson = GerarPrevisoesEmagrecimento(animal, dieta, restricaoDados.fator, restricaoDados.perdaSemanal);

                _logger.LogInformation(
                    "Cálculo de emagrecimento concluído para o animal ID: {AnimalId}. Resultado: {ResultadoKcal} kcal/dia.",
                    animal.Id, resultadoArredondado);

                return resultadoArredondado;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro no cálculo de emagrecimento para o animal ID: {AnimalId}.", animal.Id);
                throw;
            }
        }

        private string GerarPrevisoesEmagrecimento(Animal animal, Dieta dieta, double fatorRestricao, double perdaSemanalDecimal)
        {
            var previsoes = new List<object>();
            double pesoAtual = animal.Peso.Value;
            double pesoAlvo = dieta.PesoObjetivo.Value;
            double multiplicador = dieta.FatorK;
            double potencia = dieta.Expoente;
            // Energia fixa: calculada sobre o peso alvo; só a projeção do peso muda a cada semana.
            double kcalRestricao = multiplicador * Math.Pow(pesoAlvo, potencia) * fatorRestricao;
            // Guimarães e Tudury (2006): a perda semanal é uma porcentagem do peso inicial (kg constantes por semana).
            double perdaKgPorSemana = pesoAtual * perdaSemanalDecimal;

            for (int s = 1; s <= NivelRestricaoDados.DuracaoPlanoEmagrecimentoSemanas; s++)
            {
                double pesoInicioS = pesoAtual - perdaKgPorSemana * (s - 1);

                if (pesoInicioS > pesoAlvo)
                {
                    double kcal = kcalRestricao;
                    double pesoFimS = pesoInicioS - perdaKgPorSemana;
                    
                    if (pesoFimS < pesoAlvo) 
                    {
                        pesoFimS = pesoAlvo;
                    }

                    previsoes.Add(new { 
                        semana = s, 
                        pesoInicio = Math.Round(pesoInicioS, 3), 
                        pesoProjetado = Math.Round(pesoFimS, 3), 
                        kcal = Math.Round(kcal, 3), 
                        alvoAtingido = false 
                    });
                }
                else
                {
                    double kcalManutencao = multiplicador * Math.Pow(pesoAlvo, potencia);
                    previsoes.Add(new { 
                        semana = s, 
                        pesoInicio = Math.Round(pesoAlvo, 3), 
                        pesoProjetado = Math.Round(pesoAlvo, 3), 
                        kcal = Math.Round(kcalManutencao, 3), 
                        alvoAtingido = true 
                    });
                }
            }

            return JsonSerializer.Serialize(previsoes);
        }

        private void ValidarCustomizacaoPerfil(Dieta dieta, PerfilMetabolico? perfil, double multiplicador, double potencia, ref string descricao)
        {
            // O perfil escolhido precisa ser da diretriz gravada na dieta (NRC ou FEDIAF).
            if (perfil.HasValue && !PerfilMetabolicoDados.PertenceA(perfil.Value, dieta.Diretriz))
            {
                throw new InvalidOperationException(
                    $"O perfil metabólico escolhido não pertence à diretriz {dieta.Diretriz.GetDisplayName()}. Escolha um perfil dessa diretriz.");
            }

            ValidarPerfilEIndicarCustomizacao(dieta, perfil, multiplicador, potencia, ref descricao);
            descricao = DescricaoComDiretriz(descricao, dieta.Diretriz);
        }

        /// <summary>
        /// Garante que a descrição gravada cite a diretriz e o ano. Perfis de uma fonte só já trazem a tabela;
        /// os genéricos e os customizados recebem "(NRC, 2006)" ou "(FEDIAF, 2025)".
        /// </summary>
        public static string DescricaoComDiretriz(string descricao, DiretrizNutricional diretriz)
        {
            var (nome, ano) = diretriz == DiretrizNutricional.FEDIAF ? ("FEDIAF", "2025") : ("NRC", "2006");
            return descricao.Contains(nome) ? descricao : $"{descricao} ({nome}, {ano})";
        }

        private void ValidarPerfilEIndicarCustomizacao(Dieta dieta, PerfilMetabolico? perfil, double multiplicador, double potencia, ref string descricao)
        {
            if (perfil.HasValue && PerfilMetabolicoDados.Dados.TryGetValue(perfil.Value, out var dados))
            {
                descricao = dados.descricao;
                dieta.IsCustomizado = !dados.multiplicador.HasValue || !dados.potencia.HasValue 
                    || Math.Abs(dados.multiplicador.Value - multiplicador) > 0.001 
                    || Math.Abs(dados.potencia.Value - potencia) > 0.001;
            }
            else
            {
                dieta.IsCustomizado = true;
            }
        }
    }
}