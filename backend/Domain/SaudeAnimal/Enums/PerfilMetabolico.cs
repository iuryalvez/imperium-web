using System.ComponentModel.DataAnnotations;
using backend.Domain.SaudeAnimal.Attributes;
using backend.Domain.SaudeAnimal.Entities;

namespace backend.Domain.SaudeAnimal.Enums
{
    public enum PerfilMetabolico
    {
        // ==========================================
        // MANUTENÇÃO E EMAGRECIMENTO (GATOS)
        // ==========================================
        [Display(Name = "Gato exótico (K × PC^0,75) – NRC (2006)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento, TipoDieta.Lactacao, TipoDieta.Crescimento)]
        GatoExotico = 1,

        [Display(Name = "Gato doméstico - magro ou ideal, ECC ≤ 5 (100 × PC^0,67) – NRC (2006)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento, TipoDieta.Lactacao, TipoDieta.Crescimento)]
        GatoDomesticoMagro = 2,

        [Display(Name = "Gato doméstico - obeso, ECC > 5 (130 × PC^0,40) – NRC (2006)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento, TipoDieta.Lactacao, TipoDieta.Crescimento)]
        GatoDomesticoObeso = 3,

        // ==========================================
        // MANUTENÇÃO E EMAGRECIMENTO (CÃES)
        // ==========================================
        [Display(Name = "Cão ativo ou de canil - necessidade média (130 × PC^0,75) – NRC (2006)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento, TipoDieta.Crescimento)]
        CaoAtivo = 4,

        [Display(Name = "Cão adulto jovem e ativo (140 × PC^0,75) – NRC (2006)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento, TipoDieta.Crescimento)]
        CaoAdultoJovemAtivo = 5,

        [Display(Name = "Cão Dogue Alemão (Great Danes) adulto e ativo (200 × PC^0,75) – NRC (2006)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento, TipoDieta.Crescimento)]
        CaoDogueAlemaoAdultoAtivo = 6,

        [Display(Name = "Cão Terrier adulto e ativo (180 × PC^0,75) – NRC (2006)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento, TipoDieta.Crescimento)]
        CaoTerrierAdultoAtivo = 7,

        [Display(Name = "Cão inativo (95 × PC^0,75) – NRC (2006)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento, TipoDieta.Crescimento)]
        CaoInativo = 8,

        [Display(Name = "Cão idoso ativo ou Terra-Nova (Newfoundlands) (105 × PC^0,75) – NRC (2006)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento, TipoDieta.Crescimento)]
        CaoIdosoAtivo = 9,


        // ==========================================
        // LACTAÇÃO
        // ==========================================
        [Display(Name = "Gata em lactação (100 × PC^0,67) – NRC (2006) e FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Lactacao)]
        [DiretrizRef(DiretrizNutricional.NRC, DiretrizNutricional.FEDIAF)]
        GataEmLactacao = 10,

        [Display(Name = "Cadela em lactação (145 × PC^0,75) – NRC (2006) e FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Lactacao)]
        [DiretrizRef(DiretrizNutricional.NRC, DiretrizNutricional.FEDIAF)]
        CadelaEmLactacao = 11,

        // ==========================================
        // PERFIS GENÉRICOS (CUSTOMIZADOS)
        // ==========================================
        [Display(Name = "Cão em manutenção customizado")]
        [TipoDietaRef(TipoDieta.Manutencao)]
        [DiretrizRef(DiretrizNutricional.NRC, DiretrizNutricional.FEDIAF)]
        CaoEmManutencao = 12,

        [Display(Name = "Gato em manutenção customizado")]
        [TipoDietaRef(TipoDieta.Manutencao)]
        [DiretrizRef(DiretrizNutricional.NRC, DiretrizNutricional.FEDIAF)]
        GatoEmManutencao = 13,

        [Display(Name = "Cadela em gestação (130 × PC^0,75) – NRC (2006)")]
        [TipoDietaRef(TipoDieta.Gestacao)]
        CadelaEmGestacao = 14,

        [Display(Name = "Gata em gestação (140 × PC^0,67) – NRC (2006) e FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Gestacao)]
        [DiretrizRef(DiretrizNutricional.NRC, DiretrizNutricional.FEDIAF)]
        GataEmGestacao = 15,

        [Display(Name = "Cão em crescimento customizado")]
        [TipoDietaRef(TipoDieta.Crescimento)]
        [DiretrizRef(DiretrizNutricional.NRC, DiretrizNutricional.FEDIAF)]
        CaoEmCrescimento = 16,

        [Display(Name = "Gato em crescimento customizado")]
        [TipoDietaRef(TipoDieta.Crescimento)]
        [DiretrizRef(DiretrizNutricional.NRC, DiretrizNutricional.FEDIAF)]
        GatoEmCrescimento = 17,

        [Display(Name = "Cão em emagrecimento")]
        [TipoDietaRef(TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.NRC, DiretrizNutricional.FEDIAF)]
        CaoEmEmagrecimento = 18,

        [Display(Name = "Gato em emagrecimento")]
        [TipoDietaRef(TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.NRC, DiretrizNutricional.FEDIAF)]
        GatoEmEmagrecimento = 19,

        // ==========================================
        // FEDIAF (2025) - CÃES, MANUTENÇÃO POR IDADE (Tab. VII-6, p. 54; não considera a atividade)
        // ==========================================
        [Display(Name = "Cão de 1 a 2 anos (130 × PC^0,75; faixa 125–140) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFediaf1a2Anos = 20,

        [Display(Name = "Cão de 3 a 7 anos (110 × PC^0,75; faixa 95–130) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFediaf3a7Anos = 21,

        [Display(Name = "Cão com mais de 7 anos (95 × PC^0,75; faixa 80–120) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFediafAcima7Anos = 22,

        // ==========================================
        // FEDIAF (2025) - CÃES, POR ATIVIDADE, RAÇA E CONDIÇÃO (Tab. VII-7, p. 55; alternativa à Tab. VII-6)
        // A linha do trenó em frio extremo (860–1240) não é oferecida: quem precisar digita o K.
        // ==========================================
        [Display(Name = "Cão com atividade baixa, menos de 1 h/dia (95 × PC^0,75) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFediafAtividadeBaixa = 23,

        [Display(Name = "Cão com atividade moderada, 1 a 3 h/dia, baixo impacto (110 × PC^0,75) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFediafModeradaBaixoImpacto = 24,

        [Display(Name = "Cão com atividade moderada, 1 a 3 h/dia, alto impacto (125 × PC^0,75) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFediafModeradaAltoImpacto = 25,

        [Display(Name = "Cão com atividade alta, 3 a 6 h/dia, de trabalho (162,5 × PC^0,75; faixa 150–175) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFediafAtividadeAlta = 26,

        [Display(Name = "Cão adulto com tendência à obesidade (90 × PC^0,75; até 90) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFediafTendenciaObesidade = 27,

        [Display(Name = "Cão Dogue Alemão (Great Danes) (200 × PC^0,75; faixa 200–250) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFediafDogueAlemao = 28,

        [Display(Name = "Cão Terra-Nova (Newfoundlands) (105 × PC^0,75; faixa 80–132) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFediafTerraNova = 29,

        // ==========================================
        // FEDIAF (2025) - GATOS, MANUTENÇÃO (Tab. VII-9, p. 57)
        // ==========================================
        [Display(Name = "Gato castrado e/ou de ambiente interno (75 × PC^0,67; faixa 52–75) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        GatoFediafCastradoInterno = 30,

        [Display(Name = "Gato ativo (100 × PC^0,67) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Manutencao, TipoDieta.Emagrecimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        GatoFediafAtivo = 31,

        // ==========================================
        // FEDIAF (2025) - CRESCIMENTO E GESTAÇÃO
        // ==========================================
        [Display(Name = "Cão filhote em crescimento, 8 semanas a 1 ano ((254,1 − 135 × r) × PC^0,75) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Crescimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CaoFilhoteFediafCrescimento = 32,

        [Display(Name = "Gato filhote em crescimento, até 12 meses (100 × PC^0,67 × fator da idade) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Crescimento)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        GatoFilhoteFediafCrescimento = 33,

        [Display(Name = "Cadela em gestação (132 × PC^0,75) – FEDIAF (2025)")]
        [TipoDietaRef(TipoDieta.Gestacao)]
        [DiretrizRef(DiretrizNutricional.FEDIAF)]
        CadelaFediafGestacao = 34
    }
}