# Plano: exportação do animal e da dieta em PDF e Excel

## Retomar aqui (estado em 26/11/2026)

- Branch `feat/exportacao-dados` (da `dev` 27ad7b7), **nada commitado**. Feitos os passos 0 a 7 (detalhes em cada passo abaixo).
- Verde: `dotnet build`, `make test` (590 casos, 469 métodos), `npm run build`, `make test-frontend` (**34 suítes, 376 testes**).
- Testado no navegador (Gestor, animal "Bento (teste emagrecimento)"): PDF e Excel do paciente e da dieta. Botões: "Exportar dados do paciente" (cabeçalho do Acompanhamento) e "Exportar dados da dieta" (topo do DetalhesDieta).
- Decisões do iury: clínica sem contato → **omitir** (só logo e nome); downloads do teste local podem ser gravados no disco (o painel do navegador embutido não grava em pasta visível; para conferir, ler o blob).

Próximos passos, em ordem:
1. ~~Passo 6 (Jest)~~ feito em 26/11/2026 (ver "Passo 6 feito" na seção do passo 6).
2. ~~Passo 7 (teste visual restante)~~ feito em 26/11/2026 (ver "Passo 7 feito" na seção do passo 7).
3. ~~Atualizar as skills~~ feito em 26/11/2026: `frontend` ganhou a seção 9.1 "Exportação de arquivos (PDF e Excel)" (pasta `exportacao/`, montadores com valor cru e tipo, import dinâmico, `paraWinAnsi`, compressão `"FAST"`, datas UTC no Excel, gráfico fora da tela com legenda no SVG, fallback do cabeçalho, testes e teste visual) e a stack com as bibliotecas; `backend` cita `clinica/identificacao` no `VisualizaTudo` e diz na seção 6 que relatório em PDF/Excel já tem padrão (gerado no frontend). Sugestão em aberto: a skill `testes` pode ganhar o padrão `@jest-environment node` + `__fixtures__`.
4. Commit (skill `commit`), feito pelo iury, em dois commits (mensagens abaixo). O plano (`.claude/planos/`) fica fora.
   - Commit 1, código e testes: `backend/Domain/GestaoClinica/` (DTO novo, mapper, repository e interface, service e interface, controller), `backend.Tests/Clinicas/ClinicaTests.cs`, `frontend/package.json`, `frontend/package-lock.json`, `frontend/src/services/Endpoints.js`, `frontend/src/api/clinica/identificacaoDaClinicaAPI.js`, `Acompanhamento/Acompanhamento.jsx`, `useAcompanhamentoManager.js` e `.test.js`, `components/Dieta/DetalhesDieta.jsx`, `components/Dieta/formulaDieta.js`, `components/Dieta/components/FormulaPreview.jsx` e `.test.jsx`, e a pasta `Acompanhamento/exportacao/`.
   - Commit 2, skills: `.claude/skills/frontend/SKILL.md` e `.claude/skills/backend/SKILL.md`.

```
feat(exportacao): dados do paciente e da dieta em PDF e Excel

A exportação estava na monografia como requisito não implementado. O
acompanhamento ganha "Exportar dados do paciente" e os detalhes da
dieta ganham "Exportar dados da dieta", cada um com PDF ou Excel. O
PDF da dieta tem a orientação ao tutor (quantidade diária, gráfico
semanal e observações) e o anexo técnico (perfil, K, p, fórmula com
os valores, previsão e pesagens); o do paciente traz cadastro,
tutores, avaliações e o gráfico do peso. O Excel tem uma aba por
bloco, com números e datas de verdade, e a aba do gráfico.

Os arquivos são gerados no navegador com os dados que a tela já
recebe, então herdam o isolamento entre clínicas e o filtro do
Técnico (tutor só pelo nome). A única rota nova é GET
api/clinica/identificacao (VisualizaTudo), com o nome e o contato da
clínica do token para o cabeçalho. A fórmula da dieta passa a ser
montada por uma função só, usada pela tela e pelo PDF.

Dependências novas, todas MIT e carregadas só ao exportar: jspdf
4.2.1, jspdf-autotable 5.0.9 e exceljs 4.4.0. Sem migration e sem
mudança no .env.
```

```
docs(skills): padrão de exportação em PDF e Excel

A skill frontend ganha a seção de exportação de arquivos (pasta
exportacao/, import dinâmico, compressão das imagens, datas do Excel,
gráfico fora da tela e testes) e a backend registra a rota
clinica/identificacao e que relatório em PDF ou Excel é gerado no
frontend.
```
5. ~~Seção 8 (monografia)~~ feita em 26/11/2026 (ver "8.4 Feito"). **Plano concluído.**

Achados fora do escopo (não mexidos): na tela, K e potência da fórmula aparecem com ponto (`0.75`); rótulo do ECC 8 do cão diverge ("Obesidade grave" no backend, "Obesidade" no frontend); `GraficoEvolucaoPeso.jsx` está todo comentado.

Sessão de planejamento de 25/11/2026. Branch `feat/exportacao-dados`, criada a partir da `dev` em 27ad7b7 (FEDIAF já incluído). Nenhum código foi alterado.

## 1. Levantamento

### 1.1 Requisitos: o que dizem os documentos

| Fonte | Texto |
|---|---|
| Documento de requisitos (cópia local `2026_Documento_de_Requisitos.docx`, sem número nos RFs) | Categoria Relatório: **"Exportar relatório da consulta (padrão)"**: "Processar as informações e gerar um documento padronizado da clínica para o cliente". Alta. Veterinário, Secretaria. |
| idem | Categoria Dieta: **"Exportar prescrição dietética"**: "Gerar documento (PDF) contendo as orientações do plano alimentar para o tutor". Média. Veterinário, Secretaria. |
| Monografia, Cap. 3 §3.1 | dois itens: "(ii) a exportação da avaliação; (iii) a exportação da dieta em PDF" |
| Monografia, Cap. 4 (trabalhos futuros) | um item: "(ii) a exportação da avaliação e da dieta em PDF" |
| Pedido atual | animal e dieta, em PDF **e Excel** |

