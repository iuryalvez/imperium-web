# Casos de teste da literatura

Arquivo único dos casos tirados de exemplos resolvidos e de regras numéricas da literatura de nutrição de cães e gatos, para conferir se o Imperium calcula o que as fontes dizem. Em 26/11/2026, reúne o antigo `casos-literatura.md` e a pasta `literatura/` (`grupoA.md` a `grupoD.md` e `sistema-resumo.md`), que foi apagada: a tabela-resumo de cada grupo e o roteiro viraram a tabela única abaixo, e a análise de cada caso está em "Detalhes por caso".

Levantamento de 21/11/2026: 21 PDFs locais da monografia (`PFC-2/artigos`, `artigos/novos`, `outros artigos`), tabelas da WSAVA (`imagens/Wsava`) e uma busca dirigida na web. São 192 casos. Hoje: **110 concordantes, 16 divergências mantidas, 14 erros da fonte, 4 trabalhos futuros e 48 não testáveis.** No levantamento eram 101 concordantes, 41 divergentes e 50 não testáveis; as mudanças de cada caso estão na coluna "Observação e histórico" e na seção "Divergências: decisões".

A monografia usa só os casos com fonte no `tese.bib` (155) e guarda essa lista em `PFC-2/.claude/validacao-casos.md`. Ao reclassificar um caso aqui, avise que a monografia pode precisar da mesma mudança. Desde 29/11/2026, a monografia usa outros códigos (por tipo de cálculo: EM, MAN, CRE, GES, LAC, EMA, AVA) e outra classificação: só entram na validação os casos que aplicam um método que o sistema implementa (90 concordantes e 4 inconsistências da fonte); as divergências mantidas, os trabalhos futuros e os casos de versões que o sistema não usa estão no Apêndice B. O código antigo de cada caso, que é o usado aqui e nos testes (`CasosLiteraturaTests`, `RacaoLiteraturaTests`), está na última coluna do `validacao-casos.md`.

## Como usar

- **Situação:** CONCORDANTE (diferença de até 1% ou, quando a fonte arredonda para dezenas, dentro desse arredondamento); CONCORDANTE\* (só concorda digitando um K que embute um fator que o menu não oferece, por exemplo 1,0 × RER = K 100 com a restrição branda); DIVERGENTE (mantida por decisão, erro da fonte ou trabalho futuro; ver a causa); NÃO TESTÁVEL (o sistema não tem a função ou a fonte não traz os dados).
- **Origem do esperado:** E, exemplo resolvido pela fonte; A, equação da fonte aplicada às entradas, quando a fonte não traz o exemplo; R, regra ou critério da fonte.
- **Teste automático:** os casos com o nome do teste rodam no `make test`, em `backend.Tests/Unitarios/CasosLiteraturaTests.cs` (energia), `backend.Tests/Racoes/RacaoLiteraturaTests.cs` (EM da ração) e `backend.Tests/Unitarios/CalculoNecessidadeEnergeticaTests.cs` (perfis e rótulos), ou no `make test-frontend` (`AlertasDieta.test.jsx`). O ID do caso aparece na mensagem de falha. Se um deles falhar, leia o caso aqui antes de mexer no teste: a fonte é o gabarito, e não se ajusta o esperado para o teste passar.
- **Teste visual:** depois de mudar cálculo, formulário de dieta, ração ou avaliação, rode na tela os casos do tipo de dieta que mudou, mais um caso de ração (seção "Roteiro na tela").
- **Dados:** use só animais e rações fictícios, com nome terminando em "(teste)". Avise o usuário dos dados criados no banco local.
- **Manter atualizado:** ao mudar uma fórmula, uma constante ou um perfil, reclassifique aqui os casos afetados (linha da tabela, nota de histórico e, se preciso, "Situação hoje" no detalhe). Ao ler uma fonte nova, acrescente os casos com o próximo ID do grupo, sempre com bibkey (ou URL) e página.
- **Fonte na tabela única:** rótulo curto e página do PDF (no livro do NRC, a impressa). NRC = livro (`nrc:2006`); NRC-cão e NRC-gato = folhetos do NRC (F1 e F2, `nrc:folheto-cao` e `nrc:folheto-gato`); Carciofi = apostila de 2019 (`carciofi:apostila`); "Carciofi, versão antiga (trecho)" = `PFC-2/artigos/2006_NRC_ESTIMATIVA...pdf`, que nos detalhes aparece como `nrc:2007` ou "nrc p."; Carciofi-Ob = `carciofi:obesidade`; G. e Tudury = `neves:2006`; AAHA = `cline:2021`; Purina = Jericó, Lorenzini e Kanayama (2015, `jerico:2015`); WSAVA-cão e WSAVA-gato = fichas de ECC (`wsava:2020a/b`); "WSAVA, calorias", "internados" e "histórico alimentar" = materiais da WSAVA sem bibkey (F3 e F4); Flanagan-cão e Flanagan-gato = F9 e F10 (`flanagan:2017/2018`); Calvez = F5, Asaro = F7, AAFCO = F8, PremieRpet = F11, Lustoza = F12, Merck = F13, BVNA = F14, Klein = F15, Putarov = F16; os demais pelo sobrenome, com a bibkey de mesmo nome.
- **Páginas:** as do arquivo PDF; quando a impressa difere, ela aparece como "(impr. N)" no detalhe. Contas refeitas em Python com as fórmulas do código.

## Situação hoje

| Cálculo | Concordante | Div. mantida | Erro da fonte | Trab. futuro | Não testável | Total |
|---|---|---|---|---|---|---|
| EM e quantidade de ração | 18 | 1 | 6 | 1 | 11 | 37 |
| Manutenção | 33 | 2 | 4 | 0 | 3 | 42 |
| Crescimento | 11 | 1 | 1 | 0 | 6 | 19 |
| Gestação | 5 | 0 | 0 | 0 | 2 | 7 |
| Lactação | 12 | 0 | 2 | 0 | 0 | 14 |
| Emagrecimento | 19 | 7 | 1 | 2 | 10 | 39 |
| ECC, avaliação e fase da vida | 12 | 5 | 0 | 1 | 16 | 34 |
| **Total** | **110** | **16** | **14** | **4** | **48** | **192** |

## Tabela única (192 casos)

| Caso | Fonte | Entrada | Esperado | Sistema hoje | Situação (origem) | Teste automático | Observação e histórico |
|---|---|---|---|---|---|---|---|
| **EM e quantidade de ração** | | | | | | | |
| A-EM-01 | Carciofi p. 7; ABINPET p. 22 | Ração de gato: U 10, PB 32, EE 15, MM 8, FB 3% | 3,72 kcal/g | 3,721 kcal/g | CONCORDANTE (E) | RacaoLiteratura |  |
| A-EM-02 | Carciofi p. 8; ABINPET p. 21; FEDIAF p. 50 | Ração de cão: U 10, PB 24, EE 12, MM 8, FB 3% | 3,53 kcal/g | 3,538 kcal/g | CONCORDANTE (E) | RacaoLiteratura |  |
| A-EM-03 | Carciofi p. 15 e 102 | Ração de cão: U 10, PB 26, EE 16, MM 7, FB 3% | 3,77 kcal/g | 3,763 kcal/g | CONCORDANTE (E) | RacaoLiteratura |  |
| A-EM-04 | Carciofi p. 16–17 e 103 | Ração de gato: U 10, PB 35, EE 20, MM 6,5, FB 2,5% | 4,04 kcal/g | 4,041 kcal/g | CONCORDANTE (E) | RacaoLiteratura |  |
| A-EM-05 | Carciofi, versão antiga (trecho) p. 5 | Atwater modificado: PB 25, EE 14, ENN 40% | 346,7 kcal/100 g | 346,5 kcal/100 g | CONCORDANTE (E) | RacaoLiteratura | A fonte escreve 25 × 3,5 = 87,7 (o certo é 87,5). O exemplo só existe numa versão anterior e sem data da apostila de Carciofi (PDF `2006_NRC_ESTIMATIVA...`); a monografia não o usa. |
| A-EM-06 | Ogoshi p. 7 | Atwater modificado: U 12, PB 28, EE 13, FB 6, MM 7,5% | 3257,5 kcal/kg | 3257,5 kcal/kg | CONCORDANTE (E) |  |  |
| A-EM-08 | FEDIAF p. 50 | Passos da EM do NRC | Constantes do NRC | Mesmas constantes | CONCORDANTE (R) |  |  |
| A-OUT-01 | Ogoshi p. 7; ABINPET p. 23 | Quantidade de ração | g/dia = kcal ÷ EM | Mesma regra | CONCORDANTE (R) |  |  |
| C-RA-01 | Freeman p. 5 e 8 | Quantidade medida pela densidade calórica | g/dia = kcal ÷ EM | Mesma regra | CONCORDANTE (R) |  |  |
| B-OUT-03 | Andrade p. 118 | Dieta caseira de gato | 1,51 kcal/g | 1,496 kcal/g | CONCORDANTE (E) |  |  |
| D-FUK-03 | Fukuda p. 13 | Ração superpremium: U 6,14, PB 33,39, EE 15,80, FB 2,74, MM 7,57% | 3938,0 kcal/kg | 3925,3 kcal/kg | CONCORDANTE (E) |  |  |
| D-FUK-04 | Fukuda p. 13 | Ração premium: U 7,09, PB 28,89, EE 11,26, FB 3,81, MM 8,73% | 3567,6 kcal/kg | 3548,5 kcal/kg | CONCORDANTE (E) |  |  |
| D-FUK-05 | Fukuda p. 13 | Ração específica de raça: U 7,19, PB 29,14, EE 13,31, FB 3,01, MM 8,13% | 3732,4 kcal/kg | 3716,5 kcal/kg | CONCORDANTE (E) |  |  |
| D-CAL-01 | Calvez, planilhas S1–S5 | 182 rações secas de cão | EB, EM do NRC e Atwater | 180 de 182 a até 1% | CONCORDANTE (E) |  | DD20 e DD64 são inconsistentes na planilha. |
| D-CAL-02 | Calvez, planilhas S1–S5 | 104 rações secas de gato | EB, EM do NRC e Atwater | 104 de 104 a até 1% | CONCORDANTE (E) |  |  |
| D-CAL-05 | Calvez, Tab. 1 a 3 | Médias das rações secas de cão e de gato | 3871 e 3874 kcal/kg (NRC) | 3874 e 3867 kcal/kg | CONCORDANTE (E) |  |  |
| D-ASA-01 | Asaro | Dieta HighPGR de gato | 3778 kcal/kg | 3778 kcal/kg | CONCORDANTE (E) |  |  |
| D-AAF-01 | AAFCO, Calorie Content | Atwater modificado, média de 4 lotes | 3688 kcal/kg | 3687,9 kcal/kg | CONCORDANTE (E) |  |  |
| A-EM-07 | Ogoshi p. 7 | 1892 kcal/dia com a ração do A-EM-06 | 580 g/dia (EM de Atwater) | 569 g/dia (EM do NRC) | DIVERGENTE (mantida) (E) |  | O sistema usa a EM do NRC na quantidade. |
| D-CAL-03 | Calvez, planilhas S1–S5 | 25 rações úmidas de cão | DW1: 1063,0 kcal/kg | 866,0 kcal/kg (EM medida 912) | DIVERGENTE (erro da fonte) (E) |  | A planilha usa a FB na matéria natural e 1,04 × PB sem o fator 10. |
| D-CAL-04 | Calvez, planilhas S1–S5 | 24 rações úmidas de gato | CW1: 989,9 kcal/kg | 875,1 kcal/kg (EM medida 894) | DIVERGENTE (erro da fonte) (E) |  | Mesmo erro de D-CAL-03. |
| D-CAL-06 | Calvez, planilhas S1–S5 | Atwater das rações úmidas | Valores da planilha | Até 8,3% (cão) e 10,3% (gato) a menos | DIVERGENTE (erro da fonte) (E) |  | A fonte usa a FDT no lugar da FB no ENN. |
| D-ASA-02 | Asaro | Dieta MediumPGR de gato | 4301 kcal/kg | 4151 kcal/kg | DIVERGENTE (erro da fonte) (E) |  | A composição na MS não fecha 100%. |
| D-ASA-03 | Asaro | Dieta LowPGR de gato | 4413 kcal/kg | 4229 kcal/kg | DIVERGENTE (erro da fonte) (E) |  | Idem. |
| D-ASA-04 | Asaro | Atwater das três dietas | 3752, 4081 e 4137 kcal/kg | 3507, 3933 e 3984 kcal/kg | DIVERGENTE (erro da fonte) (E) |  | Idem. |
| B-OUT-02 | Andrade p. 118 | Dieta caseira de cão | 1,45 kcal/g | 1,357 kcal/g | DIVERGENTE (trabalho futuro) (E) |  | EM de dietas caseiras por outros métodos. |
| A-EM-09 | FEDIAF p. 51; Ogoshi p. 6–7 | EM de alimento natural pelos fatores de Atwater (4/9/4) |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| A-EM-10 | Carciofi p. 6–7 | Digestibilidade pela fibra dietética total |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| A-EM-11 | FEDIAF p. 50; ABINPET p. 22 | Aviso para fibra bruta acima de 8% da MS |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| A-EM-12 | Carciofi p. 22–23 | EM medida in vivo (coleta total) |  | Função ausente | NÃO TESTÁVEL (E) |  |  |
| A-EM-13 | Carciofi p. 37–38 | EM medida in vivo (indicador) |  | Função ausente | NÃO TESTÁVEL (E) |  |  |
| A-EM-14 | ABINPET p. 39–40 | EM medida in vivo (coleta total) |  | Função ausente | NÃO TESTÁVEL (E) |  |  |
| A-EM-15 | ABINPET p. 42–43 | EM medida in vivo (indicador) |  | Função ausente | NÃO TESTÁVEL (E) |  |  |
| A-EM-16 | FEDIAF p. 41–42 | EM medida in vivo (coleta total) |  | Função ausente | NÃO TESTÁVEL (E) |  |  |
| A-OUT-02 | FEDIAF p. 48 | Energia em kJ (1 kcal = 4,184 kJ) |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| A-OUT-03 | FEDIAF p. 38, 41 e 51; ABINPET p. 39 | Correção da perda urinária no ensaio de EM |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| A-OUT-04 | FEDIAF p. 13; ABINPET p. 11–13 | Densidade de referência de 4000 kcal/kg MS para nutrientes |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| **Manutenção** | | | | | | | |
| A-MAN-01 | Carciofi p. 16 e 102 | Cão de 7 kg, Terrier (180 × PC^0,75) | 774,6 kcal/dia | 774,6 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-02 | Carciofi p. 16 e 102 | Cão de 35 kg, ativo (130) | 1870,7 kcal/dia | 1870,7 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-03 | Carciofi p. 16 e 102 | Cão de 12,5 kg, idoso ativo (105) | 698 kcal/dia | 698,0 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-04 | Carciofi p. 16 e 102 | Cão de 32 kg, idoso ativo (105) | 1412,7 kcal/dia | 1412,7 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-05 | Carciofi p. 16 e 102 | Cão de 53 kg, inativo (95) | 1866 kcal/dia | 1866,1 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-06 | Carciofi p. 16 e 102 | Cão de 2,8 kg, inativo (95) | 205,6 kcal/dia | 205,6 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-07 | Carciofi p. 17 e 103 | Gato de 5,1 kg, ECC 5 (100 × PC^0,67) | 298 kcal/dia | 297,9 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-08 | Carciofi p. 17 e 103 | Gato de 6,8 kg, ECC 7 (130 × PC^0,40) | 280 kcal/dia | 279,9 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-09 | Carciofi p. 17 e 103 | Gato de 4,5 kg, ECC 8 (130 × PC^0,40) | 237 kcal/dia | 237,3 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-10 | Carciofi p. 17 e 103 | Gato de 4,2 kg, ECC 7 (130 × PC^0,40) | 231 kcal/dia | 230,8 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-11 | Carciofi p. 17 e 103 | Gato de 3,2 kg, ECC 3 (100 × PC^0,67) | 218 kcal/dia | 218,0 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-12 | Carciofi p. 17 e 103 | Gato de 3,1 kg, ECC 4 (100 × PC^0,67) | 213 kcal/dia | 213,4 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-MAN-13 | FEDIAF p. 59 | Gato de 4 kg, K 100 e 75 (p 0,67) | 253 e 189 kcal/dia | 253,2 e 189,9 kcal/dia | CONCORDANTE (E) | CasosLiteratura | Desde 25/11/2026, com os perfis da diretriz FEDIAF, sem K digitado. |
| A-MAN-14 | FEDIAF p. 59 | Cão de 15 kg, K 110, 95 e 130 | 838, 724 e ~1000 kcal/dia | 838,4, 724,1 e 990,9 kcal/dia | CONCORDANTE (E) | CasosLiteratura | Desde 25/11/2026, com os perfis da diretriz FEDIAF, sem K digitado. |
| A-MAN-15 | FEDIAF p. 54 | K dos cães por idade | 130, 110 e 95 | Perfis com os mesmos valores | CONCORDANTE (R) | CalculoNecessidadeEnergetica | Desde 25/11/2026, com os perfis da diretriz FEDIAF, sem K digitado. |
| A-MAN-16 | FEDIAF p. 55 | K dos cães por atividade, raça e condição | 95 a 175, ≤ 90, 200 e 105 | Perfis com os mesmos valores (trenó sem perfil) | CONCORDANTE (R) | CalculoNecessidadeEnergetica | Desde 25/11/2026, com os perfis da diretriz FEDIAF, sem K digitado. |
| A-MAN-17 | FEDIAF p. 57 | Gato castrado ou de ambiente interno | 52 a 75 × PC^0,67 | Perfil com K 75 | CONCORDANTE (R) | CalculoNecessidadeEnergetica | Desde 25/11/2026, com os perfis da diretriz FEDIAF, sem K digitado. |
| D-NRCD-01 | NRC-cão p. 6 | Cão inativo de 10 a 90 lb (95 × PC^0,75) | 296 a 1540 kcal/dia | 295,3 a 1534,3 kcal/dia | CONCORDANTE (E) | CasosLiteratura | Diferenças de −0,37% a −0,10%. |
| D-NRCD-02 | NRC-cão p. 6 | Cão ativo de 10 a 90 lb (130) | 404 a 2100 kcal/dia | 404,1 a 2099,5 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| D-NRCD-03 | NRC-cão p. 6 | Adulto jovem ativo de 10 a 90 lb (140) | 436 a 2264 kcal/dia | 435,1 a 2261,0 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| D-NRCD-04 | NRC-cão p. 6 | Idoso ativo de 10 a 90 lb (105) | 327 a 1700 kcal/dia | 326,4 a 1695,8 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| D-NRCG-01 | NRC-gato p. 7 | Gata magra de 5 a 20 lb (100 × PC^0,67) | 170, 280, 360 e 440 kcal/dia | 173,1, 275,4, 361,4 e 438,2 kcal/dia | CONCORDANTE (E) |  | A fonte arredonda para dezenas. |
| D-NRCG-02 | NRC-gato p. 7 | Gata com sobrepeso de 5 a 20 lb (130 × PC^0,40) | 180, 240, 280 e 310 kcal/dia | 180,4, 238,0, 279,9 e 314,1 kcal/dia | CONCORDANTE (E) |  | A fonte arredonda para dezenas. |
| C-EN-03 | WSAVA, calorias de gatos | Magro 100 × PC^0,67 e obeso 130 × PC^0,4 | 4 kg: 225 a 250 kcal/dia | 226 e 253 kcal/dia | CONCORDANTE (E) |  |  |
| D-WSG-01 | WSAVA, calorias de gatos | Gato de 1 a 7 kg, faixa entre magro e obeso | 1,0 kg: 100–130; 6,5 kg: 275–350 kcal/dia | 100,0–130,0; 274,9–350,5 kcal/dia | CONCORDANTE (E) |  | Na precisão da fonte (até +2,65% em 2,5 kg). |
| D-WSD-01 | WSAVA, calorias de cães | Limite superior da faixa, de 2 a 49 kg | 10 kg: 590; 30 kg: 1346 kcal/dia | 590,5 e 1346,0 kcal/dia (K 105) | CONCORDANTE (E) |  | 31 kg fora da progressão (provável erro de digitação). |
| D-PUT-01 | Putarov (slides) | Fórmulas dos perfis, gestação, lactação e crescimento | Mesmas fórmulas | Iguais | CONCORDANTE (R) |  |  |
| A-MAN-18 | NRC p. 366 | Gato exótico | 55 a 260 × PC^0,75 | Perfil com p 0,75 e K informado | CONCORDANTE\* (R) |  |  |
| B-MAN-01 | G. e Tudury p. 30 e 37 | Cão de 28 kg, 132 × PC^0,75 | 1600 kcal/dia | 1606,7 kcal/dia (K 132) | CONCORDANTE\* (E) |  |  |
| B-MAN-02 | G. e Tudury p. 30 e 37 | Gato de 6 kg, 60 × PC | 360 kcal/dia | 360,0 kcal/dia (K 60, p 1) | CONCORDANTE\* (E) |  |  |
| B-MAN-03 | AAHA p. 160 | Gato castrado de 4,5 kg | 259 kcal/dia | 259,5 kcal/dia (K 84) | CONCORDANTE\* (E) |  |  |
| C-EN-04 | Silva p. 3–4 e 15 | Boxer de 30 kg, K 180 | 2307,35 kcal/dia | 2307,35 kcal/dia | CONCORDANTE\* (E) |  |  |
| C-EN-01 | WSAVA, internados | RER = 70 × PC^0,75, de 1 a 60 kg | 70, 394, 662, 897 e 1509 kcal/dia | Iguais com K 70 | CONCORDANTE\* (E) |  |  |
| C-EN-08 | Silva p. 4–5 | K de 180 a 200 | Ligado ao porte | Ligado às raças, como no NRC | DIVERGENTE (mantida) (R) |  |  |
| D-MSD-01 | Merck (Sanderson) | Cão castrado de 10 kg, 1,6 × RER | 629,8 kcal/dia | 534,2 a 731,0 kcal/dia (K 95 a 130) | DIVERGENTE (mantida) (A) |  | RER × fator contra K × PC^0,75. |
| C-EN-05 | Silva p. 4 | Cão de 8 kg, 140 × PM com PM arredondado | 700 kcal/dia | 666,0 kcal/dia | DIVERGENTE (erro da fonte) (E) |  | A fonte arredonda o peso metabólico. |
| D-NRCG-04 | NRC-gato p. 5 | Gata de 9 lb | 250 kcal/dia | 256,6 kcal/dia | DIVERGENTE (erro da fonte) (E) |  | Número redondo de referência, não cálculo. |
| C-EN-02 | WSAVA, calorias de cães | Nota de rodapé: 95 e 130 × PC^0,75 | Faixas de 1,2 a 1,5 × RER (10 kg: 470 a 590) | 534 e 731 kcal/dia (10 kg) | DIVERGENTE (erro da fonte) (E) |  | A tabela não segue a própria nota. |
| D-WSD-02 | WSAVA, calorias de cães | Nota de rodapé da tabela | Ativo 130 e inativo 95 × PC^0,75 | Os valores impressos equivalem a 84 e 105 | DIVERGENTE (erro da fonte) (R) |  | Inconsistência interna da fonte. |
| A-MAN-19 | NRC p. 366; ABINPET p. 23 | Aviso de que a necessidade individual pode variar mais de 50% |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| A-MAN-20 | FEDIAF p. 53 e 55 | Ajuste pela temperatura ambiente (+2 a 5 kcal por °C) |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| C-EN-09 | Chun p. 367 | Beagles com 830 kcal/dia |  | A fonte não informa o peso | NÃO TESTÁVEL (E) |  |  |
| **Crescimento** | | | | | | | |
| A-CRE-01 | Carciofi p. 10–11 | Gato de 0,8 kg, adulto de 5 kg | 179 kcal/dia | 179,0 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-CRE-02 | Carciofi p. 11 | Cão de 15 kg, adulto de 30 kg | 1735 kcal/dia | 1735,2 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-CRE-03 | NRC p. 356 | Cão de 17 kg, adulto de 35 kg | 1934 kcal/dia | 1934,2 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-CRE-04 | NRC p. 364 | Gato de 1 kg, adulto de 4 kg | 198 kcal/dia | 196,9 kcal/dia | CONCORDANTE (E) |  | A fonte calcula com 6,732; a equação usa 6,7. |
| C-EN-07 | Silva p. 4 | Gato de 2 kg, adulto de 4 kg | 267,6 kcal/dia | 266,3 kcal/dia | CONCORDANTE (A) |  | A fonte usa 6,732, como no exemplo do NRC. Concordante desde 26/11/2026 (diferença de 0,5%, como A-CRE-04); era divergente (erro da fonte). |
| C-EN-06 | Silva p. 4 | Cão de 10 kg, adulto de 30 kg | 1516,5 kcal/dia (forma do NRC) | 1516,5 kcal/dia | CONCORDANTE (A) |  | A transcrição da fonte, ao pé da letra, daria 1750,3. |
| A-CRE-05 | FEDIAF p. 56 | Diretriz FEDIAF: cão de 15 kg, adulto de 30 kg; e 17 kg, adulto de 35 kg | 1422,3 e 1578,4 kcal/dia | 1422,3 e 1578,4 kcal/dia | CONCORDANTE (A) | CasosLiteratura | Concordante desde 25/11/2026 (diretriz FEDIAF); era divergente. |
| A-CRE-09 | FEDIAF p. 57 | Diretriz FEDIAF: gato de 2 kg com 3 meses, fator 2,0, 2,5 e padrão | 318,2, 397,8 e 358,0 kcal/dia | 318,2, 397,8 e 358,0 kcal/dia | CONCORDANTE (A) | CalculoNecessidadeEnergetica | Fator padrão 2,25, pela idade. Concordante desde 25/11/2026 (diretriz FEDIAF, fator pela idade); era não testável. |
| D-FUK-01 | Fukuda p. 17–18 | Labrador com 8 semanas: 5,330 kg, adulto de 28,1 kg | 1091,29 kcal/dia | 1091,31 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| D-FUK-02 | Fukuda p. 17–18 | Labrador com 24 semanas: 19,022 kg, adulto de 28,1 kg | 1723,64 kcal/dia | 1723,72 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| D-KLE-01 | Klein | Filhote de 10 kg, adulto de 30 kg, equação do NRC em MJ | 1516,7 kcal/dia | 1516,5 kcal/dia | CONCORDANTE (E) |  |  |
| A-CRE-06 | ABINPET p. 23 | Cão de 15 kg, adulto de 30 kg, valores fixos por faixa | 1601 kcal/dia | 1735 (NRC) ou 1422 (FEDIAF) kcal/dia | DIVERGENTE (mantida) (A) |  | O sistema usa as equações do NRC e da FEDIAF. |
| D-NRCD-10 | NRC-cão p. 6 | Filhote de 10 lb que chegará a 33 lb | 990 kcal/dia | 864,0 kcal/dia | DIVERGENTE (erro da fonte) (E) |  | A equação do próprio NRC dá 864. |
| A-CRE-07 | NRC p. 356; FEDIAF p. 56 | Recém-nascidos: 25 kcal por 100 g |  | Só no texto de ajuda | NÃO TESTÁVEL (R) |  |  |
| A-CRE-08 | NRC p. 356 | Filhote inativo: 10% a 20% a menos |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| A-CRE-10 | FEDIAF p. 56 | Curvas de crescimento por porte |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| D-NRCG-05 | NRC-gato p. 7 | Filhote de gato de 5 lb com 200 kcal/dia |  | A fonte não informa o peso adulto | NÃO TESTÁVEL (E) |  |  |
| D-FUK-06 | Fukuda p. 14 | Crescimento pela FEDIAF de 2021 (por faixas) e por Klein |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| D-KLE-02 | Klein | Equação preditiva (1,063 − 0,565p) × PC^0,75 |  | Função ausente (daria 78% do NRC) | NÃO TESTÁVEL (R) |  |  |
| **Gestação** | | | | | | | |
| A-GES-01 | Carciofi p. 12 | Cadela de 30 kg na fase final, K 130 | 2446 kcal/dia | 2446,4 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-GES-02 | NRC p. 361 | Cadela de 22 kg na fase final, K 130 | 1892 kcal/dia | 1892,6 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-GES-03 | FEDIAF p. 56 | Diretriz FEDIAF: cadela de 30 kg nas 5 últimas semanas, K 132 | 2472 kcal/dia | 2472,1 kcal/dia | CONCORDANTE (A) | CasosLiteratura (FEDIAF) e CalculoNecessidadeEnergetica (NRC) | Concordante desde 25/11/2026 (diretriz FEDIAF, K 132); era divergente. |
| A-GES-04 | Ogoshi p. 6; FEDIAF p. 57 | Gata de 3,5 kg, 140 × PC^0,67 | 324 kcal/dia | 324,1 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| D-NRCD-05 | NRC-cão p. 6 | Cadelas de 10 a 90 lb na fase final, K 130 | 518 a 3170 kcal/dia | 522,0 a 3160,9 kcal/dia | CONCORDANTE (E) | CasosLiteratura | Diferenças de −0,29% a +0,77%. |
| A-GES-05 | NRC p. 42 | Ganho de peso de 40% a 50% da gata |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| A-GES-06 | NRC p. 36–37; FEDIAF p. 56 | Fase final marcada pela semana da gestação |  | Marcação manual | NÃO TESTÁVEL (R) |  |  |
| **Lactação** | | | | | | | |
| A-LAC-01 | Carciofi p. 12–13 | Gata de 5 kg, 5 filhotes, semana 3 | 714 kcal/dia | 714,0 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-LAC-02 | Carciofi p. 13 | Cadela de 27 kg, 7 filhotes, semana 1 | 4390 kcal/dia | 4390,5 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-LAC-03 | NRC p. 361 | Cadela de 22 kg, 6 filhotes, semana 3 | 4377 kcal/dia | 4376,9 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-LAC-04 | NRC p. 368 | Gata de 3,5 kg, 4 filhotes, semana 3 | 483 kcal/dia | 483,5 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| A-LAC-05 | FEDIAF p. 56 | Cadela com 5 a 8 filhotes | 96 + 12(n − 4) | 24n + 12m, equivalente | CONCORDANTE (R) |  |  |
| A-LAC-07 | NRC p. 37–38 | Cadela de 27 kg, 10 filhotes, semana 1 | Acima de 8 filhotes, a produção não aumenta | 4633,5 kcal/dia, igual ao de 8 | CONCORDANTE (R) | CasosLiteratura e AlertasDieta.test.jsx | Concordante desde 25/11/2026 (m limitado ao 8º filhote); era não testável. |
| D-NRCD-06 | NRC-cão p. 7 | Cadelas de 33 e 50 lb, 2 filhotes, semanas 1 a 4 | 1645 a 2818 kcal/dia | Até 0,2% de diferença | CONCORDANTE (E) |  |  |
| D-NRCD-07 | NRC-cão p. 7 | Cadelas de 33 e 50 lb, 4 filhotes, semanas 1 a 4 | 2185 a 4127 kcal/dia | Até 0,2% de diferença | CONCORDANTE (E) |  |  |
| D-NRCD-08 | NRC-cão p. 7 | Cadelas de 33 e 50 lb, 6 filhotes, semanas 1 a 4 | 2455 a 4782 kcal/dia | Até 0,2% de diferença | CONCORDANTE (E) | CasosLiteratura |  |
| D-NRCD-09 | NRC-cão p. 7 | Cadelas de 33 e 50 lb, 8 filhotes, semanas 1 a 4 | 2725 a 5437 kcal/dia | Até 0,2% de diferença | CONCORDANTE (E) |  |  |
| D-NRCG-03 | NRC-gato p. 7 | Gatas de 5 a 20 lb, 4 filhotes, pico | 336, 603, 851 e 1091 kcal/dia | 336,4, 602,0, 851,2 e 1091,4 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| D-BVN-02 | BVNA, Tab. 5 | Gestação e lactação da gata | Mesmas fórmulas | Iguais termo a termo | CONCORDANTE (R) |  |  |
| A-LAC-06 | ABINPET p. 23 | Cadela de 27 kg, 7 filhotes, semana 1, com "96 + 12n" | 5362 kcal/dia | 4390,5 kcal/dia | DIVERGENTE (erro da fonte) (A) |  | A FEDIAF escreve 96 + 12(n − 4). |
| D-BVN-01 | BVNA, Tab. 5 | Cadela de 20 kg, 6 filhotes, semana 3, com 96 + 12n | 5067,3 kcal/dia | 4011,3 kcal/dia | DIVERGENTE (erro da fonte) (A) |  | A FEDIAF escreve 96 + 12(n − 4). |
| **Emagrecimento** | | | | | | | |
| B-EMA-01 | G. e Tudury p. 37 | Cão de 35 kg, alvo de 28 kg, K 132, moderada, ração de 3065 kcal/kg | 960 kcal e 313 g/dia | 964,0 kcal e 314,5 g/dia | CONCORDANTE (E) | CasosLiteratura |  |
| B-EMA-02 | G. e Tudury p. 37; Gomes p. 28 | Gato de 8 kg, alvo de 6 kg, K 60, p 1, moderada, ração de 3170 kcal/kg | 216 kcal e 68 g/dia | 216,0 kcal e 68,1 g/dia | CONCORDANTE (E) | CasosLiteratura | Gomes reproduz o mesmo exemplo. |
| B-EMA-03 | G. e Tudury p. 37 | Níveis de 50%, 60% e 70% | Perda de 2%, 1,5% e 1% por semana | Mesma tabela | CONCORDANTE (R) |  |  |
| B-EMA-04 | G. e Tudury p. 36–37 | Cão de 35 kg, alvo de 28 kg, três níveis | Perda sobre o peso inicial | 0,70, 0,525 e 0,35 kg por semana | CONCORDANTE (R) | CasosLiteratura | Concordante desde 22/11/2026 (decisões do sistema); era divergente. |
| B-EMA-05 | G. e Tudury p. 36 | Nível brando | 1% por semana, mais de 12 semanas | 1% por semana, plano de 15 semanas | CONCORDANTE (R) |  |  |
| B-EMA-10 | Gomes p. 26 | Gato de 6 kg, nível brando, 4 semanas | 3% a 4% ao mês | 4% em 4 semanas (5,76 kg) | CONCORDANTE (R) |  |  |
| B-EMA-11 | Carciofi-Ob p. 12–13 | Cão de 30 kg, alvo de 25,5 kg, K 72, três níveis | 408,5, 490,2 e 571,9 kcal/dia | 408,5, 490,2 e 571,9 kcal/dia | CONCORDANTE (E) | CasosLiteratura |  |
| B-EMA-13 | Carciofi-Ob p. 12–13 | Gato em restrição moderada ou severa | Perda de até 1% por semana | Alerta acima de 1% por semana | CONCORDANTE (R) | AlertasDieta.test.jsx | Concordante desde 22/11/2026 (decisões do sistema); era divergente. |
| B-EMA-18 | AAHA p. 161 | Cão com alvo de 25 kg | 63 ± 10,2 kcal/kg^0,75: 590 a 818 kcal/dia | 743,5 kcal/dia (perfil sugerido, K 95, branda) | CONCORDANTE (R) | AlertasDieta.test.jsx | Concordante desde 22/11/2026 com o perfil sugerido K 95; era concordante* (K 90 digitado). |
| B-REA-02 | G. e Tudury p. 38; Carciofi-Ob p. 15 | Depois de alcançado o peso alvo | Aumentar a ração aos poucos | Aviso na tela da dieta | CONCORDANTE (R) |  | Concordante desde 22/11/2026 (decisões do sistema); era divergente. |
| B-EMA-08 | Gomes p. 33 | Mesmo exemplo de B-EMA-02 | 216 kcal e 68 g/dia | 216,0 kcal e 68,1 g/dia | CONCORDANTE (E) |  | Reproduz Guimarães e Tudury (B-EMA-02). |
| D-PRE-02 | PremieRpet | Perda semanal | 10 a 20 g por kg (1% a 2%) | Níveis de 1% a 2%, alerta acima de 2% | CONCORDANTE (R) |  |  |
| B-EMA-09 | Gomes p. 26–27; Purina p. 21 | Gato de 6 kg, alvo de 5 kg, 0,8 × 70 × PC^0,75 | 187,25 kcal/dia | 187,25 kcal/dia (K 80, branda) | CONCORDANTE\* (E) |  |  |
| B-EMA-15 | Purina p. 21–22 | Gato de 4 kg, alvo de 3 kg, 0,8 × RER | 128 kcal/dia | 127,65 kcal/dia (K 80, branda) | CONCORDANTE\* (E) |  |  |
| B-EMA-17 | AAHA p. 160–161 | Cão de 30 kg, alvo de 25 kg (1,0 × RER); gato de 6 kg, alvo de 5 kg (0,8 × RER) | 782,62 e 187,25 kcal/dia | 782,62 e 187,25 kcal/dia (K 100 e 80, branda) | CONCORDANTE\* (E) |  |  |
| B-EMA-19 | AAHA p. 161 | Gato com alvo de 5 kg | 52 ± 4,9 kcal/kg^0,711: 148 a 179 kcal/dia | 163,3 kcal/dia (K 104, p 0,711, severa) | CONCORDANTE\* (R) |  |  |
| B-EMA-24 | Andrade p. 117 | Cão de 20 kg, alvo de 17 kg, 70 × PM^0,75 | 586,05 kcal/dia | 586,05 kcal/dia (K 100, branda) | CONCORDANTE\* (E) |  |  |
| B-EMA-20 | Vargas p. 1 | Cocker de 30,2 kg, primeira meta de 25,67 kg, 70 × PM^0,75, ração de 287 kcal/100 g | 798,30 kcal e 278 g/dia | 798,30 kcal e 278,2 g/dia (K 100, branda) | CONCORDANTE\* (E) |  |  |
| B-EMA-21 | Vargas p. 1 | Segunda meta: 25,67 → 21,82 kg | "70,6,70" kcal (erro de impressão) | 706,71 kcal/dia (K 100, branda) | CONCORDANTE\* (E) |  | A fonte tem erro tipográfico. |
| B-EMA-12 | Carciofi-Ob p. 13 | Gato de 6 kg, alvo de 5 kg, três níveis | 85 × PC atual^0,4: 87,0 a 121,8 kcal/dia | 100 × alvo^0,67: 147,0 a 205,8 kcal/dia | DIVERGENTE (mantida) (E) |  | Continua divergente; desde 22/11/2026 o sistema sugere o gato magro ou ideal (100 × alvo^0,67). |
| B-EMA-14 | Purina p. 11 | Cão de 40 kg, alvo de 35 kg, 1,0 × RER | 1120 kcal e 373 g/dia | 1007,3 kcal e 335,8 g/dia (K 100, branda) | DIVERGENTE (mantida) (E) |  | A fonte usa RER × fator. |
| B-EMA-16 | Purina p. 10 | Perda semanal do cão | Aceita até 3% | Alerta acima de 2% | DIVERGENTE (mantida) (R) |  |  |
| D-FLC-02 | Flanagan-cão, Métodos | Energia inicial do cão | 80, 70 ou 60 × alvo^0,75, pelo sexo | Três níveis, iguais para os dois sexos | DIVERGENTE (mantida) (R) |  |  |
| D-FLC-03 | Flanagan-cão, Métodos | Perda semanal do cão | Aceita 1% a 3% | Alerta acima de 2% | DIVERGENTE (mantida) (R) |  |  |
| D-FLG-03 | Flanagan-gato, Métodos | Perda semanal do gato | Aceita 0,5% a 2% | Alerta acima de 1% | DIVERGENTE (mantida) (R) |  | Divergente (mantida) desde 22/11/2026, com o alerta do gato acima de 1%; era concordante. |
| D-PRE-01 | PremieRpet | Cão de 20 kg, 70 × PM^0,75 com PM = 80% do atual | 560 kcal/dia | 728, 624 e 520 kcal/dia (K 130, alvo de 16 kg) | DIVERGENTE (mantida) (E) |  | Restrição diferente; reproduzível com K digitado. |
| D-LUS-02 | Lustoza | Perda planejada e realizada (5,1% por semana) | Conduta da fonte | Alerta acima de 2% por semana | DIVERGENTE (erro da fonte) (R) |  | Conduta mais agressiva; caso negativo do alerta (D-LUS-01 no roteiro). |
| B-EMA-06 | G. e Tudury p. 36–37 | Fração da manutenção | Qualquer valor de 50% a 75% | Só 50%, 60% e 70% | DIVERGENTE (trabalho futuro) (R) |  | Frações de restrição livres. |
| B-EMA-22 | Vargas p. 1 | 30,2 → 15 kg, perda de 0,5% a 2% por semana | 25 a 100 semanas | Plano fixo de 15 semanas | DIVERGENTE (trabalho futuro) (R) |  | F2. |
| A-EMA-01 | FEDIAF p. 55 | Cão com tendência à obesidade, até 90 × PC^0,75 |  | A fonte não traz protocolo de emagrecimento | NÃO TESTÁVEL (R) |  |  |
| A-EMA-02 | NRC p. 366 | Perfil do gato obeso aplicado ao peso alvo |  | Combinação que a fonte não prevê | NÃO TESTÁVEL (R) |  |  |
| B-EMA-07 | G. e Tudury p. 36 | Emagrecimento em fases de 20% |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| B-EMA-23 | Oliveira p. 45; Carciofi-Ob p. 12; Andrade p. 116 | Primeira meta: peso atual menos 15% a 20% |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| B-REA-01 | Carciofi-Ob p. 14; Gomes p. 26 | Reajuste de 5% a 10% da ração nos retornos |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| B-OUT-01 | G. e Tudury p. 38 | 7700 kcal por kg de gordura perdida |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| D-FLC-01 | Flanagan-cão, Métodos | Peso alvo a partir do ECC (cão) |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| D-FLG-01 | Flanagan-gato, Métodos | Peso alvo a partir do ECC (gato) |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| D-FLG-02 | Flanagan-gato, Métodos | Energia do gato: 53 × alvo^0,711 |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| D-PRE-03 | PremieRpet | Fator ajustado por dia: −0,08 × dias + 70 |  | Função ausente (energia fixa até o alvo) | NÃO TESTÁVEL (R) |  |  |
| **ECC, avaliação e fase da vida** | | | | | | | |
| C-ECC-01 | Freeman p. 3 | Escala do ECC | 1 a 9 | Aceita de 1 a 9 | CONCORDANTE (R) |  |  |
| C-ECC-02 | WSAVA-cão; Freeman p. 3 | Cão com ECC 4 | Ideal | "4 - Ideal" | CONCORDANTE (R) | CalculoNecessidadeEnergetica | Concordante desde 22/11/2026 (decisões do sistema); era divergente. |
| C-ECC-03 | WSAVA-gato | Gato com ECC 4 e 5 | Abaixo do ideal e ideal | "4 - Magro" e "5 - Ideal" | CONCORDANTE (R) |  |  |
| C-ECC-05 | WSAVA-cão; Muller p. 1040 | Descrição dos pontos 1 a 9 do cão | Marcadores da ficha | Mesmos marcadores | CONCORDANTE (R) |  |  |
| C-ECC-06 | WSAVA-gato | Descrição dos pontos 4 e 6 do gato | Texto da ficha | Mesmo texto | CONCORDANTE (R) |  | Concordante desde 22/11/2026 (decisões do sistema); era divergente. |
| C-ECC-07 | Porsani p. 1 e 3; Muller p. 1041; Chun p. 367–368 | Faixas do ECC | ≤ 3, 4–5, 6–7 e 8–9 | Mesmos rótulos | CONCORDANTE (R) |  |  |
| C-ECC-08 | Silva p. 22–23 | ECC 6 | "Ideal" na fonte | Sobrepeso | CONCORDANTE (R) |  | A fonte erra; o sistema segue a WSAVA. |
| C-ECC-09 | Chun p. 366 | Início da obesidade | Mais de 30% acima do ideal | ECC 8, cerca de 30% acima | CONCORDANTE (R) |  |  |
| C-FV-01 | Muller p. 1042 | Porte do cão pelo peso | Grande acima de 25 kg | Grande a partir de 25 kg | CONCORDANTE (R) |  | Difere só no valor exato de 25,0 kg. |
| C-AV-05 | Freeman p. 7 | Cão de 10 kg, K 130 | Ponto de partida, variação de ±30% | 731,0 kcal/dia, K editável | CONCORDANTE (R) |  |  |
| A-FV-02 | FEDIAF p. 56–57; Ogoshi p. 5 | Fase de filhote | Até 12 meses | Filhote com menos de 1 ano | CONCORDANTE (R) |  |  |
| C-AV-03 | WSAVA, histórico alimentar | Campos do formulário curto | Atividade, peso, peso ideal, ECC e alimentos | Campos clínicos presentes; faltam alimentos, petiscos e MCS | CONCORDANTE (R) |  | Concordante em parte. |
| C-ECC-04 | WSAVA-gato | Gato idoso com ECC 6 | Pode ser aceitável | Perfil de obeso a partir do ECC 6 | DIVERGENTE (mantida) (R) |  |  |
| A-FV-01 | FEDIAF p. 54; ABINPET p. 22 | Cão sênior | Acima de 7 anos | 7 anos (pequeno) ou 6 (grande) | DIVERGENTE (mantida) (R) |  | O sistema segue a AAHA. |
| C-FV-02 | Porsani p. 2 | Fases por porte, com cães gigantes | Quatro portes | Dois portes (AAHA) | DIVERGENTE (mantida) (R) |  |  |
| C-FV-05 | Silva p. 15 | Boxer de 30 kg com quase 11 anos | Adulto | Geriátrico (AAHA) | DIVERGENTE (mantida) (R) |  |  |
| C-FV-04 | Michel p. S58 | Gato de 6 anos | Meia-idade (6 a 10 anos) | Jovem (AAHA/AAFP 2021) | DIVERGENTE (mantida) (R) |  |  |
| C-AV-01 | Freeman p. 2–3 | Triagem nutricional | Peso, ECC, massa muscular e histórico | Sem massa muscular e histórico alimentar | DIVERGENTE (trabalho futuro) (R) |  | Triagem nutricional completa. |
| B-ECC-01 | G. e Tudury p. 33 | Peso ideal a partir do excesso de 10% a 20% |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| B-ECC-02 | Purina p. 4 e 14–15 | Peso ideal a partir do ECC 7 |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| B-ECC-03 | AAHA p. 155 e 157 | Peso ideal pelo ECC ou pela gordura corporal |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| B-ECC-04 | G. e Tudury; AAHA; Purina | Sobrepeso a partir de cerca de 15% de excesso |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| C-ECC-10 | Muller p. 1042 | Fora do peso com ±20% do peso ideal |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| C-ECC-11 | Muller p. 1040–1042 | Índice de massa corporal canino |  | Função ausente | NÃO TESTÁVEL (E) |  |  |
| C-ECC-12 | Chun p. 367–369 | ECC pelas circunferências do tórax e do abdome |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| C-ECC-13 | Freeman p. 3–4 | Escore de massa muscular |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| C-ECC-14 | Chun p. 366; Muller p. 1042 | Peso ideal a partir da porcentagem de excesso |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| C-FV-03 | Freeman p. 3 | Alerta para idade abaixo de 1 ou acima de 7 anos |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| C-AV-02 | Freeman p. 3 | Fatores de risco nutricional |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| C-OU-01 | Porsani p. 1 e 4 | Prevalência de sobrepeso e obesidade |  | Dado de contexto, sem cálculo | NÃO TESTÁVEL (E) |  |  |
| A-FV-03 | FEDIAF p. 13–15 | Crescimento inicial e final (14 semanas) |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| B-ECC-05 | Vargas p. 1 | Cocker de 30,2 kg, ICC 9/9, padrão da raça de 15 kg |  | Função ausente (excesso real de 101%) | NÃO TESTÁVEL (R) |  |  |
| C-AV-04 | Oliveira, Anexo I p. 34–35 | Anamnese dietética |  | Função ausente | NÃO TESTÁVEL (R) |  |  |
| D-LUS-01 | Lustoza | Pinscher de 2,1 kg com ideal de 1,4 kg |  | Função ausente (a fonte diz 42,8%; a conta dá 50%) | NÃO TESTÁVEL (E) |  |  |

