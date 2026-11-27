# Plano: gráfico de evolução do ECC (RF70)

Rascunho de 26/11/2026, feito na sessão da monografia. Decisões e plano de execução fechados em 27/11/2026. A sessão de código deve:
1. completar o levantamento;
2. tomar as decisões da seção 3 com o iury, usando a skill `grill-me-imperium`;
3. fechar o plano de execução.

Use as skills `contexto` e `tarefa` (sempre) e `frontend`, `backend` e `testes` (no plano). Sem commit nem push: os commits são do iury. Não altere a monografia; a seção 6 lista o impacto, que outra sessão aplica com a skill `escrita-monografia`.

## 1. Objetivo

Implementar o RF70, "gráfico de evolução do ECC". Hoje ele é um dos 3 requisitos não implementados, ao lado do RF30 (lembretes ao tutor) e do RF71 (ECC por imagem). O documento de requisitos está na v1.4, no Google Docs, editado em 26/11/2026. O texto exato do RF70 (descrição, perfis e prioridade) deve ser lido no documento, com o iury, antes de decidir o escopo.

## 2. Levantamento (feito em 26/11/2026, `main` em `2c53f0b`)

### Dados
- O ECC fica na avaliação: `Avaliacao.CondicaoCorporal` (enum `CondicaoCorporal`, 1 a 9, anulável).
- O animal guarda o ECC atual (`Animal.CondicaoCorporal`).
- O rótulo depende da espécie (`CondicaoCorporalRotulo.Obter`): o ponto 4 é "Ideal" no cão e "Magro" no gato. Na WSAVA, o ideal é 4–5 no cão e só 5 no gato.
- O ECC é **obrigatório no gato e opcional no cão** (seletor de ECC, commit `60d5a26`). A série do cão pode ter lacunas.
- O histórico do acompanhamento (`AcompanhamentoDto`) já traz, por consulta, `dataConsulta`, o `status` e `avaliacao.condicaoCorporal` (`AvaliacaoDetalhadoDto`, int?), `peso` e `pesoIdeal`.
  - **Hipótese:** não é preciso mudar o backend. Confirmar.

### Tela
- O acompanhamento (`frontend/src/features/Clinica/AnimaisDaClinica/Acompanhamento/Acompanhamento.jsx`) tem duas colunas a partir de `xl`:
  - na lateral fixa, a `FichaGeralAnimal` (dados do paciente, "ECC atual", peso atual, dieta recente);
  - na principal, a `ListaConsultasCards`.
  - Abaixo de `xl`, uma coluna só, com a ficha em cima.
- Não há gráfico de peso nem de ECC na tela.
- Há um gráfico de peso por semana só no emagrecimento: `components/Dieta/components/GraficoPesoSemana.jsx`, com Recharts, estimado × real e `ReferenceLine` do alvo.
- **Código morto:** `components/GraficoEvolucaoPeso.jsx` está todo comentado e usa `@ant-design/charts`, que não está instalado. Decidir se ele sai.

### Biblioteca e exportação
- **Biblioteca:** `recharts` ^3.10.1 já está no `package.json`. Não precisa de dependência nova.
- **Cores:** `theme/colors.js` tem `colors.grafico.real` e `colors.grafico.alvo`.
- **Exportação** (commit `c1b7d72`, plano em `exportacao-dados.md`):
  - o PDF e o Excel do paciente já trazem a tabela de avaliações com a coluna ECC e um gráfico de **peso** (`montarExportacaoAnimal.js`);
  - o gráfico só entra com duas ou mais avaliações, não canceladas e em ordem cronológica, desenhado por `GraficoExportacao.jsx` (`renderizarGraficoPng`);
  - a seção 8.3 desse plano diz que o gráfico do ECC ficou de fora de propósito.

## 3. Decisões (entrevista de 27/11/2026, skill `grill-me-imperium`)

