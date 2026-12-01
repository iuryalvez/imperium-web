---
name: contexto
description: Leia antes de qualquer tarefa no Imperium. Explica o que é o sistema (multi-tenant de clínicas veterinárias), Sistema x Clínica, perfis, entidades e regras de negócio, domínios do backend, ambientes, pendências e o que nunca pode quebrar.
---

# Contexto do Imperium

## O que é

O Imperium é um sistema web multi-tenant para clínicas veterinárias. Cada clínica é um tenant e só enxerga os próprios dados. Ele faz parte do ecossistema "software rural", desenvolvido na UFG pela Escola de Veterinária e Zootecnia (EVZ) com o Instituto de Informática (INF).

O Bris é outro sistema do mesmo ecossistema e roda no mesmo servidor. Para nós ele é só contexto: nunca alteramos o Bris nem o proxy `https-server`.

O Imperium ainda não está em produção com clientes reais. Mesmo assim, trate os dados como se fossem reais: use só dados fictícios em testes e exemplos.

## Sistema e Clínica

- Sistema é a administração do Imperium: cadastrar clínicas, gerenciar usuários e manter os catálogos compartilhados (raças e rações). Só o admin (claim `isAdmin`) acessa. As rotas ficam em `api/sistema/...` e as telas em `/sistema/...`.
- Clínica é o tenant: o dia a dia da clínica (animais, tutores, consultas, dietas, usuários da clínica). As rotas ficam em `api/clinica/...` e as telas em `/clinica/...`.

## Usuários, perfis e vínculos

- O usuário é global (um login só). Ele se liga a uma ou mais clínicas pelo vínculo `UsuarioPerfilClinica`, que guarda os perfis dele naquela clínica.
- Perfis na clínica (um usuário pode ter vários; vale a soma do que cada um permite):
  - GESTOR: administra a clínica (dashboard, dados e usuários da clínica) e tudo do atendimento.
  - VETERINARIO: animais, raças, rações, tutores, consultas, avaliações e dietas.
  - SECRETARIO: tutores e consultas (marca, edita, cancela e reabre); vê animais, raças, rações e o acompanhamento.
  - TECNICO: nível mais baixo. Gerencia animais, raças e rações e vê o acompanhamento (sem editar avaliação nem dieta). Não acessa consultas, tutores, usuários nem dados da clínica, e dos tutores vê só o nome.
- O admin do sistema tem `isAdmin` e pode simular acesso a uma clínica escolhendo perfis. Na simulação ele tem exatamente o acesso dos perfis escolhidos (não há atalho por `isAdmin` nas rotas da clínica); nas rotas do Sistema continua admin.
- Todo usuário tem o Meu Painel (início da clínica): os próprios dados e uma seção por perfil (consultas que o secretário marcou, atendimentos do veterinário).
- Depois do login, o usuário escolhe o vínculo (a clínica). A partir daí o token JWT (em cookie) carrega o `clinicaId` e os perfis daquela clínica.
- O login usa Cloudflare Turnstile como proteção contra robôs.
- O que cada perfil pode fazer é definido pelas policies em `backend/Program.cs` (`VisualizaTudo`, `VisualizaAtendimento`, `GerenciaClinica`, `GerenciaAnimais`, `GerenciaRacoes`, `GerenciaAcompanhamento`, `GerenciaTutores`, `GerenciaConsultas`, `GerenciaSistema`...), espelhadas no frontend em `src/utils/permissoes.js`. O frontend só esconde menu, rotas e botões; a segurança real é do backend.
- Sessão: o token vai só no cookie HttpOnly (nome e `Path` por ambiente, `SameSite=Strict`), nunca no corpo da resposta. A cada requisição o backend confere no banco usuário ativo, carimbo de segurança (claim `stamp`), vínculo e perfis atuais; logout, troca ou redefinição de senha e desativação derrubam todas as sessões do usuário. "Lembrar-me" dura 7 dias renováveis, com teto de 30 dias desde o login.
- Proteções das rotas de auth: Turnstile no login e no "esqueci minha senha", bloqueio da conta após 5 senhas erradas (15 min), rate limit por IP e recusa de requisições que alteram dados vindas de outra origem (`ValidaOrigemMiddleware`). O IP do cliente vem de `X-Real-IP` (`HttpContext.GetClienteIp()`).
- O token de vínculo tem o id do vínculo no `NameIdentifier` e o id do usuário na claim `usuarioId`. Para gravar "quem fez" (consulta, avaliação, cancelamento) use sempre o id do usuário (`User.GetUsuarioId()`).