Diferenças:
- Nenhum RF fala em Excel nem em exportar o animal; os dois pensam num documento para o tutor.
- O Cap. 3 conta 2 RFs e o Cap. 4 junta os dois em 1 item. O 4.2 diz "cinco não implementados", mas o item 1 dos trabalhos futuros lista só três: o ECC por imagem é o item 2, e as duas exportações viram uma só. Isso precisa ficar coerente.
- A versão 1.3 do Google Docs não foi aberta nesta sessão (não há conector do Drive). **Pendência:** conferir lá os números e o texto dos dois RFs antes de reescrevê-los.

Proposta de redação para a v1.3 (substitui os dois RFs, mantendo os IDs):
- **Exportar dados do animal**: gerar, em PDF e em planilha Excel, o cadastro do animal, os tutores, as avaliações e o gráfico de evolução do peso, com a identificação da clínica. Perfis: Gestor, Veterinário, Secretário e Técnico (o Técnico recebe o tutor só pelo nome).
- **Exportar prescrição dietética**: gerar, em PDF e em planilha Excel, a dieta com a orientação ao tutor (ração, quantidade diária, duração, gráfico semanal e observações) e o anexo técnico (perfil metabólico, K, potência, fórmula com os valores, previsão semanal e pesagens). Mesmos perfis.

### 1.2 Código (o que já existe)

- `GET api/clinica/acompanhamentos/{id}/historico-completo` (`AcompanhamentoController`, policy `VisualizaTudo`) devolve `AnimalCompletoDto`: o cadastro, os tutores (o contato vem nulo para o Técnico, por `User.PodeVerDadosDoTutor()`), as consultas com `AvaliacaoDetalhadoDto` e `DietaResumidaDto` (K, potência, perfil, `PrevisoesJson`, `RegistrosPeso`). Já tem teste de isolamento e de 401 em `backend.Tests/Acompanhamentos/AcompanhamentoTests.cs`.
- O frontend já tem tudo carregado em `useAcompanhamentoManager` (`historico`).
- A fórmula é montada em JSX no `FormulaPreview.jsx` (usado nos 5 formulários de dieta e no `DetalhesDieta`). Os gráficos são do Recharts: `GraficoEvolucaoPeso.jsx` e `GraficoPesoSemana.jsx`.
- Os dados da clínica (`Clinica`: nome, fantasia, CNPJ, telefone, WhatsApp, e-mail, Instagram, endereço) só saem pelo `clinica/dashboard` (`GerenciaClinica`, só o GESTOR). O frontend tem só o `nomeClinica` (AuthContext).
- Não há nenhuma biblioteca de PDF/Excel no `package.json` nem nos `.csproj`, e não há download de arquivo no projeto (padrão novo).

### 1.3 Regras que não podem quebrar

- **Multi-tenant:** a exportação usa só o `historico-completo` (já isolado) e o endpoint novo, que lê o `clinicaId` do token e não recebe nenhum id.
- **Perfis:** quem vê o Acompanhamento (`VisualizaTudo`) pode exportar. A exportação só reúne o que a pessoa já vê na tela; a segurança continua no backend.
- **LGPD:** o arquivo leva o nome, o telefone e o e-mail do tutor (nunca o CPF; o DTO nem traz). Para o Técnico, só o nome. Rodapé com o aviso "Contém dados pessoais (LGPD). Uso restrito ao atendimento.". Nada é enviado a terceiros: o arquivo é gerado no navegador.
- **Cookie de sessão:** sem mudança. As chamadas usam o `api/index.js` (`withCredentials`), e nenhum token vai para o arquivo.

## 2. Decisões tomadas

| Decisão | Escolha | Motivo |
|---|---|---|
| Onde gerar | Frontend, com import dinâmico | Reaproveita dados já isolados, a fórmula e os gráficos; não precisa de migration; o pacote só é baixado ao clicar |
| Bibliotecas | jsPDF + jspdf-autotable (PDF), ExcelJS (xlsx) | Todas MIT. O QuestPDF fica fora (Community só até US$ 1 mi; acima, comercial), e o SheetJS também (a versão do npm está parada em 0.18.5 com CVEs; as novas só saem pelo CDN próprio) |
| Animal | Cadastro e tutores, avaliações, gráfico de peso | Sem o resumo das dietas (cada dieta tem a própria exportação) |
| Dieta | Dados do animal no topo, prescrição e cálculo com a fórmula, previsão semanal, gráfico semanal | O arquivo fica completo sozinho |
| PDF da dieta | Um arquivo: p. 1 orientação ao tutor, depois o anexo técnico | Atende o RF ("para o tutor") e o prontuário |
| Cabeçalho | Logo do Imperium, a clínica (nome fantasia ou nome, CNPJ, telefone, WhatsApp, e-mail, Instagram, endereço, só os preenchidos), título, data e hora, quem gerou; rodapé "página X de Y" + aviso LGPD | Pedido do iury; o contato exige endpoint novo |
| Endpoint novo | `GET api/clinica/identificacao` com `VisualizaTudo` | Hoje só o GESTOR lê os dados da clínica |
| Excel | Uma aba por bloco, com células numéricas de verdade e formato pt-BR, mais a aba "Gráfico" com a imagem PNG | O ExcelJS não cria gráfico nativo |
| Botões | Botão "Exportar" com menu (PDF / Excel) no topo do Acompanhamento e outro no `DetalhesDieta` | A exportação fica onde o dado aparece |
| Perfis | GESTOR, VETERINARIO, SECRETARIO, TECNICO | Iguais à leitura |
| Nome do arquivo | `animal_<nome>_<AAAA-MM-DD>.pdf`, `dieta_<nome>_<tipo>_<AAAA-MM-DD>.xlsx` | Sem acento nem espaço, e a data ISO ordena na pasta |
| Idioma e números | pt-BR: vírgula decimal (`Intl.NumberFormat('pt-BR')`), datas DD/MM/AAAA; no Excel, `numFmt` `#,##0.0` com valor numérico | É assim nas telas |
| Testes Jest | Montadores de conteúdo, nome do arquivo, botão e menu, e o xlsx gerado de verdade e lido de volta | Escolha do iury |
| Testes xUnit | O endpoint novo: 4 perfis, conteúdo da própria clínica, isolamento, 401, vínculo inativo 403, admin no Sistema sem perfil 403 | A definição de pronto pede teste da regra |

