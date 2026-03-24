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
JWT_SECRET=123456

# 3. Criar o banco de dados no PostgreSQL
psql -U postgres -c "CREATE DATABASE school_control;"

# 4. Executar as migrations
npm run db:generate
npm run db:migrate

# 5. Iniciar a aplicação
npm run start:dev
```

A API estará disponível em `http://localhost:3000`.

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
├── app.module.ts                         módulo raiz da aplicação
├── main.ts                               ponto de entrada
├── modules/
│   └── academic/
│       ├── students/                     Bounded Context: Alunos
│       │   ├── domain/
│       │   │   ├── models/
│       │   │   │   └── student.entity.ts
│       │   │   └── repositories/
│       │   │       └── student-repository.interface.ts
│       │   ├── application/
│       │   │   ├── dto/
│       │   │   │   └── student.dto.ts
│       │   │   └── services/
│       │   │       ├── create-student.service.ts
│       │   │       ├── edit-student.service.ts
│       │   │       ├── list-students.service.ts
│       │   │       ├── return-student.service.ts
│       │   │       └── remove-student.service.ts
│       │   ├── infra/
│       │   │   ├── controllers/
│       │   │   │   └── students.controller.ts
│       │   │   ├── database/schemas/
│       │   │   │   └── student.schema.ts
│       │   │   └── repositories/
│       │   │       └── drizzle-student.repository.ts
│       │   └── students.module.ts
│       └── teachers/                     Bounded Context: Professores
│           ├── domain/
│           │   ├── models/
│           │   │   └── teacher.entity.ts
│           │   └── repositories/
│           │       └── teacher-repository.interface.ts
│           ├── application/
│           │   ├── dto/
│           │   │   └── teacher.dto.ts
│           │   └── services/
│           │       ├── create-teacher.service.ts
│           │       ├── edit-teacher.service.ts
│           │       ├── list-teachers.service.ts
│           │       ├── return-teacher.service.ts
│           │       └── remove-teacher.service.ts
│           ├── infra/
│           │   ├── controllers/
│           │   │   └── teachers.controller.ts
│           │   ├── database/schemas/
│           │   │   └── teacher.schema.ts
│           │   └── repositories/
│           │       └── drizzle-teacher.repository.ts
│           └── teachers.module.ts
└── shared/
    └── infra/
        └── database/
            ├── database.module.ts        módulo compartilhado de banco
            ├── drizzle.service.ts        conexão com PostgreSQL via Pool
            └── drizzle/                  arquivos SQL de migration
```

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

### Students — `/students`

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/students` | Lista todos os alunos |
| `GET` | `/students/id` | Retorna um aluno pelo ID |
| `POST` | `/students` | Cadastra um novo aluno |
| `PUT` | `/students/id` | Atualiza os dados de um aluno |
| `DELETE` | `/students/id` | Remove um aluno |

**Campos — POST / PUT:**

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

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/teachers` | Lista todos os professores |
| `GET` | `/teachers/id` | Retorna um professor pelo ID |
| `POST` | `/teachers` | Cadastra um novo professor |
| `PUT` | `/teachers/id` | Atualiza os dados de um professor |
| `DELETE` | `/teachers/id` | Remove um professor |

**Campos — POST / PUT:**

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

## Respostas HTTP

| Código | Status | Situação |
|---|---|---|
| `200` | OK | Requisição bem-sucedida |
| `201` | Created | Recurso criado com sucesso |
| `404` | Not Found | Recurso não encontrado |
| `409` | Conflict | E-mail ou documento já cadastrado |
| `500` | Internal Server Error | Erro interno na aplicação |

---

## Banco de Dados

### Tabela `students`

| Coluna | Tipo | Descrição |
|---|---|---|
| `id` | uuid PK | Gerado automaticamente |
| `name` | text | Nome do aluno |
| `email` | text UNIQUE | E-mail único |
| `document` | varchar(20) UNIQUE | Documento único |
| `registration` | varchar(20) UNIQUE | Matrícula única |
| `created_at` | timestamp | Data de criação |
| `updated_at` | timestamp | Data de atualização |

### Tabela `teachers`

| Coluna | Tipo | Descrição |
|---|---|---|
| `id` | uuid PK | Gerado automaticamente |
| `name` | text | Nome do professor |
| `email` | text UNIQUE | E-mail único |
| `document` | varchar(20) UNIQUE | Documento único |
| `specialty` | text | Área de especialização |
| `registration` | varchar(20) UNIQUE | Matrícula funcional única |
| `created_at` | timestamp | Data de criação |
| `updated_at` | timestamp | Data de atualização |

### Visualizar dados

```bash
npm run db:studio
```

Acesse `https://local.drizzle.studio` para visualizar e editar os dados pelo navegador.

---

## Arquitetura NestJS

O fluxo de cada requisição percorre as seguintes camadas:

```
Request → Middleware → Guard → Interceptor → Pipe → Controller → Service → Repository → DB
                                                                               ↓
Response ←────────────────────── Interceptor ←────────────────────────────────
                                      ↓
                             Exception Filter (em caso de erro)
```

| Componente | Decorator | Responsabilidade |
|---|---|---|
| Module | `@Module` | Organiza e delimita o Bounded Context |
| Controller | `@Controller` | Recebe requisições HTTP e define rotas |
| Service | `@Injectable` | Contém as regras de negócio |
| Repository | `@Injectable` | Acesso ao banco de dados via Drizzle ORM |
| Middleware | `NestMiddleware` | Executa antes de chegar ao controller |
| Guard | `CanActivate` | Controle de acesso e autorização |
| Pipe | `PipeTransform` | Validação e transformação de dados |
| Interceptor | `NestInterceptor` | Executa antes e após o controller |
| Exception Filter | `@Catch` | Captura e padroniza respostas de erro |