## Roteiro na tela

### Preparação

Cadastre duas rações da clínica (Rações → Cadastrar, valores em %):

| Ração | Espécie | U | PB | EE | MM | FB | EM esperada | Caso |
|---|---|---|---|---|---|---|---|---|
| Cão NRC (teste) | Cão | 10 | 26 | 16 | 7 | 3 | 3,763 kcal/g (fonte 3,77) | A-EM-03 |
| Gato NRC (teste) | Gato | 10 | 35 | 20 | 6,5 | 2,5 | 4,041 kcal/g (fonte 4,04) | A-EM-04 |

Para cada caso de dieta: cadastre o animal com espécie e sexo do caso, marque uma consulta, preencha a avaliação com o peso do caso e calcule a dieta com o tipo, o perfil e os campos indicados.

### O que conferir

Rode os casos concordantes do tipo de dieta que mudou (tabela acima, com a entrada e o esperado) e confira também:

- **Gestação:** a semana não passa de 9, e a gata não mostra "Projeções Energéticas".
- **Emagrecimento:** a mesma energia em todas as semanas até o alvo; perda linear sobre o peso inicial (B-EMA-04: semana 2 em 33,60 / 33,95 / 34,30 kg; "Alvo atingido" na semana 11 / 15 / nunca); aviso "Ao atingir o peso alvo" (B-REA-02); alerta do gato acima de 1% (B-EMA-13); perfil sugerido Cão Inativo / gato magro ou ideal (B-EMA-18). D-LUS-01: cão de 2,1 → 1,4 kg em 8 semanas, cerca de 5% por semana; registrar os pesos e conferir o alerta acima de 2%.
- **Ração de referência (Preparação):** com 3,763 e 4,041 kcal/g, as quantidades de A-MAN-01 a 12 são 206, 496, 185, 375, 495 e 55 g/dia (cães) e 73,7, 69,3, 58,7, 57,1, 54,0 e 52,8 g/dia (gatos).
- **Avaliação e ECC:** escala de 1 a 9 (C-ECC-01); ficha geral do cão com ECC 4 mostra "4 - Ideal" e do gato "4 - Magro" (C-ECC-02/03); ajuda do ECC com a descrição da ficha WSAVA e 6–7 sobrepeso, 8–9 obesidade (C-ECC-05/07); pontos 4 e 6 do gato (C-ECC-06); pontos 7 a 9 com cerca de 20%, 30% e 40% ou mais acima do ideal; fase da vida do cão com corte de porte em 25 kg (C-FV-01).
- **Manutenção com K digitado:** K 70 (RER, C-EN-01), perfis felinos da WSAVA (C-EN-03) e boxer de 30 kg com K 180 = 2307,35 kcal (C-EN-04).

## Divergências: decisões de 22/11/2026

As 13 divergências foram decididas com o iury em 22/11/2026. As decisões de código foram implementadas em 22/11/2026 (working tree, sem commit). Os casos resolvidos foram para o roteiro acima, com o teste automático de cada um.

| # | Divergência | Decisão | Tipo |
|---|---|---|---|
| 1 | Rótulo "4 - Magro" para cão (C-ECC-02) | Rótulo por espécie: no cão, "4 - Ideal"; no gato, continua "4 - Magro". O valor salvo (1 a 9) não muda, sem migration. | Código |
| 2 | Gato com ECC 6 vai para o perfil obeso (C-ECC-04/06) | Mantém o corte em 6 (conservador, já na monografia). Corrige a descrição do ponto 6 do popover felino, e de passagem a do ponto 4, conforme a ficha da WSAVA. | Código (texto) |
| 3 | Projeção do peso no emagrecimento (B-EMA-04, B-EMA-22) | Projeção linear: perda semanal = % do nível × peso **inicial** (Guimarães e Tudury). | Código |
| 4 | Taxas iguais para cão e gato (B-EMA-13, D-FLC/D-FLG) | Os três níveis continuam para gato. Acima de 1 %/semana, alerta: "pode ser prejudicial ao animal; o recomendado para gatos é 1 %". | Código |
| 5 | Energia padrão alta no emagrecimento do cão (B-EMA-18) | No emagrecimento do cão, o perfil base sugerido passa a ser Cão Inativo (K 95). O veterinário pode trocar. | Código |
| 6 | Volta à manutenção (B-REA-02) | Aviso no plano: ao atingir o alvo, aumentar a quantidade aos poucos e reavaliar. A transição automática fica como trabalho futuro. | Código (aviso) |
| 7 | K padrão da cadela gestante (A-GES-03) | O perfil passa a preencher K = 130 e p = 0,75 (NRC). Em 25/11/2026: com a diretriz FEDIAF, o perfil próprio preenche 132. | Código |
| 8 | Crescimento de cães (A-CRE-05/06) | Mantém a equação do NRC; a monografia diz que foi a adotada e cita a da FEDIAF/ABINPET como alternativa. Em 25/11/2026: a equação da FEDIAF entrou pela diretriz (A-CRE-05 concorda); A-CRE-06 (ABINPET) continua divergente. | Documentar |
| 9 | EM do Atwater na quantidade (A-EM-07) | Mantém a EM do NRC (4 passos) na quantidade; Atwater só na distribuição energética. | Documentar |
| 10 | Fase da vida (A-FV-01, C-FV-02/04/05) | Mantém a AAHA e documenta as outras classificações e a ausência do porte gigante. Em 30/11/2026: os gatos passam às quatro fases da AAHA/AAFP 2021 (Quimby et al.), sem geriátrico; os cães seguem a AAHA 2019 (Creevy et al.) aproximada por idades fixas. | Código |
| 11 | Lactação fora da faixa (A-LAC-07) | Calcula do mesmo jeito e mostra alerta de que os dados estão fora da faixa da fonte e o valor é estimativa. Em 25/11/2026: m passa a ser limitado a 4 (NRC, 2006, p. 37–38), e o aviso diz que o cálculo usa o valor de 8 filhotes. | Código |
| 12 | Gato obeso no emagrecimento (A-EMA-02, B-EMA-12) | No emagrecimento do gato, o perfil base sugerido passa a ser o do gato magro/ideal: 100 × (peso alvo)^0,67 × fração. | Código |
| 13 | Faixas de excesso de peso no enum (C-ECC) | Troca os comentários pelas faixas de Flanagan (2017, 2018): ECC 7 ≈ 20 %, 8 ≈ 30 %, 9 ≥ 40 % acima do ideal, com a citação. Nenhum comportamento muda. | Código (comentário) |

### Os 41 casos divergentes, um a um

**Resolvidos pela implementação (5):** passam a concordar ou ficam alinhados à fonte.
- B-EMA-04: decisão 3 (projeção linear).
- B-EMA-13: decisão 4 (alerta do gato acima de 1 %). A parte da duração (8–40 semanas) é trabalho futuro (F2).
- B-REA-02: decisão 6 (aviso; a transição automática é trabalho futuro, F5).
- C-ECC-02: decisão 1.
- C-ECC-06: decisão 2 (texto dos pontos 6 e 4).

**Divergência mantida por decisão, a documentar na monografia (17):**
- A-EM-07 (decisão 9); A-CRE-06 (decisão 8); A-CRE-05 e A-GES-03 concordam desde 25/11/2026 com a diretriz FEDIAF (pelo NRC continuam 1735 e 130); A-FV-01, C-FV-02, C-FV-04 e C-FV-05 (decisão 10); C-ECC-04 (decisão 2).
- B-EMA-12 (decisão 12): o sistema passa a usar 100 × alvo^0,67, ainda diferente dos 85 × atual^0,4 de Carciofi.
- B-EMA-14 e D-MSD-01: Purina e Merck usam RER × fator; o sistema segue K × PC^p (NRC/FEDIAF).
- B-EMA-16 e D-FLC-03: as fontes aceitam até 3 %/semana em cães; o sistema mantém o alerta acima de 2 % (Guimarães e Tudury, Carciofi).
- D-FLC-02 e D-PRE-01: restrições mais fortes ou por sexo; dá para reproduzir com K personalizado. A decisão 5 aproxima o padrão do sistema dessas fontes.
- C-EN-08: Silva liga K 180–200 ao porte; o sistema liga a raças, como o NRC.

**Erro ou inconsistência da fonte, sem ação (15):** A-LAC-06, D-BVN-01 (fórmula de 5–8 filhotes errada), C-EN-02 e D-WSD-02 (nota de rodapé da WSAVA), C-EN-05 e C-EN-07 (Silva arredonda; 6,732), D-NRCD-10 (filhote de 10 lb não se reproduz), D-NRCG-04 (250 kcal é número de referência), D-CAL-03, D-CAL-04 e D-CAL-06 (planilha de Calvez), D-ASA-02, D-ASA-03 e D-ASA-04 (só uma dieta de Asaro concorda), D-LUS-02 (conduta mais agressiva; serve como caso negativo do alerta).

**Fora do escopo do sistema, trabalho futuro (4):** B-EMA-06 (F1), B-EMA-22 (F2), B-OUT-02 (F3), C-AV-01 (F4).

### Trabalhos futuros (não são erros)

Estes casos não são erros do sistema. São diferenças de implementação: o IMPERIUM segue de propósito o método de Guimarães e Tudury (neves:2006) para o emagrecimento e o NRC para a energia, e não implementa outras metodologias nem regras de negócio que esses métodos não trazem. Por isso, cada item abaixo é trabalho futuro (Cap. 4 da monografia), e o caso correspondente **não entra como gabarito** nem conta como divergência a corrigir.

- **F1. Frações de restrição livres (B-EMA-06).** Guimarães e Tudury admitem de 50 % a 75 % da energia; o sistema oferece os três níveis para os quais os autores dão a perda esperada (50, 60 e 70 %).
- **F2. Plano com duração até o alvo (B-EMA-13, B-EMA-22).** O plano tem 15 semanas fixas (`NivelRestricaoDados.DuracaoPlanoEmagrecimentoSemanas`). Com a Branda, 35 → 28 kg precisa de 20 semanas, e 30,2 → 15 kg (Vargas) precisa de 50; as fontes falam em 8 a 40 semanas ou mais. O peso registrado continua sendo comparado com a meta depois da 15ª semana.
- **F3. Outros métodos de EM para dietas caseiras (B-OUT-02).** Andrade (2020) dá 1,45 kcal/g sem dizer o método; o sistema dá 1,357 pelo NRC (−6,4 %). O sistema calcula rações pela análise garantida e não trata dieta caseira.
- **F4. Triagem nutricional completa (C-AV-01).** Freeman (2011) e a WSAVA pedem escore de massa muscular (MCS) e histórico alimentar, que a avaliação não tem (ver também C-ECC-13 e C-AV-04).
- **F5. Transição gradual depois do alvo (B-REA-02).** O sistema avisa para aumentar a quantidade aos poucos (decisão 6); gerar as semanas intermediárias fica para depois.
- **F6. Peso-alvo sugerido pelo ECC (D-FLC-01, D-FLG-01).** Flanagan dá peso-alvo = atual ÷ 1,2 / 1,3 / 1,4 para ECC 7 / 8 / 9; no sistema, o veterinário informa o peso alvo.
- Em geral, **outros planos de emagrecimento** além do de Guimarães e Tudury (RER × fator da Purina e do Merck, as restrições por sexo de Flanagan, o fator por dia da PremieRpet, 85 × peso atual^0,4 de Carciofi) também são trabalho futuro. Os 17 casos "mantidos por decisão" acima que vêm dessas fontes seguem a mesma lógica.