Levantamento completado em 27/11/2026 (`main` em `2c53f0b`):
- **Backend não muda.** `AvaliacaoDetalhadoDto.CondicaoCorporal` (int?) já vem por consulta no `historico-completo`, ordenado da mais recente para a mais antiga (`AnimalRepository.cs:153`).
- A rota `/clinica/animais/acompanhamento/:id` não tem `RotaPorPermissao` (`App.js:119`): os 4 perfis veem a tela.
- A exportação aceita **um** gráfico só (`conteudo.grafico`, usado em `gerarPdf.js`, `gerarExcel.js`, que cria uma aba "Gráfico", e `useExportacao.js`).
- `colors.ecc.ideal` já existe; os rótulos por espécie saem de `rotuloEcc` / `DESCRICOES_ECC` (`exportacao/rotulosExportacao.js`).
- **RF70 no documento v1.4:** prioridade Média, "Gerar gráfico de escore de condição corporal", "Mostrar em gráfico a variação do ECC nas últimas avaliações", perfil Gestor e Veterinário.

| Decisão | Escolha | Motivo |
|---|---|---|
| Onde mostrar | Cartão "Evolução" abaixo da `FichaGeralAnimal`, na coluna lateral | Sempre à vista, perto do "ECC atual" |
| Conteúdo | Dois gráficos: ECC e peso (peso + peso ideal) | Pedido do iury; o peso já tem série na exportação |
| Arranjo | Um cartão com `Segmented` ECC \| Peso, ECC aberto por padrão | Altura de um gráfico só; a lateral é sticky em `xl` |
| Faixa ideal | `ReferenceArea` por espécie: cão 4–5 (de 3,5 a 5,5), gato 5 (de 4,5 a 5,5), cor `colors.ecc.ideal` translúcida; eixo Y fixo 1–9; dica com `rotuloEcc` | WSAVA; a faixa de meio ponto evita área de altura zero no gato |
| Eixo do tempo | Proporcional à data (eixo numérico em timestamp, rótulo `dd/mm/aaaa`), **na tela e na exportação** | Mostra o intervalo real; tela e arquivo com o mesmo desenho |
| Quais avaliações | Todas as não canceladas; o ECC só as com ECC (cão sem ECC fica fora do ECC e entra no peso) | Mesma regra da exportação |
| Mínimo | 2 pontos por gráfico; com menos, aviso curto no lugar do gráfico | Um ponto solto não mostra evolução |
| Perfis | Todos os que veem o acompanhamento | Só leitura de dado que todos já veem; o RF70 passa a "Todos" |
| Exportação | Gráfico do ECC no PDF e no Excel, ao lado do de peso | Pedido do iury; exige generalizar `grafico` → `graficos[]` |
| Requisitos | Ampliar o RF70 ("gráficos de evolução do ECC e do peso", perfil Todos) na v1.5 | Não muda numeração nem contagens (69 de 71) |
| Código morto | Apagar `components/GraficoEvolucaoPeso.jsx` (permissão dada) | Substituído pelo novo componente |
| Lógica | Função pura que monta as séries (tela e exportação), testada com Jest; componente fino com Recharts | Padrão do núcleo da exportação |

## 4. Plano de execução

Sem backend e sem migration. Arquivos relativos a `frontend/src/features/Clinica/AnimaisDaClinica/Acompanhamento/`.

1. **Função pura** `components/Evolucao/seriesEvolucao.js`:
   - `montarSeriesEvolucao(historico)` → `{ ecc: [{ x, data, ecc, rotulo }], peso: [{ x, data, peso, pesoIdeal }] }`, a partir de `historico.consultas`: tira canceladas e sem avaliação, ordena por data crescente, `x` = timestamp; no ECC, só avaliações com ECC e rótulo por espécie (`rotuloEcc`).
   - `faixaIdealEcc(especie)` → `{ y1, y2 }` (cão 3,5–5,5; gato 4,5–5,5).
   - Teste `seriesEvolucao.test.js`: gato com todos os ECC, cão com lacunas (fora do ECC, dentro do peso), cancelada e sem avaliação fora, ordem das datas, rótulo do 4 por espécie (Ideal × Magro), faixa por espécie, histórico vazio.
