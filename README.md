# API Campo Minado

API REST desenvolvida em Node.js para uma plataforma de apostas baseada no jogo Campo Minado.

## Tecnologias Utilizadas

- Node.js (v24.15.0)
- Express.js
- PostgreSQL
- dotenv
- cors
- nodemon

## Integrantes

- Integrante 1
- Integrante 2
- Integrante 3

## Instalação

Clone o repositório:

```bash
git clone https://github.com/usuario/api-campo-minado.git
```

Acesse a pasta do projeto:

```bash
cd api-campo-minado
```

Instale as dependências:

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=campo_minado
DB_USER=postgres
DB_PASSWORD=postgres

PORT=3000
NODE_ENV=development
```

## Banco de Dados

Execute o script SQL para criar o banco e as tabelas:

```bash
npm run db:create
```

Ou manualmente no terminal do PostgreSQL:

```bash
psql -U postgres -h localhost -f schema.sql
```

## Executando a aplicação

```bash
npm run dev
```

A API estará disponível em: `http://localhost:3000`

---

## Endpoints

### Autenticação

#### Cadastro de usuário
```
POST /auth/register
```
```json
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "dataNascimento": "1990-01-01",
  "senha": "Senha@123",
  "confirmacaoSenha": "Senha@123"
}
```

#### Login
```
POST /auth/login
```
```json
{
  "email": "joao@email.com",
  "senha": "Senha@123"
}
```

#### Redefinir senha
```
PATCH /auth/reset-password
```
```json
{
  "id": 1,
  "novaSenha": "NovaSenha@123"
}
```

---

### Usuários

#### Buscar perfil
```
GET /users/{id}
```

#### Dashboard de estatísticas
```
GET /users/dashboard?id={id}
```

#### Atualizar saldo
```
PUT /users/{id}
```
```json
{
  "saldo": 500.00
}
```

#### Excluir usuário
```
DELETE /users/{id}
```

---

### Jogos

#### Iniciar partida
```
POST /games/start
```
```json
{
  "idUser": 1,
  "valorAposta": 100
}
```

#### Revelar posição
```
POST /games/{gameId}/reveal
```
```json
{
  "linha": 2,
  "coluna": 3
}
```

#### Sacar prêmio (cashout)
```
POST /games/{gameId}/cashout
```

---

## Fórmula de Premiação

A cada diamante encontrado:

```
premio = valorApostado × (1 + (quantidadeDiamantes × 0.33))
```

Exemplo com aposta de R$ 100,00:
- 1 diamante → R$ 133,00
- 2 diamantes → R$ 166,00
- 3 diamantes → R$ 199,00

Se encontrar uma bomba: prêmio = R$ 0,00