## Não usar como gabarito (erros das fontes)

- ABINPET p.23 e BVNA (2022): lactação de 5–8 filhotes escrita como "96 + 12n" (o certo é 96 + 12(n − 4)).
- nrc:2007 p.5: 25 × 3,5 escrito como 87,7.
- Ogoshi p.10: 6,732 no lugar de 6,7 no gato em crescimento.
- Silva (2021): ECC 6 chamado de ideal; "− 0,1" fora do lugar no crescimento do cão; peso metabólico arredondado na Tabela 1.
- Folheto NRC do cão: filhote de 10 lb (990 kcal) não se reproduz pela equação (D-NRCD-10).
- neves:2006: tira 20 % do peso atual para achar o ideal (o certo seria dividir por 1,2). Os exemplos concordam assim mesmo, porque o alvo é dado.
- Vargas (2014): "70,6,70" no lugar de 706,7 kcal. Asaro (2017): só uma das três dietas da tabela concorda.
- Grupo A, sem efeito no sistema: distribuição energética do trecho antigo da apostila (25 × 3,5 escrito como 87,7 e "ENN × 2,5"); fator 6,732 no lugar de 6,7 em Ogoshi p. 10; faixa "35–45 kcal/kg" da FEDIAF p. 57, que pela própria equação vai de 32,9 a 47,5.
- Grupo B: arredondamentos e "20% do atual" × "20% sobre o ideal" em Guimarães e Tudury (B-EMA-01/02); a fórmula linear impressa errada e o "70 kcal/dia" em Gomes (B-EMA-09); a fase 1 contraditória em Gomes (B-EMA-08); a regra de três do arroz e o 80 kcal/kg × 60% em Andrade/Gonçalves (B-EMA-24); 3,11 no lugar de 3,09 e o "/100" que falta no rodapé da AAHA (B-MAN-03, B-ECC-03); a possível leitura dupla do protocolo de Carciofi (B-EMA-11/12).
- Grupo C: IMCC de 17,25 em Muller (a conta dá 17,19); "BCS 4 and 6" e 42,2% em Chun (o certo é 46,1% e 42,5%).
- Grupo D: tabela de 31 kg da WSAVA de cães fora da progressão (D-WSD-01); excesso de 42,8% em Lustoza (a conta dá 50%, D-LUS-01).

## Não testável hoje (candidatos a trabalho futuro)

Escore de massa muscular (WSAVA, Michel); alerta de fator de risco nutricional; anamnese dietética, com petiscos acima de 10 % das calorias; peso ideal a partir do ECC ou do % de gordura; IMC canino (Muller); emagrecimento em fases e com reajuste quinzenal de 5–10 %; regra do neonato (25 kcal/100 g); CDE por fibra dietética total; aviso para fibra bruta acima de 8 % na MS; EM medida in vivo; ajuste por temperatura ambiente. Detalhes e fontes em "Detalhes por caso" e "Fontes e convenções".

## Fontes e convenções

- **Locais, com bibkey no `tese.bib`:** nrc:2007, carciofi:apostila, ogoshi:2015, abinpet:2024, fediaf:2025, neves:2006, gomes:2016, oliveira:2016, carciofi:obesidade, andrade:2020, cline:2021 (AAHA), freeman:2011, muller:2008, chun:2019, porsani:2020, silva:2021, wsava:2020a/b.
- **Locais sem bibkey:** Jericó et al. (2015, Manual Purina), michel:2011 (só em comentário), anamnese de Oliveira (2016; o PDF não corresponde à entrada `oliveira:2016`). Antes de citar, confira em `PFC-2/.claude/fontes-cap1.md`.
- **Novas (web, fora do bib):** 16 fontes com URL e tipo de acesso em "Fontes e convenções", grupo D. As melhores: folhetos do NRC (2006) para cão e gato, tabelas de calorias da WSAVA (2020), Calvez et al. (2019, PLoS ONE), Fukuda (2024, UFU) e Flanagan et al. (2017, 2018, PLoS ONE). Entram na monografia só se o usuário decidir.

### Grupo A

Fontes lidas: `nrc:2007` (apostila Carciofi baseada no NRC 2006, 16 p., sem numeração impressa), `carciofi:apostila` (109 p.; página impressa = página do arquivo − 2), `ogoshi:2015` (12 p.; impressa = arquivo + 63, revista p. 64–75), `abinpet:2024` (642 p.; só as p. 11–23 e 39–43 tratam de energia; impressa = arquivo), `fediaf:2025` (98 p.; impressa = arquivo, "Page N of 98").

Convenção de página: "p. X" é a página do arquivo PDF; "(impr. Y)" é o número impresso, quando difere.

Contas refeitas em Python, aplicando as fórmulas do código (`RacaoService`, `CalculoNecessidadeEnergetica`). Critério: CONCORDANTE quando |diferença| ≤ 1 %.

### Grupo B

Fontes lidas (página = página do PDF; entre parênteses a página impressa quando existe):

| Fonte | Bibkey | Observação |
|---|---|---|
| Guimarães e Tudury 2006, Vet. Not. 12(1):29-41 | `neves:2006` | PDF p.N = revista p.N+28 |
| Gomes 2016, monografia (obesidade felina) | `gomes:2016` | PDF p.N = impressa p.N−5 |
| Oliveira 2016, REVET 3(1) | `oliveira:2016` | PDF p.N = revista p.N+35 |
| Carciofi 2013, apostila "Obesidade e suas consequências…" | `carciofi:obesidade` | sem paginação impressa; uso a do PDF |
| Jericó, Lorenzini e Kanayama 2015, Manual de Obesidade Canina e Felina (Purina/ABEV, impressão VetSmart) | sem bibkey | PDF p.N = "N/24" do rodapé |
| Vargas 2014, "Obesidade: doença da pré-história e dos tempos modernos" | sem bibkey | PDF de 1 página (pôster/encarte) |
| "Gonçalves 2019" = Andrade Junior et al., Science and Animal Health 7(2):105-125 | `andrade:2020` (título idêntico; o arquivo leva "Gonçalves" no nome) | PDF p.N = revista p.N+104 |
| AAHA 2021 Nutrition and Weight Management Guidelines | `cline:2021` | PDF p.N = JAAHA p.N+152 |

Convenções:
- Na tela Dieta → Emagrecimento, K (1–1000) e P (0,1–2) são sempre editáveis (perfis "Cão/Gato em Emagrecimento" customizados), mas a fração só pode ser 50, 60 ou 70 %.
- **CONCORDANTE\*** = concorda (≤ 1 %) usando um "contorno": embutir no K um fator que o sistema não oferece (ex.: fonte usa 1,0 × RER = 70 × PC^0,75 → digitar K = 100 e nível Branda, porque 100 × 0,7 = 70). A conta é algebricamente idêntica, mas o fluxo natural da tela não leva a esse valor.
- Todas as contas foram refeitas em python3; valores com 1–2 casas.

### Grupo C

Casos de teste extraídos da literatura do grupo C e comparados com o que o Imperium faz hoje (retrato em "O que o sistema calculava em 21/11/2026" + leitura do código: `Animal.FaseVida`, enum `CondicaoCorporal`, `PerfilMetabolicoResolver`, `FormularioAvaliacao.jsx`, `FichaGeralAnimal.jsx`).
Contas refeitas com `python3`.

Fontes lidas: freeman:2011, muller:2008, chun:2019, michel:2011 (sem entrada `@` no tese.bib — só aparece no comentário da linha 196), porsani:2020, silva:2021, anamnese dietética "Oliveira 2016" (ver nota), pasta `imagens/Wsava/` (9 PDFs: wsava:2020a = ECC cão, wsava:2020b = ECC gato; os outros 7 não têm bibkey no tese.bib).
Bezemer 2010 (`bezemer:2010`): é um artigo sobre manutenção de SaaS multi-tenant, sem conteúdo de nutrição. Não gerou caso.

Notas de página:
- freeman:2011: uso a numeração impressa no PDF (versão "Vol 00", p. 1–9); no periódico, o artigo ocupa as p. 385–396.
- Oliveira: o PDF tem 2 páginas (impressas 34–35, "Anexo I – Anamnese dietética"). A entrada `oliveira:2016` do tese.bib é outro texto (REVET, p. 36–49, sobre obesidade). A bibkey precisa ser confirmada.
- Os PDFs da WSAVA têm uma página cada; cito "p. única".

### Grupo D

Busca de 21/11/2026. Todas as fontes abaixo foram abertas e conferidas. Na época, nenhuma estava no `tese.bib` (desde 22–25/11/2026 entraram os folhetos do NRC, Fukuda e Flanagan 2017/2018) nem nas pastas `artigos`, `artigos/novos` e `outros artigos`. As contas foram refeitas em python3.

Critério: **CONCORDANTE** quando a diferença é ≤ 1%. "CONCORDANTE (na precisão da fonte)" quando a fonte arredonda para 5 ou 10 kcal e o valor do sistema cai no mesmo arredondamento. **DIVERGENTE** traz a explicação. **NÃO TESTÁVEL** quando o sistema não tem o cálculo.

Conversão usada: 1 lb = 0,45359237 kg; 1 kcal = 4,184 kJ.

| # | Referência | Acesso | Para que serve |
|---|---|---|---|
| F1 | NATIONAL RESEARCH COUNCIL (Hill, R. C.; Kallfelz, F. A.; Kienzle, E.; Morris, J. G.; Rogers, Q. R.; texto de D. Feuer). **Your Dog's Nutritional Needs: A Science-Based Guide for Pet Owners.** Washington, DC: National Academies Press, 2006. 16 p. https://nap.nationalacademies.org/resource/10668/dog_nutrition_final_fix.pdf | aberto (site oficial da NAP) | Tabela de kcal/dia por peso (10–90 lb) para cães inativos, ativos, adultos jovens ativos, idosos ativos e gestantes. Tabela de lactação (15 kg e 22,7 kg; 2/4/6/8 filhotes; semanas 1–4). Um filhote. É o melhor gabarito de manutenção, gestação e lactação de cadela. |
| F2 | NATIONAL RESEARCH COUNCIL (mesmo comitê). **Your Cat's Nutritional Needs: A Science-Based Guide for Pet Owners.** Washington, DC: National Academies Press, 2006. 16 p. https://nap.nationalacademies.org/resource/10668/cat_nutrition_final.pdf | aberto (NAP) | kcal/dia para gata magra, gata com sobrepeso e gata lactante com 4 filhotes no pico (5–20 lb). |
| F3 | WSAVA GLOBAL NUTRITION COMMITTEE. **Calorie Ranges for an Average Healthy Adult Dog in Ideal Body Condition** (atualizado em jul. 2020). https://wsava.org/wp-content/uploads/2020/07/Calorie-Needs-for-Healthy-Adult-Dogs-updated-July-2020.pdf | aberto | Faixas de kcal/dia de 2 a 49 kg. A nota diz que usou 130 e 95 × PC^0,75. |
| F4 | WSAVA GLOBAL NUTRITION COMMITTEE. **Calorie Needs for an Average Healthy Adult Cat in Ideal Body Condition** (atualizado em jul. 2020). https://wsava.org/wp-content/uploads/2020/07/Calorie-Needs-for-Healthy-Adult-Cats-updated-July-2020.pdf | aberto | Faixas de kcal/dia de 1 a 7 kg, calculadas com 100 × PC^0,67 e 130 × PC^0,4. |
| F5 | CALVEZ, J.; WEBER, M.; ECOCHARD, C.; KLEIM, L.; FLANAGAN, J.; BIOURGE, V.; GERMAN, A. J. **Metabolisable energy content in canine and feline foods is best predicted by the NRC2006 equation.** *PLoS ONE*, v. 14, n. 9, e0223099, 2019. DOI 10.1371/journal.pone.0223099. Planilhas suplementares S1 a S5 (xlsx). Há correção em *PLoS ONE* 20(3): e0319808, 2025, que muda só uma frase dos métodos. | aberto (CC-BY) | **335 rações com composição, EB predita, EM NRC 2006 (FB), Atwater modificado e EM medida.** É a melhor fonte para testar o RacaoService, alimento por alimento. |
| F6 | FUKUDA, N. R. N. **Estimativas de ingestão de nutrientes e energia de alimentos completos comerciais para cães da raça Labrador Retriever.** 2024. Monografia (Graduação em Zootecnia), Universidade Federal de Uberlândia, Uberlândia, 2024. Orientação: J. França. https://repositorio.ufu.br/bitstream/123456789/50454/1/EstimativasIngest%c3%a3oNutrientes.pdf | aberto | Crescimento NRC de um Labrador (semanas 8 e 24, com a curva de Hawthorne et al. 2004) e EM NRC de 3 rações. Fonte brasileira. |
| F7 | ASARO, N. J.; GUEVARA, M. A.; BERENDT, K.; ZIJLSTRA, R.; SHOVELLER, A. K. **Digestibility is similar between commercial diets that provide ingredients with different perceived glycemic responses and the inaccuracy of using the modified Atwater calculation to calculate metabolizable energy.** *Veterinary Sciences*, v. 4, n. 4, 54, 2017. DOI 10.3390/vetsci4040054 | aberto | 3 rações de gato com composição na MS, EM NRC e Atwater. |
| F8 | AAFCO. **Calorie Content** (página Resources > Startups). Association of American Feed Control Officials, 2025. https://www.aafco.org/resources/startups/calorie-content/ | aberto | Exemplo resolvido do Atwater modificado (média de 4 lotes). |
| F9 | FLANAGAN, J.; BISSOT, T.; HOURS, M.-A.; MORENO, B.; FEUGIER, A.; GERMAN, A. J. **Success of a weight loss plan for overweight dogs: the results of an international weight loss study.** *PLoS ONE*, v. 12, n. 9, e0184199, 2017. DOI 10.1371/journal.pone.0184199 | aberto | Regra ECC → peso-alvo (÷1,2, ÷1,3 e ÷1,4 para ECC 7, 8 e 9). Energia inicial de 60 a 80 kcal/kg^0,75 do peso-alvo. Janela de perda de 1–3%/semana. 926 cães. |
| F10 | FLANAGAN, J.; BISSOT, T.; HOURS, M.-A.; MORENO, B.; GERMAN, A. J. **An international multi-centre cohort study of weight loss in overweight cats: differences in outcome in different geographical locations.** *PLoS ONE*, v. 13, n. 7, e0200414, 2018. DOI 10.1371/journal.pone.0200414 | aberto | Mesma regra ECC → peso-alvo para gatos. 53 kcal × PCalvo^0,711. Janela de 0,5–2%/semana. |
| F11 | [Autoria não identificada no PDF.] **Avaliação da dinâmica dos programas de perda de peso em diferentes grupos de cães e ajuste da restrição energética com base no período do emagrecimento.** Trabalho do acervo do Prêmio PremieRpet de pesquisa, 15 p., [2023?]. https://premierpet.com.br/wp-content/uploads/2024/05/7-Avaliacao-da-dinamica-dos-programas-de-perda-de-peso-em-diferentes-grupos-de-caes-e-ajuste-da-restricao-energetica-com.pdf | aberto | 77 cães brasileiros. NEPP = 70 × PM^0,75 com PM = 80% do peso atual. Perda de 10 a 20 g/kg/semana. Fator ajustado por dia. *Autoria e ano precisam ser confirmados antes de citar.* |
| F12 | LUSTOZA, A. B.; SILVA, A. L. P.; CUNHA, M. B. **Protocolo de emagrecimento canino: relato de caso.** *Revista Eletrônica Biociências, Biotecnologia e Saúde*, Curitiba, n. 12, p. 7-10, maio/ago. 2015. https://interin.utp.br/index.php/GR1/article/download/1723/1466 | aberto | Caso real: Pinscher de 2,1 kg para 1,4 kg em 8 semanas. Bom caso negativo para o alerta de perda acima de 2%/semana. |
| F13 | SANDERSON, S. L. **Nutritional Requirements of Small Animals.** In: *Merck Veterinary Manual* (versão profissional). Rahway: Merck & Co., revisão nov. 2023, modificado set. 2024. https://www.merckvetmanual.com/management-and-nutrition/nutrition-small-animals/nutritional-requirements-of-small-animals | aberto | Esquema RER × fator (70 × PC^0,75 × 1,4–1,8). Usado como contraste com o modelo NRC do sistema. |
| F14 | [Autoria não exibida no trecho.] Artigo de nutrição por fase da vida de cães e gatos (parte 1). *Veterinary Nursing Journal* (BVNA), v. 38, jul. 2022, p. 32 (Tabela 5, reproduzindo FEDIAF 2021). https://vnj.bvna.org.uk/volume-38-july-2022/0150847001656508635/p32 | aberto | Fonte secundária com erro de transcrição na lactação de 5–8 filhotes. Serve como caso negativo. *Faltam autor e título.* |
| F15 | KLEIN, C.; THES, M.; BÖSWALD, L. F.; KIENZLE, E. **Metabolisable energy intake and growth of privately owned growing dogs in comparison with official recommendations on the growth curve and energy supply.** *Journal of Animal Physiology and Animal Nutrition*, v. 103, n. 6, p. 1952-1958, 2019. DOI 10.1111/jpn.13191 | aberto (CC-BY) | Equação do NRC para crescimento em MJ (0,544 MJ = 130 kcal). Ingestão real de 493 filhotes. A FEDIAF 2025 a cita, mas ela não está no bib. |
| F16 | PUTAROV, T. C. **Programa nutricional para cães e gatos.** Slides da disciplina Nutrição e Alimentação de Não Ruminantes (Prof. L. Hauschild), FCAV-Unesp, Jaboticabal, [s.d.]. https://www.fcav.unesp.br/Home/departamentos/zootecnia/lucianohauschild/nutricao-caes-e-gatos.pdf | aberto | Material de aula brasileiro com todas as fórmulas do sistema (perfis K, gestação, lactação com L, crescimento). Não tem exemplo numérico. Serve só para conferir as fórmulas. |

**Consultadas e sem caso aproveitável:** Pet Nutrition Alliance, *Calculating Calories Based on Pet Needs* (2017; só RER × fator, sem exemplo); Alexander, Colyer e Morris (2017), *J Nutr Sci* 6:e26, sobre Yorkshire terrier (a página não traz os pesos semanais); Sotta et al. (2016), *Rev. Eletr. Biociências* n. 15 (caso sem peso-alvo numérico); Machado e Geraldo (2011), *Nutrição Animal Fácil* (nada específico de cães e gatos).

**Tentadas sem acesso** (não entram como fonte): Norfolk terrier (*Animals* 2021, 11:1380, MDPI deu 403), Purina Institute PT (403), slides da USP no e-Disciplinas (pedem login), AAHA 2014 Weight Management (JAAHA deu 403).

### Sugestões para testes automáticos (grupo D)

1. **RacaoService:** as planilhas S1/S2/S3 de Calvez et al. (2019) cobrem 286 rações secas com EB, EM NRC e Atwater; 284 concordam. Um teste parametrizado com 5–10 linhas (DD1, DD2, DD4, CD1, CD2, CD3) já protege a fórmula inteira. As rações úmidas (D-CAL-03/04) servem de caso negativo documentado: o sistema está certo e a fonte, errada.
2. **Manutenção, gestação e lactação de cadela:** use o folheto do NRC (F1). São 20 valores de manutenção, 5 de gestação com K = 130 e 32 de lactação, todos com diferença ≤ 1%.
3. **Gata:** use F2 (lactação com 4 filhotes) e F4 (WSAVA magra/obesa).
4. **Crescimento de cão:** use Fukuda (F6), semanas 8 e 24. Evite o filhote do folheto F1.
5. **Emagrecimento:** não há fonte nova que use a escala do sistema (70/60/50% de 130). A faixa de 1–2%/semana e o alerta de >2% concordam com F11 e F10. A regra ECC → peso-alvo (÷1,2/1,3/1,4) de F9/F10 é a referência primária aberta para uma futura função de peso ideal.

## Registro do levantamento de 21/11/2026

As análises abaixo são de antes das decisões de 22/11 e 25/11/2026; o que mudou está na tabela única e em "Divergências: decisões".

### Divergências principais do grupo A

1. **A-CRE-05 / A-CRE-06 (crescimento de cães):** FEDIAF 2025 e ABINPET 2024 trazem outra equação de crescimento, (254,1 − 135·p) × PC^0,75, e a ABINPET também tem faixas fixas (210/175/140 kcal/kg^0,75). Com o Labrador de 15 kg e adulto de 30 kg, essas equações dão 1422 e 1601 kcal; o NRC (e o sistema) dá 1735, ou seja, +22 % e +8 %. O sistema segue o NRC, o que é coerente com a apostila, mas o texto da monografia precisa deixar claro qual referência foi adotada.
2. **A-GES-03 (gestação de cadela):** FEDIAF e ABINPET usam 132 × PC^0,75 (e não 130) e já aplicam essa base nas 4 primeiras semanas. Com K = 130 a diferença é −1,04 %. O sistema aceita K = 132, mas o "Ex: 130" do formulário induz ao valor do NRC.
3. **A-LAC-06 (lactação de cadela, ABINPET):** a tabela da ABINPET escreve "(96 + 12n)" onde a FEDIAF tem "96 + 12(n − 4)". Aplicada ao pé da letra, a fórmula superestima em 22 % (5362 contra 4390 kcal). O sistema está certo; é um erro de digitação da fonte, e o teste não deve se basear nela.
4. **A-EM-07 (quantidade de ração, Ogoshi):** a Ogoshi calcula a EM pelo Atwater modificado (3258 kcal/kg). O sistema usa as equações do NRC na ração (3323 kcal/kg para cão), o que dá 2 % a menos de ração (569 contra 580 g). A distribuição de Atwater do sistema concorda com a fonte, mas a quantidade é calculada com a EM do NRC.
5. **A-FV-01 (fase da vida):** a FEDIAF considera sênior o cão com mais de 7 anos, sem diferenciar porte. O sistema usa AAHA (pequeno: sênior a partir de 7; grande: a partir de 6). Isso só afeta o rótulo, não o cálculo.
6. Erros das fontes, sem efeito no sistema: distribuição energética do nrc p.5 (25 × 3,5 escrito como 87,7, e "ENN × 2,5"); fator 6,732 no lugar de 6,7 na Ogoshi p.10; faixa "35–45 kcal/kg" da FEDIAF p.57, que pela própria equação vai de 32,9 a 47,5.

### Divergências principais do grupo B

1. **Projeção composta × linear (B-EMA-04, B-EMA-22).** Todas as fontes que dão duração (Guimarães e Tudury, Carciofi, Vargas) calculam a perda como % do peso **inicial**. O sistema aplica a taxa sobre o peso da semana, o que alonga o programa (Branda não chega a −20 % em 15 semanas).
2. **Energia padrão alta para cães (B-EMA-18).** Com o perfil Cão Ativo (K 130), Moderada e Branda dão 78 e 91 kcal/kg^0,75, acima do 63 ± 10,2 que a AAHA observou em cães que perderam peso.
3. **Taxas e alerta iguais para cães e gatos (B-EMA-13, B-EMA-16).** A literatura dá 0,5–1 %/sem para gatos; o sistema oferece 1,5 e 2 % para gato sem aviso. Já o Manual Purina aceita até 3 %/sem, acima do alerta de 2 %.
4. **Base de peso e frações fora do menu (B-EMA-06, B-EMA-12, B-EMA-14).** Frações 75 %, 80 % e 100 % do RER (AAHA, Jericó/Purina, Vargas, Pöppl) só saem com contorno no K. O RER linear (30 × PC + 70) e a energia felina de Carciofi sobre o peso atual não são reproduzíveis (até −10 %).
5. **Transição pós-alvo (B-REA-02)** e **ausência de cálculo ECC → peso ideal (B-ECC-02/03)** são as lacunas funcionais mais citadas.

Erros encontrados nas fontes: arredondamentos e "20 % do atual" × "20 % sobre o ideal" em Guimarães e Tudury (B-EMA-01/02); a fórmula linear impressa errada e o "70 kcal/dia" em Gomes (B-EMA-09); a fase 1 contraditória em Gomes (B-EMA-08); "70,6,70" em Vargas (B-EMA-21); a regra de três do arroz e o 80 kcal/kg × 60 % em Andrade/Gonçalves (B-EMA-24); 3,11 no lugar de 3,09 e o "/100" que falta no rodapé da AAHA (B-MAN-03, B-ECC-03); a possível leitura dupla do protocolo de Carciofi (B-EMA-11/12).

### O que o sistema calculava em 21/11/2026

> Retrato de 21/11/2026, mantido como registro da classificação. Depois disso: lactação da cadela com m limitado a 4 (valor de 8 filhotes acima disso) e, em 25/11/2026, a diretriz FEDIAF (2025) como alternativa ao NRC, com perfis próprios, crescimento do cão (254,1 − 135 × r) × PC^0,75 e do gato (manutenção × fator da idade). O estado atual dos casos está em a tabela única acima.

Use isto para decidir se um caso da literatura é testável no sistema.

#### Ração (RacaoService) — EM a partir da análise garantida
Entradas: umidade, PB, EE (extrato etéreo), MM, FB (em % ou g/kg), espécie.
1. MS = 1 − umidade
2. ENN = 1 − (umidade + PB + EE + FB + MM)
3. EB (kcal/g) = 5,7·PB + 9,4·EE + 4,1·(ENN + FB)   (frações)
4. FB na MS (%) = FB/MS·100
   CDE cão = 91,2 − 1,43·FB_MS ; CDE gato = 87,9 − 0,88·FB_MS
5. ED = EB · CDE/100
6. EM cão = ED − 1,04·PB ; EM gato = ED − 0,77·PB   (PB em fração → kcal/g)
Também calcula distribuição energética com Atwater modificado (3,5 / 8,5 / 3,5 kcal/g).
Quantidade de alimento (g/dia) = necessidade (kcal/dia) ÷ EM (kcal/g).

#### Necessidade energética (CalculoNecessidadeEnergetica) — kcal/dia
- Manutenção: K × PC^p (perfis: cão 130/0,75 ativo, 140 jovem ativo, 200 dogue alemão, 180 terrier, 105 idoso/terra-nova, 95 inativo; gato doméstico magro/ideal 100 × PC^0,67, obeso 130 × PC^0,40, exótico K? × PC^0,75). K e p editáveis.
- Crescimento (p = PC atual / PC adulto esperado):
  cão: K × PC^p_exp × 3,2 × (e^(−0,87·p) − 0,1)   (K padrão 130, expoente 0,75)
  gato: K × PC^p_exp × 6,7 × (e^(−0,189·p) − 0,66)  (K padrão 100, expoente 0,67)
- Gestação cadela: K × PC^p (+ 26 × PC se marcar "fase final"). Semana 1 a 9.
- Gestação gata: 140 × PC^0,67 (perfil), sem fator de semana. Semana 1 a 9.
- Lactação gata: 100 × PC^0,67 + C × PC × L ; C = 18 (<3 filhotes), 60 (3–4), 70 (>4);
  L por semana 1..7 = 0,9; 0,9; 1,2; 1,2; 1,1; 1,0; 0,8
- Lactação cadela: 145 × PC^0,75 + PC × (24·n + 12·m) × L ; n = min(filhotes,4), m = filhotes−4;
  L por semana 1..4 = 0,75; 0,95; 1,1; 1,2
- Emagrecimento (Guimarães e Tudury 2006): K × (peso alvo)^p × fração; níveis branda 70% (perda 1%/sem),
  moderada 60% (1,5%/sem), severa 50% (2%/sem); energia fixa até o alvo; plano de 15 semanas;
  projeção do peso composta; perda > 2%/semana é sinalizada como prejudicial.
- Fase da vida por idade e porte, pelas diretrizes da AAHA (cão: filhote <1 ano; jovem 1–2; adulto/sênior/geriátrico depende do porte, aproximação do sistema para a AAHA 2019; gato: filhote <1, jovem 1–6, adulto 7–10 e sênior 11+, pela AAHA/AAFP 2021, sem geriátrico desde 30/11/2026).
- ECC (escala 1 a 9) é registrado na avaliação; não há cálculo automático de peso ideal a partir do ECC.

#### O que o sistema NÃO faz (casos assim são "não testável", mas registre se forem relevantes)
- Formulação por nutrientes (proteína, minerais), anamnese dietética, IMC canino, índice de massa muscular,
  cálculo de peso ideal a partir do ECC/% de gordura, ECC por imagem.

## Detalhes por caso