Decisões que tomei sozinho (seguem o padrão; me avise se discordar):
- **Gráfico:** o mesmo gráfico do Recharts é desenhado com tamanho fixo num contêiner fora da tela, e o SVG vira PNG por canvas (sem biblioteca, sem `html2canvas`). O mesmo PNG vai no PDF e na aba do Excel. Assim não depende de o card estar aberto nem do tamanho da janela.
- **Fórmula:** extrair do `FormulaPreview.jsx` uma função pura `montarFormulaDieta(params)`, que devolve `{ linhas, notas }`. O `FormulaPreview` passa a só desenhá-la, e o PDF usa a mesma função: uma fonte da verdade.
- **Fonte do PDF:** Helvetica padrão do jsPDF (WinAnsi, cobre acentos, `×`, `°`, `º`). O expoente (`PC^0,75`) é desenhado como sobrescrito à mão. Símbolos fora do WinAnsi (`≥`, `≈`, `→`) são trocados por texto.
- **Seções vazias** (sem avaliações, sem previsão, sem pesagens) são omitidas, com a frase "Sem registros".
- **Dieta em qualquer status** pode ser exportada (planejada, em andamento, concluída). O status aparece no cabeçalho.

## 3. Conteúdo dos arquivos

### PDF do animal (A4 retrato)
1. Cabeçalho da clínica e título "Ficha do animal: <nome>".
2. Cadastro: espécie, raça, sexo, nascimento e idade, castrado, fase de vida, peso atual, ECC atual (com rótulo), gestação/lactação quando houver.
3. Tutores: nome (+ telefone e e-mail quando vierem).
4. Avaliações (tabela, mais recente primeiro): data, peso (kg), peso ideal, ECC, grau de atividade, situação reprodutiva, quem registrou. As consultas sem avaliação e as canceladas ficam fora.
5. Gráfico de evolução do peso.

### Excel do animal
Abas `Animal` (campo | valor), `Tutores`, `Avaliações` (com filtro e cabeçalho congelado) e `Gráfico` (imagem).

### PDF da dieta
- **Parte 1, orientação ao tutor:** cabeçalho; animal (nome, espécie, raça, peso e ECC da avaliação, tutor); ração, **quantidade diária em gramas**, energia (kcal/dia), duração ou semanas do plano, peso alvo, status e data de início; gráfico semanal (previsto x real); observações.
- **Parte 2, anexo técnico:** tipo de dieta e diretriz (NRC/FEDIAF), perfil metabólico, K, potência, aviso "valores alterados pelo profissional" quando `IsCustomizado`, a fórmula com os valores substituídos (`montarFormulaDieta`), o nível de restrição e a perda semanal (emagrecimento), e as tabelas de previsão semanal e de pesagens registradas (semana, data, peso real, variação, observação).

### Excel da dieta
Abas `Dieta` (campo | valor, com a fórmula em texto), `Previsão semanal`, `Pesagens` e `Gráfico`.

## 4. Plano de execução

Cada passo termina com o build do lado mexido.

### Passo 0: preparação (precisa da sua permissão)
- Instalar as dependências: `npm install jspdf jspdf-autotable exceljs` em `frontend/`, fixando as versões que o `npm view` mostrar na hora (esperado: jsPDF 3.x, jspdf-autotable 5.x, ExcelJS 4.4.x) e conferindo a licença MIT de cada uma no `npm view <pacote> license`.
- Anotar para a monografia as versões instaladas e as URLs da documentação oficial, com a data de acesso.

**Feito em 25/11/2026:**
- Instalados `jspdf@4.2.1` (MIT; a 4.x saiu depois do plano, e o autotable aceita `^2 || ^3 || ^4`), `jspdf-autotable@5.0.9` (MIT) e `exceljs@4.4.0` (MIT). Entraram no `package.json` com `^` e ficaram fixados no `package-lock.json`.
- O lock também atualizou 46 dependências indiretas (o `@babel/runtime` 7.28.4 → 7.29.15 e as pequenas bibliotecas de compatibilidade `es-abstract`, `is-*`, `typed-array-*`), só em versão de correção ou menor, e removeu 2 cópias duplicadas (`uuid` do `sockjs` e `regenerator-runtime`).
- `npm audit`: de 59 para 60. A nova é moderada: o `exceljs` traz o `uuid@8`, que não confere os limites do buffer quando se passa um `buf`; a biblioteca não é usada assim. As 59 anteriores são do `react-scripts`.
- Resolução no Jest: o `jspdf` resolve para `dist/jspdf.node.min.js` e o `exceljs` para `excel.js`, ambos CJS, sem precisar de `transformIgnorePatterns`. Um teste rápido no Node gerou um PDF com acentos e `×` e um xlsx com aba acentuada.
- Conferido: `npm run build` → "Compiled successfully", `main` sem mudança (2,2 MB; os pacotes ainda não são importados); `make test-frontend` → 27 suítes, 294 testes, 0 falhas (a base já é a da `dev`, com o FEDIAF).
- Documentação oficial para citar (conferir a página e a data de acesso ao escrever): jsPDF <https://github.com/parallax/jsPDF> (API em <https://artskydj.github.io/jsPDF/docs/>), jspdf-autotable <https://simonbengtsson.github.io/jsPDF-AutoTable>, ExcelJS <https://github.com/exceljs/exceljs>.