## Entidades e regras de negócio

- Clínica: o tenant, mantido pelo admin do sistema.
- Usuário: global, ligado às clínicas pelos vínculos. Fica inativo quando todos os vínculos estão inativos.
- Vínculo inativo (perfil `INATIVO` na lista de perfis): não aparece para escolha no login, não entra na clínica e não passa em nenhuma policy, mesmo que tenha outros perfis. Um token já emitido deixa de valer assim que o vínculo é desativado. O gestor continua vendo e reativando esse usuário em Usuários da clínica.
- Tutor: pertence a uma clínica (`ClinicaId`). O CPF é único por clínica: o mesmo CPF pode existir em clínicas diferentes, mas não duas vezes na mesma.
- Animal: pertence a uma clínica. Liga-se aos tutores pela tabela N:N `TutorAnimal`, e animal e tutor precisam ser da mesma clínica.
- Raça e Ração: há um catálogo do sistema (`ClinicaId` nulo), mantido pelo admin, e itens próprios de cada clínica. Quando a clínica edita um item do sistema, nasce uma cópia da clínica. A clínica não exclui nem desativa item do sistema, mas pode ocultá-lo só para ela (`RacaOcultaClinica`, `RacaoOcultaClinica`).
- Consulta: pertence a uma clínica, com animal, tutor e o usuário que a marcou (`UsuarioId`). Pode ter uma Avaliação (dados clínicos e nutricionais do animal), com o usuário que a preencheu. Não existe "veterinário responsável".
- Status da consulta: Pendente (sem avaliação), Em andamento (com avaliação), Concluída (avaliação com dieta) e Cancelada. Só o cancelamento é gravado (data, motivo opcional e quem cancelou); os demais são calculados. Só consulta pendente pode ser cancelada; a cancelada pode ser reaberta e, enquanto cancelada, não é editada nem recebe avaliação.
- Dieta: nasce de uma avaliação, usa uma ração e guarda o cálculo da necessidade energética (`CalculoNecessidadeEnergetica` em `SaudeAnimal/Services`), conforme o tipo de dieta (manutenção, crescimento, gestação, lactação, emagrecimento). Tem registros semanais de peso (`RegistroPesoDieta`).
- Diretriz da dieta: o veterinário escolhe NRC (2006) ou FEDIAF (2025) no formulário (`DiretrizNutricional`, gravada na dieta; as antigas ficam NRC). A diretriz filtra os perfis metabólicos (atributo `DiretrizRef` em `PerfilMetabolico`; sem o atributo, o perfil é do NRC) e define a fórmula do crescimento. Um perfil de outra diretriz é recusado. O gato filhote pela FEDIAF grava também o `FatorCrescimento` da idade. K, p e a descrição (com autor, ano e tabela) continuam gravados para o cálculo poder ser conferido.
- Fase da vida (`Animal.FaseVida`, calculada, não gravada no animal): segue as diretrizes da AAHA. Gato (AAHA/AAFP 2021, Quimby et al.): Filhote < 1 ano, Jovem 1–6, Adulto 7–10 e Sênior 11+, sem Geriátrico. Cão (AAHA 2019, Creevy et al., que define as fases pela expectativa de vida): o sistema aproxima com idades fixas, Filhote < 1, Jovem 1–2 e, com peso de referência abaixo de 25 kg, Adulto 3–6, Sênior 7–10 e Geriátrico 11+; a partir de 25 kg, Adulto 3–5, Sênior 6–8 e Geriátrico 9+. A monografia descreve essa regra (Cap. 3) e cita só a AAHA (30/11/2026).
- Acompanhamento: agrupa as avaliações de um animal ao longo do tempo.
- Dieta e Acompanhamento não têm `ClinicaId` próprio: chegam à clínica pela avaliação, consulta ou animal. Qualquer consulta a elas precisa passar por esse caminho para respeitar o tenant.

