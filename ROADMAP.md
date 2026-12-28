# Plano de estudo: finance-api

API de finanças pessoais para estudar backend no padrão de mercado. Stack: TypeScript, Fastify, PostgreSQL, Prisma, Zod, JWT, Vitest e Docker.

Marque `- [ ]` como `- [x]` conforme for terminando. No fim de cada parte: rode o critério de pronto, faça o commit indicado e dê `git push`.

Mensagens de commit:

```text
chore: initialize typescript fastify project
feat: add health check route
feat: add user registration
```

## Stack de mercado (e por que)

- **TypeScript**: padrão em vaga fullstack Node.
- **Fastify**: plugins, schema e hooks, com mais estrutura que Express.
- **PostgreSQL**: banco relacional mais pedido em vaga backend.
- **Prisma**: schema, migration e client.
- **Zod**: validação de entrada. A API nunca confia no body.
- **JWT + hash de senha**: autenticação padrão de API REST.
- **Vitest**: testes automatizados.
- **Docker**: entra na Parte 12. O banco começa local ou na nuvem (Neon/Supabase).

Arquitetura:

```text
Cliente -> routes -> service -> repository -> PostgreSQL
```

Cada módulo (`users`, `accounts`, `transactions`) terá `routes`, `service` e `repository`. A rota recebe HTTP. O service tem a regra. O repository fala com o banco.

---

## Parte 0 — Fundação e GitHub

Objetivo: o projeto existir de verdade no GitHub, com TypeScript rodando.

- [x] Criar `ROADMAP.md` com este plano e os checkboxes
- [x] Criar `.gitignore` com `node_modules`, `.env`, `dist`
- [x] Rodar `git init` dentro de `finance-api`
- [x] Criar o repositório `finance-api` no GitHub, vazio, sem README
- [x] Conectar o remote e fazer o primeiro push
- [x] Instalar TypeScript e tipos: `typescript`, `tsx`, `@types/node`
- [x] Criar `tsconfig.json` com `strict: true`, `rootDir: src`, `outDir: dist`
- [x] Ajustar `package.json`: `"type": "module"`, scripts `dev`, `build`, `start`
- [x] Criar `src/server/app.ts` e `src/server/server.ts`
- [x] Subir o servidor e ver o processo rodando no terminal

Critério de pronto: `npm run dev` sobe sem erro.

Commit: `chore: initialize typescript fastify project`

Estudar: diferença entre `dependencies` e `devDependencies`; o que `tsx` faz; por que `strict` existe.

---

## Parte 1 — Primeira rota HTTP

Objetivo: entender request, response e status code. Isso é a base de qualquer API.

- [x] Criar `GET /health` que devolve `{ "status": "ok" }` com status 200
- [x] Testar no navegador ou no Insomnia/Thunder Client
- [x] Criar `GET /` só para ver o Fastify responder JSON
- [x] Ler o log do Fastify (ele usa Pino) e identificar método, URL e status
- [x] Separar a criação do app (`app.ts`) da subida do servidor (`server.ts`)

Critério de pronto: `GET /health` responde 200.

Commit: `feat: add health check route`

Estudar: métodos HTTP; status 200, 201, 400, 401, 404, 500; por que health check existe em produção.

---

## Parte 2 — Variáveis de ambiente e configuração

Objetivo: nada de porta, senha ou URL hardcoded. No mercado isso vai para `.env`.

- [x] Criar `.env.example` com `PORT`, `NODE_ENV`, `DATABASE_URL`, `JWT_SECRET`
- [x] Criar `.env` local (esse arquivo nunca vai para o GitHub)
- [x] Validar as variáveis na subida do servidor; se faltar alguma, o processo não sobe
- [x] Usar `PORT` do ambiente em vez de número fixo

Critério de pronto: o servidor sobe com `.env` e falha de forma clara se `JWT_SECRET` não existir.

Commit: `chore: add environment config validation`

Estudar: por que `.env` fica no `.gitignore`; diferença entre `.env` e `.env.example`.

---

## Parte 3 — Banco de dados com Prisma e PostgreSQL

Objetivo: persistir dados. Sem banco, a API não é backend de mercado.