2. **Componente de gráfico** `components/Evolucao/GraficoEvolucao.jsx` (Recharts, `ResponsiveContainer`, padrão visual de `GraficoPesoSemana.jsx`): `tipo="ecc"` (Y 1–9, ticks inteiros, `ReferenceArea`) ou `tipo="peso"` (peso em `colors.grafico.real`, peso ideal tracejado em `colors.grafico.alvo`); X numérico `type="number" scale="time" domain={["dataMin","dataMax"]}` com `formatarDataBR`; poucos ticks para caber em 300 px.
3. **Cartão** `components/Evolucao/CartaoEvolucao.jsx`: `Card` "Evolução" + `Segmented` ECC | Peso; aviso "São necessárias duas avaliações para ver a evolução" quando a série escolhida tem menos de 2 pontos. Teste `CartaoEvolucao.test.jsx` (mock do `ResponsiveContainer` se o jsdom não der tamanho): mostra o gráfico com 2+ pontos, aviso com menos, troca de aba.
4. **Tela** `Acompanhamento.jsx`: o cartão dentro da div sticky, abaixo da ficha (`flex flex-col gap-6`). Abaixo de `xl`, fica entre a ficha e as consultas.
5. **Exportação**:
   - `GraficoExportacao.jsx`: aceitar `eixoX: "data"` (X numérico com `formatarDataBR`), `dominioY` fixo, `ticksY` e `faixa` (`ReferenceArea` com rótulo "Faixa ideal").
   - `montarExportacaoAnimal.js`: usar `montarSeriesEvolucao`; trocar `grafico` por `graficos: [peso, ecc]` (cada um só com 2+ pontos); o gráfico de peso passa a ter eixo proporcional.
   - `montarExportacaoDieta.js`: devolver `graficos: [grafico]` (sem mudar o desenho), para um caminho só.
   - `useExportacao.js`: renderizar cada gráfico num PNG (falha de um não derruba o arquivo).
   - `gerarPdf.js`: uma seção por gráfico (`montarPdfAnimal` / `montarPdfDieta` recebem a lista).
   - `gerarExcel.js`: uma aba por gráfico ("Gráfico peso", "Gráfico ECC"; na dieta continua "Gráfico"), com a tabela da série (data + valores; no ECC, também o rótulo).
   - Atualizar `montarExportacaoAnimal.test.js`, `montarExportacaoDieta.test.js`, `gerarArquivos.test.js`, `useExportacao.test.js` e a fixture.
6. **Apagar** `components/GraficoEvolucaoPeso.jsx`.
7. **Verificação:** `npm run build` em `frontend/` sem warnings novos; `make test-frontend` (anotar números antes e depois). `make test` não é necessário (backend não muda), mas rodar se o iury quiser os números da monografia atualizados.
8. **Teste visual** (skill `teste-visual`), com dados fictícios no banco local: um gato e um cão com 3–4 avaliações e ECC variando, o cão com uma avaliação sem ECC e uma consulta cancelada, intervalos desiguais. Conferir em `xl` (inclusive se a lateral sticky cabe numa tela de notebook), `lg` e celular; exportar o PDF e o Excel e conferir os dois gráficos. Avisar ao iury os dados criados.
9. **Requisitos v1.5** (permissão dada pelo iury): RF70 com o nome e a descrição ampliados, perfil "Todos" e marcado como implementado; linha no histórico de versões.

## 5. Critérios de pronto

- O cartão "Evolução" aparece abaixo da ficha, com ECC e peso, faixa ideal certa por espécie e eixo proporcional à data; com menos de 2 pontos, mostra o aviso.
- O cão com ECC opcional não quebra o gráfico.
- O PDF e o Excel do paciente trazem os dois gráficos; a exportação da dieta não muda.
- `npm run build` ok; `make test-frontend` passa com os testes novos; números anotados.
- O RF70 está atualizado na v1.5 do documento de requisitos.

## 5.1 Riscos

- **Lateral sticky alta:** ficha + cartão podem passar da altura da tela em notebook (a lateral não rola em `xl`). Se acontecer no teste visual, limitar a lateral (`xl:max-h-[calc(100vh-…)] xl:overflow-auto`) ou recolher o painel da ficha.
- **Mudança no gráfico de peso exportado:** passa a ter eixo proporcional; o PDF já exportado antes fica diferente do novo (esperado).
- **Datas iguais:** duas avaliações no mesmo dia ficam sobrepostas no eixo proporcional (aceito).

## 5.2 Estado da execução (27/11/2026)