### Passo 1: backend, identificação da clínica (sem migration)
Criar:
- `backend/Domain/GestaoClinica/DTOs/GetClinicaIdentificacaoDto.cs`: `NomeClinica`, `NomeFantasia`, `Cnpj`, `Telefone`, `Whatsapp`, `Email`, `Instagram`, `Cep`, `Logradouro`, `Complemento`, `Bairro`, `Cidade`, `Uf`. Sem `Id`, `IsAtiva`, `LogoUrl` nem `DataCadastro`.

Alterar:
- `backend/Domain/GestaoClinica/Mappers/ClinicaMapper.cs`: `ParaIdentificacao(Clinica)` com `RequiredMappingStrategy.Target`.
- `IClinicaService` / `ClinicaService`: `ObterIdentificacaoAsync(int clinicaId)` → `ServiceResult` (`NaoEncontrado` se a clínica não existir).
- `ClinicaController.cs`: `[HttpGet("clinica/identificacao")]` + `[Authorize(Policy = "VisualizaTudo")]`, `clinicaId` do token, `this.Falha(result)` na falha.
- Conferir no repositório se o `GetByIdAsync` usa `AsNoTracking()`.

Verificar: `cd backend && dotnet build` (0 erros, sem warnings novos). O modelo não muda: **não precisa de migration**.

### Passo 2: testes do backend
- `backend.Tests/Clinicas/ClinicaIdentificacaoTests.cs` (ou dentro do `ClinicaTests.cs` existente):
  - `Identificacao_CadaPerfilDaClinica_RetornaDadosDaPropriaClinica` (Theory com os 4 perfis);
  - `Identificacao_DuasClinicas_CadaUmaVeSoAPropria` (A e B com dados diferentes; o token de A nunca devolve os de B);
  - `Identificacao_SemCookie_Retorna401`;
  - `Identificacao_VinculoInativo_Retorna403`;
  - `Identificacao_AdminNoSistemaSemPerfil_Retorna403` e `Identificacao_AdminSimulando_RetornaClinicaSimulada`;
  - `Identificacao_NaoExpoeCamposInternos` (o JSON não tem `isAtiva`, `logoUrl` nem `id`).
- Em `Infra/ApiDeTeste.cs`, se for útil, um helper `IdentificacaoAsync`.
- Rodar `make test` (Docker).

**Passos 1 e 2 feitos em 25/11/2026:** `GET api/clinica/identificacao` (VisualizaTudo; leitura com `GetByIdNoTrackingAsync`) e 7 métodos/10 casos em `Clinicas/ClinicaTests.cs` (região "Identificação"). Correção do plano: o vínculo desativado responde **401** (o token cai), não 403. `make test`: 590 casos, 0 falhas; 469 métodos `[Fact]/[Theory]` no projeto (contagem para a monografia a refazer no fim).

### Passo 3: frontend, camada de API
- `services/Endpoints.js`: `clinica.identificacao: \`${API_BASE_URL}/clinica/identificacao\``.
- `api/clinica/identificacaoDaClinicaAPI.js`: `identificacaoDaClinicaAPI.obter()`, no padrão (relança `error.response.data`).

### Passo 4: frontend, núcleo da exportação (funções puras, sem React)
Criar a pasta `frontend/src/features/Clinica/AnimaisDaClinica/Acompanhamento/exportacao/`:
- `formatacaoExportacao.js`: `formatarNumeroBR(valor, casas)`, `formatarDataBR`, `nomeArquivoExportacao(tipo, nomeAnimal, extra, data)` (remove acentos com `normalize('NFD')`, troca espaços por `_`, deixa minúsculo), `linhasContatoClinica(identificacao)`.
- `montarExportacaoAnimal.js`: `montarExportacaoAnimal(historico)` → `{ titulo, cadastro: [[rótulo, valor]], tutores: [...], avaliacoes: [...], seriePeso: [...] }`.
- `montarExportacaoDieta.js`: `montarExportacaoDieta(historico, consulta, dieta)` → `{ animal, prescricao, tecnico: { formula, ... }, previsoes, pesagens, serieSemanal }`.
- `gerarPdf.js`: `gerarPdfAnimal(conteudo, cabecalho, graficoPng)` e `gerarPdfDieta(...)`, com `await import('jspdf')` e `await import('jspdf-autotable')`. Cabeçalho e rodapé num `desenharCabecalho/desenharRodape` comuns; cores lidas de `theme/colors.js` (verde.medio nos títulos, verde.fraco no cabeçalho das tabelas).
- `gerarExcel.js`: `gerarExcelAnimal` e `gerarExcelDieta`, com `await import('exceljs')`. Abas, `numFmt`, `views: [{ state: 'frozen', ySplit: 1 }]`, `autoFilter`, imagem na aba `Gráfico`; devolve um `Blob`.
- `baixarArquivo.js`: `baixarArquivo(blob, nome)` (`URL.createObjectURL` + `<a download>` + `revokeObjectURL`).
- `svgParaPng.js`: serializa o SVG do Recharts e desenha num canvas (escala 2x) → `dataURL`.
- O logo vem de `assets/imperium-logo.png` (import do webpack, convertido em dataURL na hora).

Refatorar:
- `components/Dieta/components/FormulaPreview.jsx`: mover a lógica de texto para `exportacao/montarFormulaDieta.js` (ou `components/Dieta/formulaDieta.js`), sem mudar o que aparece na tela.