Análise original de cada caso (fonte, página, conta refeita e onde testar). Nos casos que mudaram depois de 21/11/2026, a linha "Situação hoje" logo abaixo do título traz a situação atual; o resto é o registro do levantamento.

### Grupo A: cálculo energético e EM da ração

#### Ração / EM

##### A-EM-01 — EM de ração para gatos (exemplo resolvido)
- **Fonte:** nrc:2007 p.3; repetido em carciofi:apostila p.7 (impr. 5) e abinpet:2024 p.22 (em kcal/kg).
- **Entrada:** gato; umidade 10 %, PB 32 %, EE 15 %, MM 8 %, FB 3 %.
- **Fonte diz:** ENN 32 %; EB 4,67; CDE 85; ED 3,97; EM 3,72 kcal/g (abinpet: 3.724 kcal/kg).
- **Recalculado:** ENN 32,000 %; EB 4,669; FB na MS 3,333 %; CDE 84,967; ED 3,967; **EM 3,7207 kcal/g**. A fonte arredonda o CDE para 85 e a EB para 4,67, sem erro relevante.
- **Sistema:** mesmas fórmulas, com EM = 3,721 kcal/g (+0,02 %). **CONCORDANTE.**
- **Onde testar:** Rações → nova ração, espécie Gato, em %: umidade 10, PB 32, EE 15, MM 8, FB 3. Conferir ENN 32,000, EB 4,669, CDE 84,967, ED 3,967 e EM 3,721.

##### A-EM-02 — EM de ração para cães (exemplo resolvido)
- **Fonte:** nrc:2007 p.4; carciofi:apostila p.8 (impr. 6); abinpet:2024 p.21; constantes iguais em fediaf:2025 p.50.
- **Entrada:** cão; U 10, PB 24, EE 12, MM 8, FB 3 (%).
- **Fonte diz:** ENN 43; EB 4,38; CDE 86,43; ED 3,78; EM 3,53 kcal/g (abinpet: EB 4.382; ED 3.787; EM 3.537 kcal/kg).
- **Recalculado:** EB 4,382; CDE 86,433; ED 3,7875; **EM 3,5379**. A nrc encadeia valores arredondados e chega a 3,53 (−0,2 %); a abinpet chega a 3,537.
- **Sistema:** 3,538. **CONCORDANTE.**
- **Onde testar:** Rações → espécie Cão, U 10, PB 24, EE 12, MM 8, FB 3. Esperar ENN 43,000 e EM 3,538.

##### A-EM-03 — Exercício: ração para cães
- **Fonte:** enunciado em nrc:2007 p.12, resposta em p.15; carciofi:apostila p.15 (impr. 13), resposta p.102 (impr. 100).
- **Entrada:** cão; U 10, PB 26, EE 16, FB 3, MM 7 (%). Os valores são de rótulo (máx./mín.).
- **Fonte diz:** ENN 38; EB 4,67; FB na MS 3,33; CDE 86,44; ED 4,04; EM 3,77 kcal/g.
- **Recalculado:** EB 4,667; CDE 86,433; ED 4,0338; **EM 3,7634**. A fonte arredonda a ED para 4,04 antes de subtrair 0,27, o que dá +0,2 %.
- **Sistema:** 3,763 (−0,17 %). **CONCORDANTE.**
- **Onde testar:** Rações → Cão, U 10, PB 26, EE 16, MM 7, FB 3. Essa ração serve de base para os casos A-MAN-01..06.

##### A-EM-04 — Exercício: ração para gatos
- **Fonte:** nrc:2007 p.13–14, resposta p.16; carciofi:apostila p.16–17, resposta p.103 (impr. 101).
- **Entrada:** gato; U 10, PB 35, EE 20, FB 2,5, MM 6,5 (%).
- **Fonte diz:** ENN 26; EB 5,04; FB na MS 2,78; CDE 85,45; ED 4,31; EM 4,04 kcal/g.
- **Recalculado:** EB 5,0435; CDE 85,456; ED 4,3100; **EM 4,0405**.
- **Sistema:** 4,041. **CONCORDANTE.**
- **Onde testar:** Rações → Gato, U 10, PB 35, EE 20, MM 6,5, FB 2,5. Base dos casos A-MAN-07..12.

##### A-EM-05 — Distribuição energética (Atwater modificado)
> **Situação hoje:** CONCORDANTE. O exemplo só existe numa versão anterior e sem data da apostila de Carciofi (PDF `2006_NRC_ESTIMATIVA...`); a monografia não o usa.

- **Fonte:** nrc:2007 p.5. Não aparece na carciofi:apostila.
- **Entrada:** PB 25 %, EE 14 %, ENN 40 %. No sistema, use U 10, PB 25, EE 14, MM 8, FB 3, que dá ENN 40.
- **Fonte diz:** PB 87,7 + ENN 140 + EE 119 = 346,7 kcal/100 g; PB = 25,3 % da energia.
- **Recalculado:** 25 × 3,5 = **87,5** (a fonte escreve 87,7, erro de conta) e a linha do ENN traz "× 2,5" por erro de digitação, embora use 3,5. O total correto é **346,5 kcal/100 g**, com PB = **25,25 %**.
- **Sistema:** EnergiaProteina 87,5; EnergiaENN 140; EnergiaEE 119; total 346,5 (−0,06 % em relação à fonte). **CONCORDANTE** (o sistema está certo; a fonte tem um erro pequeno).
- **Onde testar:** Rações → Cão, U 10, PB 25, EE 14, MM 8, FB 3, e conferir os campos de distribuição energética.

##### A-EM-06 — Atwater modificado sobre rótulo (Ogoshi)
- **Fonte:** ogoshi:2015 p.7 (impr. 70).
- **Entrada:** U 12, PB 28, EE 13, MF (FB) 6, MM 7,5 (%).
- **Fonte diz:** ENN 335 g/kg; EM = 280 × 3,5 + 130 × 8,5 + 335 × 3,5 = 3257,5 ≈ 3258 kcal/kg.
- **Recalculado:** 3257,5 kcal/kg, conta correta.
- **Sistema:** distribuição de Atwater = 325,75 kcal/100 g. **CONCORDANTE.** Atenção: a EM que o sistema usa no cálculo da quantidade vem do NRC, que dá 3,323 kcal/g para cão (+2,0 %) e 3,419 kcal/g para gato (+4,9 %).
- **Onde testar:** Rações → Cão, U 12, PB 28, EE 13, MM 7,5, FB 6. Conferir o total de Atwater 325,75 e a EM de 3,323.

##### A-EM-07 — Quantidade de alimento (Ogoshi)
- **Fonte:** ogoshi:2015 p.7 (impr. 70).
- **Entrada:** necessidade de 1892 kcal/dia (a da cadela gestante de 22 kg, A-GES-02) e ração do A-EM-06 com 3258 kcal/kg.
- **Fonte diz:** 1892/3258 = 0,580 kg, ou 580 g/dia.
- **Recalculado:** 580,7 g/dia.
- **Sistema:** 1892 ÷ 3,3231 = 569,3 g/dia (−2,0 %). **DIVERGENTE (método):** a fonte usa a EM de Atwater modificado e o sistema usa a EM pelas equações do NRC. A fórmula da quantidade é a mesma (A-OUT-01).
- **Onde testar:** cadela de 22 kg → Dieta → Gestação, K 130, P 0,75, "fase final" marcada, ração do A-EM-06. Esperar 1892,567 kcal e cerca de 569 g/dia.

##### A-EM-08 — Equações de EM da FEDIAF (regra)
- **Fonte:** fediaf:2025 p.50 (e p.49 para os valores de EB 5,7/9,4/4,1).
- **Regra:** os 4 passos do NRC, com as constantes 91,2/1,43 e 87,9/0,88 no CDE e 1,04 e 0,77 na EM. A FEDIAF dá ainda o equivalente em kJ (4,35 e 3,22).
- **Sistema:** constantes idênticas. **CONCORDANTE** (reusar as entradas de A-EM-02).

##### A-EM-09 — Atwater "cheio" para alimentos naturais ou de alta digestibilidade
- **Fonte:** fediaf:2025 p.51 (cão 4/9/4; gato 4/8,5/4); ogoshi:2015 p.6–7 (4/9/4 para alta qualidade e dietas naturais).
- **Ilustração (minha conta, com a ração do A-EM-06):** cão 4/9/4 = 363,0 kcal/100 g; gato 4/8,5/4 = 356,5 kcal/100 g.
- **Sistema:** usa sempre as equações do NRC e o Atwater 3,5/8,5/3,5 só na distribuição. **NÃO TESTÁVEL.** É relevante se o sistema passar a cadastrar alimento natural.

##### A-EM-10 — CDE por fibra dietética total
- **Fonte:** nrc:2007 p.3 (gato: 95,6 − 0,89 × FDT na MS) e p.4 (cão: 96,6 − 0,95 × FDT); carciofi:apostila p.6–7.
- **Sistema:** só aceita FB. **NÃO TESTÁVEL.**

##### A-EM-11 — Limite de validade (FB > 8 % na MS, cão)
- **Fonte:** nrc:2007 p.4; fediaf:2025 p.50, onde a equação pode subestimar a energia; abinpet:2024 p.22 diz que a equação não se aplica a coadjuvantes hipocalóricos. A nrc p.4 também avisa que as equações não valem para substitutos do leite e dietas enterais.
- **Sistema:** calcula sem aviso. **NÃO TESTÁVEL** (sugestão: exibir alerta quando FB/MS > 8 % para cão).

##### A-EM-12 — EM in vivo, coleta total (Carciofi)
- **Fonte:** carciofi:apostila p.22–23 (impr. 20–21).
- **Entrada:** cão; consumo de 1200 g MS, fezes 240 g MS, PB 24 % na dieta e 20 % nas fezes, EB 4,6 na dieta e 3,2 nas fezes, urina 400 mL com 0,5 kcal/mL, fator 1,25.
- **Fonte diz:** CDAMS 80 %; CDAPB 83,3 %; PDing 240 g; EMA 3,7 sem urina e 3,8 com urina.
- **Recalculado:** (5520 − 768 − 300)/1200 = 3,710; (5520 − 768 − 200)/1200 = 3,793. Correto.
- **Sistema:** **NÃO TESTÁVEL.**

##### A-EM-13 — EM in vivo, indicador (Carciofi)
- **Fonte:** carciofi:apostila p.37–38 (impr. 35–36).
- **Entrada:** Cr2O3 0,35 % na ração e 3,15 % nas fezes; PB 24 e 20 %; EB 4,2 e 3,2.
- **Fonte diz:** CDAMS 88,89 %; CDAPB 90,74 %; ED 3,84; PD 21,78 %; EMA 3,57.
- **Recalculado:** ED 3,844; PD 21,78; EMA 3,572. Correto.
- **Sistema:** **NÃO TESTÁVEL.**

##### A-EM-14 — EM in vivo, coleta total (ABINPET)
- **Fonte:** abinpet:2024 p.39–40.
- **Entrada:** como no A-EM-12, mas com EB do alimento de 4,2 kcal/g e PDing pelo CDAPB (83,33 %).
- **Fonte diz:** PDing 239,9 g; EMA 3,31 sem urina e 3,39 com urina.
- **Recalculado:** (5040 − 768 − 299,9)/1200 = 3,310; (5040 − 768 − 200)/1200 = 3,393. Correto.
- **Sistema:** **NÃO TESTÁVEL.**

##### A-EM-15 — EM in vivo, indicador (ABINPET)
- **Fonte:** abinpet:2024 p.42–43.
- **Entrada:** Cr 0,35 % no alimento e 2,1 % nas fezes; PB 24 e 20 %; EB 4,2 e 3,2.
- **Fonte diz:** CDMS 83,34 %; CDAPB 86,11 %; ED 3,67; PD 20,68; EMA 3,41.
- **Recalculado:** CDMS 83,33 %; ED 3,667; PD 20,667; EMA 3,408. Correto, com diferenças de arredondamento.
- **Sistema:** **NÃO TESTÁVEL.**

##### A-EM-16 — EM in vivo (FEDIAF, exemplos 1 e 2)
- **Fonte:** fediaf:2025 p.41–42.
- **Entrada:** EB do alimento 4,35; consumo 1250 g; EB das fezes 1,65; fezes 600 g; PB 24 % no alimento e 9 % nas fezes; fator 1,25. No exemplo 2, urina de 1230 mL com 0,25 kcal/mL.
- **Fonte diz:** 3312 kcal/kg nos dois exemplos.
- **Recalculado:** (5437,5 − 990 − 246 × 1,25)/1250 = 3,312; com urina, (4447,5 − 307,5)/1250 = 3,312. Correto. Os números foram escolhidos para dar o mesmo resultado.
- **Sistema:** **NÃO TESTÁVEL.**

---

#### Manutenção

##### A-MAN-01..06 — Exercício de cães (energia e quantidade)
- **Fonte:** nrc:2007 p.13 (enunciado) e p.15 (resposta); carciofi:apostila p.16 (impr. 14) e p.102 (impr. 100). A ração é a do A-EM-03, com 3,77 kcal/g pela fonte e 3,7634 pelo sistema.

| ID | Cão (fonte) | Peso | K escolhido pela fonte | Fonte kcal → g/dia | Recalculado kcal | Sistema g/dia | Situação |
|---|---|---|---|---|---|---|---|
| A-MAN-01 | Terrier, 1,5 a, ativ. alta | 7 | 180 | 774,6 → 206 | 774,63 | 205,8 | CONCORDANTE |
| A-MAN-02 | Pit Bull, 1,6 a, alta | 35 | 130 | 1870,7 → 496 | 1870,66 | 497,1 | CONCORDANTE |
| A-MAN-03 | Beagle, 3,5 a, moderada | 12,5 | 105 | 698 → 185 | 698,03 | 185,5 | CONCORDANTE |
| A-MAN-04 | Labrador, 4 a, moderada | 32 | 105 | 1412,7 → 375 | 1412,71 | 375,4 | CONCORDANTE |
| A-MAN-05 | Rottweiler, 9 a, moderada | 53 | 95 | 1866 → 495 | 1866,08 | 495,8 | CONCORDANTE |
| A-MAN-06 | Poodle, 8 a, baixa | 2,8 | 95 | 205,6 → 55 | 205,63 | 54,6 | CONCORDANTE |

- **Observação:** quem escolhe o K é a fonte, e nem sempre de forma coerente com a idade. O Beagle de 3,5 anos e o Labrador de 4 anos, com atividade moderada, recebem 105 ("idosos ativos ou Terra-nova"), e o Pit Bull de 1,6 ano com atividade alta recebe 130 em vez de 140. O teste deve usar o K da resposta.
- **Onde testar:** cadastrar o animal com o peso → Dieta → Manutenção, com o perfil correspondente (Terrier 180, Ativo 130, Idoso ativo/Terra-nova 105, Inativo 95) e a ração do A-EM-03.

##### A-MAN-07..12 — Exercício de gatos (energia e quantidade)
- **Fonte:** nrc:2007 p.14 e p.16; carciofi:apostila p.17 (impr. 15) e p.103 (impr. 101). A ração é a do A-EM-04 (4,04 pela fonte, 4,0405 pelo sistema). ECC ≤ 5 usa 100 × PC^0,67; ECC > 5 usa 130 × PC^0,40.

| ID | Gato | Peso | ECC | Equação | Fonte kcal → g | Recalculado | Sistema g | Situação |
|---|---|---|---|---|---|---|---|---|
| A-MAN-07 | SRD 1,5 a | 5,1 | 5 | 100 × PC^0,67 | 298 → 73,7 | 297,90 | 73,7 | CONCORDANTE |
| A-MAN-08 | A. Shorthair 2 a | 6,8 | 7 | 130 × PC^0,40 | 280 → 69,3 | 279,86 | 69,3 | CONCORDANTE |
| A-MAN-09 | Persa 5 a | 4,5 | 8 | 130 × PC^0,40 | 237 → 58,7 | 237,26 | 58,7 | CONCORDANTE |
| A-MAN-10 | Siamês 6 a | 4,2 | 7 | 130 × PC^0,40 | 231 → 57,1 | 230,80 | 57,1 | CONCORDANTE |
| A-MAN-11 | S. Birmânia 9 a | 3,2 | 3 | 100 × PC^0,67 | 218 → 54,0 | 218,00 | 54,0 | CONCORDANTE |
| A-MAN-12 | Angorá 8 a | 3,1 | 4 | 100 × PC^0,67 | 213 → 52,8 | 213,41 | 52,8 | CONCORDANTE |

- **Onde testar:** Dieta → Manutenção, perfil "Gato doméstico magro/ideal" (100/0,67) ou "obeso" (130/0,40), com a ração do A-EM-04. O sistema não escolhe o perfil a partir do ECC registrado ("O que o sistema calculava em 21/11/2026"); isso também vale como teste.

##### A-MAN-13 — Gato de 4 kg (FEDIAF)
> **Situação hoje:** CONCORDANTE. Desde 25/11/2026, com os perfis da diretriz FEDIAF, sem K digitado.

- **Fonte:** fediaf:2025 p.59 (Tabela VII-12 e texto).
- **Fonte diz:** 100 × 4^0,67 = 253 kcal; 75 × 4^0,67 = 189 kcal. Com 400 kcal/100 g de MS, isso dá 63 g e 47 g de MS.
- **Recalculado:** 253,15 e 189,86 (a fonte trunca para 189); 63,3 g e 47,5 g.
- **Sistema:** 253,15 com o perfil 100/0,67 e 189,86 com K 75 manual. **CONCORDANTE.**
- **Onde testar:** gato de 4 kg → Manutenção, perfil magro, e depois Gato em manutenção customizado com K 75 e P 0,67.

##### A-MAN-14 — Cão de 15 kg (FEDIAF)
> **Situação hoje:** CONCORDANTE. Desde 25/11/2026, com os perfis da diretriz FEDIAF, sem K digitado.

- **Fonte:** fediaf:2025 p.59.
- **Fonte diz:** 110 × 15^0,75 = 838; 95 × 15^0,75 = 724; o NRC adotaria 130, "1000 kcal". Com 400 kcal/100 g de MS: 210 g e 181 g.
- **Recalculado:** 838,42; 724,09; 990,86 (o "1000" é aproximado, −0,9 %); 209,6 g e 181,0 g.
- **Sistema:** igual com K 110 (manual), 95 (Inativo) e 130 (Ativo). **CONCORDANTE.**
- **Onde testar:** cão de 15 kg → Manutenção, com cada K.

##### A-MAN-15 — MER por idade (FEDIAF/ABINPET)
> **Situação hoje:** CONCORDANTE. Desde 25/11/2026, com os perfis da diretriz FEDIAF, sem K digitado.

- **Fonte:** fediaf:2025 p.54 (Tabela VII-6); abinpet:2024 p.22 (Tabela 6).
- **Regra:** 1–2 anos: 130 (125–140); 3–7 anos: 110 (95–130); mais de 7 anos: 95 (80–120) kcal/kg^0,75.
- **Sistema (25/11/2026):** com a diretriz FEDIAF, os perfis "Cão de 1 a 2 Anos" (130), "Cão de 3 a 7 Anos" (110) e "Cão com Mais de 7 Anos" (95) preenchem o K. Não há escolha automática por idade: o veterinário escolhe. **CONCORDANTE.** Exemplo: cão de 15 kg com 5 anos → 838,42 (igual ao A-MAN-14).

##### A-MAN-16 — MER por atividade (FEDIAF/ABINPET)
> **Situação hoje:** CONCORDANTE. Desde 25/11/2026, com os perfis da diretriz FEDIAF, sem K digitado.

- **Fonte:** fediaf:2025 p.55 (Tabela VII-7); abinpet:2024 p.22 (Tabela 7).
- **Regra:** baixa (< 1 h) 95; moderada de baixo impacto 110; moderada de alto impacto 125; alta (3–6 h) 150–175; propensos à obesidade ≤ 90; Dogue Alemão 200 (200–250); Terra-nova 105 (80–132).
- **Sistema (25/11/2026):** com a diretriz FEDIAF, cada linha tem um perfil (3–6 h/dia preenche o centro, 162,5; "≤ 90" preenche 90). O trenó em frio extremo (860–1240) não tem perfil, por decisão do iury, e exige K manual (o campo vai até 1300). **CONCORDANTE.** Diferença de conceito: no NRC, 95 é "inativo"; na FEDIAF, 95 já é o cão que passeia na guia por menos de 1 h por dia.

##### A-MAN-17 — Gato castrado ou de interior
> **Situação hoje:** CONCORDANTE. Desde 25/11/2026, com os perfis da diretriz FEDIAF, sem K digitado.

- **Fonte:** fediaf:2025 p.57 (Tabela VII-9); abinpet:2024 p.23 (Tabela 9); carciofi:apostila p.9 (impr. 7) sugere 75 × PC^0,67 para castrados domiciliados e 60–70 para fêmeas castradas.
- **Fonte diz:** 52–75 kcal/kg^0,67, ou 35–45 kcal/kg para um gato de 4 kg; gato ativo, 100, ou 60–65 kcal/kg.
- **Recalculado:** para 4 kg, 52 → 32,9 kcal/kg; 75 → 47,5 kcal/kg; 100 → 63,3 kcal/kg. A faixa "35–45" da fonte não concorda exatamente com 52–75 (é aproximada).
- **Sistema (25/11/2026):** com a diretriz FEDIAF, o perfil "Gato Castrado e/ou de Ambiente Interno" preenche 75 (faixa 52–75 na descrição). **CONCORDANTE.** Exemplo: 4 kg → 189,86 kcal.

##### A-MAN-18 — Gatos exóticos
- **Fonte:** nrc:2007 p.6; carciofi:apostila p.9.
- **Regra:** 55–260 × PC^0,75, sem exemplo.
- **Sistema:** perfil Gato exótico (P 0,75, K obrigatório). **CONCORDANTE (K manual).**

##### A-MAN-19 — Variação individual > 50 %
- **Fonte:** nrc:2007 p.7; carciofi:apostila p.10 (impr. 8); abinpet:2024 p.23.
- **Regra:** as equações podem errar mais de 50 % para um indivíduo, então é preciso ajustar pelo acompanhamento do peso. **NÃO TESTÁVEL** (é orientação, não cálculo).

##### A-MAN-20 — Ambiente e alojamento
- **Fonte:** fediaf:2025 p.53 (DER de 70 kcal/kg^0,75 em baia individual e acima de 144 em canil com interação; no inverno, ao ar livre, de 10 a 90 % a mais) e p.55 (+2–5 kcal/kg^0,75 por °C fora da zona termoneutra).
- **Sistema:** não ajusta. **NÃO TESTÁVEL.**

---

#### Crescimento

##### A-CRE-01 — Filhote de gato (NRC)
- **Fonte:** nrc:2007 p.7–8; carciofi:apostila p.10–11 (impr. 8–9).
- **Entrada:** gato com 0,8 kg e peso adulto esperado de 5 kg (p = 0,16).
- **Fonte diz:** 179 kcal/dia.
- **Recalculado:** 100 × 0,8^0,67 × 6,7 × (e^(−0,189 × 0,16) − 0,66) = **178,98**. Usar e = 2,718 em vez de e exato não muda o resultado.
- **Sistema:** 178,980. **CONCORDANTE.**
- **Onde testar:** gato de 0,8 kg → Dieta → Crescimento, "Peso adulto estimado" 5, perfil magro (100/0,67).

##### A-CRE-02 — Filhote de Labrador (NRC)
- **Fonte:** nrc:2007 p.8; carciofi:apostila p.11 (impr. 9).
- **Entrada:** cão com 16 semanas, 15 kg, adulto de 30 kg (p = 0,5).
- **Fonte diz:** 1735 kcal/dia.
- **Recalculado:** 130 × 15^0,75 × 3,2 × (e^(−0,435) − 0,1) = **1735,24**.
- **Sistema:** 1735,239. **CONCORDANTE.**
- **Onde testar:** cão de 15 kg → Crescimento, peso adulto 30, K 130, P 0,75.

##### A-CRE-03 — Filhote de Labrador (Ogoshi)
- **Fonte:** ogoshi:2015 p.10 (impr. 73), Tabela 4.
- **Entrada:** 16 semanas, 17 kg, adulto de 35 kg.
- **Fonte diz:** "1,934 kcal/dia", com o ponto como separador de milhar, ou seja, 1934.
- **Recalculado:** **1934,21**.
- **Sistema:** 1934,212. **CONCORDANTE.**

##### A-CRE-04 — Filhote de gato (Ogoshi)
- **Fonte:** ogoshi:2015 p.10 (impr. 73), Tabela 5.
- **Entrada:** 1 kg, adulto de 4 kg (p = 0,25).
- **Fonte diz:** 198 kcal/dia. A linha da conta traz "6.732" no lugar de 6,7.
- **Recalculado:** com 6,7, **196,88**; com 6,732, 197,82 (arredonda para 198). O 198 vem desse erro de digitação.
- **Sistema:** 196,879 (−0,57 %). **CONCORDANTE**, mas registre o erro da fonte.

##### A-CRE-05 — Equação de crescimento FEDIAF/ABINPET
> **Situação hoje:** CONCORDANTE. Concordante desde 25/11/2026 (diretriz FEDIAF); era divergente.

- **Fonte:** fediaf:2025 p.56 (Tabela VII-8b, de 8 semanas a 1 ano, Klein et al. 2019); abinpet:2024 p.23 (Tabela 8).
- **Regra:** EM = (254,1 − 135,0 × PC atual/PC adulto) × PC atual^0,75. A fonte não traz exemplo resolvido.
- **Aplicação (minha, com as entradas dos casos NRC):** 15/30 kg → 1422,3 kcal; 17/35 kg → 1578,4 kcal.
- **Sistema (25/11/2026):** com a diretriz FEDIAF e o perfil "Cão Filhote em Crescimento" (K = 254,1, editável; 135 e 0,75 fixos), 1422,3 e 1578,4. **CONCORDANTE.** Com o NRC, continua 1735,2 e 1934,2.

##### A-CRE-06 — Faixas por % do peso adulto (ABINPET)
- **Fonte:** abinpet:2024 p.23 (Tabela 8): até 50 % do peso adulto, 210 kcal/kg^0,75; de 50 a 80 %, 175; de 80 a 100 %, 140.
- **Aplicação (minha):** 15/30 kg, no limite de 50 %: 210 → 1600,6, ou 175 → 1333,8; 17/35 kg (48,6 %): 210 → 1758,2.
- **Sistema:** 1735,2 e 1934,2. **DIVERGENTE (método).** Na prática dá para reproduzir com o tipo Manutenção e K 210/175/140, mas não pelo tipo Crescimento.

##### A-CRE-07 — Recém-nascidos
- **Fonte:** nrc:2007 p.8 (25 kcal por 100 g de PC, Kienzle 1985); fediaf:2025 p.56; abinpet:2024 p.23.
- **Ilustração (minha):** filhote de 0,4 kg → 100 kcal/dia. A fórmula NRC pós-desmame, se aplicada com adulto de 30 kg, daria 185,9.
- **Sistema:** aplica a fórmula exponencial a qualquer idade. **NÃO TESTÁVEL** (sugestão: avisar quando o filhote ainda não foi desmamado).

##### A-CRE-08 — Filhotes inativos
- **Fonte:** nrc:2007 p.8: a manutenção de filhotes inativos pode cair de 10 a 20 %, e a de filhotes muito ativos pode ser maior.
- **Sistema:** só reduzindo o K (130 → 104–117); o resultado escala linearmente com o K. **NÃO TESTÁVEL** como regra.

##### A-CRE-09 — Gatinhos por idade (múltiplos da MER)
> **Situação hoje:** CONCORDANTE. Concordante desde 25/11/2026 (diretriz FEDIAF, fator pela idade); era não testável.

- **Fonte:** fediaf:2025 p.57 (Tabela VII-10); abinpet:2024 p.23 (Tabela 10): até 4 meses, 2,0–2,5 × MER; de 4 a 9 meses, 1,75–2,0; de 9 a 12 meses, 1,5.
- **Comparação (minha):** o multiplicador do NRC, 6,7 × (e^(−0,189p) − 0,66), vale 2,08 com p = 0,16, 1,97 com p = 0,25, 1,67 com p = 0,5 e 1,12 com p = 1, coerente com a faixa da FEDIAF até a metade do crescimento.
- **Sistema (25/11/2026):** com a diretriz FEDIAF e o perfil "Gato Filhote em Crescimento" (100 × PC^0,67), a energia é a manutenção × fator. O fator é preenchido pela idade em meses com o centro da faixa (2,25; 1,875; 1,5), é editável de 1,5 a 2,5 e fica gravado na dieta; acima de 12 meses o cálculo é recusado. Exemplo (aplicação, sem exemplo na fonte): gato de 2 kg com 3 meses → 318,2 (2,0), 397,8 (2,5), 358,0 (2,25). **CONCORDANTE.** Com o NRC, continua usando p.

##### A-CRE-10 — Curvas de crescimento
- **Fonte:** fediaf:2025 p.56 (Tabela VII-8a): % do peso adulto = a × ln(idade em semanas) − b, por faixa de peso adulto (por exemplo, ≤ 7 kg: 36,92 ln − 43,57).
- **Sistema:** não estima o peso esperado. **NÃO TESTÁVEL.**

---

#### Gestação

