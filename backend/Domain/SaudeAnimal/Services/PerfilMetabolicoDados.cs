using backend.Domain.SaudeAnimal.Attributes;
using backend.Domain.SaudeAnimal.Enums;

using backend.Domain.AtendimentoAnimal.Enums;

namespace backend.Domain.SaudeAnimal.Services
{
    public static class PerfilMetabolicoDados
    {
        // Tupla atualizada: (multiplicador, potencia, descricao, especie, sexo)
        public static readonly Dictionary<PerfilMetabolico, (double? multiplicador, double? potencia, string descricao, EspecieAnimal especie, Sexo? sexo)> Dados =
            new()
            {
                // ----------------- MANUTENÇÃO -----------------
                { PerfilMetabolico.GatoExotico, (null, 0.75, "Gatos exóticos (NRC, 2006, Tab. 15-11; faixa 55–260)", EspecieAnimal.Gato, null) },
                { PerfilMetabolico.GatoDomesticoMagro, (100, 0.67, "Gatos domésticos em adequada condição corporal ou magros (NRC, 2006, Tab. 15-11)", EspecieAnimal.Gato, null) },
                { PerfilMetabolico.GatoDomesticoObeso, (130, 0.40, "Gatos domésticos obesos (NRC, 2006, Tab. 15-11)", EspecieAnimal.Gato, null) },
                { PerfilMetabolico.CaoAtivo, (130, 0.75, "Cães ativos ou de canil com necessidade média (NRC, 2006, Tab. 15-4)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoAdultoJovemAtivo, (140, 0.75, "Cães adultos jovens e ativos (NRC, 2006, Tab. 15-4)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoDogueAlemaoAdultoAtivo, (200, 0.75, "Cães Dogue Alemão (Great Danes) adultos e ativos (NRC, 2006, Tab. 15-4)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoTerrierAdultoAtivo, (180, 0.75, "Cães Terriers adultos e ativos (NRC, 2006, Tab. 15-4)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoIdosoAtivo, (105, 0.75, "Cães idosos ativos ou Newfoundlands (NRC, 2006, Tab. 15-4)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoInativo, (95, 0.75, "Cães inativos (NRC, 2006, Tab. 15-4)", EspecieAnimal.Cao, null) },


                // ----------------- GENÉRICOS (CUSTOMIZADOS) -----------------
                { PerfilMetabolico.CaoEmManutencao, (null, null, "Cães em manutenção", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.GatoEmManutencao, (null, null, "Gatos em manutenção", EspecieAnimal.Gato, null) },
                { PerfilMetabolico.CadelaEmGestacao, (130, 0.75, "Cadelas em gestação (NRC, 2006, Tab. 15-6)", EspecieAnimal.Cao, Sexo.Femea) },
                { PerfilMetabolico.GataEmGestacao, (140, 0.67, "Gatas em gestação (NRC, 2006, p. 42; FEDIAF, 2025, Tab. VII-10)", EspecieAnimal.Gato, Sexo.Femea) },
                { PerfilMetabolico.CaoEmCrescimento, (null, null, "Cães em crescimento", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.GatoEmCrescimento, (null, null, "Gatos em crescimento", EspecieAnimal.Gato, null) },
                { PerfilMetabolico.CaoEmEmagrecimento, (null, null, "Cães em emagrecimento", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.GatoEmEmagrecimento, (null, null, "Gatos em emagrecimento", EspecieAnimal.Gato, null) },
                { PerfilMetabolico.CadelaEmLactacao, (145, 0.75, "Cadelas em lactação (NRC, 2006, Tab. 15-7; FEDIAF, 2025, Tab. VII-8b)", EspecieAnimal.Cao, Sexo.Femea) },
                { PerfilMetabolico.GataEmLactacao, (100, 0.67, "Gatas em lactação (NRC, 2006, Tab. 15-13; FEDIAF, 2025, Tab. VII-10)", EspecieAnimal.Gato, Sexo.Femea) },

                // ----------------- FEDIAF (2025) -----------------
                // Faixas: valor de referência da tabela; centro quando a faixa não tem referência; limite quando a tabela dá um.
                { PerfilMetabolico.CaoFediaf1a2Anos, (130, 0.75, "Cães de 1 a 2 anos (FEDIAF, 2025, Tab. VII-6; faixa 125–140)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoFediaf3a7Anos, (110, 0.75, "Cães de 3 a 7 anos (FEDIAF, 2025, Tab. VII-6; faixa 95–130)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoFediafAcima7Anos, (95, 0.75, "Cães com mais de 7 anos (FEDIAF, 2025, Tab. VII-6; faixa 80–120)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoFediafAtividadeBaixa, (95, 0.75, "Cães com atividade baixa, menos de 1 h/dia (FEDIAF, 2025, Tab. VII-7)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoFediafModeradaBaixoImpacto, (110, 0.75, "Cães com atividade moderada, 1 a 3 h/dia, de baixo impacto (FEDIAF, 2025, Tab. VII-7)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoFediafModeradaAltoImpacto, (125, 0.75, "Cães com atividade moderada, 1 a 3 h/dia, de alto impacto (FEDIAF, 2025, Tab. VII-7)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoFediafAtividadeAlta, (162.5, 0.75, "Cães com atividade alta, 3 a 6 h/dia, de trabalho (FEDIAF, 2025, Tab. VII-7; faixa 150–175, centro)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoFediafTendenciaObesidade, (90, 0.75, "Cães adultos com tendência à obesidade (FEDIAF, 2025, Tab. VII-7; até 90)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoFediafDogueAlemao, (200, 0.75, "Cães Dogue Alemão (Great Danes) (FEDIAF, 2025, Tab. VII-7; faixa 200–250)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.CaoFediafTerraNova, (105, 0.75, "Cães Terra-Nova (Newfoundlands) (FEDIAF, 2025, Tab. VII-7; faixa 80–132)", EspecieAnimal.Cao, null) },
                { PerfilMetabolico.GatoFediafCastradoInterno, (75, 0.67, "Gatos castrados e/ou de ambiente interno (FEDIAF, 2025, Tab. VII-9; faixa 52–75)", EspecieAnimal.Gato, null) },
                { PerfilMetabolico.GatoFediafAtivo, (100, 0.67, "Gatos ativos (FEDIAF, 2025, Tab. VII-9)", EspecieAnimal.Gato, null) },
                // Crescimento do cão: K é o termo constante 254,1 de (254,1 − 135 × r) × PC^0,75.
                { PerfilMetabolico.CaoFilhoteFediafCrescimento, (254.1, 0.75, "Cães filhotes em crescimento, 8 semanas a 1 ano (FEDIAF, 2025, Tab. VII-8b)", EspecieAnimal.Cao, null) },
                // Crescimento do gato: K × PC^0,67 é a manutenção (100, gato ativo), multiplicada pelo fator da idade.
                { PerfilMetabolico.GatoFilhoteFediafCrescimento, (100, 0.67, "Gatos filhotes em crescimento, até 12 meses (FEDIAF, 2025, Tab. VII-10)", EspecieAnimal.Gato, null) },
                { PerfilMetabolico.CadelaFediafGestacao, (132, 0.75, "Cadelas em gestação (FEDIAF, 2025, Tab. VII-8b)", EspecieAnimal.Cao, Sexo.Femea) },
            };

        /// <summary>Diretrizes do perfil, lidas do atributo <see cref="DiretrizRefAttribute"/>. Sem o atributo, o perfil é do NRC.</summary>
        public static DiretrizNutricional[] Diretrizes(PerfilMetabolico perfil)
        {
            var membro = typeof(PerfilMetabolico).GetMember(perfil.ToString()).FirstOrDefault();
            var atributo = membro?.GetCustomAttributes(typeof(DiretrizRefAttribute), false)
                .Cast<DiretrizRefAttribute>()
                .FirstOrDefault();
            return atributo?.Diretrizes ?? new[] { DiretrizNutricional.NRC };
        }

        public static bool PertenceA(PerfilMetabolico perfil, DiretrizNutricional diretriz) =>
            Diretrizes(perfil).Contains(diretriz);

        public static double CalcularNecessidade(PerfilMetabolico perfil, double peso)
        {
            if (!Dados.ContainsKey(perfil))
                throw new InvalidOperationException($"Perfil metabólico '{perfil}' não tem dados cadastrados.");

            // Usamos '_' para ignorar a descrição, especie e sexo na hora de fazer a conta matemática
            var (multiplicador, potencia, _, _, _) = Dados[perfil];
            
            if (!multiplicador.HasValue || !potencia.HasValue)
                throw new InvalidOperationException($"Perfil metabólico '{perfil}' genérico não deve ser usado para cálculo base sem envio de K e P explícitos.");

            return multiplicador.Value * Math.Pow(peso, potencia.Value);
        }
    }
}