- [x] Instalar PostgreSQL local **ou** criar um banco grátis no Neon/Supabase
- [x] Colocar a `DATABASE_URL` no `.env`
- [x] Instalar Prisma e inicializar em `src/database` / `prisma`
- [x] Criar o model `User` (`id`, `name`, `email`, `passwordHash`, `createdAt`)
- [x] Rodar a primeira migration
- [x] Criar um plugin Fastify que conecta o Prisma e fecha a conexão ao encerrar
- [x] Confirmar no Prisma Studio ou no cliente SQL que a tabela existe

Critério de pronto: a migration cria a tabela `User` no PostgreSQL.

Commit: `feat: setup prisma and postgresql`

Estudar: o que é migration; chave primária; unique em `email`; por que a senha nunca é salva em texto puro (isso entra de verdade na Parte 5).

---

## Parte 4 — Módulo de usuários (ainda sem login)

Objetivo: primeiro CRUD organizado em camadas, não tudo dentro da rota.

- [x] Criar `src/modules/users/users.routes.ts`
- [x] Criar `src/modules/users/users.service.ts`
- [x] Criar `src/modules/users/users.repository.ts`
- [x] `POST /users` cria usuário (por enquanto aceite senha e grave um hash fake só para o fluxo; o hash real vem na Parte 5)
- [x] `GET /users/:id` busca um usuário
- [x] Nunca devolver `passwordHash` na resposta
- [x] Tratar e-mail duplicado com status 409

Critério de pronto: criar um usuário e buscá-lo pelo id, sem vazar o hash.

Commit: `feat: add users module with layered structure`

Estudar: responsabilidade de route, service e repository; por que a rota não deve chamar o Prisma direto.

---

## Parte 5 — Validação, erros e senha

Objetivo: a API recusar dado inválido e nunca vazar detalhe interno.

- [x] Instalar Zod
- [x] Validar body de `POST /users` (nome, e-mail, senha mínima)
- [x] Responder 400 com mensagem clara quando a validação falhar
- [x] Criar um error handler global no Fastify
- [x] Criar erros de aplicação (`NotFoundError`, `ConflictError`) em vez de `throw new Error` solto
- [x] Instalar `bcrypt` ou `argon2` e hashear a senha no cadastro
- [x] Trocar o hash fake da Parte 4 pelo hash real

Critério de pronto: body inválido retorna 400; e-mail repetido retorna 409; a senha no banco é um hash.

Commit: `feat: add validation error handling and password hash`

Estudar: hash vs criptografia; por que 400 é erro do cliente e 500 é erro do servidor.

---

## Parte 6 — Autenticação com JWT

Objetivo: login de verdade. Quase toda vaga backend pede isso.

- [ ] `POST /auth/login` recebe e-mail e senha
- [ ] Comparar a senha com o hash
- [ ] Se estiver errado, responder 401 com a mesma mensagem para e-mail inexistente e senha errada
- [ ] Se estiver certo, devolver um JWT
- [ ] Criar um plugin/hook que lê `Authorization: Bearer <token>`
- [ ] Proteger `GET /users/:id` (só o próprio usuário, ou pelo menos só autenticado)
- [ ] Criar `GET /auth/me` que devolve o usuário do token

Critério de pronto: sem token, rota protegida retorna 401; com token válido, retorna 200.

Commit: `feat: add jwt authentication`

Estudar: o que vai dentro do JWT; por que o token expira; diferença entre autenticação (quem é você) e autorização (o que você pode fazer).

---

## Parte 7 — Contas financeiras

Objetivo: o domínio do projeto. Cada usuário tem as próprias contas.

- [ ] Model `Account` (`id`, `name`, `type`, `userId`, `createdAt`)
- [ ] Relacionar `Account` com `User`
- [ ] Migration nova
- [ ] `POST /accounts`, `GET /accounts`, `GET /accounts/:id`
- [ ] Um usuário só vê e cria contas dele (usar o id do token, nunca um `userId` vindo do body)
- [ ] Conta de outro usuário retorna 404

Critério de pronto: usuário A não consegue ler a conta do usuário B.

Commit: `feat: add accounts module`

Estudar: chave estrangeira; por que o `userId` sai do token; 404 em vez de 403 quando o recurso não é seu (evita vazar existência).

---

## Parte 8 — Transações e saldo

Objetivo: a regra de negócio principal. Aqui o backend deixa de ser só CRUD.