##### A-GES-01 — Cadela de 30 kg (NRC)
- **Fonte:** nrc:2007 p.8–9; carciofi:apostila p.12 (impr. 10).
- **Entrada:** cadela de 30 kg na fase final (de 4 semanas após o acasalamento até o parto).
- **Fonte diz:** 130 × 30^0,75 + 26 × 30 = 2446 kcal/dia.
- **Recalculado:** 1666,42 + 780 = **2446,42**.
- **Sistema:** 2446,419. **CONCORDANTE.**
- **Onde testar:** cadela de 30 kg → Dieta → Gestação, semana 5 (por exemplo), perfil Cadela em gestação, K 130, P 0,75, com "Adicionar fator extra de Fase Final" marcado. Desmarcado, deve dar 1666,419.

##### A-GES-02 — Cadela de 22 kg (Ogoshi)
- **Fonte:** ogoshi:2015 p.11 (impr. 74), Tabela 6.
- **Fonte diz:** 22^0,75 = 10,16; 1320 + 572 = 1892 kcal/dia.
- **Recalculado:** 22^0,75 = 10,158; **1892,57**.
- **Sistema:** 1892,567. **CONCORDANTE.**

##### A-GES-03 — Gestação com base 132 (FEDIAF/ABINPET)
> **Situação hoje:** CONCORDANTE. Concordante desde 25/11/2026 (diretriz FEDIAF, K 132); era divergente.

- **Fonte:** fediaf:2025 p.56 (Tabela VII-8b, GfE 1989); abinpet:2024 p.23 (Tabela 8).
- **Regra:** 4 primeiras semanas, 132 × PC^0,75; últimas 5 semanas, 132 × PC^0,75 + 26 × PC.
- **Aplicação (minha, 30 kg):** início 1692,06; final 2472,06.
- **Sistema (25/11/2026):** com a diretriz FEDIAF, o perfil "Cadela em Gestação – FEDIAF" preenche 132: 1692,06 e 2472,06. **CONCORDANTE.** Com o NRC (K 130), continua 1666,42 e 2446,42. O +26 × PC continua numa caixa manual.

##### A-GES-04 — Gata gestante
- **Fonte:** ogoshi:2015 p.6 (impr. 69); fediaf:2025 p.57 (Tabela VII-10); abinpet:2024 p.23 (Tabela 10). Regra: 140 × PC^0,67. Nenhuma das fontes traz exemplo resolvido.
- **Ilustração (minha):** gata de 3,5 kg → 324,08 kcal; de 4 kg → 354,41 kcal.
- **Sistema:** perfil Gata em gestação (140/0,67), semana obrigatória e sem fator de semana. **CONCORDANTE.**
- **Onde testar:** gata de 3,5 kg → Gestação, semana 1 a 9, perfil Gata em gestação. O resultado não deve mudar com a semana.

##### A-GES-05 — Gata: 40–50 %
- **Fonte:** nrc:2007 p.8: o NRC não tem equação específica para a gata gestante, e o **ganho de peso** na gestação deve ser de 40 a 50 %. A ogoshi:2015 p.6 interpreta como **aumento de energia** de 40 a 50 %, o que dá 140 × PC^0,67.
- **Observação:** as duas leituras são diferentes. O 140 que o sistema usa vem da Ogoshi e da FEDIAF, não do texto da apostila nrc.
- **Sistema:** não acompanha o ganho de peso esperado na gestação. **NÃO TESTÁVEL.**

##### A-GES-06 — Quando entra o +26 × PC
- **Fonte:** nrc:2007 p.8 ("de 4 semanas após acasalamento até a parição"); ogoshi:2015 p.11 (título da Tabela 6: "4 semanas antes da parição"); fediaf:2025 p.56 ("últimas 5 semanas").
- **Observação:** em 9 semanas, NRC e FEDIAF põem o adicional nas semanas 5 a 9; a Ogoshi, nas semanas 6 a 9.
- **Sistema:** o adicional depende de uma caixa marcada à mão e não da semana informada. **NÃO TESTÁVEL** como regra automática. Teste sugerido: semana 3 com a caixa marcada deve somar 26 × PC mesmo assim, porque é o comportamento documentado no formulário.

---

#### Lactação

##### A-LAC-01 — Gata de 5 kg, 5 filhotes, semana 3 (NRC)
- **Fonte:** nrc:2007 p.9; carciofi:apostila p.12–13 (impr. 10–11). O fator L é o mesmo em fediaf:2025 p.57 e abinpet:2024 p.23.
- **Fonte diz:** 100 × 5^0,67 + 70 × 5 × 1,2 = 714 kcal/dia.
- **Recalculado:** 293,97 + 420 = **713,97**.
- **Sistema:** 713,975 (C = 70 para mais de 4 filhotes; L da semana 3 = 1,2). **CONCORDANTE.**
- **Onde testar:** gata de 5 kg → Dieta → Lactação, 5 filhotes, semana 3, perfil Gata em lactação (100/0,67).

##### A-LAC-02 — Cadela de 27 kg, 7 filhotes, semana 1 (NRC)
- **Fonte:** nrc:2007 p.9–10; carciofi:apostila p.13 (impr. 11).
- **Fonte diz:** 145 × 27^0,75 + 27 × (24 × 4 + 12 × 3) × 0,75 = 4390 kcal/dia.
- **Recalculado:** 1717,48 + 2673 = **4390,48**.
- **Sistema:** 4390,477 (n = 4, m = 3, L = 0,75). **CONCORDANTE.**
- **Onde testar:** cadela de 27 kg → Lactação, 7 filhotes, semana 1, K 145, P 0,75. As previsões das semanas 2 a 4 devem ser 5103,28, 5637,88 e 5994,28 (minha conta: 1717,48 + 3564 × L).

##### A-LAC-03 — Cadela de 22 kg, 6 filhotes, semana 3 (Ogoshi)
- **Fonte:** ogoshi:2015 p.11 (impr. 74), Tabela 7.
- **Fonte diz:** 1473 + 2904 = 4377 kcal/dia.
- **Recalculado:** 1472,94 + 22 × 120 × 1,1 = **4376,94**.
- **Sistema:** 4376,940. **CONCORDANTE.**

##### A-LAC-04 — Gata de 3,5 kg, 4 filhotes, semana 3 (Ogoshi)
- **Fonte:** ogoshi:2015 p.12 (impr. 75), Tabela 8.
- **Fonte diz:** 231 + 252 = 483 kcal.
- **Recalculado:** 231,49 + 252 = **483,49**.
- **Sistema:** 483,486 (C = 60 para 3 a 4 filhotes). **CONCORDANTE.**

##### A-LAC-05 — Forma da FEDIAF para 5 a 8 filhotes
- **Fonte:** fediaf:2025 p.56: 145 × PC^0,75 + [96 + 12 × (n − 4)] × PC × L.
- **Conferência:** 96 + 12(n − 4) = 24 × 4 + 12m, idêntico ao NRC. Com 27 kg, 7 filhotes e semana 1, dá 4390,48. **CONCORDANTE.**

##### A-LAC-06 — Erro de digitação na ABINPET
- **Fonte:** abinpet:2024 p.23 (Tabela 8), "5 a 8 filhotes: 145 × PC^0,75 + (96+12n) × PC × L".
- **Aplicação literal (minha):** 27 kg, 7 filhotes, semana 1 → 5362,48 (contra 4390,48); 22 kg, 6 filhotes, semana 3 → 5538,54 (contra 4376,94).
- **Sistema:** segue o NRC e a FEDIAF. **DIVERGENTE (erro da fonte).** Não usar a ABINPET como fonte deste teste; citar a FEDIAF ou o NRC.

##### A-LAC-07 — Fora da faixa da tabela
> **Situação hoje:** CONCORDANTE. Concordante desde 25/11/2026 (m limitado ao 8º filhote); era não testável.

- **Fonte:** nrc:2007 p.9–10 (m de 5 a 8 filhotes; L de 1 a 4 semanas para cadela e de 1 a 7 para gata); fediaf:2025 p.56–57.
- **Sistema (25/11/2026):** m = filhotes − 4, limitado a 4, porque o NRC (2006, p. 37–38) diz que, acima de oito filhotes, a produção de leite por filhote não aumenta de forma notável. Semanas além da tabela usam o último L (1,2 para cadela, 0,8 para gata). Cadela de 27 kg com 10 filhotes na semana 1 → 4633,48 (antes, 5119,48). O aviso da tela continua e diz que o cálculo usa o valor de 8 filhotes.
- **Situação:** **CONCORDANTE** (decisão de 25/11/2026), com teste de borda em `CasosLiteraturaTests`.

---

#### Emagrecimento

##### A-EMA-01 — Não há protocolo de emagrecimento no grupo A
- **Fonte:** fediaf:2025 p.55 e abinpet:2024 p.22 ("cães propensos à obesidade ≤ 90 kcal/kg^0,75"); nrc:2007 p.7 e carciofi:apostila p.16 (as necessidades de idosos e obesos podem ser ainda menores).
- **Ilustração (minha):** cão de 15 kg com K 90 → 685,98 kcal (pelo tipo Manutenção).
- **Sistema:** o emagrecimento segue Guimarães e Tudury (2006): K × peso alvo^p × 0,7, 0,6 ou 0,5. Nenhuma fonte do grupo A traz frações de restrição, % de perda semanal nem plano de 15 semanas. **NÃO TESTÁVEL** com estas fontes; esses números precisam vir de outro grupo.

##### A-EMA-02 — Equação do gato obeso usada no peso alvo
- **Fonte:** nrc:2007 p.6 e p.14: 130 × PC^0,40 é a manutenção do gato obeso (ECC > 5) no **peso atual**.
- **Ilustração (minha, gato 2 do exercício, 6,8 kg, com alvo de 5 kg, nível moderado de 60 %):** com o perfil obeso no peso alvo, 130 × 5^0,4 × 0,6 = 148,49 kcal; com o perfil magro no peso alvo, 100 × 5^0,67 × 0,6 = 176,38 kcal; manutenção atual do obeso = 279,86 kcal.
- **Situação:** o sistema aceita o perfil obeso no emagrecimento e o aplica ao peso alvo, uma combinação que a fonte não prevê. **NÃO TESTÁVEL (atenção):** convém decidir qual perfil vale no emagrecimento de gatos.

---

#### Fase da vida

##### A-FV-01 — Cão sênior
- **Fonte:** fediaf:2025 p.54 (Tabela VII-6); abinpet:2024 p.22: 1–2, 3–7 e mais de 7 anos ("cães idosos").
- **Sistema:** jovem de 1 a 2 anos; porte pequeno é adulto de 3 a 6 e sênior de 7 a 10; porte grande (≥ 25 kg) é adulto de 3 a 5 e sênior de 6 a 8 (AAHA).
- **Situação:** **DIVERGENTE (critério):** cão pequeno com 7 anos é sênior no sistema e adulto (3–7) na FEDIAF; cão grande com 6–7 anos também. Só o rótulo muda; o cálculo não depende da fase.
- **Onde testar:** cão de 10 kg com 7 anos deve aparecer como Sênior; cão de 30 kg com 6 anos, como Sênior.

##### A-FV-02 — Filhote até 1 ano
- **Fonte:** fediaf:2025 p.56 (equação válida de 8 semanas a 1 ano) e p.57 (gatinhos até 12 meses); ogoshi:2015 p.5 (crescimento mais intenso até 7 meses; em raças grandes, até cerca de 12).
- **Sistema:** filhote quando a idade é menor que 1 ano, nas duas espécies. **CONCORDANTE.**

##### A-FV-03 — Crescimento inicial e final
- **Fonte:** fediaf:2025 p.13–15 (tabelas de nutrientes com crescimento inicial < 14 semanas e final ≥ 14 semanas); abinpet:2024 p.11–13.
- **Sistema:** não diferencia. **NÃO TESTÁVEL** (afeta nutrientes, não energia).

---

#### Outro

##### A-OUT-01 — Quantidade de alimento
- **Fonte:** nrc:2007 p.10; ogoshi:2015 p.7; abinpet:2024 p.23 (kcal/dia × 1000 ÷ kcal/kg).
- **Sistema:** g/dia = kcal/dia ÷ EM (kcal/g). **CONCORDANTE** (ver A-MAN-01..12).

##### A-OUT-02 — Unidades
- **Fonte:** fediaf:2025 p.48 (1 kcal = 4,184 kJ; 1 MJ = 239 kcal); nrc:2007 p.1 (1 cal = 4,18 J).
- **Sistema:** trabalha só em kcal. **NÃO TESTÁVEL.**

##### A-OUT-03 — Fator de perda urinária
- **Fonte:** 1,25 kcal/g de proteína digestível para cão e 0,86 para gato (fediaf:2025 p.38 e p.41, Kienzle 1998; carciofi:apostila p.21; abinpet:2024 p.39). A ogoshi:2015 p.6 e a fediaf:2025 p.51, citando o NRC, usam 0,9 para gato.
- **Sistema:** não faz ensaio in vivo. **NÃO TESTÁVEL.** Fica registrado que o valor para gato varia entre as fontes (0,86 contra 0,9).

##### A-OUT-04 — Densidade energética de referência
- **Fonte:** fediaf:2025 p.13 (perfis de nutrientes a 4,0 kcal EM/g MS); abinpet:2024 p.11–13; carciofi:apostila p.58 (corrigir dividindo a EM do alimento por 4000).
- **Sistema:** não formula nutrientes. **NÃO TESTÁVEL.**

### Grupo B: obesidade e emagrecimento

#### B-EMA-01 — Labrador 35 kg (exemplo resolvido)
- **Tema:** Emagrecimento
- **Fonte:** `neves:2006`, PDF p.9 (revista p.37), Tabela 2 (citando Biourges 1997).
- **Entrada:** cão, peso atual 35 kg, CCF 5/5, peso ideal 28 kg; manutenção 132 × PC^0,75; consumo de 60 %; ração 3065 kcal/kg.
- **Fonte diz:** 132 × 28^0,75 ≈ 1600 kcal; 1600 × 0,6 = 960 kcal/dia; 960/3065 = 0,313 kg = 313 g/dia.
- **Conta:** 28^0,75 = 12,172 (a fonte também dá 12,17); 132 × 12,172 = 1606,73 kcal; × 0,6 = **964,04 kcal**; 964,04/3,065 = **314,5 g**. A fonte arredondou 1606,7 para 1600 antes de multiplicar.
  - Erro conceitual da fonte: chama 35 kg de "20 % de excesso" e tira 20 % do peso atual (35 × 0,8 = 28). Se o excesso fosse 20 % **sobre o ideal**, o ideal seria 35/1,2 = 29,17 kg (e a energia 994,0 kcal).
- **Sistema:** perfil "Cão em Emagrecimento" (customizado), K = 132, P = 0,75, peso alvo 28, Moderada → 132 × 28^0,75 × 0,60 = **964,04 kcal**; com ração de EM 3,065 kcal/g → 314,5 g.
- **Situação:** **CONCORDANTE** (+0,42 % sobre os 960 da fonte; diferença só do arredondamento).
- **Onde testar:** animal cão com peso 35 kg → Dieta → Emagrecimento: K 132; P 0,75; peso alvo 28; nível Moderada; ração com EM 3065 kcal/kg. Conferir 964,04 kcal/dia e ~314,5 g/dia; plano semanal com 964,04 kcal em todas as semanas antes do alvo.

#### B-EMA-02 — Gato 8 kg (exemplo resolvido)
- **Tema:** Emagrecimento
- **Fonte:** `neves:2006`, PDF p.9 (revista p.37), Tabela 3.
- **Entrada:** gato doméstico pelo curto, 8 kg, CCF 5/5; manutenção 60 × PC (linear); 60 %; ração 3170 kcal/kg.
- **Fonte diz:** 20 % de 8 kg = 1,6 kg, arredondado para 2 kg → ideal 6 kg; 60 × 6 = 360 kcal; 360 × 0,6 = 216 kcal; 216/3170 = 0,068 kg = 68 g.
- **Conta:** 60 × 6 × 0,6 = **216,00 kcal**; 216/3,170 = **68,1 g**. Erros da fonte: (a) arredondar 1,6 kg para 2 kg muda o alvo (com 6,4 kg seriam 230,4 kcal); (b) com "20 % acima do ideal" o ideal seria 8/1,2 = 6,67 kg (240 kcal); (c) a própria tabela diz que a faixa da espécie é 3,5–5,0 kg, ou seja, 6 kg ainda fica acima dela.
- **Sistema:** "Gato em Emagrecimento", K = 60, P = 1, alvo 6, Moderada → 60 × 6^1 × 0,6 = **216,00 kcal**; 68,1 g. Com o perfil padrão "Gato Doméstico Magro" (100 × PC^0,67) daria 199,30 kcal; com "Obeso" (130 × PC^0,40), 159,72 kcal.
- **Situação:** **CONCORDANTE** (com K e P digitados).
- **Onde testar:** gato 8 kg → Emagrecimento: K 60; P 1; alvo 6; Moderada; ração 3170 kcal/kg → 216 kcal e ~68,1 g.

#### B-EMA-03 — Nível de restrição ↔ perda semanal
- **Tema:** Emagrecimento
- **Fonte:** `neves:2006`, PDF p.9 (revista p.37), texto após as tabelas.
- **Regra:** restrição para 50 % → perda de 2 %/sem; 60 % → 1,5 %/sem; 70 % → 1 %/sem.
- **Entrada (montada):** cão 35 kg → alvo 28 kg, K 132, P 0,75.
- **Fonte diz / conta:** energia 803,36 / 964,04 / 1124,71 kcal; perda de 0,70 / 0,525 / 0,35 kg na 1ª semana.
- **Sistema:** `NivelRestricaoDados` usa exatamente (0,50; 2 %), (0,60; 1,5 %), (0,70; 1 %). Semana 1 do plano: 35,000 → 34,300 (Severa), 34,475 (Moderada), 34,650 (Branda).
- **Situação:** **CONCORDANTE**.
- **Onde testar:** mesmo animal; criar três dietas trocando o nível e conferir a kcal e a coluna "peso projetado" da semana 1.

#### B-EMA-04 — Projeção: perda sobre o peso inicial × composta
> **Situação hoje:** CONCORDANTE. Concordante desde 22/11/2026 (decisões do sistema); era divergente.

- **Tema:** Emagrecimento
- **Fonte:** `neves:2006`, PDF p.8–9 (revista p.36–37). A fonte expressa a perda semanal como % **do peso inicial** (o texto da p.8 usa "1 % do peso inicial por semana"), isto é, perda constante em kg.
- **Entrada (montada):** cão 35 kg → 28 kg.
- **Fonte (linear):** Moderada 0,525 kg/sem → 13,3 semanas; Severa 0,70 kg/sem → 10 semanas; Branda 0,35 kg/sem → 20 semanas. Semana 2 (Moderada): 33,950 kg.
- **Sistema (composto):** Moderada atinge 28 kg na semana 15 (s15: 28,325 → 28,000, limitado ao alvo); Severa na semana 12 (s12: 28,026 → 28,000; s13 "Alvo atingido"); Branda não chega dentro das 15 semanas (s15: 30,406 → 30,102 kg). Semana 2 (Moderada): 33,958 kg.
- **Situação:** **DIVERGENTE** — método diferente (composto × linear). A diferença é pequena nas primeiras semanas (0,008 kg na s2) e cresce: 1,5 semana a mais na Moderada, 1 na Severa e > 2 na Branda.
- **Onde testar:** tabela do plano semanal, coluna "peso projetado", com os valores acima.

#### B-EMA-05 — 1 % por semana e duração acima de 12 semanas
- **Tema:** Emagrecimento
- **Fonte:** `neves:2006`, PDF p.8 (revista p.36), citando Grogan 1995: perda de ~1 % do peso inicial por semana, total num período acima de 12 semanas; pesagem semanal e retorno quinzenal.
- **Entrada (montada):** cão 35 kg → 28 kg, Branda.
- **Fonte diz:** 1 %/sem; em 12 semanas, 12 % (35 → 30,8 kg, linear).
- **Sistema:** Branda = 1 %/sem; s12 projetada = 35 × 0,99^12 = 31,02 kg (composto); plano de 15 semanas (> 12).
- **Situação:** **CONCORDANTE** (taxa e duração compatíveis; a pequena diferença na projeção é a de B-EMA-04).
- **Onde testar:** tabela do plano semanal (Branda), semana 12.

#### B-EMA-06 — Faixa de restrição 50–75 % (ou 20–50 % de corte)
- **Tema:** Emagrecimento
- **Fonte:** `neves:2006`, PDF p.8 (corte de 20 a 50 % sobre a necessidade do peso ideal) e p.9 (consumo de 50 a 75 % nas Tabelas 2 e 3).
- **Entrada (montada):** cão alvo 28 kg, K 132.
- **Fonte:** 50 % = 803,36; 60 % = 964,04; 70 % = 1124,71; 75 % = 1205,05; 80 % (corte de 20 %) = 1285,38 kcal.
- **Sistema:** só 50/60/70 %. 75 % e 80 % não são selecionáveis (só com contorno no K, ex.: K 132 × 75/70 = 141,43 com Branda).
- **Situação:** **DIVERGENTE** (o sistema cobre só parte da faixa da fonte). Não é erro, é escolha de projeto; vale registrar.
- **Onde testar:** abrir o select "Nível de Restrição" e conferir que só há 50/60/70 %.

#### B-EMA-07 — Perda em fases de 20 %
- **Tema:** Emagrecimento
- **Fonte:** `neves:2006`, PDF p.8: quem tem mais de 20 % de excesso deve perder em etapas de 20 %, reavaliando o objetivo.
- **Entrada (montada):** cão 40 kg, ideal 28 kg (excesso de 42,9 % sobre o ideal). Fase 1: 40 × 0,8 = 32 kg (se "20 % do atual") ou 40/1,2 = 33,3 kg (se "20 % sobre o alvo"); a fonte não diz qual.
- **Sistema:** aceita um alvo por dieta; não divide em fases. O veterinário pode digitar o alvo da fase 1 e abrir outra dieta depois.
- **Situação:** **NÃO TESTÁVEL** (regra não implementada).

#### B-EMA-08 — Exemplo felino repetido em Gomes
- **Tema:** Emagrecimento
- **Fonte:** `gomes:2016`, PDF p.33 (impressa p.28), Figura 5, adaptada de Guimarães e Tudury.
- **Entrada / resultado:** os mesmos de B-EMA-02 (8 kg → 6 kg, 60 × PC, 60 %, 3170 kcal/kg → 216 kcal e 68 g).
- **Erro da fonte:** a fase 1 diz que o peso ideal fica entre 3 e 5 kg e, na mesma frase, toma 5 kg como se fosse o peso atual com 20 % de excesso (1,6 kg), terminando em meta de 6 kg. Só a conta final está coerente com Guimarães e Tudury.
- **Sistema:** 216,00 kcal; 68,1 g.
- **Situação:** **CONCORDANTE**.
- **Onde testar:** igual a B-EMA-02.

#### B-EMA-09 — Gato: perda de peso = 0,8 × RER
- **Tema:** Emagrecimento
- **Fonte:** `gomes:2016`, PDF p.31–32 (impressa p.26–27), Quadro 1 adaptado de Jericó et al. 2014; a mesma tabela está no Manual Purina, PDF p.21.
- **Entrada (montada):** gato 6 kg, ideal 5 kg. A fonte não diz se o RER é do peso atual ou do ideal; usei o ideal (como na AAHA).
- **Fonte:** RER = 70 × 5^0,75 = 234,06; × 0,8 = **187,25 kcal**. (Sobre o peso atual de 6 kg seria 214,68.) Pela fórmula linear: (30 × 5 + 70) × 0,8 = 176,0 kcal.
- **Erros da fonte:** (a) Gomes imprime a fórmula linear como 30 × [30 × PC + 70], o que daria 6600 kcal para 5 kg; o correto é 30 × PC + 70 (Purina p.21 traz certo). (b) Gomes e Purina dizem que o RER médio de mamíferos é "70 kcal/dia" ou "70 kcal/kg/dia"; o 70 é o coeficiente da fórmula (kcal/kg^0,75/dia).
- **Sistema:** a fração 0,8 não existe. Contorno: K = 80, P = 0,75, alvo 5, Branda → 80 × 5^0,75 × 0,7 = **187,25 kcal**.
- **Situação:** **CONCORDANTE\***.
- **Onde testar:** gato 6 kg → Emagrecimento: K 80; P 0,75; alvo 5; Branda.

#### B-EMA-10 — Meta de 1 %/semana e 3–4 % ao mês (gato)
- **Tema:** Emagrecimento
- **Fonte:** `gomes:2016`, PDF p.31 (impressa p.26), citando Zoran 2009.
- **Entrada (montada):** gato 6 kg → alvo 5 kg, Branda.
- **Fonte:** 1 %/sem; 3 a 4 % em um mês.
- **Conta / sistema:** composto em 4 semanas: 1 − 0,99^4 = 3,94 % → 6 × 0,99^4 = **5,764 kg** no fim da semana 4 (s4: 5,822 → 5,764).
- **Situação:** **CONCORDANTE** (3,94 % fica dentro de 3–4 %).
- **Onde testar:** tabela do plano semanal, coluna "peso projetado" da semana 4.

#### B-EMA-11 — Protocolo Carciofi, cão: 72 × (peso meta)^0,75 × 50–70 %
- **Tema:** Emagrecimento
- **Fonte:** `carciofi:obesidade`, PDF p.12–13 (protocolo de Carciofi et al. 2005, passos 3 e 5).
- **Entrada (montada):** cão 30 kg; peso meta = atual − 15 % = 25,5 kg.
- **Fonte / conta:** 72 × 25,5^0,75 = 816,9 kcal; × 0,5 = **408,5**; × 0,6 = **490,2**; × 0,7 = **571,9 kcal**. Com meta de −20 % (24 kg): 390,4 / 468,4 / 546,5.
- **Ambiguidade da fonte:** lida ao pé da letra, a ingestão fica em 36–50 kcal/kg^0,75, bem abaixo da média de 63 ± 10,2 da AAHA (B-EMA-18). Pode ser que o "72 × PM^0,75" já seja a energia do regime e não a manutenção. Vale confirmar no original de Carciofi et al. 2005.
- **Sistema:** "Cão em Emagrecimento", K 72, P 0,75, alvo 25,5 → 408,49 / 490,19 / 571,89.
- **Situação:** **CONCORDANTE**.
- **Onde testar:** cão 30 kg → Emagrecimento: K 72; P 0,75; alvo 25,5; repetir com Severa, Moderada e Branda.

#### B-EMA-12 — Protocolo Carciofi, gato: 85 × (peso **atual**)^0,4
> **Situação hoje:** DIVERGENTE (mantida). Continua divergente; desde 22/11/2026 o sistema sugere o gato magro ou ideal (100 × alvo^0,67).

- **Tema:** Emagrecimento
- **Fonte:** `carciofi:obesidade`, PDF p.13.
- **Entrada (montada):** gato 6 kg (atual), alvo 5 kg (−15 % ≈ 5,1 kg).
- **Fonte:** 85 × 6^0,4 = 174,05 kcal; × 0,5/0,6/0,7 = **87,0 / 104,4 / 121,8 kcal**.
- **Sistema:** usa o peso alvo. K 85, P 0,4, alvo 5 → 80,9 / 97,1 / 113,3 (−7 %); alvo 5,1 → 81,5 / 97,9 / 114,2 (−6,3 %). Como o alvo precisa ser menor que o atual, não há como digitar o peso atual.
- **Situação:** **DIVERGENTE** — outra base de peso (atual × alvo). A mesma ambiguidade de B-EMA-11 vale aqui: os valores parecem baixos para um regime.
- **Onde testar:** gato 6 kg → Emagrecimento: K 85; P 0,4; alvo 5; os três níveis.

#### B-EMA-13 — Taxa semanal por espécie e duração de 8 a 40 semanas
> **Situação hoje:** CONCORDANTE. Concordante desde 22/11/2026 (decisões do sistema); era divergente.

- **Tema:** Emagrecimento
- **Fonte:** `carciofi:obesidade`, PDF p.12–13 (passo 4).
- **Regra:** perda de 1–2 %/sem em cães e 0,5–1 %/sem em gatos; 8 a 40 semanas para perder 15–20 %.
- **Conta:** linear: 15 % a 2 % = 7,5 sem; 20 % a 0,5 % = 40 sem (coincide com "8 a 40"). Composta: 8,0 e 44,5 sem.
- **Sistema:** as mesmas taxas (1; 1,5; 2 %) valem para as duas espécies; não há 0,5 %; para gato, Moderada (1,5 %) e Severa (2 %) passam do teto felino de 1 %. O plano tem 15 semanas fixas, então não mostra programas de 20–40 semanas.
- **Situação:** **DIVERGENTE** (sem distinção por espécie; duração).
- **Onde testar:** gato → Emagrecimento → nível Severa: o sistema aceita e projeta 2 %/sem sem aviso.

#### B-EMA-14 — Manual Purina, cão 40 → 35 kg (exemplo resolvido)
- **Tema:** Emagrecimento
- **Fonte:** Purina/ABEV (sem bibkey), PDF p.11 (exemplo canino); a caixa dos fatores caninos está cortada na impressão, mas mostra "perda de peso = 1 × RER".
- **Entrada:** cão 40 kg, ideal 35 kg; RER linear sobre o ideal; 1 × RER; ração 300 kcal/100 g.
- **Fonte:** RER = 30 × 35 + 70 = **1120 kcal**; 1120/3,0 = **373,3 g**.
- **Sistema:** não há fórmula linear nem fração 1,0. O mais próximo é a forma alométrica do mesmo texto (70 × PC^0,75) com contorno: K 100, P 0,75, alvo 35, Branda → **1007,28 kcal** (−10,1 %); 335,8 g.
- **Situação:** **DIVERGENTE** — método diferente (RER linear × alométrico); acima de ~25 kg as duas formas se afastam.
- **Onde testar:** cão 40 kg → Emagrecimento: K 100; P 0,75; alvo 35; Branda; ração 3000 kcal/kg.

