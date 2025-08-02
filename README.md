# 🥗 API REST - Controle de Refeições

API para registro e acompanhamento de refeições, focada em hábitos alimentares saudáveis.
Desenvolvida com **Node.js**, **Fastify**, **Knex** e **SQLite**.

> 💡 [Desafio](https://efficient-sloth-d85.notion.site/Desafio-02-be7cdb37aaf74ba898bc6336427fa410) proposto pela Rocketseat

## 📋 Funcionalidades

* ✅ Criar usuário
* ✅ Autenticar usuário via **cookie de sessão**
* ✅ Registrar refeição (nome, descrição, data/hora, se está dentro ou fora da dieta)
* ✅ Listar todas as refeições do usuário
* ✅ Visualizar uma única refeição
* ✅ Editar uma refeição existente
* ✅ Deletar uma refeição
* ✅ Consultar **métricas alimentares**, incluindo:

  * Total de refeições
  * Total dentro da dieta
  * Total fora da dieta
  * Melhor sequência de refeições dentro da dieta

### 🔐 Regras de Autorização

  ✅ O usuário **só pode acessar suas próprias refeições**  
  ✅ A identificação entre requisições é feita por **cookie de sessão**

## ⚙️ Pré-requisitos

  - Node.js 18 ou superior instalado
  - SQLite (banco de dados padrão utilizado no projeto)

## 🛠️ Como rodar o projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```env
SERVER_PORT=3333
NODE_ENV=dev
DATABASE_CLIENT=sqlite
DATABASE_URL=./db/app.db
```

### 3. Rodar as migrations

```bash
npm run knex migrate:latest
```

### 4. Iniciar o servidor

```bash
npm run dev
```

### 5. Executar testes

```bash
npm test
```

### 6. Testes de API

Utilize o arquivo `api-requests/api-tests-node-rest-api-desafio.postman.json` no Postman para testar os endpoints.

## 🚀 Endpoints

### 👤 Usuário

| Método | Rota     | Descrição              
|--------|----------|------------------------
| POST   | `/users` | ➕ Cria um novo usuário

### 🍽️ Refeições

| Método | Rota             | Descrição                                
|--------|------------------|-------------------------------------------
| POST   | `/meals`         | ➕ Cria uma refeição                       
| GET    | `/meals`         | 📄 Lista todas as refeições do usuário  
| GET    | `/meals/:id`     | 🔍 Retorna os detalhes de uma refeição    
| PUT    | `/meals/:id`     | ✏️ Atualiza os dados de uma refeição
| DELETE | `/meals/:id`     | ❌ Remove uma refeição                   
| GET    | `/meals/metrics` | 📊 Retorna as métricas alimentares do usuário


## 📝 Observações

* O projeto utiliza **cookies HTTP** para autenticação
* É possível alterar o banco para **PostgreSQL** com ajustes mínimos no `.env` e no Knex
* Ideal para estudos sobre autenticação sem JWT e controle de métricas em APIs RESTful