**Passo 4 feito em 25/11/2026** (pasta `Acompanhamento/exportacao/`):
- `components/Dieta/formulaDieta.js`: `montarFormulaDieta(props, { formatarNumero })` devolve trechos `{ texto, sobrescrito?, negrito? }` e `formulaComoTexto`. O `FormulaPreview.jsx` só desenha os trechos; 15 testes de caracterização (`FormulaPreview.test.jsx`) foram escritos antes e passam depois.
- `formatacaoExportacao.js` (números/datas pt-BR, nome do arquivo, contato, `montarCabecalho`, `formatarValor`, `paraDataExcel`, `arredondar`, `AVISO_LGPD`), `rotulosExportacao.js` (espécie, sexo, ECC, atividade, situação reprodutiva), `montarExportacaoAnimal.js`, `montarExportacaoDieta.js`, `arquivosExportacao.js` (`baixarArquivo`, `svgParaPng`, `imagemParaDataUrl`), `gerarPdf.js` (`montarPdf*`/`gerarPdf*`, `paraWinAnsi`) e `gerarExcel.js` (`montarPlanilha*`/`gerarExcel*`).
- Ajustes em relação ao plano: (1) **não existe gráfico de peso do animal**: o `GraficoEvolucaoPeso.jsx` está todo comentado, então o gráfico do animal será novo (peso por avaliação); (2) **o gráfico semanal só existe no emagrecimento** (peso previsto x real); na lactação o arquivo traz a energia por semana; manutenção, crescimento e gestação não têm previsão semanal (o backend só gera `PrevisoesJson` para lactação e emagrecimento), então não têm gráfico; (3) a coluna "Profissional" das avaliações é quem marcou a consulta (`profissionalResponsavel`), o mesmo rótulo da tela; o DTO não tem "quem avaliou"; (4) campos em duas colunas no PDF para a orientação ao tutor (com o gráfico) caber na página 1; (5) datas do Excel em meia-noite UTC e perdas arredondadas.
- Conferido com um teste temporário (já apagado) que gerou os 4 arquivos com dados fictícios: `pdftotext` e render pelo Ghostscript (acentos, `×`, sobrescrito, "Página X de Y", LGPD) e leitura do xlsx de volta (abas, números com `numFmt`, datas, filtro, cabeçalho congelado, imagem em `xl/media`).
- `npm run build` ok; ESLint (config do CRA) limpo nos arquivos novos; `make test-frontend`: 28 suítes, 309 testes, 0 falhas.

### Passo 5: frontend, tela
- `exportacao/useExportacao.js` (hook): `exportarAnimal(formato)` e `exportarDieta(formato, consulta, dieta)`. Busca a identificação (com cache na sessão da tela), monta, gera o PNG do gráfico, gera o arquivo e baixa. Estados `exportando` (`'animal-pdf'`, `'dieta-xlsx'`...); erro → `message.error("Não foi possível gerar o arquivo.")`.
- `exportacao/BotaoExportar.jsx`: `Dropdown` do antd com "PDF" (`FilePdfOutlined`) e "Excel" (`FileExcelOutlined`), `loading`, rótulo "Exportar" (só o ícone no celular).
- `exportacao/GraficoParaExportacao.jsx`: renderiza fora da tela (`position: fixed; left: -10000px`) as séries com tamanho fixo (800×360), reaproveitando a configuração de `GraficoEvolucaoPeso` e `GraficoPesoSemana` (extrair as séries/eixos para um helper, se preciso).
- `Acompanhamento.jsx`: `BotaoExportar` nas `acoes` da `PaginaPadrao` (ou junto à `FichaGeralAnimal`), visível com `pode("visualizaTudo")`, ou seja, sempre que a tela abre.
- `components/Dieta/DetalhesDieta.jsx`: `BotaoExportar` no topo do card da dieta, recebendo do pai o `onExportar(formato)`.
- `useAcompanhamentoManager.js`: expor o que o hook de exportação precisa (`historico`) ou compor o `useExportacao` dentro do Manager.

Verificar: `cd frontend && npm run build` (sem erros nem warnings novos; os chunks do jsPDF e do ExcelJS saem separados do `main`).

**Passo 5 feito em 25/11/2026:** `exportacao/GraficoExportacao.jsx` (gráfico 800×360 sem animação, legenda dentro do SVG, `renderizarGraficoPng` com `createRoot` fora da tela), `exportacao/useExportacao.js` (composto no `useAcompanhamentoManager`; identificação e logo em cache; se a identificação falhar, usa o `nomeClinica` do AuthContext), `exportacao/BotaoExportar.jsx` (Dropdown PDF/Excel; só ícone abaixo de md), botão "Exportar animal" nas `acoes` da `PaginaPadrao` e "Exportar dieta" no topo do `DetalhesDieta` (props `onExportar`/`exportando`). O `useAcompanhamentoManager.test.js` ganhou o mock do `useExportacao`.
- Teste no navegador (local, Gestor, animal "Bento (teste emagrecimento)", downloads interceptados para não gravar na máquina): PDF e Excel do animal e da dieta gerados com os nomes certos; PDF da dieta com a orientação + gráfico na p. 1 e o anexo na p. 2; botão vira ícone no celular. Ajustes feitos com o teste: compressão das imagens no PDF (`"FAST"`; de 4,4 MB para 80 KB) e logo reduzido a 200 px; fonte do SVG fixada (sem ela o gráfico saía serifado); gráfico do animal só com 2+ avaliações; ECC no formato "8 - Obesidade".
- Não testado ainda: contato da clínica no cabeçalho (a API local em execução era anterior ao passo 1 e respondeu 404; o arquivo saiu só com o nome, que é o comportamento previsto) e o perfil Técnico.
- Depois: a API antiga (um `dotnet watch` órfão de outra sessão) foi derrubada e a nova subiu; `GET clinica/identificacao` respondeu 200 no navegador. A clínica local não tem contato cadastrado, e o iury decidiu **omitir** o que falta (o cabeçalho sai só com o logo e o nome, sem linha "não cadastrado"). Rótulos trocados a pedido: "Exportar dados do paciente" e "Exportar dados da dieta".