Regras gerais:

- Cadastros têm status ativo ou inativo. Desativar é o normal; inativo continua no histórico, mas não pode ser escolhido em registro novo.
- Excluir só é permitido quando o registro não está em uso. Se estiver, o sistema pede para desativar.
- Edição é parcial: campo não enviado mantém o valor atual.

## O que nunca pode quebrar

- Isolamento entre clínicas: uma clínica nunca lê nem altera dados de outra. Isso é exigência da LGPD (dados de tutores são dados pessoais).
- O `clinicaId` vem sempre do token no backend. O frontend nunca envia `clinicaId`, e o backend nunca aceita um vindo do body ou da query.
- O Bris e o `https-server` não são alterados. As rotas da API continuam sob `/api/` e os nomes dos containers não mudam.
- Segredos não são lidos nem copiados: `.env`, chaves, senhas e tokens ficam fora de respostas, commits e arquivos.
- Testes e exemplos usam só dados fictícios (CPF gerado, nomes inventados).

## Domínios do backend

As pastas em `backend/Domain/` são:

- `AtendimentoAnimal`: animais, tutores, raças, consultas, avaliações e acompanhamento.
- `SaudeAnimal`: rações, dietas, registros de peso e cálculo energético.
- `GestaoClinica`: clínicas e dashboard.
- `Usuarios`: usuários, vínculos, perfil pessoal e e-mail.
- `Auth`: login, token, vínculos e Turnstile.
- `General` e `Utils`: extensões, `ServiceResult`, mapeamento e paginação.

## Ambientes

- Local: API com `make dev-up-api` e frontend com `make dev-up-frontend`, banco PostgreSQL local configurado no `.env`.
- Homologação: `imperium.evz.ufg.br/dev/` (branch `dev`), containers com sufixo `-homolog`.
- Produção: `imperium.evz.ufg.br/` (branch `main`).

## Pendências conhecidas

- Testes automatizados: backend em `backend.Tests` (`make test`) e frontend com Jest (`make test-frontend`: `utils/` e os hooks das telas). Veja a skill `testes`.

As pendências abaixo ficam para depois e **não entram na monografia** (decisão do iury, 01/12/2026):

- `GET sistema/usuarios` ainda não segue o contrato de paginação.
- Há legado fora do padrão: `backend/Services/ValidateService.cs` e `backend/Interfaces/` na raiz, regra de negócio em `UsuarioController` e alguns nomes de arquivo do frontend sem `DaClinica`.
- O frontend ainda usa o Create React App (`react-scripts` 5), que foi descontinuado. Depois da auditoria de 27/11/2026, o `npm audit` mostra 34 alertas (9 baixos, 9 moderados, 16 altos). Quase todos vêm do ferramental de build e teste (webpack-dev-server, Jest, svgo, workbox). Esse ferramental não entra na imagem de produção, que é um nginx com a pasta `build/`. Para zerar a maior parte é preciso trocar o CRA por outro bundler: o escolhido é o Rsbuild (decisão de 27/11/2026, citada como trabalho futuro na monografia), que tem guia de migração do CRA (https://rsbuild.rs/guide/migration/cra). Isso fica como trabalho futuro e precisa de plano próprio: as variáveis `REACT_APP_*` e o `PUBLIC_URL`, a saída em `build/` (`output.distPath.root`), o Jest (manter ou trocar pelo Rstest), o `index.html` e o Dockerfile. Os alertas das ferramentas de teste só somem se os testes também migrarem. Os 3 alertas moderados de execução que restam (react-router 6 e uuid do exceljs) não se aplicam ao Imperium.
