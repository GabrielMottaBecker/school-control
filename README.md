# school-control

Sistema de Controle Acadêmico desenvolvido com **NestJS** e **TypeScript**, seguindo os princípios de Domain-Driven Design (DDD) com Bounded Contexts.

> Disciplina: Desenvolvimento de Microserviço — Prof. Guilherme Alves — Faculdade Donaduzzi

---

## Tecnologias

- [NestJS 11](https://nestjs.com/) — framework backend modular
- [TypeScript](https://www.typescriptlang.org/) — linguagem principal com tipagem estrita
- [Drizzle ORM](https://orm.drizzle.team/) — ORM type-safe para PostgreSQL
- [PostgreSQL](https://www.postgresql.org/) — banco de dados relacional
- [Node.js 20+](https://nodejs.org/) — ambiente de execução
- [Biome](https://biomejs.dev/) — linter e formatter
- [@nestjs/jwt](https://github.com/nestjs/jwt) — geração e verificação de tokens JWT
- [bcryptjs](https://github.com/dcodeIO/bcrypt.js) — hash seguro de senhas

---

## Pré-requisitos

- Node.js >= 20
- PostgreSQL instalado e em execução
- NestJS CLI instalado globalmente

```bash
npm install -g @nestjs/cli
```

---

## Instalação

```bash
# 1. Instalar dependências
npm install

# 2. Criar o arquivo .env na raiz do projeto
DATABASE_URL=postgres://postgres:SUA_SENHA@localhost:5432/school_control
PORT=3000
JWT_SECRET=sua-chave-secreta-longa-e-aleatoria

# 3. Criar o banco de dados no PostgreSQL
psql -U postgres -c "CREATE DATABASE school_control;"

# 4. Aplicar o schema no banco
npm run db:push

# 5. Iniciar a aplicação
npm run start:dev
```

A API estará disponível em `http://localhost:3000`.

> **Nota:** use `npm run db:push` em vez de `db:migrate` caso o banco já possua tabelas criadas anteriormente. O `db:push` sincroniza apenas o que falta sem tentar recriar o que já existe.

---

## Scripts

| Comando | Descrição |
|---|---|
| `npm run start:dev` | Inicia em modo desenvolvimento com hot reload |
| `npm run start:prod` | Inicia em modo produção |
| `npm run build` | Compila o TypeScript para `dist/` |
| `npm run db:generate` | Gera os arquivos SQL de migration |
| `npm run db:migrate` | Aplica as migrations no banco |
| `npm run db:push` | Aplica os schemas diretamente sem migration |
| `npm run db:studio` | Abre o Drizzle Studio no navegador (`https://local.drizzle.studio`) |
| `npm run lint` | Executa o linter Biome |
| `npm run check` | Verificação completa com Biome (lint + format) |

---

## Estrutura do Projeto

```
src/
├── app.module.ts                              módulo raiz da aplicação
├── main.ts                                    ponto de entrada
├── modules/
│   ├── academic/
│   │   ├── students/                          Bounded Context: Alunos
│   │   │   ├── domain/
│   │   │   │   ├── models/
│   │   │   │   │   └── student.entity.ts
│   │   │   │   └── repositories/
│   │   │   │       └── student-repository.interface.ts
│   │   │   ├── application/
│   │   │   │   ├── dto/
│   │   │   │   │   └── student.dto.ts
│   │   │   │   └── services/
│   │   │   │       ├── create-student.service.ts
│   │   │   │       ├── edit-student.service.ts
│   │   │   │       ├── list-students.service.ts
│   │   │   │       ├── return-student.service.ts
│   │   │   │       └── remove-student.service.ts
│   │   │   ├── infra/
│   │   │   │   ├── controllers/
│   │   │   │   │   └── students.controller.ts
│   │   │   │   ├── database/schemas/
│   │   │   │   │   └── student.schema.ts
│   │   │   │   └── repositories/
│   │   │   │       └── drizzle-student.repository.ts
│   │   │   └── students.module.ts
│   │   └── teachers/                          Bounded Context: Professores
│   │       ├── domain/
│   │       │   ├── models/
│   │       │   │   └── teacher.entity.ts
│   │       │   └── repositories/
│   │       │       └── teacher-repository.interface.ts
│   │       ├── application/
│   │       │   ├── dto/
│   │       │   │   └── teacher.dto.ts
│   │       │   └── services/
│   │       │       ├── create-teacher.service.ts
│   │       │       ├── edit-teacher.service.ts
│   │       │       ├── list-teachers.service.ts
│   │       │       ├── return-teacher.service.ts
│   │       │       └── remove-teacher.service.ts
│   │       ├── infra/
│   │       │   ├── controllers/
│   │       │   │   └── teachers.controller.ts
│   │       │   ├── database/schemas/
│   │       │   │   └── teacher.schema.ts
│   │       │   └── repositories/
│   │       │       └── drizzle-teacher.repository.ts
│   │       └── teachers.module.ts
│   ├── auth/                                  Módulo de Autenticação
│   │   ├── application/
│   │   │   ├── dto/
│   │   │   │   └── login.dto.ts
│   │   │   └── services/
│   │   │       └── auth.service.ts
│   │   ├── infra/
│   │   │   ├── controllers/
│   │   │   │   └── auth.controller.ts
│   │   │   └── guards/
│   │   │       ├── jwt-auth.guard.ts          valida o token JWT (global)
│   │   │       └── permissions.guard.ts       verifica permissões por entidade (global)
│   │   └── auth.module.ts
│   └── users/                                 Módulo de Usuários
│       ├── domain/
│       │   ├── models/
│       │   │   └── user.entity.ts
│       │   └── repositories/
│       │       └── user-repository.interface.ts
│       ├── application/
│       │   ├── dto/
│       │   │   └── create-user.dto.ts
│       │   └── services/
│       │       └── user.service.ts
│       ├── infra/
│       │   ├── controllers/
│       │   │   └── users.controller.ts
│       │   ├── database/schemas/
│       │   │   └── user.schema.ts
│       │   └── repositories/
│       │       └── drizzle-user.repository.ts
│       └── users.module.ts
└── shared/
    ├── domain/
    │   └── enums/
    │       └── permission.enum.ts             enum de todas as permissões
    └── infra/
        ├── database/
        │   ├── database.module.ts             módulo compartilhado de banco
        │   ├── drizzle.service.ts             conexão com PostgreSQL via Pool
        │   └── drizzle/                       arquivos SQL de migration
        └── decorators/
            ├── public.decorator.ts            @Public() — rota sem autenticação
            ├── permissions.decorator.ts       @RequirePermissions() — exige permissões
            └── current-user.decorator.ts      @CurrentUser() — injeta usuário do JWT
```

---

## Autenticação e Autorização

A API utiliza **JWT (JSON Web Token)** para autenticação e um sistema de **permissões por entidade** para autorização.

### Fluxo

```
Cliente → POST /auth/login → recebe accessToken (JWT)
         ↓
Cliente → GET /teachers (Authorization: Bearer <token>)
                → JwtAuthGuard valida o token
                → PermissionsGuard verifica se o usuário tem teachers:read
                → 200 OK  ou  401 Unauthorized  ou  403 Forbidden
```

### Payload do JWT

```json
{
  "sub": "uuid-do-usuario",
  "email": "usuario@email.com",
  "permissions": ["teachers:read", "students:write"]
}
```

### Permissões disponíveis

| Permissão | Acesso liberado |
|---|---|
| `students:read` | GET /students e GET /students/:id |
| `students:write` | POST /students e PUT /students/:id |
| `students:delete` | DELETE /students/:id |
| `teachers:read` | GET /teachers e GET /teachers/:id |
| `teachers:write` | POST /teachers e PUT /teachers/:id |
| `teachers:delete` | DELETE /teachers/:id |
| `users:read` | GET /users e GET /users/:id |

### Guards globais

Os guards são registrados como `APP_GUARD` no `AuthModule`, aplicando-se automaticamente a todas as rotas da aplicação sem necessidade de `@UseGuards()` nos controllers.

| Guard | Ordem | Responsabilidade |
|---|---|---|
| `JwtAuthGuard` | 1º | Extrai e valida o token do header `Authorization: Bearer` |
| `PermissionsGuard` | 2º | Verifica se o usuário possui as permissões exigidas pela rota |

Rotas marcadas com `@Public()` ignoram ambos os guards.

---

## Bounded Contexts

| Contexto | Módulo | Responsabilidades |
|---|---|---|
| Acadêmico | `academic` | Cadastro de alunos, professores e disciplinas |
| Oferta Acadêmica | `offering` | Criação de turmas, vínculo de disciplina e professor |
| Matrícula | `enrollment` | Matrícula de alunos em turmas, cancelamento, consultas |
| Frequência | `attendance` | Registro de presença/ausência por aula |

---

## Rotas da API

### Auth — `/auth`

| Método | Rota | Autenticação | Descrição |
|---|---|---|---|
| `POST` | `/auth/login` | Pública | Autentica e retorna o accessToken |

**Corpo — POST /auth/login:**

```json
{
  "email": "usuario@email.com",
  "password": "senha123"
}
```

**Resposta:**

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Users — `/users`

| Método | Rota | Permissão | Descrição |
|---|---|---|---|
| `POST` | `/users` | Pública | Cadastra um novo usuário |
| `GET` | `/users` | `users:read` | Lista todos os usuários |
| `GET` | `/users/:id` | `users:read` | Retorna um usuário pelo ID |

**Corpo — POST /users:**

```json
{
  "email": "usuario@email.com",
  "password": "senha123",
  "teacherId": "uuid-opcional-do-professor",
  "permissions": ["teachers:read", "students:read", "students:write"]
}
```

| Campo | Tipo | Descrição | Obrigatório |
|---|---|---|---|
| `email` | string | E-mail único | Sim |
| `password` | string | Senha (mínimo 6 caracteres, armazenada como hash) | Sim |
| `teacherId` | string (uuid) | Vínculo opcional com um professor | Não |
| `permissions` | string[] | Lista de permissões concedidas ao usuário | Sim |

---

### Students — `/students`

| Método | Rota | Permissão | Descrição |
|---|---|---|---|
| `GET` | `/students` | `students:read` | Lista todos os alunos |
| `GET` | `/students/:id` | `students:read` | Retorna um aluno pelo ID |
| `POST` | `/students` | `students:write` | Cadastra um novo aluno |
| `PUT` | `/students/:id` | `students:write` | Atualiza os dados de um aluno |
| `DELETE` | `/students/:id` | `students:delete` | Remove um aluno |

**Corpo — POST / PUT:**

```json
{
  "name": "João da Silva",
  "email": "joao.silva@email.com",
  "document": "12345678900",
  "registration": "2024001"
}
```

| Campo | Tipo | Descrição | Obrigatório |
|---|---|---|---|
| `name` | string | Nome completo do aluno | Sim |
| `email` | string | E-mail único | Sim |
| `document` | string | CPF ou documento (único, max 20 chars) | Sim |
| `registration` | string | Matrícula acadêmica (única, max 20 chars) | Sim |

---

### Teachers — `/teachers`

| Método | Rota | Permissão | Descrição |
|---|---|---|---|
| `GET` | `/teachers` | `teachers:read` | Lista todos os professores |
| `GET` | `/teachers/:id` | `teachers:read` | Retorna um professor pelo ID |
| `POST` | `/teachers` | `teachers:write` | Cadastra um novo professor |
| `PUT` | `/teachers/:id` | `teachers:write` | Atualiza os dados de um professor |
| `DELETE` | `/teachers/:id` | `teachers:delete` | Remove um professor |

**Corpo — POST / PUT:**

```json
{
  "name": "Professor Teste",
  "email": "professor.teste@gmail.com",
  "document": "98765432100",
  "specialty": "Backend",
  "registration": "PROF2024001"
}
```

| Campo | Tipo | Descrição | Obrigatório |
|---|---|---|---|
| `name` | string | Nome completo do professor | Sim |
| `email` | string | E-mail único | Sim |
| `document` | string | CPF ou documento (único, max 20 chars) | Sim |
| `specialty` | string | Área de especialização | Sim |
| `registration` | string | Matrícula funcional (única, max 20 chars) | Sim |

---

## Testando com Postman

### 1. Criar um usuário

`POST /users` — rota pública, sem token.

```json
{
  "email": "admin@escola.com",
  "password": "senha123",
  "permissions": [
    "teachers:read", "teachers:write", "teachers:delete",
    "students:read", "students:write", "students:delete",
    "users:read"
  ]
}
```

### 2. Fazer login

`POST /auth/login` — retorna o `accessToken`.

```json
{
  "email": "admin@escola.com",
  "password": "senha123"
}
```

### 3. Usar o token

Em todas as requisições protegidas, adicione o header:

```
Authorization: Bearer <accessToken>
```

No Postman: aba **Authorization → Bearer Token** e cole o valor do `accessToken`.

### Exemplos de resposta de erro

```json
// 401 — sem token ou token inválido
{ "statusCode": 401, "message": "Missing token" }

// 401 — token expirado
{ "statusCode": 401, "message": "Invalid or expired token" }

// 403 — autenticado mas sem permissão
{ "statusCode": 403, "message": "Insufficient permissions" }
```

---

## Respostas HTTP

| Código | Status | Situação |
|---|---|---|
| `200` | OK | Requisição bem-sucedida |
| `201` | Created | Recurso criado com sucesso |
| `401` | Unauthorized | Token ausente, inválido ou expirado |
| `403` | Forbidden | Usuário autenticado sem permissão suficiente |
| `404` | Not Found | Recurso não encontrado |
| `409` | Conflict | E-mail ou documento já cadastrado |
| `500` | Internal Server Error | Erro interno na aplicação |

---

## Banco de Dados

### Tabela `users`

| Coluna | Tipo | Descrição |
|---|---|---|
| `id` | uuid PK | Gerado automaticamente |
| `email` | text UNIQUE | E-mail único |
| `password` | text | Senha armazenada como hash bcrypt |
| `teacher_id` | uuid FK | Referência opcional à tabela `teachers` |
| `permissions` | text[] | Array de permissões concedidas |
| `created_at` | timestamptz | Data de criação |
| `updated_at` | timestamptz | Data de atualização |

### Tabela `students`

| Coluna | Tipo | Descrição |
|---|---|---|
| `id` | uuid PK | Gerado automaticamente |
| `name` | text | Nome do aluno |
| `email` | text UNIQUE | E-mail único |
| `document` | varchar(20) UNIQUE | Documento único |
| `registration` | varchar(20) UNIQUE | Matrícula única |
| `created_at` | timestamptz | Data de criação |
| `updated_at` | timestamptz | Data de atualização |

### Tabela `teachers`

| Coluna | Tipo | Descrição |
|---|---|---|
| `id` | uuid PK | Gerado automaticamente |
| `name` | text | Nome do professor |
| `email` | text UNIQUE | E-mail único |
| `document` | varchar(20) UNIQUE | Documento único |
| `specialty` | text | Área de especialização |
| `registration` | varchar(20) UNIQUE | Matrícula funcional única |
| `created_at` | timestamptz | Data de criação |
| `updated_at` | timestamptz | Data de atualização |

### Visualizar dados

```bash
npm run db:studio
```

Acesse `https://local.drizzle.studio` para visualizar e editar os dados pelo navegador.

---

## Arquitetura NestJS

O fluxo de cada requisição percorre as seguintes camadas:

```
Request → JwtAuthGuard → PermissionsGuard → Pipe → Controller → Service → Repository → DB
               ↓                ↓
           401 Unauth       403 Forbidden
                                                                               ↓
Response ←────────────────────────────────────────────────────────────────────
                                      ↓
                             Exception Filter (em caso de erro)
```

| Componente | Decorator | Responsabilidade |
|---|---|---|
| Module | `@Module` | Organiza e delimita o Bounded Context |
| Controller | `@Controller` | Recebe requisições HTTP e define rotas |
| Service | `@Injectable` | Contém as regras de negócio |
| Repository | `@Injectable` | Acesso ao banco de dados via Drizzle ORM |
| Guard | `CanActivate` | Controle de acesso e autorização |
| Pipe | `PipeTransform` | Validação e transformação de dados |
| Interceptor | `NestInterceptor` | Executa antes e após o controller |
| Exception Filter | `@Catch` | Captura e padroniza respostas de erro |