### Passo 6: testes do frontend (Jest)
- `exportacao/formatacaoExportacao.test.js`: vírgula decimal, data pt-BR, nome do arquivo (`"Rex Júnior"` → `rex_junior`, tipo da dieta, data ISO), contato só com os campos preenchidos.
- `exportacao/montarExportacaoAnimal.test.js`: cadastro completo; tutor sem telefone/e-mail (caso Técnico) não gera linha vazia; avaliações em ordem e sem as consultas canceladas ou sem avaliação; animal sem avaliação → seção vazia.
- `exportacao/montarExportacaoDieta.test.js`: um caso por tipo (manutenção, crescimento, gestação, lactação, emagrecimento), NRC e FEDIAF; fórmula com os valores; aviso de personalizado; previsões e pesagens.
- `exportacao/montarFormulaDieta.test.js`: o mesmo texto que o `FormulaPreview` mostrava (testes de caracterização escritos **antes** da refatoração).
- `exportacao/gerarExcel.test.js` com `/** @jest-environment node */`: gera o xlsx de verdade, relê com ExcelJS e confere os nomes das abas, os cabeçalhos, uma célula numérica (tipo número, `numFmt`) e a existência da imagem.
- `exportacao/useExportacao.test.js` (`renderHook`, com `jspdf`, `exceljs`, a api e o `baixarArquivo` mockados): chama o gerador certo com o nome certo, liga/desliga o `exportando` e mostra `message.error` na falha.
- `exportacao/BotaoExportar.test.jsx`: o menu abre, mostra as duas opções e chama `onExportar('pdf' | 'xlsx')`; o loading desabilita.
- Atualizar `useAcompanhamentoManager.test.js` se o Manager mudar.
- Rodar `make test-frontend`.

**Passo 6 feito em 26/11/2026** (66 testes novos em 6 arquivos, todos na pasta `exportacao/`, com dados fictícios em `exportacao/__fixtures__/historicoExportacao.js`):
- `formatacaoExportacao.test.js` (18): números e datas pt-BR, data do Excel em meia-noite UTC, arredondamento, `formatarValor`, nome do arquivo (acentos, parênteses, sem nome), cabeçalho (nome fantasia → nome → AuthContext; contato só com o preenchido; clínica sem contato → nenhuma linha) e rótulos (espécie, sexo, ECC, situação reprodutiva).
- `montarExportacaoAnimal.test.js` (8): cadastro com tipos, tutor com contato, **TECNICO sem colunas de contato**, avaliações sem canceladas/pendentes e mais recente primeiro, coluna reprodutiva condicional, gráfico cronológico, **sem gráfico com 1 avaliação**, animal vazio.
- `montarExportacaoDieta.test.js` (16): emagrecimento (orientação, anexo, fórmula com vírgula, previsão com perda arredondada e "Alvo atingido", pesagens, gráfico previsto x real com alvo), lactação (sem colunas de peso, g/dia por semana, gráfico de energia, fórmula com filhotes), manutenção sem ração (sem gramas, sem previsão e sem gráfico, "alterados pelo profissional") e `previsoesJson` inválido; `calcularVariacaoSemanal`.
- `gerarArquivos.test.js` (13, `@jest-environment node`, sem mock do ExcelJS e do jsPDF): gera e relê o xlsx (abas, identificação e LGPD no topo, número com `numFmt` e unidade, fórmula em texto, cabeçalho congelado e filtro, "Alvo atingido", data sem hora, imagem na aba Gráfico; abas condicionais) e gera o PDF (2 páginas na dieta, orientação/anexo, "Página 1 de 2", LGPD, CNPJ; paciente em 1 página) e `paraWinAnsi`.
- `useExportacao.test.js` (8): PDF do paciente com cabeçalho, logo e gráfico e o nome do arquivo; Excel da dieta achando a consulta; estado `exportando`; identificação buscada uma vez; **falha da identificação → nome do token**; falha do gráfico → arquivo sem gráfico; falha da geração → `message.error` e nada baixado; sem histórico não faz nada.
- `BotaoExportar.test.jsx` (3): menu com PDF e Excel, `onExportar` com o formato, "Gerando..." sem abrir o menu.

### Passo 7: teste visual (skill `teste-visual`, local, com sua permissão para subir API e frontend)
- Login como Gestor e depois como Técnico (o arquivo sem telefone e e-mail do tutor).
- Animal com 3+ avaliações: PDF e Excel do animal; abrir no leitor de PDF e no LibreOffice/Excel; conferir acentos, vírgula, gráfico e "página X de Y".
- Uma dieta de emagrecimento com pesagens e uma de crescimento: PDF (as duas partes) e Excel.
- Clínica sem telefone/endereço: o cabeçalho não mostra linhas vazias.
- Celular (375 px): o botão vira ícone e o download funciona.
- Comparar a fórmula do PDF com a da tela.

**Passo 7 feito em 26/11/2026** (local; arquivos levados à pasta temporária por um receptor em localhost, porque o painel do navegador não grava downloads em pasta visível):
- Gestor, **Odin** (2 avaliações, dieta de emagrecimento em andamento com 4 pesagens, tutor com telefone e e-mail): PDF do paciente com o gráfico de peso; PDF da dieta com o gráfico previsto x real (peso real se afastando do previsto, alvo 33 kg), anexo e pesagens (a tabela de pesagens transbordou 1 linha para a p. 3, com o cabeçalho repetido; aceito); xlsx com as abas Dieta, Previsão semanal, Pesagens e Gráfico.
- Gestor, **Duquesa** (lactação na semana 3 de 4): a previsão tem 1 semana só e o gráfico virava um ponto solto, com os números do eixo cortados. **Corrigido**: o gráfico de energia só entra com 2+ semanas (teste novo no `montarExportacaoDieta.test.js`), e o eixo Y ficou mais largo e sem casas em kcal (`GraficoExportacao.jsx`). Conferido na lactação da **Luna** (3 semanas): eixo "5.000 … 6.000" legível.
- **Técnico** (admin simulando só TECNICO, Odin): o botão "Exportar dados do paciente" aparece e os de edição não; PDF e xlsx com o tutor só pelo nome, sem colunas de telefone e e-mail e sem nenhum telefone ou e-mail no arquivo.
- xlsx aberto no **LibreOffice** (conversão headless para PDF): vírgula decimal, unidade ao lado, fórmula em texto.
- Verde depois dos ajustes: `make test-frontend` (34 suítes, 376 testes) e `npm run build`.