#### B-EMA-15 — Manual Purina, gato 4 → 3 kg (exemplo resolvido)
- **Tema:** Emagrecimento
- **Fonte:** Purina/ABEV, PDF p.21–22.
- **Entrada:** gato 4 kg, ideal 3 kg; RER linear; 0,8 × RER; ração úmida 60 kcal/100 g ou seca 350 kcal/100 g.
- **Fonte:** RER = 30 × 3 + 70 = 160; × 0,8 = **128 kcal**; 213,3 g úmida; 36,6 g seca.
- **Sistema (contorno):** K 80, P 0,75, alvo 3, Branda → 80 × 3^0,75 × 0,7 = **127,65 kcal** (−0,27 %); 212,8 g úmida; 36,5 g seca. Perto de 3 kg as duas formas do RER coincidem (70 × 3^0,75 = 159,57).
- **Situação:** **CONCORDANTE\***.
- **Onde testar:** gato 4 kg → Emagrecimento: K 80; P 0,75; alvo 3; Branda; cadastrar duas rações (600 e 3500 kcal/kg).

#### B-EMA-16 — Taxa recomendável de 1–3 %/semana × alerta de 2 %
- **Tema:** Emagrecimento
- **Fonte:** Purina/ABEV, PDF p.10: recomenda perder entre 1 e 3 % do peso por semana, conforme o grau de obesidade, a idade e a condição clínica.
- **Entrada (montada):** cão 40 kg, alvo 35 kg, Severa; registro real de peso na semana 1 = 39,0 kg (perda de 2,5 %).
- **Fonte:** 2,5 % está dentro da faixa recomendável.
- **Sistema:** a variação é 1,0/40 = 2,50 % > 2 % → etiqueta roxa "⚠ 2,50%" e aviso de perda muito severa que pode ser prejudicial.
- **Situação:** **DIVERGENTE** — limite diferente (o sistema segue Guimarães e Tudury, onde 2 % já é o nível mais severo; Carciofi e Gonçalves também param em 2 % para cães). Vale decidir se o alerta deve depender da espécie (para gato o teto da literatura é 1 %).
- **Onde testar:** detalhes da dieta → registrar peso real 39,0 na semana 1 → conferir a etiqueta e o tooltip.

#### B-EMA-17 — AAHA: perda de peso = 1,0 × RER (cão) e 0,8 × RER (gato) sobre o peso ideal
- **Tema:** Emagrecimento
- **Fonte:** `cline:2021`, PDF p.8 (JAAHA p.160), Box 1 (fator "weight loss": felino 0,8, canino 1,0) e PDF p.9 (p.161), que manda basear as contas no peso ideal.
- **Entrada (montada):** cão 30 kg, ECC 7 → ideal 25 kg; gato 6 kg, ECC 7 → ideal 5 kg.
- **Fonte / conta:** cão 70 × 25^0,75 × 1,0 = **782,62 kcal**; gato 70 × 5^0,75 × 0,8 = **187,25 kcal**.
- **Sistema (contorno):** cão K 100, P 0,75, alvo 25, Branda → 782,62; gato K 80, P 0,75, alvo 5, Branda → 187,25.
- **Situação:** **CONCORDANTE\***. A taxa de perda que o sistema associa (1 %/sem, Branda) não vem da AAHA.
- **Onde testar:** Emagrecimento com os valores acima.

#### B-EMA-18 — AAHA: ingestão média observada em cães = 63 ± 10,2 kcal/kg^0,75
> **Situação hoje:** CONCORDANTE. Concordante desde 22/11/2026 com o perfil sugerido K 95; era concordante* (K 90 digitado).

- **Tema:** Emagrecimento
- **Fonte:** `cline:2021`, PDF p.9 (JAAHA p.161), dados de Flanagan et al. sobre 12 semanas.
- **Entrada (montada):** cão, alvo 25 kg.
- **Fonte:** 63 × 25^0,75 = **704,36 kcal** (faixa ±1 DP: 590,3 a 818,4).
- **Sistema:** contorno K 90, P 0,75, Branda (90 × 0,7 = 63) → 704,36 (**CONCORDANTE\***). Com os perfis padrão: Cão Ativo (130) dá 65 / 78 / 91 kcal/kg^0,75 = 726,7 / 872,1 / 1017,4 kcal (Severa/Moderada/Branda); Moderada e Branda ficam **acima** de +1 DP. Cão Inativo (95) dá 47,5 / 57 / 66,5, dentro ou abaixo da faixa.
- **Situação:** **CONCORDANTE\***, com alerta: os padrões do sistema para cão ativo dão mais energia que a média observada pela AAHA.
- **Onde testar:** cão (alvo 25) → Emagrecimento: K 90; P 0,75; Branda. Depois comparar com o perfil Cão Ativo nos três níveis.

#### B-EMA-19 — AAHA: ingestão média observada em gatos = 52 ± 4,9 kcal/kg^0,711
- **Tema:** Emagrecimento
- **Fonte:** `cline:2021`, PDF p.9 (JAAHA p.161).
- **Entrada (montada):** gato, alvo 5 kg.
- **Fonte:** 52 × 5^0,711 = **163,29 kcal** (faixa ±1 DP: 147,9 a 178,7).
- **Sistema:** K 104, P 0,711, Severa (104 × 0,5 = 52) → **163,29** (CONCORDANTE\*). Perfis padrão no alvo de 5 kg: Magro 100 × PC^0,67 → 147,0 / 176,4 / 205,8; Obeso 130 × PC^0,40 → 123,7 / 148,5 / 173,2. Só Moderada (Magro) e Branda (Obeso) caem dentro da faixa.
- **Situação:** **CONCORDANTE\***.
- **Onde testar:** gato → Emagrecimento: K 104; P 0,711; alvo 5; Severa.

#### B-EMA-20 — Vargas: Cocker 30,2 kg, primeira meta (exemplo resolvido)
- **Tema:** Emagrecimento
- **Fonte:** Vargas 2014 (sem bibkey), PDF p.1.
- **Entrada:** cão Cocker Spaniel macho inteiro, 30,2 kg, ICC 9/9; meta final 15 kg; meta 1 = atual − 15 %; NED = 70 × PM^0,75; ração 287 kcal/100 g.
- **Fonte:** PM1 = 30,2 − 4,53 = 25,67 kg; NED = **798,30 kcal**; **278 g/dia**; perda esperada de 0,5–2 %/sem = 151–604 g.
- **Conta:** 70 × 25,67^0,75 = 798,30 ✓; 798,30/2,87 = 278,2 g ✓; 30,2 × 0,005 = 0,151 e × 0,02 = 0,604 kg ✓.
- **Sistema (contorno):** K 100, P 0,75, alvo 25,67, Branda → **798,30 kcal**; 278,2 g.
- **Situação:** **CONCORDANTE\***.
- **Onde testar:** cão 30,2 kg → Emagrecimento: K 100; P 0,75; alvo 25,67; Branda; ração 2870 kcal/kg.

#### B-EMA-21 — Vargas: segunda meta
- **Tema:** Emagrecimento
- **Fonte:** Vargas 2014, PDF p.1.
- **Entrada:** peso de partida 25,67 kg; PM2 = 25,67 − 15 % = 21,82 kg.
- **Fonte:** PM2 = 21,82 kg; NED impresso como "70,6,70 Kcal" (erro tipográfico).
- **Conta:** 70 × 21,82^0,75 = **706,71 kcal** (provavelmente era 706,70). Na sequência a cadeia de metas seria 25,67 → 21,82 → 18,55 → 15,77 → (15) kg.
- **Sistema (contorno):** cão 25,67 kg → K 100, P 0,75, alvo 21,82, Branda → 706,71.
- **Situação:** **CONCORDANTE\*** (a fonte tem erro de impressão).

#### B-EMA-22 — Vargas: duração de 25 a 100 semanas
- **Tema:** Emagrecimento
- **Fonte:** Vargas 2014, PDF p.1.
- **Entrada:** 30,2 → 15 kg, perda de 0,5–2 %/sem.
- **Fonte:** cerca de 25 a 100 semanas, com reavaliação mensal.
- **Conta:** linear sobre o peso inicial: 15,2/0,604 = 25,2 sem e 15,2/0,151 = 100,7 sem (coincide com a fonte). Composta: 34,6 sem (2 %) e 139,6 sem (0,5 %).
- **Sistema:** projeção composta e plano de 15 semanas; com Severa, partindo de 30,2 kg e alvo 15 kg, a semana 15 mostra 30,2 × 0,98^15 = 22,30 kg (sem atingir o alvo).
- **Situação:** **DIVERGENTE** (linear × composto; o plano é curto para alvos distantes).
- **Onde testar:** cão 30,2 kg → Emagrecimento, alvo 15, Severa → semana 15 do plano = 22,30 kg.

#### B-EMA-23 — Primeira meta = peso atual − 15 % (ou 20 %)
- **Tema:** Emagrecimento
- **Fontes:** `oliveira:2016` PDF p.10 (revista p.45), objetivo inicial de perder 15 % do peso; `carciofi:obesidade` PDF p.12, meta da 1ª etapa de −15 % ou −20 %; `andrade:2020` PDF p.12 (revista p.116), meta inicial de no máximo 15 % do atual; Vargas PDF p.1.
- **Entrada (montada):** cão 30 kg → 25,5 kg (−15 %) ou 24 kg (−20 %).
- **Sistema:** não calcula o alvo; só valida que é menor que o atual.
- **Situação:** **NÃO TESTÁVEL** (sugestão: o formulário poderia sugerir atual × 0,85).

#### B-EMA-24 — Gonçalves/Andrade: 70 × (peso meta)^0,75
- **Tema:** Emagrecimento
- **Fonte:** `andrade:2020`, PDF p.13 (revista p.117), citando Pöppl 2018.
- **Entrada (montada):** cão 20 kg → meta 17 kg (−15 %).
- **Fonte:** 70 × 17^0,75 = **586,05 kcal**.
- **Inconsistência da fonte:** o mesmo parágrafo diz que a dieta usa 60 % (cão) ou 70 % (gato) da mantença e que a mantença é ~80 kcal/kg (cão) ou 70 kcal/kg (gato). Por esse caminho: 80 × 17 × 0,6 = 816 kcal (+39 % sobre a fórmula). O exemplo de ingredientes da p.15 também não fecha (diz 40 % de arroz e usa 60 % na regra de três, sem dar o total).
- **Sistema (contorno):** K 100, P 0,75, alvo 17, Branda → **586,05**.
- **Situação:** **CONCORDANTE\*** (para a fórmula; a regra "kcal/kg × 60 %" não é reproduzível porque é linear).
- **Onde testar:** cão 20 kg → Emagrecimento: K 100; P 0,75; alvo 17; Branda.

#### B-ECC-01 — CCF de 5 pontos (Biourges)
- **Tema:** ECC/peso ideal
- **Fonte:** `neves:2006`, PDF p.5 (revista p.33), Quadro 3.
- **Regra:** 1 = mais de 20 % abaixo do ideal; 2 = 10–20 % abaixo; 3 = normal; 4 = 10–20 % acima; 5 = mais de 20 % acima.
- **Entrada (montada):** cão 30 kg, CCF 4/5 → ideal = 30/1,2 a 30/1,1 = **25,0 a 27,3 kg**.
- **Sistema:** registra ECC de 1 a 9 e não calcula peso ideal; a escala de 5 pontos não existe.
- **Situação:** **NÃO TESTÁVEL**.

#### B-ECC-02 — Cada ponto de ECC (1–9) ≈ 10–15 % do peso ideal
- **Tema:** ECC/peso ideal
- **Fonte:** Purina/ABEV, PDF p.4 (cão e gato) e p.14–15 (gato): cada ponto acima de 5 ≈ +10–15 % sobre o peso ideal; ECC 7 ≈ 20–30 % de excesso.
- **Entrada (montada):** cão 30 kg, ECC 7 → ideal = 30/1,3 a 30/1,2 = **23,1 a 25,0 kg**.
- **Sistema:** não calcula.
- **Situação:** **NÃO TESTÁVEL** (é o principal candidato a funcionalidade nova: sugerir peso alvo a partir do ECC).

#### B-ECC-03 — AAHA: Tabela 2 e peso ideal pelo % de gordura
- **Tema:** ECC/peso ideal
- **Fonte:** `cline:2021`, PDF p.3 (JAAHA p.155) e PDF p.5 (p.157), Tabela 2: ECC 6 = 10 %, 7 = 20 %, 8 = 30 %, 9 = 40 % de sobrepeso; cada ponto ≈ +5 % de gordura corporal; rodapé: peso ideal = peso atual × (100 − %GC) ÷ 0,8 (massa magra = 80 % do peso ideal, supondo 20 % de gordura).
- **Entrada (montada):** cão 30 kg, ECC 7, GC 32 % (meio da faixa 30–34 %).
- **Conta:** por sobrepeso: 30/1,2 = **25,0 kg**; pelo %GC: 30 × (100 − 32)/100 ÷ 0,8 = **25,5 kg** (faixa 24,75–26,25 kg). O rodapé omite o "/100": como escrito, daria 2550.
- **Sistema:** não calcula.
- **Situação:** **NÃO TESTÁVEL**.

#### B-ECC-04 — Limite de sobrepeso/obesidade
- **Tema:** ECC/peso ideal
- **Fontes:** `neves:2006` PDF p.2 (até 15 % acima do ótimo é sobrepeso; acima disso, obesidade); `gomes:2016` PDF p.27–28 (> 15 % = obesidade); `oliveira:2016` PDF p.3 (~15 %); `carciofi:obesidade` PDF p.2 (15–30 % = moderadamente obeso); Purina PDF p.6/16 (> 15 %); `andrade:2020` PDF p.9 (10–25 %, Robertson); Vargas PDF p.1 (≥ 15 %).
- **Entrada (montada):** cão de ideal 20 kg → obeso a partir de 23 kg (15 %).
- **Sistema:** não classifica.
- **Situação:** **NÃO TESTÁVEL**. As fontes não concordam (Guimarães usa 20 % no Quadro 3 e 15 % no texto; Andrade, 10–25 %).

#### B-ECC-05 — Vargas: ICC 9/9 × padrão da raça
- **Tema:** ECC/peso ideal
- **Fonte:** Vargas 2014, PDF p.1.
- **Entrada:** Cocker 30,2 kg, ICC 9/9, padrão da raça ≈ 15 kg.
- **Conta:** pela regra de 10 %/ponto (B-ECC-03), ICC 9 = 40 % → ideal 21,6 kg; pelo padrão da raça o excesso real é 101 %. Mostra o limite da escala de 9 pontos nos muito obesos (a AAHA, PDF p.4, também diz que o ECC perde precisão acima de ~45 % de gordura).
- **Situação:** **NÃO TESTÁVEL**. Serve de alerta para uma futura sugestão de peso ideal por ECC.

#### B-MAN-01 — Manutenção canina 132 × PC^0,75
- **Tema:** Manutenção
- **Fonte:** `neves:2006`, PDF p.2 (Tabela 1, Baucells e Serrano 1992, e texto citando Biourges 1997) e p.9.
- **Entrada:** cão 28 kg (peso ideal do Labrador).
- **Fonte:** 1600 kcal (arredondado). Conta: **1606,73 kcal**.
- **Sistema:** Manutenção com perfil customizado K 132, P 0,75 → 1606,73. Perfil padrão Cão Ativo (130) → 1582,38 (−1,5 %).
- **Situação:** **CONCORDANTE** (com K digitado).
- **Onde testar:** cão 28 kg → Dieta → Manutenção, perfil "Cão em Manutenção Customizado", K 132, P 0,75. Também aparece no plano de emagrecimento depois do alvo (B-REA-02).

#### B-MAN-02 — Manutenção felina 60 × PC (linear)
- **Tema:** Manutenção
- **Fonte:** `neves:2006`, PDF p.2 e p.9 (Biourges 1997; Morgante 1999).
- **Entrada:** gato 6 kg.
- **Fonte:** **360 kcal**.
- **Sistema:** customizado K 60, P 1 → 360,00. Padrões: Magro 100 × 6^0,67 = 332,17 (−7,7 %); Obeso 130 × 6^0,40 = 266,20.
- **Situação:** **CONCORDANTE** (com K e P digitados).
- **Onde testar:** gato 6 kg → Manutenção customizada K 60, P 1.

#### B-MAN-03 — AAHA Box 1: gato castrado de 10 lb
- **Tema:** Manutenção
- **Fonte:** `cline:2021`, PDF p.8 (JAAHA p.160), Box 1.
- **Entrada:** gato castrado, 4,5 kg; RER = 70 × PC^0,75; MER = RER × 1,2.
- **Fonte:** RER = 216; MER = 259.
- **Conta:** 4,5^0,75 = 3,090 (a fonte escreve 3,11, que é 4,536^0,75, isto é, 10 lb exatas; o RER de 216 corresponde a 4,5 kg); RER = 216,28; MER = **259,53**.
- **Sistema:** Manutenção customizada K 84 (= 70 × 1,2), P 0,75 → 259,53. Padrões: Magro → 273,94 (+5,5 %); Obeso → 237,26 (−8,6 %).
- **Situação:** **CONCORDANTE** (com K digitado).
- **Onde testar:** gato 4,5 kg → Manutenção, "Gato em Manutenção Customizado", K 84, P 0,75.

#### B-REA-01 — Reajuste de 5–10 % durante o regime
- **Tema:** Outro (reajuste)
- **Fontes:** `carciofi:obesidade` PDF p.14 (reavaliar a cada duas semanas e ajustar a quantidade em 5 a 10 % para mais ou para menos, em gramas/dia); `gomes:2016` PDF p.31 (sem sucesso, reduzir as calorias em 5 ou 10 %); `neves:2006` PDF p.8 (pesagem semanal e retorno quinzenal).
- **Entrada (montada):** cão em Moderada com 964,04 kcal (B-EMA-01); perda real abaixo da esperada → −10 % = 867,6 kcal (−5 % = 915,8).
- **Sistema:** a energia fica fixa até o alvo; o reajuste só sai criando outra dieta ou mudando K/nível.
- **Situação:** **NÃO TESTÁVEL**.

#### B-REA-02 — Depois de atingir o alvo
> **Situação hoje:** CONCORDANTE. Concordante desde 22/11/2026 (decisões do sistema); era divergente.

- **Tema:** Outro (pós-emagrecimento)
- **Fontes:** `neves:2006` PDF p.10 (revista p.38): depois do programa, aumentar a comida aos poucos até a manutenção; `carciofi:obesidade` PDF p.15: dieta de manutenção e pesagens 30, 60, 90 e 120 dias depois; `oliveira:2016` PDF p.11: reavaliar a cada três meses.
- **Entrada (montada):** cão 35 → 28 kg, K 132, P 0,75, Severa.
- **Fonte:** subida gradual de 803,36 kcal até 1606,73 kcal.
- **Sistema:** semanas 1–12 com 803,36 kcal; na semana 12 o peso projetado chega a 28,000 kg; da semana 13 em diante "Alvo atingido" com **1606,73 kcal** (100 % da manutenção do alvo) de uma vez.
- **Situação:** **DIVERGENTE** (salto direto × transição gradual).
- **Onde testar:** tabela do plano semanal, semanas 12–13.

#### B-OUT-01 — 7700 kcal por kg de tecido adiposo
- **Tema:** Outro
- **Fonte:** `neves:2006`, PDF p.10 (revista p.38).
- **Entrada (montada):** Labrador de B-EMA-01 (35 → 28 kg, Moderada, 964,04 kcal).
- **Conta de coerência:** déficit sobre a manutenção do alvo (1606,73 − 964,04 = 642,7 kcal/d) → 0,584 kg/sem = 1,67 % de 35 kg; sobre a manutenção do peso atual (132 × 35^0,75 = 1899,44; déficit de 935,4) → 0,850 kg/sem = 2,43 %. Os dois ficam acima do 1,5 %/sem atribuído ao nível Moderada (o 7700 é para gordura pura; perder massa magra e adaptar o metabolismo reduzem a perda real).
- **Sistema:** não usa o 7700.
- **Situação:** **NÃO TESTÁVEL** (serve só de checagem de ordem de grandeza).

#### B-OUT-02 — EM de dieta caseira para cães obesos
- **Tema:** Outro (EM da ração)
- **Fonte:** `andrade:2020`, PDF p.14 (revista p.118), Tabela 1 (sugerida por Carciofi 2013).
- **Entrada:** na matéria seca: PB 30,75; carboidrato (ENN) 53,95; EE 6,41; FB 4,74; MM 4,09; umidade 63,34 %. Na matéria original (MS = 36,66 %): PB 11,27; EE 2,35; FB 1,74; MM 1,50; ENN 19,78.
- **Fonte:** EM = **1,45 kcal/g** (o método não é dito).
- **Sistema (RacaoService, cão):** EB = 1,7465 kcal/g; FB na MS 4,74 % → CDE 84,42 %; ED = 1,4744; EM = ED − 1,04 × 0,1127 = **1,357 kcal/g** (−6,4 %). Atwater modificado: 1,287 kcal/g.
- **Situação:** **DIVERGENTE** (−6,4 %). A ED do sistema (1,474) fica perto do 1,45 da fonte; talvez a tabela informe outra base energética ou use outro método.
- **Onde testar:** cadastro de ração, espécie cão: umidade 63,34; PB 11,27; EE 2,35; FB 1,74; MM 1,50 (% na matéria original).

#### B-OUT-03 — EM de dieta caseira para gatos obesos
- **Tema:** Outro (EM da ração)
- **Fonte:** `andrade:2020`, PDF p.14, Tabela 2.
- **Entrada:** na MS: PB 46,14; ENN 39,11; EE 6,85; FB 3,16; MM 3,48; umidade 62,14 %. Na MO (MS = 37,86 %): PB 17,47; EE 2,59; FB 1,20; MM 1,32; ENN 15,28.
- **Fonte:** EM = **1,51 kcal/g**.
- **Sistema (gato):** EB = 1,9152; CDE = 87,9 − 0,88 × 3,16 = 85,12 %; ED = 1,6302; EM = 1,6302 − 0,77 × 0,1747 = **1,496 kcal/g** (−0,95 %).
- **Situação:** **CONCORDANTE**.
- **Onde testar:** cadastro de ração, espécie gato: umidade 62,14; PB 17,47; EE 2,59; FB 1,20; MM 1,32.

---

### Grupo C: avaliação, ECC, fase da vida e ração

#### ECC e peso ideal

##### C-ECC-01 — Escala única de 9 pontos com o denominador registrado
- Tema: ECC/peso ideal
- Fonte: freeman:2011, p.3
- Regra: escolher uma escala, usá-la de forma consistente e registrar o denominador. A diretriz adota 1–9 e diz que não há escala validada acima de 9/9.
- Entrada: na Avaliação de um cão ou gato, tentar marcar ECC 0 e ECC 10.
- Esperado: só aceita valores de 1 a 9, e o rótulo deixa claro que a escala é "1 a 9".
- Sistema: o slider vai de `min=1` a `max=9`, com o rótulo "Condição Corporal (ECC - 1 a 9)". O enum `CondicaoCorporal` também vai de 1 a 9.
- Situação: **CONCORDANTE**
- Onde testar: Acompanhamento → Nova avaliação → campo ECC. Conferir que o slider não passa de 9 e que a ficha mostra o valor sobre 9.

##### C-ECC-02 — No cão, ECC 4 é ideal (meta 4–5/9)
> **Situação hoje:** CONCORDANTE. Concordante desde 22/11/2026 (decisões do sistema); era divergente.

- Tema: ECC/peso ideal
- Fonte: wsava:2020a (p. única: "IDEAL" cobre os pontos 4 e 5); freeman:2011 p.3 (meta de 4 a 5/9 para a maioria dos animais)
- Entrada: cão com avaliação ECC = 4.
- Esperado: classificado como "Ideal".
- Sistema: o popover do cão no formulário diz "4 (Ideal)", o que concorda. Mas a ficha geral (`FichaGeralAnimal.jsx`) mostra `condicaoCorporalAtualLabel`, que vem do `[Display]` do enum: **"4 - Magro"**. O rótulo do 8 também difere: o popover diz "Obesidade" e o enum diz "Obesidade grave".
- Situação: **DIVERGENTE**. O enum usa o rótulo felino ("4 = magro") para as duas espécies.
- Onde testar: registrar uma avaliação de cão com ECC 4 e abrir a Ficha geral do animal → "Escore Corporal (ECC)". Hoje aparece "4 - Magro"; o esperado é "4 - Ideal". Para corrigir, o rótulo precisa depender da espécie.

##### C-ECC-03 — No gato, o ideal é só o 5 (ficha WSAVA de 2020)
- Tema: ECC/peso ideal
- Fonte: wsava:2020b (p. única: "UNDER IDEAL" 1–4, "IDEAL" 5, "OVER IDEAL" 6–9)
- Entrada: gato com ECC 4 e depois com ECC 5.
- Esperado: 4 = abaixo do ideal; 5 = ideal.
- Sistema: o popover felino diz "4 (Magro)" e "5 (Ideal)", e o enum também tem "4 - Magro". O perfil energético usa ECC ≤ 5 → `GatoDomesticoMagro` (100 × PC^0,67).
- Situação: **CONCORDANTE**. Observação: freeman:2011 (p.3) dá 4–5 como meta geral; a ficha felina de 2020 é mais restrita. Vale dizer na monografia qual das duas o sistema segue.
- Onde testar: Avaliação de um gato → ECC 4 → Ficha geral mostra "4 - Magro"; ECC 5 → "5 - Ideal".

##### C-ECC-04 — Gato idoso com ECC 6 pode ser aceitável
- Tema: ECC/peso ideal
- Fonte: wsava:2020b (nota de rodapé: ECC 6/9 pode ser aceitável em alguns gatos, principalmente idosos); WSAVA "Calorie Needs for Healthy Adult Cats" (fórmulas lean 100 × PC^0,67 e obese-prone 130 × PC^0,4)
- Entrada: gato de 5 kg, 13 anos, ECC 6, dieta de manutenção.
- Esperado (cálculo): com o perfil magro, 100 × 5^0,67 = **293,97 kcal/dia**; com o perfil obeso, 130 × 5^0,4 = **247,48 kcal/dia**. A tabela WSAVA para 5 kg dá 250–290 kcal/dia.
- Sistema: `PerfilMetabolicoResolver` manda qualquer ECC ≥ 6 para `GatoDomesticoObeso`, sem olhar a idade. O resultado é 247,48 kcal/dia.
- Situação: **DIVERGENTE** (nuance). O sistema não tem a exceção do gato idoso; o valor fica no limite inferior da faixa WSAVA. Como K e p são editáveis, o veterinário pode corrigir à mão.
- Onde testar: gato de 5 kg nascido há 13 anos → Avaliação ECC 6 → Dieta de manutenção → conferir o perfil escolhido e as kcal/dia (≈ 247,5). Depois trocar o perfil para magro e conferir ≈ 294,0.

##### C-ECC-05 — Descrição dos pontos 1–9 no cão
- Tema: ECC/peso ideal
- Fonte: wsava:2020a (p. única); muller:2008 p.1040 (Tabela 1, tradução de Laflamme 1997)
- Regra (resumo): 1–3 com costelas e ossos visíveis e pouca ou nenhuma gordura palpável; 4–5 com costelas palpáveis, cintura e abdome recolhido; 6 com leve excesso de gordura; 7 com costelas palpáveis com dificuldade e gordura lombar e na base da cauda; 8 com costelas palpáveis só com pressão e sem cintura; 9 com depósitos maciços no tórax, coluna, pescoço e membros.
- Sistema: o popover canino (`FormularioAvaliacao.jsx`) descreve os mesmos marcadores ponto a ponto (costelas, cintura, reentrância, base da cauda, pescoço e membros no 9).
- Situação: **CONCORDANTE**
- Onde testar: Avaliação de cão → ícone de ajuda do ECC → comparar cada ponto com a ficha WSAVA.

##### C-ECC-06 — Descrição dos pontos 1–9 no gato
> **Situação hoje:** CONCORDANTE. Concordante desde 22/11/2026 (decisões do sistema); era divergente.

- Tema: ECC/peso ideal
- Fonte: wsava:2020b (p. única)
- Regra: no ponto 6 da ficha felina, a reentrância abdominal está ausente. No ponto 9 há depósitos na região lombar, na face e nos membros.
- Sistema: o ponto 9 concorda (face e membros). O ponto 6 do popover felino diz que "reentrância e gordura abdominal aparentes, mas não acentuadas", ou seja, a reentrância continua presente, o que contradiz a ficha. O ponto 4 também diverge um pouco: a ficha cita "slight abdominal tuck" e "minimal abdominal fat pads"; o sistema diz "costelas não visíveis".
- Situação: **DIVERGENTE** (texto do ponto 6, e em menor grau do 4)
- Onde testar: Avaliação de gato → popover do ECC → comparar os pontos 4 e 6 com a ficha WSAVA de 2020.