Implementado no working tree, sem commit, na `main`:
- Novos: `components/Evolucao/seriesEvolucao.js` (+ teste), `GraficoEvolucao.jsx`, `CartaoEvolucao.jsx` (+ teste).
- Alterados: `Acompanhamento.jsx` (cartão abaixo da ficha; lateral sticky limitada a `100dvh-145px` com rolagem própria, porque em 1366×768 o cartão ficava cortado), `exportacao/` (`GraficoExportacao.jsx`, `montarExportacaoAnimal.js`, `montarExportacaoDieta.js`, `useExportacao.js`, `gerarPdf.js`, `gerarExcel.js` e os testes) e a skill `frontend` (exportação com `graficos[]`).
- Apagado: `components/GraficoEvolucaoPeso.jsx`.
- Ajustes do teste visual: a faixa ideal leva o rótulo numa legenda (na tela, abaixo do gráfico; no PDF, na legenda do SVG), porque dentro da área ela ficava sobre os pontos; o eixo Y do peso na tela usa limites inteiros.
- Verificação: `npm run build` sem warnings; `make test-frontend` **36 suítes / 391 testes** (antes 34 / 376); `make test` não rodou (backend não mudou).
- Teste visual (local): gato "Mimi (teste ECC)" (acompanhamento 14) e cão "Bolt (teste ECC)" (acompanhamento 15, uma avaliação sem ECC e uma consulta cancelada), com 4 avaliações cada, criados no banco local. Conferidos em 1440×850, 1366×768 e 375 px; PDF com os dois gráficos (o de peso na página 1, o do ECC na página 2); Excel com 5 abas e 2 imagens. O peso ideal não aparece na tela com esses dados (a rota da avaliação não grava `pesoIdeal`); a linha tracejada está coberta pelos testes.
- **Documento de requisitos:** só o nome do RF70 foi trocado ("Gerar gráficos de evolução do ECC e do peso"). Digitar sobre a célula derrubou o Google Docs no painel duas vezes; o resto fica para o iury:
  - Descrição: "Mostrar em gráficos a evolução do ECC (com a faixa ideal da espécie) e do peso nas avaliações, no acompanhamento e na exportação do paciente."
  - Perfil: "Todos".
  - Linha verde (implementado).
  - Histórico: "27/11/2026 | 1.5 | RF70 ampliado para os gráficos de evolução do ECC e do peso (acompanhamento e exportação do paciente), perfil Todos, marcado como implementado | Iury".
  - Conferir o rodapé da página 14: um texto entrou nele por engano e foi desfeito com Ctrl+Z.

## 6. Impacto na monografia (outra sessão, skill `escrita-monografia`)

Estado em 26/11/2026: commit `1758794` da monografia, idêntico ao Overleaf, 78 páginas.
- **Cap. 3, §3.1** (`subsec:req_funcionais`): "dos quais 68 estão implementados" passa a 69, e a lista dos não implementados fica com (i) lembretes e (ii) ECC por imagem. Na `tab:categorias_rf`, conferir a linha da categoria do RF70 no documento.
- **Cap. 3, Fluxos e Interfaces:** um parágrafo e uma figura do gráfico. O iury faz a captura; o Claude não mexe em `fig/`.
- **Cap. 3, seletor de ECC / ECC:** uma frase ligando o seletor ao gráfico, se fizer sentido.
- **Cap. 3, testes:** números novos (hoje 469 métodos / 590 casos no backend; frontend passou de 376 testes em 34 arquivos para 391 em 36) e os componentes testados.
- **Cap. 3, exportação:** o PDF e o Excel do paciente ganham o gráfico do ECC e o de peso passa a ter eixo proporcional: gerar de novo `fig/exportacao/pdf_paciente.pdf` (e capturas do Excel, se houver) e ajustar o texto (a seção 8.3 do plano da exportação dizia que o ECC ficou de fora).
- **Cap. 3, requisitos:** o RF70 passa a "gráficos de evolução do ECC e do peso", perfil Todos; conferir se a monografia cita o nome ou o perfil.
- **Cap. 4:**
  - 4.1: "68 foram implementados" passa a 69;
  - 4.2: "Três requisitos" passa a dois;
  - trabalhos futuros, item 1: fica só "o envio de lembretes ao tutor". Conferir se o item continua fazendo sentido sozinho ou se vai para outro item.
- **Resumo e abstract:** conferir se citam o gráfico ou o número de requisitos.
- **`PFC-2/.claude/estado.md`:** registrar o commit do `imperium-web` e os números.
- Depois, sincronizar com o Overleaf e conferir os hashes, como no fluxo da skill.
