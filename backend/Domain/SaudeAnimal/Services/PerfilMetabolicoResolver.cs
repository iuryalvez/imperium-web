using backend.Domain.AtendimentoAnimal.Entities;
using backend.Domain.SaudeAnimal.Entities;
using backend.Domain.AtendimentoAnimal.Enums;
using backend.Domain.SaudeAnimal.Enums;

namespace backend.Domain.SaudeAnimal.Services
{
    public static class PerfilMetabolicoResolver
    {
        public static PerfilMetabolico? Resolver(Animal animal, Dieta dieta)
        {
            if (dieta.PerfilMetabolico.HasValue)
                return dieta.PerfilMetabolico.Value;

            if (dieta.Diretriz == DiretrizNutricional.FEDIAF)
                return ResolverFediaf(animal, dieta);

            switch (dieta.TipoDieta)
            {
                case TipoDieta.Manutencao:
                    return ResolverManutencao(animal);
                
                case TipoDieta.Emagrecimento:
                    return animal.Especie == EspecieAnimal.Gato
                        ? PerfilMetabolico.GatoEmEmagrecimento
                        : PerfilMetabolico.CaoEmEmagrecimento;

                case TipoDieta.Crescimento:
                    return animal.Especie == EspecieAnimal.Gato
                        ? PerfilMetabolico.GatoEmCrescimento
                        : PerfilMetabolico.CaoEmCrescimento;

                case TipoDieta.Lactacao:
                    return animal.Especie == EspecieAnimal.Gato
                        ? PerfilMetabolico.GataEmLactacao
                        : PerfilMetabolico.CadelaEmLactacao;

                case TipoDieta.Gestacao:
                    return animal.Especie == EspecieAnimal.Gato
                        ? PerfilMetabolico.GataEmGestacao
                        : PerfilMetabolico.CadelaEmGestacao;

                default:
                    throw new InvalidOperationException($"Tipo de dieta '{dieta.TipoDieta}' não suportado.");
            }
        }

        /// <summary>
        /// Perfil padrão quando a diretriz é a FEDIAF (2025) e o veterinário não escolheu um perfil.
        /// Na manutenção e no emagrecimento usa o genérico da espécie: a FEDIAF não diz como combinar
        /// idade e atividade (Tab. VII-6 e VII-7), então o sistema não escolhe sozinho.
        /// </summary>
        private static PerfilMetabolico ResolverFediaf(Animal animal, Dieta dieta)
        {
            bool gato = animal.Especie == EspecieAnimal.Gato;
            return dieta.TipoDieta switch
            {
                TipoDieta.Manutencao => gato ? PerfilMetabolico.GatoEmManutencao : PerfilMetabolico.CaoEmManutencao,
                TipoDieta.Emagrecimento => gato ? PerfilMetabolico.GatoEmEmagrecimento : PerfilMetabolico.CaoEmEmagrecimento,
                TipoDieta.Crescimento => gato ? PerfilMetabolico.GatoFilhoteFediafCrescimento : PerfilMetabolico.CaoFilhoteFediafCrescimento,
                TipoDieta.Lactacao => gato ? PerfilMetabolico.GataEmLactacao : PerfilMetabolico.CadelaEmLactacao,
                TipoDieta.Gestacao => gato ? PerfilMetabolico.GataEmGestacao : PerfilMetabolico.CadelaFediafGestacao,
                _ => throw new InvalidOperationException($"Tipo de dieta '{dieta.TipoDieta}' não suportado."),
            };
        }

        private static PerfilMetabolico? ResolverManutencao(Animal animal)
        {
            if (animal.Especie == EspecieAnimal.Gato)
            {
                // if (animal.Raca != null && !animal.Raca.Nome.Contains("SRD", StringComparison.OrdinalIgnoreCase))
                //     return PerfilMetabolico.GatoExotico;

                if (animal.CondicaoCorporal.HasValue && (int)animal.CondicaoCorporal.Value <= 5)
                    return PerfilMetabolico.GatoDomesticoMagro;

                return PerfilMetabolico.GatoDomesticoObeso;
            }

            if (animal.Especie == EspecieAnimal.Cao)
            {
                // Prevents InvalidOperationException if GrauAtividade is null
                if (!animal.GrauAtividade.HasValue) return null;

                var categoria = animal.Raca?.CategoriaMetabolica ?? CategoriaMetabolica.Padrao;

                if (categoria == CategoriaMetabolica.DogueAlemao &&
                    animal.GrauAtividade.Value >= GrauAtividade.Ativo && animal.FaseVida == FaseVidaAnimal.Adulto)
                    return PerfilMetabolico.CaoDogueAlemaoAdultoAtivo;

                if (categoria == CategoriaMetabolica.Terrier &&
                    animal.GrauAtividade.Value >= GrauAtividade.Ativo && animal.FaseVida == FaseVidaAnimal.Adulto)
                    return PerfilMetabolico.CaoTerrierAdultoAtivo;

                if (categoria == CategoriaMetabolica.TerraNova)
                    return PerfilMetabolico.CaoIdosoAtivo;

                if (animal.GrauAtividade.Value >= GrauAtividade.Ativo &&
                    (animal.FaseVida == FaseVidaAnimal.Senior || animal.FaseVida == FaseVidaAnimal.Geriatrico))
                    return PerfilMetabolico.CaoIdosoAtivo;

                if (animal.GrauAtividade.Value == GrauAtividade.Inativo)
                    return PerfilMetabolico.CaoInativo;

                // At least moderate level resolves to Jovem or Adulto profiles
                if (animal.FaseVida == FaseVidaAnimal.Jovem && animal.GrauAtividade.Value >= GrauAtividade.Moderado)
                    return PerfilMetabolico.CaoAdultoJovemAtivo;

                if (animal.FaseVida == FaseVidaAnimal.Adulto && animal.GrauAtividade.Value >= GrauAtividade.Moderado)
                    return PerfilMetabolico.CaoAtivo;

                return null;
            }

            throw new InvalidOperationException($"Espécie '{animal.Especie}' não suportada.");
        }
    }
}