##### C-ECC-07 — Faixas: ≤3 abaixo, 4–5 ideal, 6–7 sobrepeso, 8–9 obeso
- Tema: ECC/peso ideal
- Fonte: porsani:2020 p.1 (6–7 sobrepeso; 8–9 obesidade) e p.3 (≤3 abaixo; 4–5 ideal); muller:2008 p.1041 (Tabela 2 com os mesmos quatro grupos); chun:2019 p.367–368
- Entrada: ECC 3, 5, 6, 7, 8 e 9 em um cão.
- Esperado: abaixo / ideal / sobrepeso / sobrepeso / obeso / obeso.
- Sistema: o enum rotula 6 e 7 como "Sobrepeso" e 8 e 9 como "Obesidade grave" (o popover canino diz "Obesidade" no 8). Para 6–9 concorda. O 4 tem o problema do C-ECC-02.
- Situação: **CONCORDANTE** (para 3 e de 5 a 9)
- Onde testar: Ficha geral depois de avaliações sucessivas com esses valores.

##### C-ECC-08 — Escala em silva:2021 que chama ECC 6 de "Ideal"
- Tema: ECC/peso ideal
- Fonte: silva:2021 p.22–23 (Anexo D, Tabela 14, "adaptado de Laflamme 1997")
- Achado: a tabela do Ração Simplex classifica o ponto 6 como "Ideal", em desacordo com a ficha WSAVA de cães, com muller:2008 (Tab. 1, 6 = sobrealimentado) e com porsani:2020.
- Sistema: 6 = "Sobrepeso", alinhado à WSAVA.
- Situação: **CONCORDANTE** (o sistema está certo e a fonte erra). Não usar silva:2021 como referência da escala ECC.
- Onde testar: não precisa; serve como argumento na comparação com os trabalhos relacionados.

##### C-ECC-09 — Obesidade = mais de 30% acima do peso ideal
- Tema: ECC/peso ideal
- Fonte: chun:2019 p.366 (cita a AVMA: obeso quando está mais de 30% acima do peso ideal); chun:2019 p.366 e porsani:2020 p.1 (obesidade = ECC 8–9)
- Esperado: o ponto em que começa a obesidade (ECC 8) deve corresponder a mais de 30% de excesso.
- Sistema: o rótulo/popover diz "8 (Obesidade - 31% a 45% acima)" e "7 (16% a 30%)". Concorda com o limiar da AVMA.
- Situação: **CONCORDANTE** (só nos rótulos; o sistema não calcula). Detalhe: o 9 diz "acima de 46%", o que deixa um buraco entre 45 e 46%; o melhor seria "acima de 45%".
- Onde testar: popover do ECC (cão e gato).

##### C-ECC-10 — ±20% do peso ideal = fora do peso (Muller)
- Tema: ECC/peso ideal
- Fonte: muller:2008 p.1042 (conclusão)
- Regra: um cão 20% acima ou abaixo do peso ideal pode ser considerado fora do peso.
- Entrada: peso ideal 20 kg; pesos de 16, 23 e 24 kg.
- Esperado (Muller): 16 kg (−20%) e 24 kg (+20%) estão fora do peso; 23 kg (+15%) está dentro.
- Sistema: não classifica por peso atual ÷ peso ideal. Os rótulos de ECC tratam o 6 (até 15% acima) como sobrepeso, um limiar mais baixo que o de Muller.
- Situação: **NÃO TESTÁVEL**. Como trabalho futuro, valeria mostrar a % de excesso (peso/peso ideal − 1) na avaliação, já que os dois campos existem.
- Onde testar: —

##### C-ECC-11 — Índice de massa corporal canino (IMCC)
- Tema: ECC/peso ideal
- Fonte: muller:2008 p.1040 (fórmula), p.1041 (Tabela 2), p.1042 (exemplo e correções por porte)
- Regra: IMCC = peso (kg) / estatura² (m), com estatura = da nuca até o solo passando pela base da cauda. Ideal entre 11,8 e 15 para porte médio (10–25 kg); +20% no porte grande; −10% no miniatura. IMCC médio por ECC (Tab. 2): 1 = 6,470; 2 = 8,115; 3 = 11,693; 4 = 11,867; 5 = 14,304; 6 = 15,951; 7 = 17,594; 8 = 19,695; 9 = 25,000.
- Exemplo resolvido (p.1042): boxer de 20,8 kg e 1,10 m. O artigo dá IMCC = 17,25 e, tirando 20% (porte grande), 13,80, que cai na faixa ideal.
- Recalculado: 20,8 / 1,10² = **17,19** (não 17,25); × 0,8 = **13,75**. A conclusão (peso ideal) não muda, mas o artigo tem um erro aritmético pequeno.
- Sistema: não tem IMCC nem campo de estatura.
- Situação: **NÃO TESTÁVEL**. Como trabalho futuro tem valor baixo: o índice foi validado só em cães SRD de porte médio e uma única população.
- Onde testar: —

##### C-ECC-12 — Estimar o ECC pela diferença entre tórax e abdome (Chun)
- Tema: ECC/peso ideal
- Fonte: chun:2019 p.368 (Tabelas 1 e 2), p.369 (Tabela 3)
- Regra: a diferença entre a circunferência torácica e a abdominal cai conforme o ECC sobe. Médias agrupadas (cm): ECC 3 = 13,8; 4 = 12,9; 5 = 12,1; 6 = 11,4; 7 = 9,0; 8 = 7,0. Pearson com o ECC: −0,569 para a diferença e 0,847 para a circunferência abdominal.
- Entrada: medir as duas circunferências de um beagle adulto.
- Esperado: diferença ≈ 12–13 cm sugere ECC 4–5; ≈ 7 cm sugere ECC 8 (valores válidos só para beagles).
- Recálculo da Tabela 1 (360 avaliações): ECC 4–5 = 166/360 = **46,1%** (o texto diz 46%, mas escreve "BCS 4 and 6", um erro de digitação); ECC 6–8 = 153/360 = **42,5%** (o texto diz 42,2% e escreve "BCS 7 or 8"; 7–8 sozinhos seriam 14,2%). A fonte tem inconsistências internas.
- Sistema: não registra circunferências.
- Situação: **NÃO TESTÁVEL**. Como trabalho futuro, um campo opcional de medidas na avaliação ajudaria no acompanhamento pelo tutor; a validade é limitada a uma raça.
- Onde testar: —

##### C-ECC-13 — Escore de massa muscular (MCS/MMS)
- Tema: ECC/peso ideal
- Fonte: michel:2011 p.S57–S58 (escala 0–3: 3 normal, 2 leve, 1 moderada, 0 grave; palpação da coluna, escápulas, crânio e asas do ílio); freeman:2011 p.3–4 (MCS é diferente do ECC; um animal acima do peso pode ter perda muscular); fichas WSAVA de MCS para cão e gato (normal / perda leve / moderada / grave; avaliar ECC e MCS em toda consulta)
- Exemplo numérico (michel:2011 Fig. 1): massa magra (g) = 2557,28 + 507,78 × MMS → MMS 0 = 2557; 1 = 3065; 2 = 3573; 3 = 4081 g. Idade = 15,25 − 2,63 × MMS → MMS 3 ≈ 7,4 anos; MMS 0 ≈ 15,3 anos (regressões descritivas, não preditivas).
- Sistema: a avaliação não tem campo de massa muscular.
- Situação: **NÃO TESTÁVEL**. Como trabalho futuro tem valor **alto**: a WSAVA põe o MCS ao lado do ECC na triagem, e basta um campo enum de 4 níveis.
- Onde testar: —

##### C-ECC-14 — Do ECC à % de excesso e ao peso ideal
- Tema: ECC/peso ideal
- Fonte: WSAVA Diet History Form (p. única: o veterinário preenche peso atual, peso ideal e ECC /9 ou /5); chun:2019 p.366 (>30% = obeso); muller:2008 p.1042 (±20%)
- Regra: nenhuma fonte do grupo C dá a % de gordura ou de excesso por ponto de ECC. Só há o limiar de 30% (AVMA) e os ±20% de Muller. As faixas do sistema (6 ≤ 15%, 7 16–30%, 8 31–45%, 9 > 46%) não vêm desses textos.
- Sistema: o peso ideal é digitado à mão na Avaliação (`PesoIdeal`); não há cálculo de peso ideal a partir do ECC.
- Situação: **NÃO TESTÁVEL**. Como trabalho futuro, sugerir peso ideal = peso atual ÷ (1 + excesso do ponto). Antes, a origem das faixas de % precisa ser citada (provavelmente outro grupo de fontes).
- Onde testar: —

#### Fase da vida

##### C-FV-01 — Porte por peso: pequeno até 10, médio de 10 a 25, grande acima de 25 kg
- Tema: Fase da vida
- Fonte: muller:2008 p.1042 (cita Biourge e Pibot 2005)
- Regra: pequenos de 1–10 kg, médios de 10–25 kg e grandes com mais de 25 kg.
- Sistema: `Animal.FaseVida` usa `isGrandePorte = pesoReferencia >= 25.0`, com peso de referência = PesoMaximo, senão PesoIdeal, senão Peso. Só há dois portes (< 25 e ≥ 25).
- Entrada e esperado:
  - cão de 6 anos com 24,9 kg → sistema: Adulto (não grande, 3–6); pela fonte: médio. Concorda.
  - cão de 6 anos com 25,0 kg → sistema: **Sênior** (grande, 6–8); pela fonte: 25 kg ainda é médio (">25" para grande).
- Situação: **CONCORDANTE**, exceto no limite exato de 25,0 kg (≥ contra >).
- Onde testar: cadastro do animal com nascimento há 6 anos e peso de 24,9 e de 25,0 kg → Ficha do animal → Fase da vida.

##### C-FV-02 — Faixas etárias por porte (Hosgood e Scholl, em Porsani)
- Tema: Fase da vida
- Fonte: porsani:2020 p.2
- Regra: pequeno (0–10 kg): jovem < 7, meia-idade 7–12, sênior > 12. Médio: < 6, 6–10, > 10. Grande: < 5, 5–9, > 9. Gigante: < 3, 3–7, > 7.
- Sistema: cão de 0 anos = Filhote; 1–2 = Jovem; < 25 kg: 3–6 Adulto, 7–10 Sênior, 11+ Geriátrico; ≥ 25 kg: 3–5 Adulto, 6–8 Sênior, 9+ Geriátrico. Não existe a classe "gigante".
- Entrada e esperado:
  - 5 kg, 11 anos → fonte: meia-idade; sistema: **Geriátrico**.
  - 30 kg, 6 anos → fonte: meia-idade; sistema: **Sênior**.
  - 60 kg, 4 anos → fonte (gigante): meia-idade; sistema: **Adulto**.
- Situação: **DIVERGENTE**. São classificações diferentes: o sistema segue a AAHA, com dois portes e cinco fases. Vale registrar na monografia que a fase da vida depende da referência e que o sistema não trata cães gigantes à parte.
- Onde testar: Ficha do animal com esses três cadastros.

##### C-FV-03 — Idade abaixo de 1 ou acima de 7 anos pede mais atenção
- Tema: Fase da vida
- Fonte: freeman:2011 p.3
- Regra: atividade baixa ou alta, vários animais na casa, gestação, lactação ou idade < 1 ou > 7 anos pedem mais atenção na triagem.
- Sistema: os cortes de idade são parecidos (Filhote < 1; cão pequeno vira Sênior aos 7), mas o sistema não gera alerta de triagem. No gato, 7–10 anos fica como "Adulto".
- Situação: **NÃO TESTÁVEL** (não há alerta). Como trabalho futuro, um aviso na avaliação quando houver filhote, sênior, gestação ou lactação seria simples de fazer.
- Onde testar: —

##### C-FV-04 — Gatos: jovem até 6, meia-idade de 6 a 10, idoso acima de 10 anos (Michel)
- Tema: Fase da vida
- Fonte: michel:2011 p.S58
- Regra: jovem < 6 anos, meia-idade 6–10, idoso > 10.
- Sistema (AAHA/AAFP 2021, desde 30/11/2026): Filhote < 1; Jovem 1–6; Adulto 7–10; Sênior 11+. Antes seguia a AAFP/AAHA de 2010, com Sênior 11–14 e Geriátrico 15+.
- Entrada e esperado: gato de 6 anos → Michel: meia-idade; sistema: **Jovem**. Gato de 11 anos → idoso nos dois (concorda).
- Situação: **DIVERGENTE** só na fronteira dos 6 anos; os cortes de 10/11 concordam. É uma diferença de taxonomia, não um erro.
- Onde testar: gato nascido há 6 anos → Ficha → Fase da vida = Jovem.

##### C-FV-05 — Boxer de 30 kg com quase 11 anos aparece como "Adulto" no Ração Simplex
- Tema: Fase da vida
- Fonte: silva:2021 p.15 (Figura 10: Hulk, boxer, "10 anos 53 semanas", 30 kg, tabela de nutrientes com fase "Adulto")
- Esperado pelo sistema: 30 kg ≥ 25 e idade inteira de 10 ou 11 anos → **Geriátrico** (9+).
- Situação: **DIVERGENTE**. A fonte usa só as fases das tabelas do NRC (crescimento/adulto). Isso mostra que o Imperium tem uma granularidade de fase que o trabalho relacionado não tem.
- Onde testar: cadastrar boxer de 30 kg nascido há 11 anos → Ficha → Fase = Geriátrico.

#### Avaliação

##### C-AV-01 — Triagem mínima: peso, ECC, MCS e histórico/atividade
- Tema: Avaliação
- Fonte: freeman:2011 p.2–3 (avaliação em duas etapas, triagem e estendida; registrar peso, ECC e MCS); WSAVA "Implementing the Guidelines" (triagem = histórico nutricional e atividade + peso + ECC/MCS)
- Sistema: a Avaliação registra peso, peso ideal, ECC (1–9), grau de atividade, gestação/lactação, tipo de dieta e ração. Não tem MCS nem histórico alimentar.
- Situação: **DIVERGENTE** (falta o MCS, ver C-ECC-13, e o histórico alimentar, ver C-AV-04)
- Onde testar: Nova avaliação → conferir os campos presentes.

##### C-AV-02 — Fatores de risco nutricional (Tabela 1 da WSAVA)
- Tema: Avaliação
- Fonte: freeman:2011 p.3 (Tabela 1)
- Regra: são fatores de risco: alteração gastrointestinal, doença, medicamentos ou suplementos, dieta não convencional, petiscos acima de 10% das calorias, ECC < 4 ou > 5, qualquer perda muscular, mudança de peso sem explicação, doença dentária e pelagem ruim. Se houver algum, faz-se a avaliação estendida.
- Entrada (exemplo): cão com ECC 7.
- Esperado: o animal é marcado como "em risco nutricional" e indicado para avaliação estendida.
- Sistema: não há checklist nem alerta.
- Situação: **NÃO TESTÁVEL**. Como trabalho futuro tem valor **alto e baixo custo**: o alerta de ECC fora de 4–5 já pode sair dos dados que o sistema tem.
- Onde testar: —

##### C-AV-03 — Formulário curto de histórico alimentar da WSAVA
- Tema: Avaliação
- Fonte: WSAVA "Short Diet History Form" (p. única)
- Campos: espécie/raça, idade, sexo, castrado; atividade (muito / moderadamente / pouco ativo); peso percebido; ambiente; alimentos, petiscos e suplementos com quantidade e frequência; e, para o veterinário, peso atual, peso ideal, ECC /9 ou /5 e MCS (4 níveis).
- Sistema: tem sexo e `IsCastrado` (Animal), idade (pela data de nascimento), `GrauAtividade` em 3 níveis (inativo/moderado/ativo, mesma granularidade do formulário), peso, peso ideal e ECC /9. Faltam os alimentos e petiscos com quantidade, os suplementos, o ambiente, o MCS e a escala /5.
- Situação: **CONCORDANTE (parcial)** nos campos clínicos; o resto entra em C-AV-04 e C-ECC-13.
- Onde testar: cadastro do animal (sexo, castração) e Nova avaliação (peso, peso ideal, ECC, atividade).

##### C-AV-04 — Anamnese dietética (Oliveira, Anexo I)
- Tema: Avaliação
- Fonte: "2016-Oliveira-Anamnese-dietética.pdf", p.34–35 (bibkey a confirmar; ver nota no topo)
- Conteúdo: tipo de alimento (comercial/caseiro, seco/úmido) com marca, quantidade e frequência; petiscos e restos; alimento à vontade; apetite e água; outros animais e se comem juntos; ambiente; perda ou ganho de peso recente; vômito, fezes e urina; atividade diária, sono e mastigação.
- Sistema: não tem anamnese dietética estruturada ("O que o sistema calculava em 21/11/2026").
- Situação: **NÃO TESTÁVEL**. Como trabalho futuro tem valor alto: serve de base para os fatores de risco do C-AV-02 (petiscos, dieta não convencional, alterações gastrointestinais).
- Onde testar: —

##### C-AV-05 — A necessidade energética varia ±30% no cão e ±50% no gato, por isso K é editável
- Tema: Avaliação
- Fonte: freeman:2011 p.7
- Regra: as fórmulas são ponto de partida. A necessidade pode variar 30% para mais ou para menos no cão e 50% no gato; a necessidade de manutenção depende do ECC, de sexo e castração, da fase da vida, da atividade e do ambiente.
- Entrada: cão de 10 kg, adulto ativo (K = 130).
- Esperado: 130 × 10^0,75 = **731,04 kcal/dia**; faixa plausível de ±30% = **511,73 a 950,36**. Gato de 4 kg magro: 100 × 4^0,67 = **253,15**; ±50% = 126,58 a 379,73.
- Sistema: calcula 731,04 e permite editar K e p, o que cobre o ajuste individual. O perfil usa atividade, fase, raça e ECC (gato), mas **não usa castração**.
- Situação: **CONCORDANTE**. Ressalva: a castração não entra no perfil, embora a diretriz a cite e porsani:2020 mostre associação com obesidade.
- Onde testar: Dieta de manutenção para cão de 10 kg, adulto, ativo → 731 kcal/dia; editar K para 91 e para 169 e conferir que o valor acompanha.

#### Energia e ração

##### C-EN-01 — Necessidade energética em repouso (RER) = 70 × PC^0,75 (tabela WSAVA de internados)
- Tema: Ração/EM (energia)
- Fonte: WSAVA "Feeding Guide for Hospitalized Dogs and Cats" (p. única, tabela de RER de 1 a 60 kg)
- Recalculado: 1 kg = 70,0 (tabela 70); 10 kg = 393,6 (394); 20 kg = 662,0 (662); 30 kg = 897,3 (897); 60 kg = 1509,1 (1509). Todos concordam com 70 × PC^0,75.
- Sistema: não tem perfil de RER, mas com K = 70 e p = 0,75 o cálculo reproduz a tabela.
- Situação: **CONCORDANTE (com K = 70 editado)**. O mesmo PDF dá a regra de intervenção para internados (1–2 dias de anorexia: escrever a prescrição; 3–4: provável suporte nutricional; ≥ 5: suporte obrigatório). Isso não é testável porque o sistema não tem módulo de internação.
- Onde testar: Dieta de manutenção → editar K = 70 e p = 0,75 → peso 10 kg → ≈ 393,6 kcal/dia; 30 kg → ≈ 897,3.

##### C-EN-02 — Tabela WSAVA de calorias para cães adultos contradiz o próprio rodapé
- Tema: Ração/EM (energia)
- Fonte: WSAVA "Calorie Needs for Healthy Adult Dogs" (p. única; o rodapé cita NRC 2006: ativo 130 × PC^0,75 e inativo 95 × PC^0,75)
- Recalculado: as faixas da tabela não saem de 95–130. Saem de **1,2 a 1,5 × RER** (≈ 84 a 105 × PC^0,75). Exemplos:
  - 10 kg: tabela 470–590; 1,2–1,5 × RER = 472–590; sistema inativo/ativo = **534 / 731**.
  - 20 kg: tabela 790–993; 1,2–1,5 × RER = 794–993; sistema = **898 / 1229**.
  - 30 kg: tabela 1080–1346; 1,2–1,5 × RER = 1077–1346; sistema = **1218 / 1666**.
- Sistema: usa 95 e 130 (NRC), como diz o rodapé.
- Situação: **DIVERGENTE**. Os valores do sistema ficam 13–24% acima da faixa da tabela. Não é erro do sistema: a tabela usa outra conta. Na monografia, convém não validar o sistema contra essa tabela, ou explicar a diferença.
- Onde testar: Dieta de manutenção, cão de 10 kg inativo → 534; ativo → 731. Comparar com 470–590 da tabela WSAVA.

##### C-EN-03 — Tabela WSAVA de calorias para gatos adultos
- Tema: Ração/EM (energia)
- Fonte: WSAVA "Calorie Needs for Healthy Adult Cats" (p. única; magro 100 × PC^0,67; propenso a obesidade 130 × PC^0,4)
- Recalculado (magro / obeso, contra a tabela): 3 kg = 209 / 202 (200–210); 4 kg = 253 / 226 (225–250); 5 kg = 294 / 247 (250–290); 7 kg = 368 / 283 (280–370). A faixa da tabela fica entre as duas fórmulas, arredondada.
- Sistema: mesmas fórmulas (perfis `GatoDomesticoMagro` e `GatoDomesticoObeso`).
- Situação: **CONCORDANTE**
- Onde testar: gato de 4 kg com ECC 5 → ≈ 253 kcal/dia; com ECC 7 → ≈ 226 kcal/dia.

##### C-EN-04 — Exemplo resolvido do Ração Simplex: boxer de 30 kg
- Tema: Ração/EM (energia)
- Fonte: silva:2021 p.3 (metabolismo basal = 70 × PM; PM = PC^0,75), p.4 (adultos de porte médio e grande: 180–200 kcal/PM), p.15 (Figura 10)
- Entrada: 30 kg.
- Esperado (da fonte, conferido): peso metabólico = 30^0,75 = **12,819**; metabolismo basal = 70 × 12,819 = **897,303 kcal/dia**; energia metabolizável = **2307,350 kcal/dia**, o que corresponde a K = 180 (180 × 12,8186 = 2307,35).
- Sistema: K = 180 é o perfil `CaoTerrierAdultoAtivo`. Para um boxer ele não é escolhido automaticamente (é só para terriers adultos e ativos), mas com K editado para 180 o resultado é igual.
- Situação: **CONCORDANTE (com K = 180)**
- Onde testar: Dieta de manutenção, cão de 30 kg → editar K = 180, p = 0,75 → 2307,35 kcal/dia; com K = 70 → 897,30.

##### C-EN-05 — Tabela de energia de manutenção por porte (Couto e Real, em Silva)
- Tema: Ração/EM (energia)
- Fonte: silva:2021 p.4 (Tabela 1, citando Couto e Real 2019, p.140)
- Regra implícita: energia de manutenção = 140 × PV^0,75, com o peso metabólico arredondado para inteiro.
- Recalculado (fonte → exato):
  - 8 kg: PM 5 → 4,76; energia 700 → **666,0**; kcal/PV 88 → 83,2.
  - 40 kg: PM 16 → 15,91; 2240 → **2226,8**; 56 → 55,7.
  - 65 kg: PM 24 → **22,89**; 3360 → **3204,9**; 52 → 49,3.
  - 100 kg: PM 32 → 31,62; 4480 → **4427,2**; 45 → 44,3.
- Sistema: K = 140 é o perfil jovem ativo; o sistema usa o PM sem arredondar.
- Situação: **DIVERGENTE** (a fonte arredonda; para 65 kg o PM 24 está errado e a diferença é de 4,8%). O sistema dá os valores exatos.
- Onde testar: cão jovem ativo (1–2 anos, atividade ≥ moderada) com 8 kg → ≈ 666 kcal/dia (não 700).

##### C-EN-06 — Fórmula de crescimento do cão: o sistema segue o NRC e a transcrição de Silva tem um parêntese fora do lugar
- Tema: Ração/EM (energia)
- Fonte: silva:2021 p.4
- Achado: a fonte escreve a equação com o "− 0,1" fora do colchete da exponencial. O sistema usa 130 × PC^0,75 × 3,2 × (e^(−0,87·p) − 0,1).
- Entrada: peso atual 10 kg, peso adulto esperado 30 kg (p = 0,3333).
- Esperado: forma do sistema = **1516,51 kcal/dia**; leitura literal da fonte = 1750,34 kcal/dia (15% a mais).
- Situação: **CONCORDANTE** (o sistema segue a forma do NRC). Na monografia, não copiar a equação da forma como aparece em silva:2021.
- Onde testar: Dieta de crescimento, cão de 10 kg com peso adulto de 30 kg → ≈ 1516,5 kcal/dia.

##### C-EN-07 — Constante do crescimento felino: 6,732 em Silva, 6,7 no sistema
> **Situação hoje:** CONCORDANTE. Concordante desde 26/11/2026 (diferença de 0,5%, como A-CRE-04); era divergente (erro da fonte).

- Tema: Ração/EM (energia)
- Fonte: silva:2021 p.4
- Entrada: gato de 2 kg com peso adulto de 4 kg (p = 0,5).
- Esperado: com 6,7 → **266,32 kcal/dia**; com 6,732 → **267,59 kcal/dia** (diferença de 0,5%).
- Sistema: usa 6,7.
- Situação: **DIVERGENTE** (constante; impacto clínico desprezível). Vale conferir no NRC (outro grupo) qual valor é o original.
- Onde testar: Dieta de crescimento, gato de 2 kg com peso adulto de 4 kg → ≈ 266,3.

##### C-EN-08 — Fatores de cão adulto e de gato exótico segundo Silva
- Tema: Ração/EM (energia)
- Fonte: silva:2021 p.4 (cães com pouca atividade 95; ativos em espaço amplo 130–140; "médio e grande porte" 180–200 kcal/PM) e p.5 (gatos exóticos de 55 a 260 × PV^0,75)
- Sistema: 95 inativo; 130 ativo; 140 jovem ativo; 180 **terrier**; 200 **dogue alemão**; 105 idoso / terra-nova. Gato exótico com K editável e p = 0,75.
- Situação: **DIVERGENTE**. Silva liga 180–200 ao porte; o sistema liga a raças específicas, como no NRC. Um cão de porte médio comum teria de 2307 a 2564 kcal/dia em Silva (30 kg, K 180–200) contra 1666 no sistema (K 130), uma diferença de 38–54%. A fonte parece simplificar; usar o NRC como referência.
- Onde testar: cão de 30 kg, adulto, ativo, raça comum → 1666 kcal/dia (perfil `CaoAtivo`).

##### C-EN-09 — Beagles: 830 kcal/dia para manutenção e 996 para ganho de peso
- Tema: Ração/EM (energia)
- Fonte: chun:2019 p.367
- Dados: beagles de 2 anos; grupo normal com 830 kcal/dia ("necessidade diária"); grupo de ganho com 996 kcal/dia (+20%: 830 × 1,2 = 996, confere).
- Situação: **NÃO TESTÁVEL**. O artigo não informa o peso dos cães, então não dá para conferir K × PC^p.
- Onde testar: —

##### C-RA-01 — Conferir a densidade calórica do alimento e prescrever em quantidade medida
- Tema: Ração/EM
- Fonte: freeman:2011 p.5 (conferir kcal por grama, lata ou copo, principalmente se o ECC estiver fora da meta) e p.8 (usar medidor adequado, por exemplo copo de 237 ml, e fornecer quantidades medidas)
- Regra: quantidade = necessidade (kcal/dia) ÷ densidade calórica.
- Sistema: calcula a EM em kcal/g a partir da análise garantida (`RacaoService`) e a quantidade em g/dia = kcal/dia ÷ EM.
- Situação: **CONCORDANTE** (conceito). As fontes do grupo C **não trazem nenhum exemplo numérico** de EM a partir da análise garantida, então o teste numérico desse cálculo fica com outro grupo. Medidas por volume (copo, lata) não existem no sistema; seria um trabalho futuro de pouco valor.
- Onde testar: Rações → cadastrar uma ração → conferir a EM em kcal/g; na Dieta, conferir que g/dia × EM = kcal/dia.

#### Outro

##### C-OU-01 — Prevalência de sobrepeso e obesidade em São Paulo (dado de contexto)
- Tema: Outro
- Fonte: porsani:2020 p.1 (resumo) e p.4 (resultados)
- Recalculado: 285 cães, sendo 23 abaixo do peso (8,1%), 149 no ideal (52,3%), 75 com sobrepeso (26,3%) e 38 obesos (13,3%). Todos conferem. A soma bruta de sobrepeso e obesidade é 39,6%; depois da ponderação por região, 25,9 + 14,6 = **40,5%**, que é o número do resumo.
- Situação: **NÃO TESTÁVEL** (epidemiologia). Serve de motivação na monografia.
- Onde testar: —

### Grupo D: fontes da web

#### F1 · NRC (2006), *Your Dog's Nutritional Needs*

A fonte traz uma tabela de "average daily energy needs" com pesos em libras. Os valores conferem com K × PC^0,75 nos perfis do sistema, o que confirma que o folheto foi gerado pelas mesmas equações do NRC 2006.

**D-NRCD-01 · Manutenção, cão inativo (95 × PC^0,75)**
- Entrada: PC = 10/30/50/70/90 lb = 4,54/13,61/22,68/31,75/40,82 kg.
- Fonte: 296 / 674 / 989 / 1.272 / 1.540 kcal/dia.
- Sistema: 95 × PC^0,75 = 295,3 / 673,1 / 987,3 / 1.270,7 / 1.534,3.
- Diferença: −0,25 / −0,14 / −0,17 / −0,10 / −0,37%. **CONCORDANTE**