## 5. Dependências novas e licenças

| Pacote | Uso | Licença | Observação |
|---|---|---|---|
| `jspdf` | PDF | MIT | Tem `html2canvas`/`dompurify`/`canvg` como opcionais, que não usamos |
| `jspdf-autotable` | tabelas no PDF | MIT | |
| `exceljs` | xlsx | MIT | Última versão em 2023; funciona, mas é pouco mantido (risco abaixo) |

Nenhuma dependência nova no backend.

## 6. Riscos

- **Tamanho do pacote:** jsPDF + ExcelJS somam ~1 MB minificado. A mitigação é o `import()` dinâmico; conferir no build que não entraram no `main`.
- **ExcelJS pouco mantido**, com avisos de dependências antigas no `npm install`. Alternativa se der problema: `write-excel-file` (MIT), sem imagem.
- **Jest/CRA com ESM:** se o jsPDF ou o ExcelJS forem resolvidos pela build ESM, o Jest quebra. Mitigação: mockar nos testes de hook e usar `@jest-environment node` no teste do xlsx; se ainda assim falhar, `transformIgnorePatterns` no `package.json` (só com sua permissão).
- **SVG → PNG:** o Recharts usa as cores por atributo, então funciona; fontes e `ResponsiveContainer` dentro do contêiner fora da tela precisam de largura fixa.
- **Refatoração do `FormulaPreview`:** ele é usado em 5 formulários. Mitigação: testes de caracterização antes de mexer, e o teste visual dos 5 tipos.
- **Dados da clínica para todos os perfis:** CNPJ, telefone e endereço são dados da empresa, não pessoais; o Instagram também. Não é dado de tutor, mas fica registrado como decisão.
- **RFs da v1.3 não conferidos** nesta sessão.

## 7. Critérios de pronto

- `dotnet build` com 0 erros e sem warnings novos; `make test` passando com os testes novos do endpoint.
- `npm run build` sem erros e sem warnings novos; `make test-frontend` passando com os testes novos.
- `Endpoints.js` com a rota `clinica/identificacao`, batendo com o controller.
- Teste visual dos 2 arquivos × 2 formatos × perfis Gestor e Técnico, com prints para a monografia (você faz as capturas).
- Nenhum `clinicaId` enviado pelo frontend; nenhum token ou CPF no arquivo.
- Skills atualizadas, se você aprovar o padrão novo: `frontend` (seção "exportação de arquivos": pasta `exportacao/`, import dinâmico, `baixarArquivo`) e `backend` (rota `clinica/identificacao`).

## 8. Impacto na monografia (feito em 26/11/2026; ver 8.4)

### 8.1 Situação

A exportação está pronta e testada no `imperium-web` (branch `feat/exportacao-dados`, ainda sem commit). A monografia avançou desde o plano: já está em 462 métodos e 580 casos no backend e 294 testes em 27 arquivos no frontend, conferidos em 25/11/2026 no commit 27ad7b7. No Cap. 4 não existe mais a frase "Dos 71 requisitos…". O texto ainda trata a exportação como **não implementada** em três lugares:

| Onde | Texto atual | Muda para |
|---|---|---|
| Cap. 3, `subsec:req_funcionais` (l. 17) | "71 requisitos funcionais, dos quais 66 estão implementados" e "Os cinco requisitos não implementados…: (i) lembretes; (ii) a exportação da avaliação; (iii) a exportação da dieta em PDF; (iv) o gráfico de evolução do ECC; e (v) a estimativa do ECC por imagem" | "…dos quais **68** estão implementados" e "Os **três** requisitos não implementados…: (i) o envio de lembretes ao tutor; (ii) o gráfico de evolução do ECC; e (iii) a estimativa do ECC por imagem" |
| Cap. 4, l. 26 | "Cinco requisitos funcionais não foram implementados nesta versão" | "**Três** requisitos funcionais…" |
| Cap. 4, trabalhos futuros, item 1 (l. 34) | "(i) o envio de lembretes ao tutor; (ii) a exportação da avaliação e da dieta em PDF; e (iii) o gráfico de evolução do ECC" | "(i) o envio de lembretes ao tutor; e (ii) o gráfico de evolução do ECC" (a estimativa por imagem já é o item 2) |

Atenção: a conta "68 de 71" supõe que a exportação seja **dois** RFs, como o Cap. 3 conta hoje e a cópia local do documento de requisitos traz ("Exportar relatório da consulta (padrão)" e "Exportar prescrição dietética"). **Confirmar na v1.3 do Google Docs** antes de mudar os números.

### 8.2 O que fazer agora, em ordem

1. **Commit no `imperium-web`** (iury): os dois commits sugeridos (código e skills). O hash entra nos comentários `%` dos testes.
2. **Documento de requisitos (v1.3, Google Docs)**, antes do texto, porque define a conta:
   - reescrever os dois RFs (seção 1.1 deste plano): "Exportar dados do paciente" (PDF e Excel: cadastro, tutores, avaliações e gráfico do peso) e "Exportar prescrição dietética" (PDF com a orientação ao tutor e o anexo técnico, e Excel), perfis Gestor, Veterinário, Secretário e Técnico;
   - marcar os dois como implementados e registrar a versão 1.4 no histórico;
   - conferir que o total continua 71.
3. **Medir os testes depois do commit** e anotar a data e o hash:
   - `make test`: esperado **469 métodos, 590 casos** (+7 métodos e +10 casos, do endpoint `clinica/identificacao`), 0 falhas; continuam 13 grupos, porque o teste novo está em `Clinicas/`;
   - `make test-frontend`: esperado **376 testes em 34 arquivos** (+82 testes e +7 arquivos), 0 falhas.