- [ ] Model `Transaction` (`id`, `accountId`, `type` income/expense, `amount`, `description`, `date`)
- [ ] Guardar dinheiro em centavos (`Int`), nunca em `float`
- [ ] `POST /transactions` e `GET /transactions` com filtro por conta
- [ ] Impedir transação em conta de outro usuário
- [ ] `GET /accounts/:id/balance` calcula saldo: entradas menos saídas
- [ ] Recusar `amount` menor ou igual a zero

Critério de pronto: duas transações alteram o saldo da conta de forma correta.

Commit: `feat: add transactions and account balance`

Estudar: por que dinheiro não usa ponto flutuante; o que é regra de negócio vs CRUD.

---

## Parte 9 — Listagem de mercado: paginação e filtros

Objetivo: endpoint de lista do jeito que o front consome em produção.

- [ ] `GET /transactions` aceita `page`, `pageSize`, `type`, `from`, `to`
- [ ] Resposta no formato `{ data, page, pageSize, total }`
- [ ] Limitar `pageSize` máximo (ex.: 50)
- [ ] Ordenar por data, da mais recente para a mais antiga
- [ ] Índice no banco para `accountId` + `date` se a migration fizer sentido

Critério de pronto: a listagem pagina e filtra sem devolver a tabela inteira.

Commit: `feat: add transaction pagination and filters`

Estudar: por que API de produção não devolve lista sem limite; query string vs body.

---

## Parte 10 — Testes automatizados

Objetivo: mudar código sem medo. Isso diferencia portfólio júnior de portfólio empregável.

- [ ] Instalar Vitest
- [ ] Teste de `GET /health`
- [ ] Teste de cadastro com body inválido (400)
- [ ] Teste de login com senha errada (401)
- [ ] Teste de usuário A tentando ler conta do usuário B (404)
- [ ] Teste de saldo depois de income e expense
- [ ] Script `npm test` no `package.json`
- [ ] Rodar os testes antes de cada commit daqui para frente

Critério de pronto: `npm test` passa.

Commit: `test: add api integration tests`

Estudar: teste de integração vs unidade; por que o teste chama a rota HTTP em vez de só a função.

---

## Parte 11 — Qualidade de API de mercado

Objetivo: o projeto parecer entregável, não só funcional.

- [ ] Documentar as rotas com Swagger (`@fastify/swagger`)
- [ ] Ligar CORS para um futuro front
- [ ] Rate limit no login
- [ ] README com: o que é o projeto, como rodar, variáveis de ambiente, rotas principais
- [ ] Script `lint` (ESLint) e corrigir os erros
- [ ] Revisar se algum `.env` ou senha foi commitado; se foi, rotacionar o segredo

Critério de pronto: outra pessoa consegue clonar, ler o README e subir a API.

Commit: `docs: add swagger readme and api hardening`

Estudar: CORS; rate limit; o que um README de backend precisa ter.

---

## Parte 12 — Docker e fechamento

Objetivo: subir API + banco do mesmo jeito em qualquer máquina. Docker ainda não está instalado; esta parte inclui instalar o Docker Desktop.

- [ ] Instalar Docker Desktop
- [ ] Criar `Dockerfile` da API
- [ ] Criar `docker-compose.yml` com `api` e `postgres`
- [ ] A API no Compose usa a `DATABASE_URL` do serviço `postgres`
- [ ] Rodar migration dentro do fluxo de subida
- [ ] Atualizar o README com o comando do Compose
- [ ] Marcar no GitHub o repositório como portfólio: descrição, topics (`nodejs`, `fastify`, `typescript`, `postgresql`)

Critério de pronto: `docker compose up` sobe API e banco.

Commit: `chore: add docker compose for api and postgres`

Estudar: imagem vs container; por que o banco no Compose não usa `localhost` dentro da API.

---

## Ordem e ritmo

Faça nesta ordem. Não comece autenticação antes do banco, e não comece Docker antes dos testes.

1. Parte 0 e 1: o servidor existe
2. Parte 2 e 3: configuração e banco
3. Parte 4, 5 e 6: usuário, validação e login
4. Parte 7, 8 e 9: o produto financeiro
5. Parte 10, 11 e 12: qualidade, documentação e deploy local

Quando uma parte terminar, o próximo passo é só a primeira task da parte seguinte.

## O que fica de fora de propósito

Refresh token, fila, Redis, microserviço e deploy em nuvem ficam para depois deste plano. Primeiro a API precisa estar correta, testada e publicada no GitHub.