**D-NRCD-02 · Manutenção, cão ativo (130 × PC^0,75)**
- Fonte: 404 / 922 / 1.353 / 1.740 / 2.100.
- Sistema: 404,1 / 921,1 / 1.351,0 / 1.738,9 / 2.099,5.
- Diferença: +0,01 / −0,10 / −0,14 / −0,07 / −0,02%. **CONCORDANTE**

**D-NRCD-03 · Manutenção, adulto jovem ativo (140 × PC^0,75)**
- Fonte: 436 / 993 / 1.451 / 1.876 / 2.264.
- Sistema: 435,1 / 991,9 / 1.455,0 / 1.872,6 / 2.261,0.
- Diferença: −0,20 / −0,11 / +0,27 / −0,18 / −0,13%. **CONCORDANTE**

**D-NRCD-04 · Manutenção, idoso ativo (105 × PC^0,75)**
- Fonte: 327 / 745 / 1.093 / 1.407 / 1.700.
- Sistema: 326,4 / 743,9 / 1.091,2 / 1.404,5 / 1.695,8.
- Diferença: −0,20 a −0,25%. **CONCORDANTE**

**D-NRCD-05 · Gestação de cadela, da 4ª semana ao parto (K × PC^0,75 + 26 × PC)**
- Fonte: 518 / 1.274 / 1.940 / 2.570 / 3.170.
- Sistema com K = 130 e "fase final" marcada: 522,0 / 1.274,9 / 1.940,7 / 2.564,4 / 3.160,9. Diferença: +0,77 / +0,07 / +0,04 / −0,22 / −0,29%. **CONCORDANTE**
- Com K = 132 (valor da FEDIAF 2025, Tabela VII-8): +1,97 / +1,18 / +1,11 / +0,82 / +0,73%. Portanto o folheto usou 130.
- Atenção: no sistema o perfil "Cadela em Gestação" vem com K nulo, preenchido pelo usuário. Vale decidir se o padrão é 130 (NRC, folheto) ou 132 (FEDIAF). Os dois são defensáveis.

**D-NRCD-06 a 09 · Lactação de cadela (145 × PC^0,75 + PC × (24n + 12m) × L)**
- Entrada: PC = 33 lb (usar 15,0 kg) e 50 lb (usar 22,7 kg); filhotes 2/4/6/8; semanas 1–4 (L = 0,75 / 0,95 / 1,1 / 1,2).
- Conferência de uma célula: 15 kg, 2 filhotes, semana 1 = 145 × 15^0,75 + 15 × 48 × 0,75 = 1.105,2 + 540 = 1.645,2. A fonte dá 1.645.
- Diferença nas 32 células: com 15 kg e 22,7 kg, ≤ 0,1%. Com a conversão exata de libra (14,97 e 22,68 kg), fica entre −0,15 e −0,20%. **CONCORDANTE** em todas.
  - D-NRCD-06 (2 filhotes). 33 lb: 1.645 / 1.789 / 1.897 / 1.969. 50 lb: 2.328 / 2.546 / 2.709 / 2.818.
  - D-NRCD-07 (4 filhotes). 33 lb: 2.185 / 2.473 / 2.689 / 2.833. 50 lb: 3.146 / 3.581 / 3.909 / 4.127.
  - D-NRCD-08 (6 filhotes, n = 4 e m = 2). 33 lb: 2.455 / 2.815 / 3.084 / 3.265. 50 lb: 3.555 / 4.100 / 4.509 / 4.782.
  - D-NRCD-09 (8 filhotes, n = 4 e m = 4). 33 lb: 2.725 / 3.157 / 3.481 / 3.697. 50 lb: 3.964 / 4.618 / 5.109 / 5.437.
- Os casos de 6 e 8 filhotes confirmam a regra n = min(filhotes, 4) e m = filhotes − 4 usada no código.

**D-NRCD-10 · Crescimento, filhote de 10 lb que chegará a 33 lb**
- Entrada: PC = 4,536 kg; PC adulto = 14,969 kg; p = 0,303.
- Fonte: 990 kcal/dia.
- Sistema: 130 × 4,536^0,75 × 3,2 × (e^(−0,87 × 0,303) − 0,1) = 404,1 × 3,2 × 0,6683 = 864,0 kcal/dia (−12,7%).
- **DIVERGENTE.** Não foi possível reproduzir o 990 com a equação do NRC. Para dar 990 seria preciso PC adulto ≈ 27,4 kg ou PC atual ≈ 6,5 kg. É provável que o folheto tenha um erro ou use outro critério. Não usar como gabarito. O caso D-FUK-01 cobre o crescimento canino com uma fonte que concorda.

#### F2 · NRC (2006), *Your Cat's Nutritional Needs*

**D-NRCG-01 · Gata magra (100 × PC^0,67)**
- Entrada: 5/10/15/20 lb = 2,268/4,536/6,804/9,072 kg.
- Fonte: 170 / 280 / 360 / 440.
- Sistema: 173,1 / 275,4 / 361,4 / 438,2. Diferença: +1,8 / −1,6 / +0,4 / −0,4%.
- **CONCORDANTE (na precisão da fonte):** a tabela arredonda para dezenas, e os valores do sistema caem no mesmo arredondamento. No teste automatizado, use tolerância de ±5 kcal ou só os pesos de 15 e 20 lb.

**D-NRCG-02 · Gata com sobrepeso (130 × PC^0,40)**
- Fonte: 180 / 240 / 280 / 310.
- Sistema: 180,4 / 238,0 / 279,9 / 314,1. Diferença: +0,2 / −0,8 / −0,03 / +1,3%.
- **CONCORDANTE (na precisão da fonte).**

**D-NRCG-03 · Gata lactante, 4 filhotes, pico (semanas 3–4, L = 1,2)**
- Fonte: 336 / 603 / 851 / 1.091.
- Sistema: 100 × PC^0,67 + 60 × PC × 1,2 = 336,4 / 602,0 / 851,2 / 1.091,4. Diferença: +0,11 / −0,17 / +0,03 / +0,03%.
- **CONCORDANTE.** Confirma C = 60 para 3–4 filhotes e o L de pico.

**D-NRCG-04 · Gata adulta de 9 lb "consumindo 250 kcal"** (referência das tabelas de nutrientes)
- Sistema: 100 × 4,082^0,67 = 256,6 kcal (+2,6%).
- **DIVERGENTE (leve).** O folheto usa 250 como número redondo de referência, não como resultado de cálculo. Não usar como gabarito.

**D-NRCG-05 · Filhote após o desmame, 5 lb: 200 kcal**
- A fonte não informa o peso adulto esperado, então não dá para aplicar 6,7 × (e^(−0,189p) − 0,66). Para chegar a 200 kcal seria preciso p ≈ 0,97, o que não faz sentido para um filhote. **NÃO TESTÁVEL.**

#### F3 e F4 · WSAVA, tabelas de calorias (2020)

**D-WSG-01 · Gato adulto em ECC ideal, 1 a 7 kg**
- Fonte (faixas): 1,0 kg 100–130; 1,5 kg 130–150; 2,0 kg 160–170; 2,5 kg 180–190; 3,0 kg 200–210; 3,5 kg 215–230; 4,0 kg 225–250; 4,5 kg 240–270; 5,0 kg 250–290; 5,5 kg 260–310; 6,0 kg 265–330; 6,5 kg 275–350; 7,0 kg 280–370.
- Sistema: os limites da faixa são o menor e o maior entre 100 × PC^0,67 (magro) e 130 × PC^0,4 (obeso). As curvas se cruzam perto de 2,3 kg.
  - 1,0 kg: 100,0 e 130,0 (0%).
  - 4,0 kg: 226,3 e 253,2 (+0,6 e +1,3%).
  - 6,5 kg: 274,9 e 350,5 (−0,05 e +0,13%).
  - Maior desvio: 2,5 kg, limite inferior 184,8 contra 180 (+2,65%), por causa do arredondamento a 5–10 kcal.
- **CONCORDANTE (na precisão da fonte).** Bons pontos para teste com tolerância de 1%: 1,0, 3,5, 6,0 e 6,5 kg.

**D-WSD-01 · Cão adulto, limite superior da faixa (2 a 49 kg)**
- Fonte (exemplos): 2 kg 140–177; 10 kg 470–590; 20 kg 790–993; 30 kg 1.080–1.346; 40 kg 1.340–1.670; 49 kg 1.560–1.945.
- O limite superior é 105 × PC^0,75 em 47 dos 48 pesos (≤ 1%). Exemplos do sistema: 10 kg 590,5; 30 kg 1.346,0; 49 kg 1.944,6. Isso equivale ao perfil "idoso ativo/terra-nova" (105) do sistema.
- O único fora é 31 kg (1.397, quando 105 × 31^0,75 = 1.379,5). Parece erro de digitação da tabela, porque o valor rompe a progressão entre 30 e 32 kg.
- **CONCORDANTE** com o perfil K = 105.

**D-WSD-02 · Cão adulto, nota de rodapé da tabela**
- A nota diz que a tabela usa ativo = 130 × PC^0,75 e inativo = 95 × PC^0,75. Mas os valores impressos correspondem a ≈ 84 e 105 × PC^0,75.
  - 10 kg: 95 daria 534 e 130 daria 731; a tabela traz 470–590.
  - O limite inferior fica 12–14% abaixo de 95 × PC^0,75, e o superior 22–24% abaixo de 130 × PC^0,75.
- **DIVERGENTE** (inconsistência interna da fonte). A WSAVA parece ter aplicado um desconto de cerca de 20% na atualização de 2020 sem corrigir a nota. Não usar a nota como gabarito. Se for citar a tabela, citar os valores, que concordam com 105.

#### F5 · Calvez et al. (2019), PLoS ONE, com planilhas S1–S5

Composição (S1, % na matéria natural): umidade, PB, EE, FB, MM, e também FDT e EB medida. EM (S2 a S5): medida, Atwater modificado, NRC 2006 com FB e EB predita (a fórmula do sistema) e outras variantes.

**D-CAL-01 · 182 rações secas para cães, alimento por alimento (EB, CDE, ED, EM, Atwater)**
- EB predita: o sistema reproduz a coluna "GE predicted" nas 182 rações (diferença 0,000%).
- EM NRC (FB, EB predita): 180 de 182 com diferença ≤ 1%. Quase todas são idênticas até a primeira casa decimal.
- Atwater: 180 de 182 ≤ 1%. As exceções são DD20 e DD64, que têm inconsistência interna na planilha (EB concorda, EM não).
- Exemplos para o teste (fonte = sistema):

| Código | Umid. | PB | EE | FB | MM | EB (kcal/kg) | CDE (%) | ED | EM NRC | Atwater | EM medida |
|---|---|---|---|---|---|---|---|---|---|---|---|
| DD1 | 7,0 | 23,7 | 13,4 | 3,0 | 6,3 | 4.644,1 | 86,587 | 4.021,2 | **3.774,7** | **3.599,5** | 3.788,1 |
| DD2 | 7,1 | 26,9 | 16,3 | 3,0 | 6,4 | 4.840,8 | 86,582 | 4.191,3 | **3.911,5** | **3.737,5** | 3.784,6 |
| DD4 | 7,4 | 25,2 | 11,4 | 4,5 | 9,0 | 4.435,0 | 84,251 | 3.736,5 | **3.474,4** | **3.338,5** | 3.551,8 |

- **CONCORDANTE.**

**D-CAL-02 · 104 rações secas para gatos**
- EB: igual em 104 de 104 (diferença máxima 0,09%).
- EM NRC (gato: 87,9 − 0,88·FB_MS; −0,77·PB): 104 de 104 ≤ 1% (pior caso 0,21%).
- Atwater: 104 de 104 ≤ 0,36%.

| Código | Umid. | PB | EE | FB | MM | EB | CDE | ED | EM NRC | Atwater | EM medida |
|---|---|---|---|---|---|---|---|---|---|---|---|
| CD1 | 5,7 | 33,6 | 15,3 | 4,4 | 7,1 | 4.923,7 | 83,794 | 4.125,8 | **3.867,0** | **3.663,0** | 3.976,1 |
| CD2 | 6,7 | 39,5 | 11,3 | 5,28 | 8,1 | 4.724,1 | 82,920 | 3.917,2 | **3.613,1** | **3.362,2** | 3.704,9 |
| CD3 | 8,3 | 36,8 | 16,2 | 2,5 | 7,0 | 4.920,1 | 85,501 | 4.206,7 | **3.923,4** | **3.687,0** | 3.936,1 |

- **CONCORDANTE.**

**D-CAL-03 · 25 rações úmidas para cães**
- EB: igual (0,000%).
- EM NRC: o sistema dá valores 8–26% menores que os publicados em todas as 25. Exemplo DW1 (umid. 79,7; PB 10,2; EE 5,2; FB 1,5; MM 1,6): sistema 866,0 kcal/kg, fonte 1.063,0, EM medida 912,0.
- Diagnóstico refeito: a coluna publicada é reproduzida com diferença de 0,00% quando se usa (a) a FB na matéria natural, e não na MS, no CDE, e (b) a correção de proteína 1,04 × PB% sem o fator 10 (kcal/100 g contra kcal/kg). Para rações secas o efeito é pequeno, mas com 80% de umidade fica grande.
- O sistema aplica a equação do NRC corretamente (FB na MS). Inclusive, chega mais perto da EM medida (866 contra 912) que o valor publicado.
- **DIVERGENTE** (erro de cálculo na planilha da fonte). Bom caso para documentar no texto que o sistema calcula FB na MS, como o NRC pede.

**D-CAL-04 · 24 rações úmidas para gatos**
- Mesmo padrão do D-CAL-03 (a hipótese reproduz a fonte com diferença ≤ 0,04%). Exemplo CW1 (79,7; 10,8; 3,6; 1,0; 1,2): sistema 875,1, fonte 989,9, medida 894,0.
- **DIVERGENTE** (erro da fonte).

**D-CAL-05 · Médias por grupo, rações secas (Tabelas 1 a 3 do artigo)**
- Cão seco (n = 182): umid. 7,4; PB 26,8; EE 16,0; FB 3,3; MM 6,1. Fonte: NRC 3.871 e Atwater 3.705. Sistema: 3.874 (+0,09%) e 3.712 (+0,19%).
- Gato seco (n = 104): 6,2; 34,0; 15,4; 4,3; 6,9. Fonte: NRC 3.874 e Atwater 3.666. Sistema: 3.867 (−0,18%) e 3.661 (−0,14%).
- **CONCORDANTE.** Ressalva: é a fórmula aplicada à média, não a média das EM. Só funciona porque a fórmula é quase linear quando a umidade é parecida. Para úmidas não vale; veja D-CAL-03 e 04.

**D-CAL-06 · Atwater modificado das rações úmidas**
- O sistema difere da fonte em até 8,3% (cão) e 10,3% (gato). Pela conta reversa, a fonte calculou o ENN com a FDT no lugar da FB (ENN = 100 − PB − EE − FDT − MM − umidade). O sistema usa FB, como faz a AAFCO (F8).
- **DIVERGENTE** (critério da fonte).

#### F6 · Fukuda (2024), monografia UFU

**D-FUK-01 · Crescimento, Labrador com 8 semanas**
- Entrada: PC(t) = 28,1 / (1 + e^(−0,137 (t − 18,6))) (Hawthorne et al., 2004); t = 8 → PC = 5,330 kg; PC adulto = 28,1 kg; p = 0,1897.
- Fonte: 1.091,29 kcal/dia (NRC 2006).
- Sistema: 130 × 5,330^0,75 × 3,2 × (e^(−0,87 × 0,1897) − 0,1) = 1.091,31. Diferença +0,002%. **CONCORDANTE**

**D-FUK-02 · Crescimento, Labrador com 24 semanas (pico)**
- Entrada: PC = 19,022 kg; p = 0,677.
- Fonte: 1.723,64. Sistema: 1.723,72 (+0,005%). **CONCORDANTE**
- Outros pontos da mesma curva, para teste (sistema): semana 12 → 1.354,5; 16 → 1.563,2; 20 → 1.684,0; 28 → 1.715,7; 40 → 1.649,6; 52 → 1.625,8.

**D-FUK-03 a 05 · EM de rações secas para filhotes (NRC, cão)**
- A tabela diz "% na MS", mas o ENN foi calculado subtraindo a umidade. Ou seja, os números são da matéria natural, com umidade = 100 − MS.

| Caso | Ração | Umid. | PB | EE | FB | MM | ENN | Fonte EM | Sistema EM | Dif. |
|---|---|---|---|---|---|---|---|---|---|---|
| D-FUK-03 | Superpremium | 6,14 | 33,39 | 15,80 | 2,74 | 7,57 | 34,36 | 3.938,00 | 3.925,29 | −0,32% |
| D-FUK-04 | Premium | 7,09 | 28,89 | 11,26 | 3,81 | 8,73 | 40,22 | 3.567,60 | 3.548,54 | −0,53% |
| D-FUK-05 | Específico de raça | 7,19 | 29,14 | 13,31 | 3,01 | 8,13 | 39,22 | 3.732,42 | 3.716,51 | −0,43% |

- **CONCORDANTE.** A pequena diferença vem de a autora ter usado a FB tal qual no CDE (91,2 − 1,43 × FB). Com isso a fonte é reproduzida exatamente (3.937,9 / 3.567,3 / 3.732,0). O sistema usa FB/MS, como o NRC pede.

**D-FUK-06 · Crescimento pela FEDIAF 2021 por faixas (210/175/140 kcal × PC^0,75 até 50%, 50–80% e 80–100% do peso adulto) e pela equação de Klein (2019)**
- O sistema não tem esses modelos. **NÃO TESTÁVEL** (fica como referência para a discussão: com essas equações, a necessidade das semanas 8–16 fica em ~77% da do NRC).

#### F7 · Asaro et al. (2017), *Veterinary Sciences* (gatos)

Composição na MS, convertida para matéria natural (× (1 − umidade)).

**D-ASA-01 · Dieta "HighPGR"** (umid. 7,16; MS: PB 38,02; EE 10,83; FB 1,17; MM 6,36)
- Fonte: NRC 3.778 kcal/kg. Sistema: 3.778 (0,0%). **CONCORDANTE**

**D-ASA-02 · "MediumPGR"** (6,76; 35,86; 20,02; 1,78; 6,31)
- Fonte: 4.301. Sistema: 4.151 (−3,5%). **DIVERGENTE**

**D-ASA-03 · "LowPGR"** (5,31; 42,06; 20,42; 2,58; 6,38)
- Fonte: 4.413. Sistema: 4.229 (−4,2%). **DIVERGENTE**
- Nos casos 02 e 03 a soma dos nutrientes "na MS" não fecha 100%, e o ENN publicado não confere. É provável que a tabela misture bases. Não usar como gabarito.

**D-ASA-04 · Atwater modificado das 3 dietas**
- Fonte: 3.752 / 4.081 / 4.137. Sistema: 3.507 / 3.933 / 3.984 (−6,5 / −3,6 / −3,7%). **DIVERGENTE** (mesma inconsistência).

#### F8 · AAFCO, *Calorie Content*

**D-AAF-01 · Atwater modificado, média de 4 lotes**
- Entrada: PB 24,80; EE 14,58; FB 3,88; umidade 8,48; MM 3,10 (% na matéria natural). ENN = 45,16 (a fonte imprime 45,18, calculado das médias sem arredondar).
- Fonte: 3.688 kcal/kg. Conta: (3,5 × 24,80 + 8,5 × 14,58 + 3,5 × 45,18) × 10 = 3.688,6.
- Sistema: 3.687,9 (−0,002%). **CONCORDANTE**
- Referência extra (a fonte não traz): o sistema daria EM NRC cão = 3.824,2 kcal/kg (EB 4.794,8; CDE 85,14; ED 4.082,1).

#### F9 · Flanagan et al. (2017), cães

**D-FLC-01 · Peso-alvo a partir do ECC (escala 9)**
- Regra da fonte: peso-alvo = peso atual ÷ 1,2 (ECC 7), ÷ 1,3 (ECC 8) ou ÷ 1,4 (ECC 9). Isso supõe 10% de excesso por ponto acima de 5. Exemplo: 30 kg em ECC 7 → 25,0 kg; 30 kg em ECC 9 → 21,4 kg.
- **NÃO TESTÁVEL** (o sistema não calcula peso ideal pelo ECC). É a fonte primária aberta mais direta para o item 4 da busca, caso essa função seja implementada.

**D-FLC-02 · Energia inicial no emagrecimento**
- Fonte: 80 kcal (macho inteiro), 70 kcal (macho castrado e fêmea inteira) e 60 kcal (fêmea castrada) × PCalvo^0,75. Média em 12 semanas: 63 ± 10,2 kcal/kg^0,75. Exemplo: alvo de 25 kg → 894,4 / 782,6 / 670,8 kcal/dia.
- Sistema, com K = 130 × alvo^0,75: branda 1.017,4; moderada 872,1; severa 726,7.
- 60 kcal equivale a 46% de 130, abaixo do nível severo. 80 kcal (62%) fica perto do moderado, com −2,5%.
- **DIVERGENTE.** A fonte usa restrições mais fortes e diferentes por sexo. Para reproduzir no sistema, é preciso K customizado (por exemplo, K = 120 com severa 50% dá 60).

**D-FLC-03 · Ritmo semanal de perda**
- Fonte: meta de 1–3%/semana, com ajuste de ±10% da energia fora dessa faixa. Média real: 0,9 ± 0,45%/semana.
- Sistema: níveis de 1 / 1,5 / 2%/semana e alerta acima de 2%.
- **DIVERGENTE** na faixa de 2–3%, que a fonte aceita e o sistema marca como prejudicial. A média real de 0,9% fica abaixo da projeção branda do sistema. Bom argumento para a discussão: a projeção do sistema é otimista.

#### F10 · Flanagan et al. (2018), gatos

**D-FLG-01 · Peso-alvo a partir do ECC:** mesmos divisores (1,2 / 1,3 / 1,4). **NÃO TESTÁVEL.**

**D-FLG-02 · Energia: 53 kcal × PCalvo^0,711**
- Exemplo: gato de 6 kg em ECC 8 → alvo 4,615 kg → 157,2 kcal/dia.
- Sistema (100 × alvo^0,67 × fração): branda 195,0; moderada 167,2; severa 139,3.
- O expoente 0,711 não existe no sistema. **NÃO TESTÁVEL** (se fosse comparado, ficaria entre a moderada e a severa).

**D-FLG-03 · Ritmo semanal:** meta de 0,5–2%/semana; média real de 0,8 ± 0,50%/semana. O limite superior coincide com o alerta de >2% do sistema. **CONCORDANTE** no limite superior. O limite inferior de 0,5% fica abaixo do nível brando do sistema (1%).
> **Situação hoje:** DIVERGENTE (mantida). Divergente (mantida) desde 22/11/2026, com o alerta do gato acima de 1%; era concordante.

#### F11 · PremieRpet (77 cães, Brasil)

**D-PRE-01 · NEPP = 70 × PM^0,75, com PM = 80% do peso atual**
- Exemplo: cão de 20 kg → PM 16 kg → 70 × 8 = 560 kcal/dia.
- Sistema com K = 130 e alvo de 16 kg: branda 728; moderada 624; severa 520. O fator 70 equivale a 53,8% de 130, entre o moderado e o severo.
- **DIVERGENTE** (nível de restrição diferente; dá para reproduzir com K customizado).

**D-PRE-02 · Faixa de perda semanal: TSPP mínima = 10 g por kg do peso atual e máxima = 20 g/kg**
- Isso equivale a 1–2%/semana, a mesma faixa dos níveis do sistema (1% branda, 2% severa), e a fonte também corrige quando passa de 2%. **CONCORDANTE**

**D-PRE-03 · Fator ajustado por dia de programa: fator = −0,08 × dias + 70**
- Exemplo da fonte: dia 18 → 68,56. Pela regressão original (−0,079x + 69,53), o resultado seria 68,11.
- O sistema mantém a energia fixa até o alvo. **NÃO TESTÁVEL** (conta só aritmética).

#### F12 · Lustoza, Silva e Cunha (2015), relato de caso

**D-LUS-01 · Grau de excesso de peso**
- Entrada: peso de 2,1 kg; peso ideal de 1,4 kg.
- Fonte: "42,8% acima do ideal". Conta: 0,7/1,4 = 50% acima do ideal (ou 33,3% do peso atual). O 42,8% só sai com 2,0 kg (0,6/1,4).
- O sistema não calcula o excesso. **NÃO TESTÁVEL** (registrar como exemplo de conta inconsistente na literatura).

**D-LUS-02 · Ritmo de perda planejado e realizado**
- Planejado: perder 0,7 kg em 16 semanas. Isso dá 2,08% por semana do peso inicial (linear), ou 2,50%/semana composto, já que (1,4/2,1)^(1/16) = 0,9750.
- Realizado: 0,72 kg em 8 semanas, de 2,1 para 1,38 kg, ou 5,1%/semana composto.
- Sistema: os dois ritmos passam de 2%/semana e seriam marcados como prejudiciais. No plano severo (2%/sem) do sistema, em 15 semanas o cão chegaria a 2,1 × 0,98^15 = 1,55 kg. Para chegar a 1,4 kg seriam precisas ~20 semanas.
- **DIVERGENTE** (a conduta da fonte é mais agressiva). Bom caso negativo para testar o alerta.

#### F13 · Merck Veterinary Manual (Sanderson, 2023/2024)

**D-MSD-01 · Cão adulto castrado de 10 kg**
- Fonte (fórmula, sem exemplo): MER = 1,6 × 70 × PC^0,75 = 1,6 × 393,6 = 629,8 kcal/dia. Também lista 1,8 × RER (inteiro), 1,4 × RER (propenso à obesidade) e 1,2 / 1,4 / 1,0 × RER para gatos.
- Sistema (NRC): 130 × 10^0,75 = 731,0 (ativo) ou 95 × 10^0,75 = 534,2 (inativo). O valor do Merck fica entre os dois.
- **DIVERGENTE** (modelo diferente: RER × fator contra K × PC^0,75). Serve para mostrar, na discussão, que existem dois esquemas na literatura e que o sistema segue o do NRC/FEDIAF.

#### F14 · *Veterinary Nursing Journal* (BVNA), 2022

**D-BVN-01 · Lactação de cadela com 5–8 filhotes**
- A fonte imprime 145 × PC^0,75 + (96 + 12n) × PC × L, com n = número de filhotes. A FEDIAF 2025 (Tabela VII-8, conferida no PDF local) e o sistema usam [96 + 12 (n − 4)].
- Exemplo: cadela de 20 kg com 6 filhotes na semana 3 (L = 1,1): FEDIAF/sistema = 145 × 9,457 + 120 × 20 × 1,1 = 4.011,3; pela fórmula da BVNA = 5.067,3 (+26%).
- **DIVERGENTE** (erro de transcrição na fonte secundária). Ela também diz "0–5 semanas" na gestação, enquanto a FEDIAF diz "primeiras 4 semanas". Não citar a BVNA para essas fórmulas.

**D-BVN-02 · Gata: gestação 140 × PC^0,67; lactação 100 × PC^0,67 + 18/60/70 × PC × L (L = 0,9 / 0,9 / 1,2 / 1,2 / 1,1 / 1,0 / 0,8)**
- Coincide termo a termo com o sistema. **CONCORDANTE** (só a fórmula, sem exemplo numérico).

#### F15 · Klein et al. (2019)

**D-KLE-01 · Equação do NRC para crescimento em MJ**
- Fonte: ME (MJ) = 0,544 × PC^0,75 × 3,2 × (e^(−0,87p) − 0,1). Como 0,544/0,004184 = 130,02, a equação equivale à do sistema com K = 130.
- Exemplo: filhote de 10 kg com adulto previsto de 30 kg dá 6,346 MJ = 1.516,7 kcal; o sistema dá 1.516,5 (0,01%).
- **CONCORDANTE.**

**D-KLE-02 · Equação preditiva de Klein: ME (MJ) = (1,063 − 0,565 × p) × PC^0,75**
- Mesmo exemplo: 4,92 MJ = 1.175,6 kcal (78% do NRC).
- **NÃO TESTÁVEL** (o sistema não tem essa equação). Fica como referência: a ingestão real de 493 filhotes foi de 78% (8–17 semanas) e 83% (17–26 semanas) do NRC.

#### F16 · Putarov (FCAV-Unesp), slides de aula

**D-PUT-01 · Conferência das fórmulas**
- Os slides trazem a mesma tabela de K (200 / 180 / 140 / 130 / 105 / 95), gato 100 × PC^0,67 (ECC ≤ 5) e 130 × PC^0,4 (ECC > 5), gestação de cadela NEM + 26 × PV com NEM = 130, gata gestante 140 × PC^0,67, lactação com os mesmos L e a definição "m = filhotes entre 4 e 8", e o crescimento 3,2 (…) / 6,7 (…).
- **CONCORDANTE** (fórmulas). Detalhe: no slide de filhote de gato aparece "NEM = 130 × P^0,75", copiado do slide de cão, mas a equação do slide usa 100 × PCa^0,67, que é a do sistema.
- É útil como fonte brasileira de aula que associa o perfil do gato ao ECC (≤ 5 ou > 5).