4. **Cap. 3, §3.1**: trocar os números e a lista (tabela acima). Na `tab:categorias_rf`, linha **Animal**: acrescentar "e exportação dos dados em PDF e Excel"; linha **Dieta**: "e exportação da prescrição em PDF e Excel". A categoria "Relatório" do documento não aparece na tabela; se a v1.3 mantiver essa categoria, decidir se ela entra.
5. **Cap. 3, telas** (`Fluxos e Interfaces Implementadas`, l. 241): um parágrafo novo sobre a exportação:
   - onde ficam os botões: "Exportar dados do paciente" no acompanhamento e "Exportar dados da dieta" nos detalhes da dieta, cada um com a escolha de PDF ou Excel;
   - o que cada arquivo traz;
   - o PDF da dieta em duas partes: a orientação ao tutor, com a quantidade diária em destaque e o gráfico semanal, e o anexo técnico, com o perfil, K, p, a fórmula com os valores, a previsão e as pesagens;
   - o Excel com uma aba por bloco, números de verdade e a aba do gráfico;
   - o cabeçalho com a identificação da clínica e o rodapé com o aviso de dados pessoais (LGPD);
   - novas figuras (o iury faz as capturas): o menu Exportar, a p. 1 e o anexo do PDF da dieta, o PDF do paciente e uma aba do Excel.
6. **Cap. 3, implementação** (perto do módulo de cálculo ou das telas): um parágrafo curto:
   - o arquivo é gerado no navegador, com os dados que a tela já recebeu; por isso herda o isolamento entre clínicas e o filtro do Técnico, que recebe o tutor só pelo nome;
   - a mesma função monta a fórmula da tela e do PDF;
   - o gráfico é desenhado com o Recharts e convertido em imagem;
   - a única rota nova é a leitura da identificação da clínica, liberada aos quatro perfis.
7. **Cap. 3, testes** (`subsec:testes_backend`, l. 276–277, e `subsec:testes_frontend`, l. 282–283):
   - trocar os números pelos medidos no item 3 e atualizar os comentários `%` com a data e o hash;
   - no frontend, acrescentar à lista do que é testado: os montadores da exportação, a geração real do PDF e do Excel, relidos para conferir, e o botão de exportar.
8. **Cap. 2, tecnologias** (`React, Ant Design e Tailwind CSS`, l. 168, ou `Organização do Código`): uma frase com o jsPDF 4.2.1 e o jspdf-autotable 5.0.9 (PDF) e o ExcelJS 4.4.0 (Excel), todos com licença MIT, carregados só quando o usuário exporta. Pode retomar o critério do parágrafo do AutoMapper (l. 50): bibliotecas sem licença comercial.
   - Opcional: citar que o QuestPDF foi descartado, porque a licença gratuita vale só até US$ 1 milhão de receita.
   - Na `tab:politicas` (l. 149): acrescentar `clinica/identificacao` só se a tabela listar rotas, e não só políticas.
9. **Bibliografia** (`tese.bib`): três entradas novas pela documentação oficial da versão usada, com data de acesso:
   - jsPDF: <https://github.com/parallax/jsPDF> (API em <https://artskydj.github.io/jsPDF/docs/>);
   - jspdf-autotable: <https://simonbengtsson.github.io/jsPDF-AutoTable>;
   - ExcelJS: <https://github.com/exceljs/exceljs>.
   - Conferir as letras de ano (2026a, 2026b…) se o autor e o ano coincidirem com alguma entrada existente.
10. **Cap. 1, `tab:comparativo_sistemas`**: avaliar uma linha "Exportação de dados (PDF ou planilha)".
    - Ela só entra se for possível preencher Sim, Não ou "--" de cada ferramenta pelas páginas oficiais, consultadas de novo e com data.
    - Pelo que se sabe hoje, o PPFR já é uma planilha, e as demais precisariam ser conferidas.
    - Se não der para preencher com fonte, a linha não entra.
11. **Resumo e abstract**: o resumo lista as funções, como "previsão de peso por semana" e o "acompanhamento do animal ao longo do tempo". Acrescentar ali uma frase curta: "Os dados do paciente e da dieta podem ser exportados em PDF e em planilha." Fazer o mesmo no abstract.
12. **Cap. 4, síntese** (l. 12): opcional, citar a exportação junto das funcionalidades.
13. **Compilar** (local e Overleaf), conferir 0 erros, 0 `Overfull` e 0 citações indefinidas, e atualizar `PFC-2/.claude/estado.md`.

### 8.4 Feito (26/11/2026)

- Documento de requisitos v1.4 no Google Docs: os dois RFs são o **RF59** "Exportar dados do paciente" (categoria Avaliação) e o **RF68** "Exportar prescrição dietética" (categoria Dieta), em PDF e Excel, com o Técnico; marcados como implementados. Total de 71, com 68 implementados.
- Testes medidos no commit `c1b7d72`: 469 métodos / 590 casos (13 grupos) e 376 testes / 34 arquivos, 0 falhas.
- Monografia: Caps. 2, 3 e 4, resumo, abstract e três entradas no `tese.bib`; duas figuras novas em `fig/exportacao/` (menu e os PDFs do Odin). A linha "Exportação de dados" do Cap. 1 não entrou (Vetsmart, NutroVET, Balance It e PremieRvet sem informação clara nas páginas oficiais). Compilação local e no Overleaf limpa, 78 páginas. Detalhes em `PFC-2/.claude/estado.md`.
- O Excel do Odin não entrou como figura.

### 8.3 O que **não** muda

- A exportação traz um gráfico do **peso** do animal, não do ECC. O RF "gráfico de evolução do ECC" continua não implementado e fica nos trabalhos futuros.
- Nenhuma tabela, entidade ou migration nova; o modelo de dados (DER) não muda.
- As políticas de acesso não mudam: a rota nova usa a `VisualizaTudo`, que já existe.
