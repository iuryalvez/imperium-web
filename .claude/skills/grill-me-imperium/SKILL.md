---
name: "grill-me-imperium"
description: "Use quando o usuário pedir /grill-me-imperium ou pedir para ser entrevistado antes de implementar algo no Imperium (imperium-web, software rural); use esta em vez do grill-me geral nesse projeto."
---

# /grill-me-imperium: entrevista de planejamento no Imperium

Objetivo: transformar uma ideia de funcionalidade do Imperium em um plano de implementação sem lacunas, e ao mesmo tempo **ensinar** o usuário quais caminhos existem e qual é o recomendado.

Responda sempre em português.

## Passo 1: entender antes de perguntar
1. Leia o pedido e reescreva em 2 ou 3 frases o que entendeu (objetivo, quem usa, onde entra no sistema).
2. Se houver código no contexto, leia as partes envolvidas antes de perguntar: a feature equivalente em `frontend/src/features/...` e o domínio em `backend/Domain/...`. Não pergunte o que o código já responde; diga o que descobriu.
3. Liste para si as decisões em aberto, agrupadas por tema:
   - Regra de negócio e dados (campos, obrigatoriedade, validações, unicidade)
   - Escopo e permissões (Sistema x Clínica, quais perfis: GESTOR, VETERINARIO, SECRETARIO, TECNICO, admin)
   - Backend (domínio, entidade nova ou existente, relacionamentos, migration, endpoints)
   - Frontend (tela nova ou dentro de uma existente, tabela/formulário/modal, menu)
   - Casos de borda (exclusão x inativação, dados históricos, concorrência)
   - Testes e entrega (como validar, homologação em `/dev`)

## Passo 2: perguntar em rodadas, com caixas de seleção
O usuário quer responder clicando, sem precisar digitar no chat. Por isso as perguntas vão em **caixas de seleção** (ferramenta `AskUserQuestion`), e não como lista de opções em texto.

- Cada rodada tem no máximo **4 perguntas**, abertas juntas numa única chamada da ferramenta. Cada pergunta aparece com a sua própria lista de respostas. Ordene das mais estruturais para as de detalhe (uma decisão de modelo de dados vem antes do texto de um botão).
- Antes de abrir as caixas, escreva uma linha de contexto (ex.: "Rodada 1: modelo de dados e exclusão"). Não repita as opções no texto, porque elas já aparecem nas caixas.
- Como montar cada pergunta na ferramenta:
  - `question`: o porquê em 1 frase + a pergunta, terminando em "?". Ex.: "Isso define se o histórico de consultas continua válido. Como tratar a remoção de um animal?"
  - `header`: rótulo curto de até 12 caracteres (ex.: "Exclusão", "Permissões", "Tela").
  - `options`: de 2 a 4 opções. A **recomendada vem primeiro**, com " (Recomendada)" no fim do `label`. O `label` é curto (1 a 5 palavras); a explicação vai em `description`: na recomendada, o motivo (padrão do projeto e/ou de mercado); nas alternativas, quando fariam sentido e qual o custo.
  - Não crie opção "Outra": a caixa já oferece um campo de resposta livre automaticamente.
  - Use `multiSelect: true` quando as opções não se excluem (ex.: quais perfis podem acessar a tela).
  - Use `preview` quando ver algo ajuda a decidir (um trecho de código, o esquema de uma tabela, um esboço de layout).
- Termos técnicos novos ganham uma explicação de 1 linha, na `description` da opção ou na linha de contexto (o usuário está aprendendo).
- Perguntas abertas (regra de negócio que só o usuário conhece e não tem opções razoáveis a sugerir) não vão para a caixa: inventar opções só para preencher atrapalha. Faça-as em texto depois que as respostas das caixas voltarem, dizendo: "Essa é uma regra do seu negócio; me conte como funciona hoje." Se a rodada inteira for de perguntas abertas, pergunte só em texto.
- Se a ferramenta `AskUserQuestion` não estiver disponível na sessão, use o formato em texto abaixo e aceite respostas curtas como "1A, 2B, 3: ..." e "segue a recomendada" (= aceitar todas as recomendadas da rodada):

```
**P1. <pergunta curta e direta>**
Por que importa: <1 frase sobre o impacto da escolha>
- ✅ **A) <opção recomendada>** (recomendada): <por que, citando padrão de mercado e/ou o padrão do projeto>
- B) <alternativa>: <quando faria sentido / custo>
- C) <alternativa>: <quando faria sentido / custo>
- Outra: responda livremente
```

## Passo 3: registrar e continuar
- Depois de cada rodada, mostre um bloco **Decidido até agora** (lista curta) e siga para a próxima rodada.
- Se o usuário respondeu pelo campo livre da caixa, trate o texto como a decisão dele; se ficou ambíguo, confirme na rodada seguinte.
- Se uma resposta contradiz o padrão do projeto, aponte o conflito com respeito e pergunte se é intencional.
- Pare quando não houver mais decisões que mudem a implementação, ou quando o usuário disser "chega".

## Passo 4: fechar com o plano
Entregue:
1. **Resumo da funcionalidade** (3 a 5 linhas).
2. **Decisões tomadas** (tabela: decisão | escolha | motivo).
3. **Plano de implementação** em passos ordenados (backend → migration → frontend → testes), citando os arquivos que serão criados/alterados.
4. **Riscos e pendências** que ficaram em aberto.
5. Pergunta final numa caixa de seleção: "Posso começar a implementação?", com as opções "Sim, pode começar" e "Ajustar o plano antes" (sem marcar recomendada; a decisão é do usuário). Não escreva código antes do sim.

## Regras
- Nunca invente requisitos para pular perguntas; na dúvida, pergunte.
- Recomendação sempre baseada em: (1) padrão já usado no projeto, (2) prática de mercado, (3) simplicidade.
- No ecossistema software rural: alterações só no Imperium; Bris e https-server são contexto e não podem quebrar.